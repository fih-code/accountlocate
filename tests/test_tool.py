"""Tests the built page and the helper script with made-up emails. Never uses real email.

python3 -m venv .venv && .venv/bin/pip install playwright==1.* && .venv/bin/python -m playwright install chromium
.venv/bin/python -m unittest discover tests -v      (set CHROME=/path to use your own browser)
"""
import base64, http.server, os, pathlib, re, subprocess, sys, tempfile, threading, time, unittest
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).parent.parent
PAGE = ROOT / "dist/find-old-accounts.html"


def mail(sender, subject, to="me@example.se", extra=""):
    return (f"From x Mon Mar 02 10:00:00 2015\nTo: {to}\nFrom: {sender}\nSubject: {subject}\n"
            f"Date: Mon, 02 Mar 2015 10:00:00 +0100\n{extra}\nHej\n\nFrom the team: hello\n")


def b64(s):
    return "=?utf-8?B?" + base64.b64encode(s.encode()).decode() + "?="


ACCOUNT = """Verify your email address|Reset your password|New sign-in from Chrome|Security alert|Your account has been created
Bekräfta din e-postadress|Ditt lösenord har ändrats|Ditt konto är skapat|Din kod är 1234|Dina inloggningsuppgifter
Tilbakestill passordet ditt|Nulstil din adgangskode|Bestätigen Sie Ihre E-Mail-Adresse|Din prenumeration förnyas"""
BUY = "Orderbekräftelse|Ditt kvitto|Your order has shipped|Booking confirmation|Din faktura från Butiken|Ihre Bestellung bei Butik"
NONE = "20% rabatt på allt|Summer sale starts now|Sista chansen!|Mötesanteckningar|Välkommen på middag|Weekly digest"
XSS = ['<img src=x onerror=alert(1)>', '"><svg onload=alert(1)>', "' onmouseover='alert(1)", '</script><script>alert(1)</script>',
       '</textarea><img src=x onerror=alert(1)>', 'javascript:alert(1)', '&lt;img src=x onerror=alert(1)&gt;', '__proto__', 'constructor']


class Page(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.tmp = tempfile.TemporaryDirectory()

        class Quiet(http.server.SimpleHTTPRequestHandler):
            def __init__(self, *a):
                super().__init__(*a, directory=str(PAGE.parent))

            def log_message(self, *a):
                pass
        cls.srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), Quiet)
        threading.Thread(target=cls.srv.serve_forever, daemon=True).start()
        cls.pw = sync_playwright().start()
        cls.browser = cls.pw.chromium.launch(executable_path=os.environ.get("CHROME"))

    @classmethod
    def tearDownClass(cls):
        cls.browser.close()
        cls.pw.stop()
        cls.srv.shutdown()
        cls.srv.server_close()
        cls.tmp.cleanup()

    def setUp(self):
        self.ctx = self.browser.new_context()
        self.p = self.ctx.new_page()
        self.alerts, self.errors, self.requests = [], [], []
        self.p.on("dialog", lambda d: (self.alerts.append(d.message), d.dismiss()))
        self.p.on("pageerror", lambda e: self.errors.append(str(e)))
        self.p.goto(f"http://127.0.0.1:{self.srv.server_port}/{PAGE.name}")
        self.ctx.on("request", lambda r: self.requests.append(r.url))

    def tearDown(self):
        self.ctx.close()
        self.assertEqual(self.errors, [])

    def load(self, text, limit=30):
        f = pathlib.Path(self.tmp.name) / "t.mbox"
        f.write_text(text, "utf-8")
        self.p.set_input_files("#ffile", str(f))
        end = time.time() + limit
        while not self.p.is_visible("#pick"):  # wait_for_function is blocked by the page's CSP
            self.assertLess(time.time(), end, "loading hung")
            time.sleep(.05)

    def kinds(self, subjects):
        self.load("".join(mail(f"T <x@t{i}.se>", b64(s)) for i, s in enumerate(subjects)))
        while self.p.is_visible("#more"):
            self.p.click("#more")
        rows = self.p.evaluate("[...document.querySelectorAll('#tb tr')].map(r=>[r.querySelector('small')?.textContent,r.querySelector('.k')?.textContent])")
        return {subjects[int(re.sub(r"\D", "", d))]: k for d, k in rows if d}

    def test_keywords(self):
        a = re.split(r"[|\n]", ACCOUNT)
        got = self.kinds(a)
        self.assertEqual({s: got.get(s) for s in a}, dict.fromkeys(a, "Account"))
        b = BUY.split("|")
        got = self.kinds(b)
        self.assertEqual({s: got.get(s) for s in b}, dict.fromkeys(b, "Purchase"))

    def test_ads_ignored(self):
        self.load("".join(mail(f"T <x@t{i}.se>", b64(s)) for i, s in enumerate(NONE.split("|"))) + mail("S <x@s.se>", "Verify your account", extra="X-Spam-Flag: YES\n"))
        self.assertIn("0 likely accounts", self.p.inner_text("#ht"))
        self.assertIn("Emails read: 7. Spam skipped: 1.", self.p.inner_text("#hp"))

    def test_offline_and_silent(self):
        self.ctx.set_offline(True)
        self.load(mail("Spotify <no-reply@spotify.com>", "Verify your account"))
        self.assertIn("1 likely account found", self.p.inner_text("#ht"))
        self.assertEqual([u for u in self.requests if not u.startswith("blob:")], [])

    def test_xss(self):
        t = ""
        for i, x in enumerate(XSS):
            c = re.sub(r"[\s<>]", "/", x)
            t += (mail(f"{b64(x)} <a@n{i}.com>", b64("Verify your account " + x)) + mail(f"X <a@{c}.com>", "Verify your account")
                  + mail(f"X <{c}@l{i}.com>", "Verify your account", f"{c}@x.se") + mail(f"{b64(x)} <a@sendgrid.net>", "Your order " + x))
        self.load(t)
        bad = self.p.evaluate("""()=>{const ok=new Set('TR TD B SMALL SPAN DETAILS SUMMARY UL LI A BUTTON SELECT OPTION'.split(' ')),bad=[];
          document.querySelectorAll('#tb details').forEach(d=>d.open=true);
          for(const e of document.querySelectorAll('#tb *')){if(!ok.has(e.tagName))bad.push(e.tagName);if(e.href&&!/^https?:/.test(e.href))bad.push(e.href);
            for(const a of e.attributes)if(/^on|srcdoc/i.test(a.name))bad.push(a.name)}
          for(const b of document.querySelectorAll('[data-g]')){b.click();document.getElementById('dclose').click()}return bad}""")
        self.assertEqual((bad, self.alerts), ([], []))

    def test_csp(self):
        js = "new Promise(r=>{addEventListener('securitypolicyviolation',e=>r(e.effectiveDirective));%s;setTimeout(()=>r('NOT BLOCKED'),1500)})"
        self.assertEqual(self.p.evaluate(js % "fetch('https://example.com/').catch(()=>0)"), "connect-src")
        self.assertEqual(self.p.evaluate(js % "new Image().src='https://example.com/x.png'"), "img-src")
        self.assertEqual(self.p.evaluate("new Promise(r=>{const w=new Worker(URL.createObjectURL(new Blob([`addEventListener('securitypolicyviolation',e=>postMessage(e.effectiveDirective));fetch('https://example.com/').catch(()=>0)`])));w.onmessage=e=>r(e.data);setTimeout(()=>r('NOT BLOCKED'),3000)})"), "connect-src")

    def test_hostile_headers_do_not_hang(self):
        for t in (mail("a" * 900000, "hi"), mail("<" + "a@" * 450000, "hi"), mail("=?utf-8?q?" * 90000, "=?" * 400000), mail("X <a@b.com>", "reset " * 150000)):
            self.load(t, 5)

    def test_example_list_is_marked(self):
        self.assertIn("made-up", self.p.inner_text("#hp"))


class Files(unittest.TestCase):
    def test_no_network_code(self):
        for n in ("src/index.html", "src/pst.js", "dist/find-old-accounts.html"):
            s = (ROOT / n).read_text("utf-8")
            self.assertIsNone(re.search(r"fetch\(|XMLHttpRequest|sendBeacon|WebSocket|EventSource|RTCPeer|importScripts", s), n)

    def test_dist_matches_src(self):
        subprocess.run([sys.executable, str(ROOT / "build.py"), "--check"], check=True, stdout=subprocess.DEVNULL)

    def test_shrink(self):
        with tempfile.TemporaryDirectory() as d:
            e = pathlib.Path(d) / "min export"
            e.mkdir()
            for i, label in enumerate(("0", "4")):
                (e / f"{i}.eml").write_bytes(f"Received: x\r\nFrom: T\r\n <x@t{i}.se>\r\nSubject: Hej\r\n\r\nHEMLIGT".encode())
                (e / f"{i}.metadata.json").write_text('{"Payload":{"LabelIDs":["5","%s"]}}' % label)
            subprocess.run([sys.executable, str(ROOT / "shrink_export.py"), str(e)], check=True, stdout=subprocess.DEVNULL)
            out = pathlib.Path(str(e) + "-small.mbox")
            t = out.read_text()
            self.assertEqual((t.count("Subject: Hej"), t.count("X-Spam-Flag: YES"), "HEMLIGT" in t, "Received" in t), (2, 1, False, False))
            if os.name == "posix":
                self.assertEqual(out.stat().st_mode & 0o777, 0o600)


if __name__ == "__main__":
    unittest.main()
