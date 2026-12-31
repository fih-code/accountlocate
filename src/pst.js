/* PST/OST-läsare: @hiraokahypertools/pst-extractor 0.5.0-alpha.2, MIT, (c) epfromer, kenjiuno.
   Innehåller även long (Apache-2.0) och pako (MIT och Zlib). Paketerad med esbuild. Körs i sidans arbetstråd. */
self.makePst=function(){
var PST = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // in.js
  var in_exports = {};
  __export(in_exports, {
    openPst: () => openPst
  });

  // node_modules/long/index.js
  /**
   * @license
   * Copyright 2009 The Closure Library Authors
   * Copyright 2020 Daniel Wirtz / The long.js Authors.
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *     http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *
   * SPDX-License-Identifier: Apache-2.0
   */
  var wasm = null;
  try {
    wasm = new WebAssembly.Instance(
      new WebAssembly.Module(
        new Uint8Array([
          // \0asm
          0,
          97,
          115,
          109,
          // version 1
          1,
          0,
          0,
          0,
          // section "type"
          1,
          13,
          2,
          // 0, () => i32
          96,
          0,
          1,
          127,
          // 1, (i32, i32, i32, i32) => i32
          96,
          4,
          127,
          127,
          127,
          127,
          1,
          127,
          // section "function"
          3,
          7,
          6,
          // 0, type 0
          0,
          // 1, type 1
          1,
          // 2, type 1
          1,
          // 3, type 1
          1,
          // 4, type 1
          1,
          // 5, type 1
          1,
          // section "global"
          6,
          6,
          1,
          // 0, "high", mutable i32
          127,
          1,
          65,
          0,
          11,
          // section "export"
          7,
          50,
          6,
          // 0, "mul"
          3,
          109,
          117,
          108,
          0,
          1,
          // 1, "div_s"
          5,
          100,
          105,
          118,
          95,
          115,
          0,
          2,
          // 2, "div_u"
          5,
          100,
          105,
          118,
          95,
          117,
          0,
          3,
          // 3, "rem_s"
          5,
          114,
          101,
          109,
          95,
          115,
          0,
          4,
          // 4, "rem_u"
          5,
          114,
          101,
          109,
          95,
          117,
          0,
          5,
          // 5, "get_high"
          8,
          103,
          101,
          116,
          95,
          104,
          105,
          103,
          104,
          0,
          0,
          // section "code"
          10,
          191,
          1,
          6,
          // 0, "get_high"
          4,
          0,
          35,
          0,
          11,
          // 1, "mul"
          36,
          1,
          1,
          126,
          32,
          0,
          173,
          32,
          1,
          173,
          66,
          32,
          134,
          132,
          32,
          2,
          173,
          32,
          3,
          173,
          66,
          32,
          134,
          132,
          126,
          34,
          4,
          66,
          32,
          135,
          167,
          36,
          0,
          32,
          4,
          167,
          11,
          // 2, "div_s"
          36,
          1,
          1,
          126,
          32,
          0,
          173,
          32,
          1,
          173,
          66,
          32,
          134,
          132,
          32,
          2,
          173,
          32,
          3,
          173,
          66,
          32,
          134,
          132,
          127,
          34,
          4,
          66,
          32,
          135,
          167,
          36,
          0,
          32,
          4,
          167,
          11,
          // 3, "div_u"
          36,
          1,
          1,
          126,
          32,
          0,
          173,
          32,
          1,
          173,
          66,
          32,
          134,
          132,
          32,
          2,
          173,
          32,
          3,
          173,
          66,
          32,
          134,
          132,
          128,
          34,
          4,
          66,
          32,
          135,
          167,
          36,
          0,
          32,
          4,
          167,
          11,
          // 4, "rem_s"
          36,
          1,
          1,
          126,
          32,
          0,
          173,
          32,
          1,
          173,
          66,
          32,
          134,
          132,
          32,
          2,
          173,
          32,
          3,
          173,
          66,
          32,
          134,
          132,
          129,
          34,
          4,
          66,
          32,
          135,
          167,
          36,
          0,
          32,
          4,
          167,
          11,
          // 5, "rem_u"
          36,
          1,
          1,
          126,
          32,
          0,
          173,
          32,
          1,
          173,
          66,
          32,
          134,
          132,
          32,
          2,
          173,
          32,
          3,
          173,
          66,
          32,
          134,
          132,
          130,
          34,
          4,
          66,
          32,
          135,
          167,
          36,
          0,
          32,
          4,
          167,
          11
        ])
      ),
      {}
    ).exports;
  } catch {
  }
  function Long(low, high, unsigned) {
    this.low = low | 0;
    this.high = high | 0;
    this.unsigned = !!unsigned;
  }
  Long.prototype.__isLong__;
  Object.defineProperty(Long.prototype, "__isLong__", { value: true });
  function isLong(obj) {
    return (obj && obj["__isLong__"]) === true;
  }
  function ctz32(value) {
    var c = Math.clz32(value & -value);
    return value ? 31 - c : c;
  }
  Long.isLong = isLong;
  var INT_CACHE = {};
  var UINT_CACHE = {};
  function fromInt(value, unsigned) {
    var obj, cachedObj, cache;
    if (unsigned) {
      value >>>= 0;
      if (cache = 0 <= value && value < 256) {
        cachedObj = UINT_CACHE[value];
        if (cachedObj) return cachedObj;
      }
      obj = fromBits(value, 0, true);
      if (cache) UINT_CACHE[value] = obj;
      return obj;
    } else {
      value |= 0;
      if (cache = -128 <= value && value < 128) {
        cachedObj = INT_CACHE[value];
        if (cachedObj) return cachedObj;
      }
      obj = fromBits(value, value < 0 ? -1 : 0, false);
      if (cache) INT_CACHE[value] = obj;
      return obj;
    }
  }
  Long.fromInt = fromInt;
  function fromNumber(value, unsigned) {
    if (isNaN(value)) return unsigned ? UZERO : ZERO;
    if (unsigned) {
      if (value < 0) return UZERO;
      if (value >= TWO_PWR_64_DBL) return MAX_UNSIGNED_VALUE;
    } else {
      if (value <= -TWO_PWR_63_DBL) return MIN_VALUE;
      if (value + 1 >= TWO_PWR_63_DBL) return MAX_VALUE;
    }
    if (value < 0) return fromNumber(-value, unsigned).neg();
    return fromBits(
      value % TWO_PWR_32_DBL | 0,
      value / TWO_PWR_32_DBL | 0,
      unsigned
    );
  }
  Long.fromNumber = fromNumber;
  function fromBits(lowBits, highBits, unsigned) {
    return new Long(lowBits, highBits, unsigned);
  }
  Long.fromBits = fromBits;
  var pow_dbl = Math.pow;
  function fromString(str, unsigned, radix) {
    if (str.length === 0) throw Error("empty string");
    if (typeof unsigned === "number") {
      radix = unsigned;
      unsigned = false;
    } else {
      unsigned = !!unsigned;
    }
    if (str === "NaN" || str === "Infinity" || str === "+Infinity" || str === "-Infinity")
      return unsigned ? UZERO : ZERO;
    radix = radix || 10;
    if (radix < 2 || 36 < radix) throw RangeError("radix");
    var p;
    if ((p = str.indexOf("-")) > 0) throw Error("interior hyphen");
    else if (p === 0) {
      return fromString(str.substring(1), unsigned, radix).neg();
    }
    var radixToPower = fromNumber(pow_dbl(radix, 8));
    var result = ZERO;
    for (var i = 0; i < str.length; i += 8) {
      var size = Math.min(8, str.length - i), value = parseInt(str.substring(i, i + size), radix);
      if (size < 8) {
        var power = fromNumber(pow_dbl(radix, size));
        result = result.mul(power).add(fromNumber(value));
      } else {
        result = result.mul(radixToPower);
        result = result.add(fromNumber(value));
      }
    }
    result.unsigned = unsigned;
    return result;
  }
  Long.fromString = fromString;
  function fromValue(val, unsigned) {
    if (typeof val === "number") return fromNumber(val, unsigned);
    if (typeof val === "string") return fromString(val, unsigned);
    return fromBits(
      val.low,
      val.high,
      typeof unsigned === "boolean" ? unsigned : val.unsigned
    );
  }
  Long.fromValue = fromValue;
  var TWO_PWR_16_DBL = 1 << 16;
  var TWO_PWR_24_DBL = 1 << 24;
  var TWO_PWR_32_DBL = TWO_PWR_16_DBL * TWO_PWR_16_DBL;
  var TWO_PWR_64_DBL = TWO_PWR_32_DBL * TWO_PWR_32_DBL;
  var TWO_PWR_63_DBL = TWO_PWR_64_DBL / 2;
  var TWO_PWR_24 = fromInt(TWO_PWR_24_DBL);
  var ZERO = fromInt(0);
  Long.ZERO = ZERO;
  var UZERO = fromInt(0, true);
  Long.UZERO = UZERO;
  var ONE = fromInt(1);
  Long.ONE = ONE;
  var UONE = fromInt(1, true);
  Long.UONE = UONE;
  var NEG_ONE = fromInt(-1);
  Long.NEG_ONE = NEG_ONE;
  var MAX_VALUE = fromBits(4294967295 | 0, 2147483647 | 0, false);
  Long.MAX_VALUE = MAX_VALUE;
  var MAX_UNSIGNED_VALUE = fromBits(4294967295 | 0, 4294967295 | 0, true);
  Long.MAX_UNSIGNED_VALUE = MAX_UNSIGNED_VALUE;
  var MIN_VALUE = fromBits(0, 2147483648 | 0, false);
  Long.MIN_VALUE = MIN_VALUE;
  var LongPrototype = Long.prototype;
  LongPrototype.toInt = function toInt() {
    return this.unsigned ? this.low >>> 0 : this.low;
  };
  LongPrototype.toNumber = function toNumber() {
    if (this.unsigned)
      return (this.high >>> 0) * TWO_PWR_32_DBL + (this.low >>> 0);
    return this.high * TWO_PWR_32_DBL + (this.low >>> 0);
  };
  LongPrototype.toString = function toString(radix) {
    radix = radix || 10;
    if (radix < 2 || 36 < radix) throw RangeError("radix");
    if (this.isZero()) return "0";
    if (this.isNegative()) {
      if (this.eq(MIN_VALUE)) {
        var radixLong = fromNumber(radix), div = this.div(radixLong), rem1 = div.mul(radixLong).sub(this);
        return div.toString(radix) + rem1.toInt().toString(radix);
      } else return "-" + this.neg().toString(radix);
    }
    var radixToPower = fromNumber(pow_dbl(radix, 6), this.unsigned), rem = this;
    var result = "";
    while (true) {
      var remDiv = rem.div(radixToPower), intval = rem.sub(remDiv.mul(radixToPower)).toInt() >>> 0, digits = intval.toString(radix);
      rem = remDiv;
      if (rem.isZero()) return digits + result;
      else {
        while (digits.length < 6) digits = "0" + digits;
        result = "" + digits + result;
      }
    }
  };
  LongPrototype.getHighBits = function getHighBits() {
    return this.high;
  };
  LongPrototype.getHighBitsUnsigned = function getHighBitsUnsigned() {
    return this.high >>> 0;
  };
  LongPrototype.getLowBits = function getLowBits() {
    return this.low;
  };
  LongPrototype.getLowBitsUnsigned = function getLowBitsUnsigned() {
    return this.low >>> 0;
  };
  LongPrototype.getNumBitsAbs = function getNumBitsAbs() {
    if (this.isNegative())
      return this.eq(MIN_VALUE) ? 64 : this.neg().getNumBitsAbs();
    var val = this.high != 0 ? this.high : this.low;
    for (var bit = 31; bit > 0; bit--) if ((val & 1 << bit) != 0) break;
    return this.high != 0 ? bit + 33 : bit + 1;
  };
  LongPrototype.isSafeInteger = function isSafeInteger() {
    var top11Bits = this.high >> 21;
    if (!top11Bits) return true;
    if (this.unsigned) return false;
    return top11Bits === -1 && !(this.low === 0 && this.high === -2097152);
  };
  LongPrototype.isZero = function isZero() {
    return this.high === 0 && this.low === 0;
  };
  LongPrototype.eqz = LongPrototype.isZero;
  LongPrototype.isNegative = function isNegative() {
    return !this.unsigned && this.high < 0;
  };
  LongPrototype.isPositive = function isPositive() {
    return this.unsigned || this.high >= 0;
  };
  LongPrototype.isOdd = function isOdd() {
    return (this.low & 1) === 1;
  };
  LongPrototype.isEven = function isEven() {
    return (this.low & 1) === 0;
  };
  LongPrototype.equals = function equals(other) {
    if (!isLong(other)) other = fromValue(other);
    if (this.unsigned !== other.unsigned && this.high >>> 31 === 1 && other.high >>> 31 === 1)
      return false;
    return this.high === other.high && this.low === other.low;
  };
  LongPrototype.eq = LongPrototype.equals;
  LongPrototype.notEquals = function notEquals(other) {
    return !this.eq(
      /* validates */
      other
    );
  };
  LongPrototype.neq = LongPrototype.notEquals;
  LongPrototype.ne = LongPrototype.notEquals;
  LongPrototype.lessThan = function lessThan(other) {
    return this.comp(
      /* validates */
      other
    ) < 0;
  };
  LongPrototype.lt = LongPrototype.lessThan;
  LongPrototype.lessThanOrEqual = function lessThanOrEqual(other) {
    return this.comp(
      /* validates */
      other
    ) <= 0;
  };
  LongPrototype.lte = LongPrototype.lessThanOrEqual;
  LongPrototype.le = LongPrototype.lessThanOrEqual;
  LongPrototype.greaterThan = function greaterThan(other) {
    return this.comp(
      /* validates */
      other
    ) > 0;
  };
  LongPrototype.gt = LongPrototype.greaterThan;
  LongPrototype.greaterThanOrEqual = function greaterThanOrEqual(other) {
    return this.comp(
      /* validates */
      other
    ) >= 0;
  };
  LongPrototype.gte = LongPrototype.greaterThanOrEqual;
  LongPrototype.ge = LongPrototype.greaterThanOrEqual;
  LongPrototype.compare = function compare(other) {
    if (!isLong(other)) other = fromValue(other);
    if (this.eq(other)) return 0;
    var thisNeg = this.isNegative(), otherNeg = other.isNegative();
    if (thisNeg && !otherNeg) return -1;
    if (!thisNeg && otherNeg) return 1;
    if (!this.unsigned) return this.sub(other).isNegative() ? -1 : 1;
    return other.high >>> 0 > this.high >>> 0 || other.high === this.high && other.low >>> 0 > this.low >>> 0 ? -1 : 1;
  };
  LongPrototype.comp = LongPrototype.compare;
  LongPrototype.negate = function negate() {
    if (!this.unsigned && this.eq(MIN_VALUE)) return MIN_VALUE;
    return this.not().add(ONE);
  };
  LongPrototype.neg = LongPrototype.negate;
  LongPrototype.add = function add(addend) {
    if (!isLong(addend)) addend = fromValue(addend);
    var a48 = this.high >>> 16;
    var a32 = this.high & 65535;
    var a16 = this.low >>> 16;
    var a00 = this.low & 65535;
    var b48 = addend.high >>> 16;
    var b32 = addend.high & 65535;
    var b16 = addend.low >>> 16;
    var b00 = addend.low & 65535;
    var c48 = 0, c32 = 0, c16 = 0, c00 = 0;
    c00 += a00 + b00;
    c16 += c00 >>> 16;
    c00 &= 65535;
    c16 += a16 + b16;
    c32 += c16 >>> 16;
    c16 &= 65535;
    c32 += a32 + b32;
    c48 += c32 >>> 16;
    c32 &= 65535;
    c48 += a48 + b48;
    c48 &= 65535;
    return fromBits(c16 << 16 | c00, c48 << 16 | c32, this.unsigned);
  };
  LongPrototype.subtract = function subtract(subtrahend) {
    if (!isLong(subtrahend)) subtrahend = fromValue(subtrahend);
    return this.add(subtrahend.neg());
  };
  LongPrototype.sub = LongPrototype.subtract;
  LongPrototype.multiply = function multiply(multiplier) {
    if (this.isZero()) return this;
    if (!isLong(multiplier)) multiplier = fromValue(multiplier);
    if (wasm) {
      var low = wasm["mul"](this.low, this.high, multiplier.low, multiplier.high);
      return fromBits(low, wasm["get_high"](), this.unsigned);
    }
    if (multiplier.isZero()) return this.unsigned ? UZERO : ZERO;
    if (this.eq(MIN_VALUE)) return multiplier.isOdd() ? MIN_VALUE : ZERO;
    if (multiplier.eq(MIN_VALUE)) return this.isOdd() ? MIN_VALUE : ZERO;
    if (this.isNegative()) {
      if (multiplier.isNegative()) return this.neg().mul(multiplier.neg());
      else return this.neg().mul(multiplier).neg();
    } else if (multiplier.isNegative()) return this.mul(multiplier.neg()).neg();
    if (this.lt(TWO_PWR_24) && multiplier.lt(TWO_PWR_24))
      return fromNumber(this.toNumber() * multiplier.toNumber(), this.unsigned);
    var a48 = this.high >>> 16;
    var a32 = this.high & 65535;
    var a16 = this.low >>> 16;
    var a00 = this.low & 65535;
    var b48 = multiplier.high >>> 16;
    var b32 = multiplier.high & 65535;
    var b16 = multiplier.low >>> 16;
    var b00 = multiplier.low & 65535;
    var c48 = 0, c32 = 0, c16 = 0, c00 = 0;
    c00 += a00 * b00;
    c16 += c00 >>> 16;
    c00 &= 65535;
    c16 += a16 * b00;
    c32 += c16 >>> 16;
    c16 &= 65535;
    c16 += a00 * b16;
    c32 += c16 >>> 16;
    c16 &= 65535;
    c32 += a32 * b00;
    c48 += c32 >>> 16;
    c32 &= 65535;
    c32 += a16 * b16;
    c48 += c32 >>> 16;
    c32 &= 65535;
    c32 += a00 * b32;
    c48 += c32 >>> 16;
    c32 &= 65535;
    c48 += a48 * b00 + a32 * b16 + a16 * b32 + a00 * b48;
    c48 &= 65535;
    return fromBits(c16 << 16 | c00, c48 << 16 | c32, this.unsigned);
  };
  LongPrototype.mul = LongPrototype.multiply;
  LongPrototype.divide = function divide(divisor) {
    if (!isLong(divisor)) divisor = fromValue(divisor);
    if (divisor.isZero()) throw Error("division by zero");
    if (wasm) {
      if (!this.unsigned && this.high === -2147483648 && divisor.low === -1 && divisor.high === -1) {
        return this;
      }
      var low = (this.unsigned ? wasm["div_u"] : wasm["div_s"])(
        this.low,
        this.high,
        divisor.low,
        divisor.high
      );
      return fromBits(low, wasm["get_high"](), this.unsigned);
    }
    if (this.isZero()) return this.unsigned ? UZERO : ZERO;
    var approx, rem, res;
    if (!this.unsigned) {
      if (this.eq(MIN_VALUE)) {
        if (divisor.eq(ONE) || divisor.eq(NEG_ONE))
          return MIN_VALUE;
        else if (divisor.eq(MIN_VALUE)) return ONE;
        else {
          var halfThis = this.shr(1);
          approx = halfThis.div(divisor).shl(1);
          if (approx.eq(ZERO)) {
            return divisor.isNegative() ? ONE : NEG_ONE;
          } else {
            rem = this.sub(divisor.mul(approx));
            res = approx.add(rem.div(divisor));
            return res;
          }
        }
      } else if (divisor.eq(MIN_VALUE)) return this.unsigned ? UZERO : ZERO;
      if (this.isNegative()) {
        if (divisor.isNegative()) return this.neg().div(divisor.neg());
        return this.neg().div(divisor).neg();
      } else if (divisor.isNegative()) return this.div(divisor.neg()).neg();
      res = ZERO;
    } else {
      if (!divisor.unsigned) divisor = divisor.toUnsigned();
      if (divisor.gt(this)) return UZERO;
      if (divisor.gt(this.shru(1)))
        return UONE;
      res = UZERO;
    }
    rem = this;
    while (rem.gte(divisor)) {
      approx = Math.max(1, Math.floor(rem.toNumber() / divisor.toNumber()));
      var log2 = Math.ceil(Math.log(approx) / Math.LN2), delta = log2 <= 48 ? 1 : pow_dbl(2, log2 - 48), approxRes = fromNumber(approx), approxRem = approxRes.mul(divisor);
      while (approxRem.isNegative() || approxRem.gt(rem)) {
        approx -= delta;
        approxRes = fromNumber(approx, this.unsigned);
        approxRem = approxRes.mul(divisor);
      }
      if (approxRes.isZero()) approxRes = ONE;
      res = res.add(approxRes);
      rem = rem.sub(approxRem);
    }
    return res;
  };
  LongPrototype.div = LongPrototype.divide;
  LongPrototype.modulo = function modulo(divisor) {
    if (!isLong(divisor)) divisor = fromValue(divisor);
    if (wasm) {
      var low = (this.unsigned ? wasm["rem_u"] : wasm["rem_s"])(
        this.low,
        this.high,
        divisor.low,
        divisor.high
      );
      return fromBits(low, wasm["get_high"](), this.unsigned);
    }
    return this.sub(this.div(divisor).mul(divisor));
  };
  LongPrototype.mod = LongPrototype.modulo;
  LongPrototype.rem = LongPrototype.modulo;
  LongPrototype.not = function not() {
    return fromBits(~this.low, ~this.high, this.unsigned);
  };
  LongPrototype.countLeadingZeros = function countLeadingZeros() {
    return this.high ? Math.clz32(this.high) : Math.clz32(this.low) + 32;
  };
  LongPrototype.clz = LongPrototype.countLeadingZeros;
  LongPrototype.countTrailingZeros = function countTrailingZeros() {
    return this.low ? ctz32(this.low) : ctz32(this.high) + 32;
  };
  LongPrototype.ctz = LongPrototype.countTrailingZeros;
  LongPrototype.and = function and(other) {
    if (!isLong(other)) other = fromValue(other);
    return fromBits(this.low & other.low, this.high & other.high, this.unsigned);
  };
  LongPrototype.or = function or(other) {
    if (!isLong(other)) other = fromValue(other);
    return fromBits(this.low | other.low, this.high | other.high, this.unsigned);
  };
  LongPrototype.xor = function xor(other) {
    if (!isLong(other)) other = fromValue(other);
    return fromBits(this.low ^ other.low, this.high ^ other.high, this.unsigned);
  };
  LongPrototype.shiftLeft = function shiftLeft(numBits) {
    if (isLong(numBits)) numBits = numBits.toInt();
    if ((numBits &= 63) === 0) return this;
    else if (numBits < 32)
      return fromBits(
        this.low << numBits,
        this.high << numBits | this.low >>> 32 - numBits,
        this.unsigned
      );
    else return fromBits(0, this.low << numBits - 32, this.unsigned);
  };
  LongPrototype.shl = LongPrototype.shiftLeft;
  LongPrototype.shiftRight = function shiftRight(numBits) {
    if (isLong(numBits)) numBits = numBits.toInt();
    if ((numBits &= 63) === 0) return this;
    else if (numBits < 32)
      return fromBits(
        this.low >>> numBits | this.high << 32 - numBits,
        this.high >> numBits,
        this.unsigned
      );
    else
      return fromBits(
        this.high >> numBits - 32,
        this.high >= 0 ? 0 : -1,
        this.unsigned
      );
  };
  LongPrototype.shr = LongPrototype.shiftRight;
  LongPrototype.shiftRightUnsigned = function shiftRightUnsigned(numBits) {
    if (isLong(numBits)) numBits = numBits.toInt();
    if ((numBits &= 63) === 0) return this;
    if (numBits < 32)
      return fromBits(
        this.low >>> numBits | this.high << 32 - numBits,
        this.high >>> numBits,
        this.unsigned
      );
    if (numBits === 32) return fromBits(this.high, 0, this.unsigned);
    return fromBits(this.high >>> numBits - 32, 0, this.unsigned);
  };
  LongPrototype.shru = LongPrototype.shiftRightUnsigned;
  LongPrototype.shr_u = LongPrototype.shiftRightUnsigned;
  LongPrototype.rotateLeft = function rotateLeft(numBits) {
    var b;
    if (isLong(numBits)) numBits = numBits.toInt();
    if ((numBits &= 63) === 0) return this;
    if (numBits === 32) return fromBits(this.high, this.low, this.unsigned);
    if (numBits < 32) {
      b = 32 - numBits;
      return fromBits(
        this.low << numBits | this.high >>> b,
        this.high << numBits | this.low >>> b,
        this.unsigned
      );
    }
    numBits -= 32;
    b = 32 - numBits;
    return fromBits(
      this.high << numBits | this.low >>> b,
      this.low << numBits | this.high >>> b,
      this.unsigned
    );
  };
  LongPrototype.rotl = LongPrototype.rotateLeft;
  LongPrototype.rotateRight = function rotateRight(numBits) {
    var b;
    if (isLong(numBits)) numBits = numBits.toInt();
    if ((numBits &= 63) === 0) return this;
    if (numBits === 32) return fromBits(this.high, this.low, this.unsigned);
    if (numBits < 32) {
      b = 32 - numBits;
      return fromBits(
        this.high << b | this.low >>> numBits,
        this.low << b | this.high >>> numBits,
        this.unsigned
      );
    }
    numBits -= 32;
    b = 32 - numBits;
    return fromBits(
      this.low << b | this.high >>> numBits,
      this.high << b | this.low >>> numBits,
      this.unsigned
    );
  };
  LongPrototype.rotr = LongPrototype.rotateRight;
  LongPrototype.toSigned = function toSigned() {
    if (!this.unsigned) return this;
    return fromBits(this.low, this.high, false);
  };
  LongPrototype.toUnsigned = function toUnsigned() {
    if (this.unsigned) return this;
    return fromBits(this.low, this.high, true);
  };
  LongPrototype.toBytes = function toBytes(le) {
    return le ? this.toBytesLE() : this.toBytesBE();
  };
  LongPrototype.toBytesLE = function toBytesLE() {
    var hi = this.high, lo = this.low;
    return [
      lo & 255,
      lo >>> 8 & 255,
      lo >>> 16 & 255,
      lo >>> 24,
      hi & 255,
      hi >>> 8 & 255,
      hi >>> 16 & 255,
      hi >>> 24
    ];
  };
  LongPrototype.toBytesBE = function toBytesBE() {
    var hi = this.high, lo = this.low;
    return [
      hi >>> 24,
      hi >>> 16 & 255,
      hi >>> 8 & 255,
      hi & 255,
      lo >>> 24,
      lo >>> 16 & 255,
      lo >>> 8 & 255,
      lo & 255
    ];
  };
  Long.fromBytes = function fromBytes(bytes, unsigned, le) {
    return le ? Long.fromBytesLE(bytes, unsigned) : Long.fromBytesBE(bytes, unsigned);
  };
  Long.fromBytesLE = function fromBytesLE(bytes, unsigned) {
    return new Long(
      bytes[0] | bytes[1] << 8 | bytes[2] << 16 | bytes[3] << 24,
      bytes[4] | bytes[5] << 8 | bytes[6] << 16 | bytes[7] << 24,
      unsigned
    );
  };
  Long.fromBytesBE = function fromBytesBE(bytes, unsigned) {
    return new Long(
      bytes[4] << 24 | bytes[5] << 16 | bytes[6] << 8 | bytes[7],
      bytes[0] << 24 | bytes[1] << 16 | bytes[2] << 8 | bytes[3],
      unsigned
    );
  };
  if (typeof BigInt === "function") {
    Long.fromBigInt = function fromBigInt(value, unsigned) {
      var lowBits = Number(BigInt.asIntN(32, value));
      var highBits = Number(BigInt.asIntN(32, value >> BigInt(32)));
      return fromBits(lowBits, highBits, unsigned);
    };
    Long.fromValue = function fromValueWithBigInt(value, unsigned) {
      if (typeof value === "bigint") return Long.fromBigInt(value, unsigned);
      return fromValue(value, unsigned);
    };
    LongPrototype.toBigInt = function toBigInt() {
      var lowBigInt = BigInt(this.low >>> 0);
      var highBigInt = BigInt(this.unsigned ? this.high >>> 0 : this.high);
      return highBigInt << BigInt(32) | lowBigInt;
    };
  }
  var long_default = Long;

  // node_modules/@hiraokahypertools/pst-extractor/dist/OutlookProperties.js
  var OutlookProperties;
  (function(OutlookProperties2) {
    OutlookProperties2[OutlookProperties2["PSETID_Common"] = 1] = "PSETID_Common";
    OutlookProperties2[OutlookProperties2["PSETID_Address"] = 2] = "PSETID_Address";
    OutlookProperties2[OutlookProperties2["PSETID_Appointment"] = 4] = "PSETID_Appointment";
    OutlookProperties2[OutlookProperties2["PSETID_Meeting"] = 5] = "PSETID_Meeting";
    OutlookProperties2[OutlookProperties2["PSETID_Log"] = 6] = "PSETID_Log";
    OutlookProperties2[OutlookProperties2["PR_RTF_COMPRESSED"] = 4105] = "PR_RTF_COMPRESSED";
    OutlookProperties2[OutlookProperties2["PR_NON_RECEIPT_NOTIFICATION_REQUESTED"] = 3078] = "PR_NON_RECEIPT_NOTIFICATION_REQUESTED";
    OutlookProperties2[OutlookProperties2["PR_ORIGINATOR_NON_DELIVERY_REPORT_REQUESTED"] = 3080] = "PR_ORIGINATOR_NON_DELIVERY_REPORT_REQUESTED";
    OutlookProperties2[OutlookProperties2["PR_RECIPIENT_TYPE"] = 3093] = "PR_RECIPIENT_TYPE";
    OutlookProperties2[OutlookProperties2["PR_MESSAGE_CODEPAGE"] = 16381] = "PR_MESSAGE_CODEPAGE";
    OutlookProperties2[OutlookProperties2["PR_INTERNET_CPID"] = 16350] = "PR_INTERNET_CPID";
    OutlookProperties2[OutlookProperties2["PR_RTF_SYNC_BODY_CRC"] = 4102] = "PR_RTF_SYNC_BODY_CRC";
    OutlookProperties2[OutlookProperties2["PR_RTF_SYNC_BODY_COUNT"] = 4103] = "PR_RTF_SYNC_BODY_COUNT";
    OutlookProperties2[OutlookProperties2["PR_RTF_SYNC_BODY_TAG"] = 4104] = "PR_RTF_SYNC_BODY_TAG";
    OutlookProperties2[OutlookProperties2["PR_RTF_SYNC_PREFIX_COUNT"] = 4112] = "PR_RTF_SYNC_PREFIX_COUNT";
    OutlookProperties2[OutlookProperties2["PR_RTF_SYNC_TRAILING_COUNT"] = 4113] = "PR_RTF_SYNC_TRAILING_COUNT";
    OutlookProperties2[OutlookProperties2["PR_BODY"] = 4096] = "PR_BODY";
    OutlookProperties2[OutlookProperties2["PR_BODY_HTML"] = 4115] = "PR_BODY_HTML";
    OutlookProperties2[OutlookProperties2["PR_IMPORTANCE"] = 23] = "PR_IMPORTANCE";
    OutlookProperties2[OutlookProperties2["PR_MESSAGE_CLASS"] = 26] = "PR_MESSAGE_CLASS";
    OutlookProperties2[OutlookProperties2["PR_SUBJECT"] = 55] = "PR_SUBJECT";
    OutlookProperties2[OutlookProperties2["PR_CLIENT_SUBMIT_TIME"] = 57] = "PR_CLIENT_SUBMIT_TIME";
    OutlookProperties2[OutlookProperties2["PR_RECEIVED_BY_NAME"] = 64] = "PR_RECEIVED_BY_NAME";
    OutlookProperties2[OutlookProperties2["PR_SENT_REPRESENTING_NAME"] = 66] = "PR_SENT_REPRESENTING_NAME";
    OutlookProperties2[OutlookProperties2["PR_SENT_REPRESENTING_ADDRTYPE"] = 100] = "PR_SENT_REPRESENTING_ADDRTYPE";
    OutlookProperties2[OutlookProperties2["PR_SENT_REPRESENTING_EMAIL_ADDRESS"] = 101] = "PR_SENT_REPRESENTING_EMAIL_ADDRESS";
    OutlookProperties2[OutlookProperties2["PR_CONVERSATION_TOPIC"] = 112] = "PR_CONVERSATION_TOPIC";
    OutlookProperties2[OutlookProperties2["PR_RECEIVED_BY_ADDRTYPE"] = 117] = "PR_RECEIVED_BY_ADDRTYPE";
    OutlookProperties2[OutlookProperties2["PR_RECEIVED_BY_EMAIL_ADDRESS"] = 118] = "PR_RECEIVED_BY_EMAIL_ADDRESS";
    OutlookProperties2[OutlookProperties2["PR_TRANSPORT_MESSAGE_HEADERS"] = 125] = "PR_TRANSPORT_MESSAGE_HEADERS";
    OutlookProperties2[OutlookProperties2["PR_MESSAGE_FLAGS"] = 3591] = "PR_MESSAGE_FLAGS";
    OutlookProperties2[OutlookProperties2["PR_ORIGINATOR_DELIVERY_REPORT_REQUESTED"] = 35] = "PR_ORIGINATOR_DELIVERY_REPORT_REQUESTED";
    OutlookProperties2[OutlookProperties2["PR_PRIORITY"] = 38] = "PR_PRIORITY";
    OutlookProperties2[OutlookProperties2["PR_READ_RECEIPT_REQUESTED"] = 41] = "PR_READ_RECEIPT_REQUESTED";
    OutlookProperties2[OutlookProperties2["PR_RECIPIENT_REASSIGNMENT_PROHIBITED"] = 43] = "PR_RECIPIENT_REASSIGNMENT_PROHIBITED";
    OutlookProperties2[OutlookProperties2["PR_SENSITIVITY"] = 54] = "PR_SENSITIVITY";
    OutlookProperties2[OutlookProperties2["PR_ORIGINAL_SENSITIVITY"] = 46] = "PR_ORIGINAL_SENSITIVITY";
    OutlookProperties2[OutlookProperties2["PR_SENT_REPRESENTING_SEARCH_KEY"] = 59] = "PR_SENT_REPRESENTING_SEARCH_KEY";
    OutlookProperties2[OutlookProperties2["PR_RCVD_REPRESENTING_NAME"] = 68] = "PR_RCVD_REPRESENTING_NAME";
    OutlookProperties2[OutlookProperties2["PR_ORIGINAL_SUBJECT"] = 73] = "PR_ORIGINAL_SUBJECT";
    OutlookProperties2[OutlookProperties2["PR_REPLY_RECIPIENT_NAMES"] = 80] = "PR_REPLY_RECIPIENT_NAMES";
    OutlookProperties2[OutlookProperties2["PR_MESSAGE_TO_ME"] = 87] = "PR_MESSAGE_TO_ME";
    OutlookProperties2[OutlookProperties2["PR_MESSAGE_CC_ME"] = 88] = "PR_MESSAGE_CC_ME";
    OutlookProperties2[OutlookProperties2["PR_MESSAGE_RECIP_ME"] = 89] = "PR_MESSAGE_RECIP_ME";
    OutlookProperties2[OutlookProperties2["PR_RESPONSE_REQUESTED"] = 99] = "PR_RESPONSE_REQUESTED";
    OutlookProperties2[OutlookProperties2["PR_ORIGINAL_DISPLAY_BCC"] = 114] = "PR_ORIGINAL_DISPLAY_BCC";
    OutlookProperties2[OutlookProperties2["PR_ORIGINAL_DISPLAY_CC"] = 115] = "PR_ORIGINAL_DISPLAY_CC";
    OutlookProperties2[OutlookProperties2["PR_ORIGINAL_DISPLAY_TO"] = 116] = "PR_ORIGINAL_DISPLAY_TO";
    OutlookProperties2[OutlookProperties2["PR_RCVD_REPRESENTING_ADDRTYPE"] = 119] = "PR_RCVD_REPRESENTING_ADDRTYPE";
    OutlookProperties2[OutlookProperties2["PR_RCVD_REPRESENTING_EMAIL_ADDRESS"] = 120] = "PR_RCVD_REPRESENTING_EMAIL_ADDRESS";
    OutlookProperties2[OutlookProperties2["PR_REPLY_REQUESTED"] = 3095] = "PR_REPLY_REQUESTED";
    OutlookProperties2[OutlookProperties2["PR_SENDER_ENTRYID"] = 3097] = "PR_SENDER_ENTRYID";
    OutlookProperties2[OutlookProperties2["PR_SENDER_NAME"] = 3098] = "PR_SENDER_NAME";
    OutlookProperties2[OutlookProperties2["PR_SENDER_ADDRTYPE"] = 3102] = "PR_SENDER_ADDRTYPE";
    OutlookProperties2[OutlookProperties2["PR_SENDER_EMAIL_ADDRESS"] = 3103] = "PR_SENDER_EMAIL_ADDRESS";
    OutlookProperties2[OutlookProperties2["PR_MESSAGE_SIZE"] = 3592] = "PR_MESSAGE_SIZE";
    OutlookProperties2[OutlookProperties2["PR_INTERNET_ARTICLE_NUMBER"] = 3619] = "PR_INTERNET_ARTICLE_NUMBER";
    OutlookProperties2[OutlookProperties2["PR_PRIMARY_SEND_ACCOUNT"] = 3624] = "PR_PRIMARY_SEND_ACCOUNT";
    OutlookProperties2[OutlookProperties2["PR_NEXT_SEND_ACCT"] = 3625] = "PR_NEXT_SEND_ACCT";
    OutlookProperties2[OutlookProperties2["PR_OBJECT_TYPE"] = 4094] = "PR_OBJECT_TYPE";
    OutlookProperties2[OutlookProperties2["PR_DELETE_AFTER_SUBMIT"] = 3585] = "PR_DELETE_AFTER_SUBMIT";
    OutlookProperties2[OutlookProperties2["PR_RESPONSIBILITY"] = 3599] = "PR_RESPONSIBILITY";
    OutlookProperties2[OutlookProperties2["PR_RTF_IN_SYNC"] = 3615] = "PR_RTF_IN_SYNC";
    OutlookProperties2[OutlookProperties2["PR_DISPLAY_BCC"] = 3586] = "PR_DISPLAY_BCC";
    OutlookProperties2[OutlookProperties2["PR_DISPLAY_CC"] = 3587] = "PR_DISPLAY_CC";
    OutlookProperties2[OutlookProperties2["PR_DISPLAY_TO"] = 3588] = "PR_DISPLAY_TO";
    OutlookProperties2[OutlookProperties2["PR_MESSAGE_DELIVERY_TIME"] = 3590] = "PR_MESSAGE_DELIVERY_TIME";
    OutlookProperties2[OutlookProperties2["PR_INTERNET_MESSAGE_ID"] = 4149] = "PR_INTERNET_MESSAGE_ID";
    OutlookProperties2[OutlookProperties2["PR_IN_REPLY_TO_ID"] = 4162] = "PR_IN_REPLY_TO_ID";
    OutlookProperties2[OutlookProperties2["PR_INTERNET_RETURN_PATH"] = 4166] = "PR_INTERNET_RETURN_PATH";
    OutlookProperties2[OutlookProperties2["PR_ICON_INDEX"] = 4224] = "PR_ICON_INDEX";
    OutlookProperties2[OutlookProperties2["PR_LAST_VERB_EXECUTED"] = 4225] = "PR_LAST_VERB_EXECUTED";
    OutlookProperties2[OutlookProperties2["PR_LAST_VERB_EXECUTION_TIME"] = 4226] = "PR_LAST_VERB_EXECUTION_TIME";
    OutlookProperties2[OutlookProperties2["PR_URL_COMP_NAME"] = 4339] = "PR_URL_COMP_NAME";
    OutlookProperties2[OutlookProperties2["PR_ATTR_HIDDEN"] = 4340] = "PR_ATTR_HIDDEN";
    OutlookProperties2[OutlookProperties2["PR_EMAIL_ADDRESS"] = 12291] = "PR_EMAIL_ADDRESS";
    OutlookProperties2[OutlookProperties2["PR_ADDRTYPE"] = 12290] = "PR_ADDRTYPE";
    OutlookProperties2[OutlookProperties2["PR_COMMENT"] = 12292] = "PR_COMMENT";
    OutlookProperties2[OutlookProperties2["PR_CREATION_TIME"] = 12295] = "PR_CREATION_TIME";
    OutlookProperties2[OutlookProperties2["PR_LAST_MODIFICATION_TIME"] = 12296] = "PR_LAST_MODIFICATION_TIME";
    OutlookProperties2[OutlookProperties2["PR_ATTACH_DATA_BIN"] = 14081] = "PR_ATTACH_DATA_BIN";
    OutlookProperties2[OutlookProperties2["PR_ATTACH_SIZE"] = 3616] = "PR_ATTACH_SIZE";
    OutlookProperties2[OutlookProperties2["PR_ATTACH_FILENAME"] = 14084] = "PR_ATTACH_FILENAME";
    OutlookProperties2[OutlookProperties2["PR_ATTACH_NUM"] = 3617] = "PR_ATTACH_NUM";
    OutlookProperties2[OutlookProperties2["PR_ATTACH_METHOD"] = 14085] = "PR_ATTACH_METHOD";
    OutlookProperties2[OutlookProperties2["PR_ATTACH_LONG_FILENAME"] = 14087] = "PR_ATTACH_LONG_FILENAME";
    OutlookProperties2[OutlookProperties2["PR_ATTACH_PATHNAME"] = 14088] = "PR_ATTACH_PATHNAME";
    OutlookProperties2[OutlookProperties2["PR_RENDERING_POSITION"] = 14091] = "PR_RENDERING_POSITION";
    OutlookProperties2[OutlookProperties2["PR_ATTACH_LONG_PATHNAME"] = 14093] = "PR_ATTACH_LONG_PATHNAME";
    OutlookProperties2[OutlookProperties2["PR_ATTACH_MIME_TAG"] = 14094] = "PR_ATTACH_MIME_TAG";
    OutlookProperties2[OutlookProperties2["PR_ATTACH_MIME_SEQUENCE"] = 14096] = "PR_ATTACH_MIME_SEQUENCE";
    OutlookProperties2[OutlookProperties2["PR_ATTACH_CONTENT_ID"] = 14098] = "PR_ATTACH_CONTENT_ID";
    OutlookProperties2[OutlookProperties2["PR_ATTACH_FLAGS"] = 14100] = "PR_ATTACH_FLAGS";
    OutlookProperties2[OutlookProperties2["PR_ACCOUNT"] = 14848] = "PR_ACCOUNT";
    OutlookProperties2[OutlookProperties2["PR_CALLBACK_TELEPHONE_NUMBER"] = 14850] = "PR_CALLBACK_TELEPHONE_NUMBER";
    OutlookProperties2[OutlookProperties2["PR_GENERATION"] = 14853] = "PR_GENERATION";
    OutlookProperties2[OutlookProperties2["PR_GIVEN_NAME"] = 14854] = "PR_GIVEN_NAME";
    OutlookProperties2[OutlookProperties2["PR_GOVERNMENT_ID_NUMBER"] = 14855] = "PR_GOVERNMENT_ID_NUMBER";
    OutlookProperties2[OutlookProperties2["PR_BUSINESS_TELEPHONE_NUMBER"] = 14856] = "PR_BUSINESS_TELEPHONE_NUMBER";
    OutlookProperties2[OutlookProperties2["PR_HOME_TELEPHONE_NUMBER"] = 14857] = "PR_HOME_TELEPHONE_NUMBER";
    OutlookProperties2[OutlookProperties2["PR_INITIALS"] = 14858] = "PR_INITIALS";
    OutlookProperties2[OutlookProperties2["PR_KEYWORD"] = 14859] = "PR_KEYWORD";
    OutlookProperties2[OutlookProperties2["PR_LANGUAGE"] = 14860] = "PR_LANGUAGE";
    OutlookProperties2[OutlookProperties2["PR_LOCATION"] = 14861] = "PR_LOCATION";
    OutlookProperties2[OutlookProperties2["PR_MHS_COMMON_NAME"] = 14863] = "PR_MHS_COMMON_NAME";
    OutlookProperties2[OutlookProperties2["PR_ORGANIZATIONAL_ID_NUMBER"] = 14864] = "PR_ORGANIZATIONAL_ID_NUMBER";
    OutlookProperties2[OutlookProperties2["PR_SURNAME"] = 14865] = "PR_SURNAME";
    OutlookProperties2[OutlookProperties2["PR_ORIGINAL_DISPLAY_NAME"] = 14867] = "PR_ORIGINAL_DISPLAY_NAME";
    OutlookProperties2[OutlookProperties2["PR_POSTAL_ADDRESS"] = 14869] = "PR_POSTAL_ADDRESS";
    OutlookProperties2[OutlookProperties2["PT_UNICODE"] = 14870] = "PT_UNICODE";
    OutlookProperties2[OutlookProperties2["PR_TITLE"] = 14871] = "PR_TITLE";
    OutlookProperties2[OutlookProperties2["PR_DEPARTMENT_NAME"] = 14872] = "PR_DEPARTMENT_NAME";
    OutlookProperties2[OutlookProperties2["PR_OFFICE_LOCATION"] = 14873] = "PR_OFFICE_LOCATION";
    OutlookProperties2[OutlookProperties2["PR_PRIMARY_TELEPHONE_NUMBER"] = 14874] = "PR_PRIMARY_TELEPHONE_NUMBER";
    OutlookProperties2[OutlookProperties2["PR_BUSINESS2_TELEPHONE_NUMBER"] = 14875] = "PR_BUSINESS2_TELEPHONE_NUMBER";
    OutlookProperties2[OutlookProperties2["PR_MOBILE_TELEPHONE_NUMBER"] = 14876] = "PR_MOBILE_TELEPHONE_NUMBER";
    OutlookProperties2[OutlookProperties2["PR_RADIO_TELEPHONE_NUMBER"] = 14877] = "PR_RADIO_TELEPHONE_NUMBER";
    OutlookProperties2[OutlookProperties2["PR_CAR_TELEPHONE_NUMBER"] = 14878] = "PR_CAR_TELEPHONE_NUMBER";
    OutlookProperties2[OutlookProperties2["PR_OTHER_TELEPHONE_NUMBER"] = 14879] = "PR_OTHER_TELEPHONE_NUMBER";
    OutlookProperties2[OutlookProperties2["PR_TRANSMITABLE_DISPLAY_NAME"] = 14880] = "PR_TRANSMITABLE_DISPLAY_NAME";
    OutlookProperties2[OutlookProperties2["PR_PAGER_TELEPHONE_NUMBER"] = 14881] = "PR_PAGER_TELEPHONE_NUMBER";
    OutlookProperties2[OutlookProperties2["PR_PRIMARY_FAX_NUMBER"] = 14883] = "PR_PRIMARY_FAX_NUMBER";
    OutlookProperties2[OutlookProperties2["PR_BUSINESS_FAX_NUMBER"] = 14884] = "PR_BUSINESS_FAX_NUMBER";
    OutlookProperties2[OutlookProperties2["PR_HOME_FAX_NUMBER"] = 14885] = "PR_HOME_FAX_NUMBER";
    OutlookProperties2[OutlookProperties2["PR_COUNTRY"] = 14886] = "PR_COUNTRY";
    OutlookProperties2[OutlookProperties2["PR_LOCALITY"] = 14887] = "PR_LOCALITY";
    OutlookProperties2[OutlookProperties2["PR_STATE_OR_PROVINCE"] = 14888] = "PR_STATE_OR_PROVINCE";
    OutlookProperties2[OutlookProperties2["PR_STREET_ADDRESS"] = 14889] = "PR_STREET_ADDRESS";
    OutlookProperties2[OutlookProperties2["PR_POSTAL_CODE"] = 14890] = "PR_POSTAL_CODE";
    OutlookProperties2[OutlookProperties2["PR_POST_OFFICE_BOX"] = 14891] = "PR_POST_OFFICE_BOX";
    OutlookProperties2[OutlookProperties2["PR_TELEX_NUMBER"] = 14892] = "PR_TELEX_NUMBER";
    OutlookProperties2[OutlookProperties2["PR_ISDN_NUMBER"] = 14893] = "PR_ISDN_NUMBER";
    OutlookProperties2[OutlookProperties2["PR_ASSISTANT_TELEPHONE_NUMBER"] = 14894] = "PR_ASSISTANT_TELEPHONE_NUMBER";
    OutlookProperties2[OutlookProperties2["PR_HOME2_TELEPHONE_NUMBER"] = 14895] = "PR_HOME2_TELEPHONE_NUMBER";
    OutlookProperties2[OutlookProperties2["PR_ASSISTANT"] = 14896] = "PR_ASSISTANT";
    OutlookProperties2[OutlookProperties2["PR_HOBBIES"] = 14915] = "PR_HOBBIES";
    OutlookProperties2[OutlookProperties2["PR_MIDDLE_NAME"] = 14916] = "PR_MIDDLE_NAME";
    OutlookProperties2[OutlookProperties2["PR_DISPLAY_NAME_PREFIX"] = 14917] = "PR_DISPLAY_NAME_PREFIX";
    OutlookProperties2[OutlookProperties2["PR_PROFESSION"] = 14918] = "PR_PROFESSION";
    OutlookProperties2[OutlookProperties2["PR_REFERRED_BY_NAME"] = 14919] = "PR_REFERRED_BY_NAME";
    OutlookProperties2[OutlookProperties2["PR_SPOUSE_NAME"] = 14920] = "PR_SPOUSE_NAME";
    OutlookProperties2[OutlookProperties2["PR_COMPUTER_NETWORK_NAME"] = 14921] = "PR_COMPUTER_NETWORK_NAME";
    OutlookProperties2[OutlookProperties2["PR_CUSTOMER_ID"] = 14922] = "PR_CUSTOMER_ID";
    OutlookProperties2[OutlookProperties2["PR_TTYTDD_PHONE_NUMBER"] = 14923] = "PR_TTYTDD_PHONE_NUMBER";
    OutlookProperties2[OutlookProperties2["PR_FTP_SITE"] = 14924] = "PR_FTP_SITE";
    OutlookProperties2[OutlookProperties2["PR_MANAGER_NAME"] = 14926] = "PR_MANAGER_NAME";
    OutlookProperties2[OutlookProperties2["PR_NICKNAME"] = 14927] = "PR_NICKNAME";
    OutlookProperties2[OutlookProperties2["PR_PERSONAL_HOME_PAGE"] = 14928] = "PR_PERSONAL_HOME_PAGE";
    OutlookProperties2[OutlookProperties2["PR_BUSINESS_HOME_PAGE"] = 14929] = "PR_BUSINESS_HOME_PAGE";
    OutlookProperties2[OutlookProperties2["PR_COMPANY_MAIN_PHONE_NUMBER"] = 14935] = "PR_COMPANY_MAIN_PHONE_NUMBER";
    OutlookProperties2[OutlookProperties2["PR_CHILDRENS_NAMES"] = 14936] = "PR_CHILDRENS_NAMES";
    OutlookProperties2[OutlookProperties2["PR_HOME_ADDRESS_CITY"] = 14937] = "PR_HOME_ADDRESS_CITY";
    OutlookProperties2[OutlookProperties2["PR_HOME_ADDRESS_COUNTRY"] = 14938] = "PR_HOME_ADDRESS_COUNTRY";
    OutlookProperties2[OutlookProperties2["PR_HOME_ADDRESS_POSTAL_CODE"] = 14939] = "PR_HOME_ADDRESS_POSTAL_CODE";
    OutlookProperties2[OutlookProperties2["PR_HOME_ADDRESS_STATE_OR_PROVINCE"] = 14940] = "PR_HOME_ADDRESS_STATE_OR_PROVINCE";
    OutlookProperties2[OutlookProperties2["PR_HOME_ADDRESS_STREET"] = 14941] = "PR_HOME_ADDRESS_STREET";
    OutlookProperties2[OutlookProperties2["PR_HOME_ADDRESS_POST_OFFICE_BOX"] = 14942] = "PR_HOME_ADDRESS_POST_OFFICE_BOX";
    OutlookProperties2[OutlookProperties2["PR_OTHER_ADDRESS_CITY"] = 14943] = "PR_OTHER_ADDRESS_CITY";
    OutlookProperties2[OutlookProperties2["PR_OTHER_ADDRESS_COUNTRY"] = 14944] = "PR_OTHER_ADDRESS_COUNTRY";
    OutlookProperties2[OutlookProperties2["PR_OTHER_ADDRESS_POSTAL_CODE"] = 14945] = "PR_OTHER_ADDRESS_POSTAL_CODE";
    OutlookProperties2[OutlookProperties2["PR_OTHER_ADDRESS_STATE_OR_PROVINCE"] = 14946] = "PR_OTHER_ADDRESS_STATE_OR_PROVINCE";
    OutlookProperties2[OutlookProperties2["PR_OTHER_ADDRESS_STREET"] = 14947] = "PR_OTHER_ADDRESS_STREET";
    OutlookProperties2[OutlookProperties2["PR_OTHER_ADDRESS_POST_OFFICE_BOX"] = 14948] = "PR_OTHER_ADDRESS_POST_OFFICE_BOX";
    OutlookProperties2[OutlookProperties2["PR_FOLDER_TYPE"] = 13825] = "PR_FOLDER_TYPE";
    OutlookProperties2[OutlookProperties2["PR_CONTENT_COUNT"] = 13826] = "PR_CONTENT_COUNT";
    OutlookProperties2[OutlookProperties2["PR_CONTENT_UNREAD"] = 13827] = "PR_CONTENT_UNREAD";
    OutlookProperties2[OutlookProperties2["PR_SUBFOLDERS"] = 13834] = "PR_SUBFOLDERS";
    OutlookProperties2[OutlookProperties2["PR_CONTAINER_CLASS"] = 13843] = "PR_CONTAINER_CLASS";
    OutlookProperties2[OutlookProperties2["PR_CONTAINER_FLAGS"] = 13824] = "PR_CONTAINER_FLAGS";
    OutlookProperties2[OutlookProperties2["PR_DISPLAY_NAME"] = 12289] = "PR_DISPLAY_NAME";
    OutlookProperties2[OutlookProperties2["PR_RECIPIENT_FLAGS"] = 24573] = "PR_RECIPIENT_FLAGS";
    OutlookProperties2[OutlookProperties2["PR_SMTP_ADDRESS"] = 14846] = "PR_SMTP_ADDRESS";
    OutlookProperties2[OutlookProperties2["PidTagRecipientOrder"] = 24543] = "PidTagRecipientOrder";
    OutlookProperties2[OutlookProperties2["PidTagConversationId"] = 12307] = "PidTagConversationId";
    OutlookProperties2[OutlookProperties2["PidTagConversationIndexTracking"] = 12310] = "PidTagConversationIndexTracking";
    OutlookProperties2[OutlookProperties2["PidLidLogType"] = 34560] = "PidLidLogType";
    OutlookProperties2[OutlookProperties2["PidLidTaskStartDate"] = 33028] = "PidLidTaskStartDate";
    OutlookProperties2[OutlookProperties2["PidLidTaskDueDate"] = 33029] = "PidLidTaskDueDate";
    OutlookProperties2[OutlookProperties2["PidLidReminderSet"] = 34051] = "PidLidReminderSet";
    OutlookProperties2[OutlookProperties2["PidLidReminderDelta"] = 34049] = "PidLidReminderDelta";
    OutlookProperties2[OutlookProperties2["PidLidLogStart"] = 34566] = "PidLidLogStart";
    OutlookProperties2[OutlookProperties2["PidLidLogDuration"] = 34567] = "PidLidLogDuration";
    OutlookProperties2[OutlookProperties2["PidLidLogEnd"] = 34568] = "PidLidLogEnd";
    OutlookProperties2[OutlookProperties2["PidLidLogFlags"] = 34572] = "PidLidLogFlags";
    OutlookProperties2[OutlookProperties2["PidLidLogDocumentPrinted"] = 34574] = "PidLidLogDocumentPrinted";
    OutlookProperties2[OutlookProperties2["PidLidLogDocumentSaved"] = 34575] = "PidLidLogDocumentSaved";
    OutlookProperties2[OutlookProperties2["PidLidLogDocumentRouted"] = 34576] = "PidLidLogDocumentRouted";
    OutlookProperties2[OutlookProperties2["PidLidLogDocumentPosted"] = 34577] = "PidLidLogDocumentPosted";
    OutlookProperties2[OutlookProperties2["PidLidLogTypeDesc"] = 34578] = "PidLidLogTypeDesc";
    OutlookProperties2[OutlookProperties2["PidLidSendMeetingAsIcal"] = 33280] = "PidLidSendMeetingAsIcal";
    OutlookProperties2[OutlookProperties2["PidLidBusyStatus"] = 33285] = "PidLidBusyStatus";
    OutlookProperties2[OutlookProperties2["PidLidLocation"] = 33288] = "PidLidLocation";
    OutlookProperties2[OutlookProperties2["PidLidAppointmentStartWhole"] = 33293] = "PidLidAppointmentStartWhole";
    OutlookProperties2[OutlookProperties2["PidLidAppointmentEndWhole"] = 33294] = "PidLidAppointmentEndWhole";
    OutlookProperties2[OutlookProperties2["PidLidAppointmentDuration"] = 33299] = "PidLidAppointmentDuration";
    OutlookProperties2[OutlookProperties2["PidLidAppointmentColor"] = 33300] = "PidLidAppointmentColor";
    OutlookProperties2[OutlookProperties2["PidLidAppointmentSubType"] = 33301] = "PidLidAppointmentSubType";
    OutlookProperties2[OutlookProperties2["PidLidAppointmentStateFlags"] = 33303] = "PidLidAppointmentStateFlags";
    OutlookProperties2[OutlookProperties2["PidLidResponseStatus"] = 33304] = "PidLidResponseStatus";
    OutlookProperties2[OutlookProperties2["PidLidRecurring"] = 33315] = "PidLidRecurring";
    OutlookProperties2[OutlookProperties2["PidLidExceptionReplaceTime"] = 33320] = "PidLidExceptionReplaceTime";
    OutlookProperties2[OutlookProperties2["PidLidRecurrenceType"] = 33329] = "PidLidRecurrenceType";
    OutlookProperties2[OutlookProperties2["PidLidRecurrencePattern"] = 33330] = "PidLidRecurrencePattern";
    OutlookProperties2[OutlookProperties2["PidLidAppointmentRecur"] = 33302] = "PidLidAppointmentRecur";
    OutlookProperties2[OutlookProperties2["PidLidTimeZoneStruct"] = 33331] = "PidLidTimeZoneStruct";
    OutlookProperties2[OutlookProperties2["PidLidAllAttendeesString"] = 33336] = "PidLidAllAttendeesString";
    OutlookProperties2[OutlookProperties2["PidLidToAttendeesString"] = 33339] = "PidLidToAttendeesString";
    OutlookProperties2[OutlookProperties2["PidLidCcAttendeesString"] = 33340] = "PidLidCcAttendeesString";
    OutlookProperties2[OutlookProperties2["PidLidAppointmentSequence"] = 33281] = "PidLidAppointmentSequence";
    OutlookProperties2[OutlookProperties2["PidLidConferencingCheck"] = 33344] = "PidLidConferencingCheck";
    OutlookProperties2[OutlookProperties2["PidLidConferencingType"] = 33345] = "PidLidConferencingType";
    OutlookProperties2[OutlookProperties2["PidLidDirectory"] = 33346] = "PidLidDirectory";
    OutlookProperties2[OutlookProperties2["PidLidOrganizerAlias"] = 33347] = "PidLidOrganizerAlias";
    OutlookProperties2[OutlookProperties2["PidLidNetShowUrl"] = 33352] = "PidLidNetShowUrl";
    OutlookProperties2[OutlookProperties2["PidLidCollaborateDoc"] = 33351] = "PidLidCollaborateDoc";
    OutlookProperties2[OutlookProperties2["PidLidAttendeeCriticalChange"] = 1] = "PidLidAttendeeCriticalChange";
    OutlookProperties2[OutlookProperties2["PidLidAppointmentCounterProposal"] = 33367] = "PidLidAppointmentCounterProposal";
    OutlookProperties2[OutlookProperties2["PidLidIsSilent"] = 4] = "PidLidIsSilent";
    OutlookProperties2[OutlookProperties2["PidLidRequiredAttendees"] = 6] = "PidLidRequiredAttendees";
    OutlookProperties2[OutlookProperties2["PidTagMessageLocaleId"] = 16369] = "PidTagMessageLocaleId";
    OutlookProperties2[OutlookProperties2["PidLidFileUnder"] = 32773] = "PidLidFileUnder";
    OutlookProperties2[OutlookProperties2["PidLidHomeAddress"] = 32794] = "PidLidHomeAddress";
    OutlookProperties2[OutlookProperties2["PidLidWorkAddress"] = 32795] = "PidLidWorkAddress";
    OutlookProperties2[OutlookProperties2["PidLidOtherAddress"] = 32796] = "PidLidOtherAddress";
    OutlookProperties2[OutlookProperties2["PidLidPostalAddressId"] = 32802] = "PidLidPostalAddressId";
    OutlookProperties2[OutlookProperties2["PidLidHtml"] = 32811] = "PidLidHtml";
    OutlookProperties2[OutlookProperties2["PidLidWorkAddressStreet"] = 32837] = "PidLidWorkAddressStreet";
    OutlookProperties2[OutlookProperties2["PidLidWorkAddressCity"] = 32838] = "PidLidWorkAddressCity";
    OutlookProperties2[OutlookProperties2["PidLidWorkAddressState"] = 32839] = "PidLidWorkAddressState";
    OutlookProperties2[OutlookProperties2["PidLidWorkAddressPostalCode"] = 32840] = "PidLidWorkAddressPostalCode";
    OutlookProperties2[OutlookProperties2["PidLidWorkAddressCountry"] = 32841] = "PidLidWorkAddressCountry";
    OutlookProperties2[OutlookProperties2["PidLidWorkAddressPostOfficeBox"] = 32842] = "PidLidWorkAddressPostOfficeBox";
    OutlookProperties2[OutlookProperties2["PidLidInstantMessagingAddress"] = 32866] = "PidLidInstantMessagingAddress";
    OutlookProperties2[OutlookProperties2["PidLidEmail1DisplayName"] = 32896] = "PidLidEmail1DisplayName";
    OutlookProperties2[OutlookProperties2["PidLidEmail1AddressType"] = 32898] = "PidLidEmail1AddressType";
    OutlookProperties2[OutlookProperties2["PidLidEmail1EmailAddress"] = 32899] = "PidLidEmail1EmailAddress";
    OutlookProperties2[OutlookProperties2["PidLidEmail1OriginalDisplayName"] = 32900] = "PidLidEmail1OriginalDisplayName";
    OutlookProperties2[OutlookProperties2["PidLidEmail2DisplayName"] = 32912] = "PidLidEmail2DisplayName";
    OutlookProperties2[OutlookProperties2["PidLidEmail2AddressType"] = 32914] = "PidLidEmail2AddressType";
    OutlookProperties2[OutlookProperties2["PidLidEmail2EmailAddress"] = 32915] = "PidLidEmail2EmailAddress";
    OutlookProperties2[OutlookProperties2["PidLidEmail2OriginalDisplayName"] = 32916] = "PidLidEmail2OriginalDisplayName";
    OutlookProperties2[OutlookProperties2["PidLidEmail3DisplayName"] = 32928] = "PidLidEmail3DisplayName";
    OutlookProperties2[OutlookProperties2["PidLidEmail3AddressType"] = 32930] = "PidLidEmail3AddressType";
    OutlookProperties2[OutlookProperties2["PidLidEmail3EmailAddress"] = 32931] = "PidLidEmail3EmailAddress";
    OutlookProperties2[OutlookProperties2["PidLidEmail3OriginalDisplayName"] = 32932] = "PidLidEmail3OriginalDisplayName";
    OutlookProperties2[OutlookProperties2["PidLidFax1AddressType"] = 32946] = "PidLidFax1AddressType";
    OutlookProperties2[OutlookProperties2["PidLidFax1EmailAddress"] = 32947] = "PidLidFax1EmailAddress";
    OutlookProperties2[OutlookProperties2["PidLidFax1OriginalDisplayName"] = 32948] = "PidLidFax1OriginalDisplayName";
    OutlookProperties2[OutlookProperties2["PidLidFax2AddressType"] = 32962] = "PidLidFax2AddressType";
    OutlookProperties2[OutlookProperties2["PidLidFax2EmailAddress"] = 32963] = "PidLidFax2EmailAddress";
    OutlookProperties2[OutlookProperties2["PidLidFax2OriginalDisplayName"] = 32964] = "PidLidFax2OriginalDisplayName";
    OutlookProperties2[OutlookProperties2["PidLidFax3AddressType"] = 32978] = "PidLidFax3AddressType";
    OutlookProperties2[OutlookProperties2["PidLidFax3EmailAddress"] = 32979] = "PidLidFax3EmailAddress";
    OutlookProperties2[OutlookProperties2["PidLidFax3OriginalDisplayName"] = 32980] = "PidLidFax3OriginalDisplayName";
    OutlookProperties2[OutlookProperties2["PidLidFreeBusyLocation"] = 32984] = "PidLidFreeBusyLocation";
    OutlookProperties2[OutlookProperties2["PidTagBirthday"] = 14914] = "PidTagBirthday";
    OutlookProperties2[OutlookProperties2["PidTagWeddingAnniversary"] = 14913] = "PidTagWeddingAnniversary";
    OutlookProperties2[OutlookProperties2["PidLidPercentComplete"] = 33026] = "PidLidPercentComplete";
    OutlookProperties2[OutlookProperties2["PidLidTaskStatus"] = 33025] = "PidLidTaskStatus";
    OutlookProperties2[OutlookProperties2["PidLidTaskDeadOccurrence"] = 33033] = "PidLidTaskDeadOccurrence";
    OutlookProperties2[OutlookProperties2["PidLidTaskDateCompleted"] = 33039] = "PidLidTaskDateCompleted";
    OutlookProperties2[OutlookProperties2["PidLidTaskActualEffort"] = 33040] = "PidLidTaskActualEffort";
    OutlookProperties2[OutlookProperties2["PidLidTaskEstimatedEffort"] = 33041] = "PidLidTaskEstimatedEffort";
    OutlookProperties2[OutlookProperties2["PidLidTaskVersion"] = 33042] = "PidLidTaskVersion";
    OutlookProperties2[OutlookProperties2["PidLidTaskRecurrence"] = 33046] = "PidLidTaskRecurrence";
    OutlookProperties2[OutlookProperties2["PidLidTaskComplete"] = 33052] = "PidLidTaskComplete";
    OutlookProperties2[OutlookProperties2["PidLidTaskOwner"] = 33055] = "PidLidTaskOwner";
    OutlookProperties2[OutlookProperties2["PidLidTaskAssigner"] = 33057] = "PidLidTaskAssigner";
    OutlookProperties2[OutlookProperties2["PidLidTaskLastUser"] = 33058] = "PidLidTaskLastUser";
    OutlookProperties2[OutlookProperties2["PidLidTaskOrdinal"] = 33059] = "PidLidTaskOrdinal";
    OutlookProperties2[OutlookProperties2["PidLidTaskFRecurring"] = 33062] = "PidLidTaskFRecurring";
    OutlookProperties2[OutlookProperties2["PidLidTaskOwnership"] = 33065] = "PidLidTaskOwnership";
    OutlookProperties2[OutlookProperties2["PidLidTaskAcceptanceState"] = 33066] = "PidLidTaskAcceptanceState";
    OutlookProperties2[OutlookProperties2["PidLidYomiLastName"] = 32813] = "PidLidYomiLastName";
    OutlookProperties2[OutlookProperties2["PidLidYomiFirstName"] = 32812] = "PidLidYomiFirstName";
    OutlookProperties2[OutlookProperties2["PidLidYomiCompanyName"] = 32814] = "PidLidYomiCompanyName";
  })(OutlookProperties || (OutlookProperties = {}));

  // node_modules/@hiraokahypertools/pst-extractor/dist/PSTObject.class.js
  var PSTObject = class {
    /**
     * Creates an instance of PSTObject, the root class of most PST Items.
     * @internal
     */
    constructor(rootProvider, node, subNode, propertyFinder) {
      if (!propertyFinder) {
        console.trace("propertyFinder not defined");
      }
      this._rootProvider = rootProvider;
      this._node = node;
      this._subNode = subNode;
      this._propertyFinder = propertyFinder;
    }
    /**
     * Get the node type for the descriptor id.
     * @param {number} [descriptorIdentifier]
     * @returns {number}
     */
    getNodeType(descriptorIdentifier) {
      if (descriptorIdentifier) {
        return descriptorIdentifier & 31;
      } else if (this._node.nodeId) {
        return this._node.nodeId & 31;
      } else {
        return -1;
      }
    }
    /**
     * @protected
     * @param { number } identifier
     * @param { number } [defaultValue]
     * @returns { number }
     */
    getIntItem(identifier, defaultValue) {
      if (!defaultValue) {
        defaultValue = 0;
      }
      const property = this._propertyFinder.findByKey(identifier);
      if (property !== void 0) {
        const { value } = property;
        if (typeof value === "number") {
          return value;
        }
      }
      return defaultValue;
    }
    /**
     * Get a boolean.
     * @protected
     * @param {number} identifier
     * @param {boolean} [defaultValue]
     * @returns {boolean}
     */
    getBooleanItem(identifier, defaultValue) {
      if (defaultValue === void 0) {
        defaultValue = false;
      }
      const property = this._propertyFinder.findByKey(identifier);
      if (property !== void 0) {
        const { value } = property;
        if (typeof value === "boolean") {
          return value;
        }
      }
      return defaultValue;
    }
    /**
     * Get a double.
     * @protected
     * @param {number} identifier
     * @param {number} [defaultValue]
     * @returns {number}
     */
    getDoubleItem(identifier, defaultValue) {
      if (defaultValue === void 0) {
        defaultValue = 0;
      }
      const property = this._propertyFinder.findByKey(identifier);
      if (property !== void 0) {
        const { value } = property;
        if (typeof value === "number") {
          return value;
        }
      }
      return defaultValue;
    }
    /**
     * Get a long.
     * @protected
     * @param {number} identifier
     * @param {long} [defaultValue]
     * @returns {long}
     */
    getLongItem(identifier, defaultValue) {
      if (defaultValue === void 0) {
        defaultValue = long_default.ZERO;
      }
      const property = this._propertyFinder.findByKey(identifier);
      if (property !== void 0) {
        const { value } = property;
        if (value instanceof long_default) {
          return value;
        } else if (typeof value === "number") {
          return new long_default(value);
        }
      }
      return defaultValue;
    }
    /**
     * Get a string.
     * @protected
     * @param {number} identifier
     * @param {number} [stringType]
     * @param {string} [codepage]
     * @returns {string}
     */
    getStringItem(identifier, stringType, codepage) {
      const property = this._propertyFinder.findByKey(identifier);
      if (property !== void 0) {
        const { value } = property;
        if (typeof value === "string") {
          return value;
        }
      }
      return "";
    }
    /**
     * Get a date.
     * @param {number} identifier
     * @returns {Date}
     */
    getDateItem(identifier) {
      const property = this._propertyFinder.findByKey(identifier);
      if (property !== void 0) {
        const { value } = property;
        if (value instanceof Date) {
          return value;
        }
      }
      return null;
    }
    /**
     * Get a blob.
     * @protected
     */
    getBinaryItem(identifier) {
      const property = this._propertyFinder.findByKey(identifier);
      if (property !== void 0) {
        const { value } = property;
        if (value instanceof ArrayBuffer) {
          return new Uint8Array(value);
        }
      }
      return null;
    }
    /**
     * Get the display name of this object.
     * https://msdn.microsoft.com/en-us/library/office/cc842383.aspx
     * @readonly
     * @type {string}
     */
    get displayName() {
      return this.getStringItem(OutlookProperties.PR_DISPLAY_NAME);
    }
    /**
     * Try to get specified property from PropertyContext.
     *
     * @param key `0x3001` is `PR_DISPLAY_NAME` for example
     * @returns The found one will be returned. Otherwise `undefined` is returned.
     */
    getProperty(key) {
      return this._propertyFinder.findByKey(key);
    }
    /**
     * Get all properties.
     *
     * @returns All properties.
     */
    getAllProperties() {
      return this._propertyFinder.all();
    }
    /**
     * Get the primary node ID.
     */
    get primaryNodeId() {
      return this._node.nodeId;
    }
    /**
     * JSON the object.
     * @returns {string}
     */
    toJSON() {
      return this;
    }
  };

  // node_modules/@hiraokahypertools/pst-extractor/dist/LZFu.class.js
  var LZFu = class _LZFu {
    /**
     * Decompress the buffer of RTF content using LZ
     */
    static decode(data) {
      const uncompressedSize = PSTUtil.convertLittleEndianBytesToLong(data, 4, 8).toNumber();
      const compressionSig = PSTUtil.convertLittleEndianBytesToLong(data, 8, 12).toNumber();
      const compressedCRC = PSTUtil.convertLittleEndianBytesToLong(data, 12, 16).toNumber();
      if (compressionSig == 1967544908) {
        const output = new Uint8Array(uncompressedSize);
        let outputPosition = 0;
        const lzBuffer = new Uint8Array(4096);
        try {
          const bytes = PSTUtil.encodeUtf8String(_LZFu.LZFU_HEADER);
          PSTUtil.arraycopy(bytes, 0, lzBuffer, 0, _LZFu.LZFU_HEADER.length);
        } catch (err2) {
          console.error("LZFu::decode cant preload buffer\n" + err2);
          throw err2;
        }
        let bufferPosition = _LZFu.LZFU_HEADER.length;
        let currentDataPosition = 16;
        while (currentDataPosition < data.length - 2 && outputPosition < output.length) {
          let flags = data[currentDataPosition++] & 255;
          for (let x = 0; x < 8 && outputPosition < output.length; x++) {
            const isRef = (flags & 1) == 1;
            flags >>= 1;
            if (isRef) {
              const refOffsetOrig = data[currentDataPosition++] & 255;
              const refSizeOrig = data[currentDataPosition++] & 255;
              const refOffset = refOffsetOrig << 4 | refSizeOrig >>> 4;
              const refSize = (refSizeOrig & 15) + 2;
              try {
                let index = refOffset;
                for (let y = 0; y < refSize && outputPosition < output.length; y++) {
                  output[outputPosition++] = lzBuffer[index];
                  lzBuffer[bufferPosition] = lzBuffer[index];
                  bufferPosition++;
                  bufferPosition %= 4096;
                  ++index;
                  index %= 4096;
                }
              } catch (err2) {
                console.error("LZFu::decode copy the data from the buffer\n" + err2);
                throw err2;
              }
            } else {
              lzBuffer[bufferPosition] = data[currentDataPosition];
              bufferPosition++;
              bufferPosition %= 4096;
              output[outputPosition++] = data[currentDataPosition++];
            }
          }
        }
        if (outputPosition != uncompressedSize) {
          throw new Error("LZFu::constructor decode Error decompressing RTF");
        }
        return output;
      } else if (compressionSig == 1095517517) {
        const output = new Uint8Array(data.length - 16);
        PSTUtil.arraycopy(data, 16, output, 0, data.length - 16);
        return output;
      }
      return new Uint8Array(0);
    }
  };
  LZFu.LZFU_HEADER = "{\\rtf1\\ansi\\mac\\deff0\\deftab720{\\fonttbl;}{\\f0\\fnil \\froman \\fswiss \\fmodern \\fscript \\fdecor MS Sans SerifSymbolArialTimes New RomanCourier{\\colortbl\\red0\\green0\\blue0\n\r\\par \\pard\\plain\\f0\\fs20\\b\\i\\u\\tab\\tx";

  // node_modules/@hiraokahypertools/pst-extractor/dist/PropertyTypeObject.js
  var PropertyTypeObject = class {
    constructor(subNodeId, size) {
      this._subNodeId = subNodeId;
      this._size = size;
    }
    get subNodeId() {
      return this._subNodeId;
    }
    get size() {
      return this._size;
    }
  };

  // node_modules/@hiraokahypertools/pst-extractor/dist/PSTAttachment.class.js
  var PSTAttachment = class _PSTAttachment extends PSTObject {
    /**
     * Creates an instance of PSTAttachment.
     * @internal
     * @param {PSTFile} rootProvider
     * @param {Map<number, PSTDescriptorItem>} localDescriptorItems
     */
    constructor(rootProvider, node, subNode, propertyFinder) {
      super(rootProvider, node, subNode, propertyFinder);
    }
    /**
     * The PR_ATTACH_SIZE property contains the sum, in bytes, of the sizes of all properties on an attachment.
     * https://msdn.microsoft.com/en-us/library/gg156074(v=winembedded.70).aspx
     * @readonly
     * @type {number}
     */
    get size() {
      return this.getIntItem(OutlookProperties.PR_ATTACH_SIZE);
    }
    /**
     * Contains the creation date and time of a message.
     * https://msdn.microsoft.com/en-us/library/office/cc765677.aspx
     * @readonly
     * @type {Date}
     */
    get creationTime() {
      return this.getDateItem(OutlookProperties.PR_CREATION_TIME);
    }
    /**
     * Contains the date and time when the object or subobject was last modified.
     * https://msdn.microsoft.com/en-us/library/office/cc815689.aspx
     * @readonly
     * @type {Date}
     */
    get modificationTime() {
      return this.getDateItem(OutlookProperties.PR_LAST_MODIFICATION_TIME);
    }
    /**
     * Get an embedded message.
     * @readonly
     * @type {PSTMessage}
     */
    async getEmbeddedPSTMessage() {
      const attachMethod = this._propertyFinder.findByKey(14085)?.value;
      try {
        if (typeof attachMethod === "number" && attachMethod == _PSTAttachment.ATTACHMENT_METHOD_EMBEDDED) {
          const attachDataBinary = this._propertyFinder.findByKey(14081)?.value;
          if (false) {
          } else if (attachDataBinary instanceof ArrayBuffer) {
            throw new Error("Currently getEmbeddedPSTMessage and ATTACHMENT_METHOD_EMBEDDED need attachDataBinary to be PT_OBJECT");
          } else if (attachDataBinary instanceof PropertyTypeObject) {
            const { subNodeId } = attachDataBinary;
            const subNode = await this._subNode.getChildBy(subNodeId);
            if (subNode === void 0) {
              throw new Error(`childNodeId=0x${subNodeId.toString(16)} of ${this._subNode} not found`);
            }
            return await this._rootProvider.getItemOf(this._node, subNode);
          }
        }
      } catch (err2) {
        console.error("PSTAttachment::embeddedPSTMessage createAppropriatePSTMessageObject failed\n" + err2);
        throw err2;
      }
      return null;
    }
    /**
     * Get attachment content as binary data
     */
    get fileData() {
      const attachmentDataObject = this._propertyFinder.findByKey(OutlookProperties.PR_ATTACH_DATA_BIN);
      if (attachmentDataObject !== void 0) {
        const { value } = attachmentDataObject;
        if (value instanceof ArrayBuffer) {
          return value;
        }
      }
      return void 0;
    }
    /**
     * Size of the attachment file itself.
     * https://msdn.microsoft.com/en-us/library/gg154634(v=winembedded.70).aspx
     * @readonly
     * @type {number}
     */
    get filesize() {
      const attachmentDataObject = this._propertyFinder.findByKey(OutlookProperties.PR_ATTACH_DATA_BIN);
      if (attachmentDataObject !== void 0) {
        const { value } = attachmentDataObject;
        if (value instanceof ArrayBuffer) {
          return value.byteLength;
        } else if (value instanceof PropertyTypeObject) {
          return value.size;
        }
      }
      return 0;
    }
    /**
     * Contains an attachment's base file name and extension, excluding path.
     * https://msdn.microsoft.com/en-us/library/office/cc842517.aspx
     * @readonly
     * @type {string}
     */
    get filename() {
      return this.getStringItem(OutlookProperties.PR_ATTACH_FILENAME);
    }
    /**
     * Contains a MAPI-defined constant representing the way the contents of an attachment can be accessed.
     * https://msdn.microsoft.com/en-us/library/office/cc815439.aspx
     *
     * - {@link PSTAttachment.ATTACHMENT_METHOD_BY_VALUE} (1)
     * - {@link PSTAttachment.ATTACHMENT_METHOD_BY_REFERENCE} (2)
     * - {@link PSTAttachment.ATTACHMENT_METHOD_BY_REFERENCE_RESOLVE} (3)
     * - {@link PSTAttachment.ATTACHMENT_METHOD_BY_REFERENCE_ONLY} (4)
     * - {@link PSTAttachment.ATTACHMENT_METHOD_EMBEDDED} (5)
     * - {@link PSTAttachment.ATTACHMENT_METHOD_OLE} (6)
     *
     * @readonly
     * @type {number}
     */
    get attachMethod() {
      return this.getIntItem(OutlookProperties.PR_ATTACH_METHOD);
    }
    /**
     * Contains a number that uniquely identifies the attachment within its parent message.
     * https://msdn.microsoft.com/en-us/library/office/cc841969.aspx
     * @readonly
     * @type {number}
     */
    get attachNum() {
      return this.getIntItem(OutlookProperties.PR_ATTACH_NUM);
    }
    /**
     * Contains an attachment's long filename and extension, excluding path.
     * https://msdn.microsoft.com/en-us/library/office/cc842157.aspx
     * @readonly
     * @type {string}
     */
    get longFilename() {
      return this.getStringItem(OutlookProperties.PR_ATTACH_LONG_FILENAME);
    }
    /**
     * Contains an attachment's fully-qualified path and filename.
     * https://msdn.microsoft.com/en-us/library/office/cc839889.aspx
     * @readonly
     * @type {string}
     */
    get pathname() {
      return this.getStringItem(OutlookProperties.PR_ATTACH_PATHNAME);
    }
    /**
     * Contains an offset, in characters, to use in rendering an attachment within the main message text.
     * https://msdn.microsoft.com/en-us/library/office/cc842381.aspx
     * @readonly
     * @type {number}
     */
    get renderingPosition() {
      return this.getIntItem(OutlookProperties.PR_RENDERING_POSITION);
    }
    /**
     * Contains an attachment's fully-qualified long path and filename.
     * https://msdn.microsoft.com/en-us/library/office/cc815443.aspx
     * @readonly
     * @type {string}
     */
    get longPathname() {
      return this.getStringItem(OutlookProperties.PR_ATTACH_LONG_PATHNAME);
    }
    /**
     * Contains formatting information about a Multipurpose Internet Mail Extensions (MIME) attachment.
     * https://msdn.microsoft.com/en-us/library/office/cc842516.aspx
     * @readonly
     * @type {string}
     */
    get mimeTag() {
      return this.getStringItem(OutlookProperties.PR_ATTACH_MIME_TAG);
    }
    /**
     * Contains the MIME sequence number of a MIME message attachment.
     * https://msdn.microsoft.com/en-us/library/office/cc963256.aspx
     * @readonly
     * @type {number}
     */
    get mimeSequence() {
      return this.getIntItem(OutlookProperties.PR_ATTACH_MIME_SEQUENCE);
    }
    /**
     * Contains the content identification header of a Multipurpose Internet Mail Extensions (MIME) message attachment.
     * https://msdn.microsoft.com/en-us/library/office/cc765868.aspx
     * @readonly
     * @type {string}
     */
    get contentId() {
      return this.getStringItem(OutlookProperties.PR_ATTACH_CONTENT_ID);
    }
    /**
     * Indicates that this attachment is not available to HTML rendering applications and should be ignored in Multipurpose Internet Mail Extensions (MIME) processing.
     * https://msdn.microsoft.com/en-us/library/office/cc765876.aspx
     * @readonly
     * @type {boolean}
     */
    get isAttachmentInvisibleInHtml() {
      const actionFlag = this.getIntItem(OutlookProperties.PR_ATTACH_FLAGS);
      return (actionFlag & 1) > 0;
    }
    /**
     * Indicates that this attachment is not available to applications rendering in Rich Text Format (RTF) and should be ignored by MAPI.
     * https://msdn.microsoft.com/en-us/library/office/cc765876.aspx
     * @readonly
     * @type {boolean}
     */
    get isAttachmentInvisibleInRTF() {
      const actionFlag = this.getIntItem(OutlookProperties.PR_ATTACH_FLAGS);
      return (actionFlag & 2) > 0;
    }
    /**
     * JSON stringify the object properties.
     * @returns {string}
     */
    toJSON() {
      const clone = Object.assign({
        size: this.size,
        creationTime: this.creationTime,
        modificationTime: this.modificationTime,
        filename: this.filename,
        attachMethod: this.attachMethod,
        attachNum: this.attachNum,
        longFilename: this.longFilename,
        pathname: this.pathname,
        renderingPosition: this.renderingPosition,
        longPathname: this.longPathname,
        mimeTag: this.mimeTag,
        mimeSequence: this.mimeSequence,
        contentId: this.contentId,
        isAttachmentInvisibleInHtml: this.isAttachmentInvisibleInHtml,
        isAttachmentInvisibleInRTF: this.isAttachmentInvisibleInRTF,
        primaryNodeId: this.primaryNodeId
      }, this);
      return clone;
    }
  };
  PSTAttachment.ATTACHMENT_METHOD_NONE = 0;
  PSTAttachment.ATTACHMENT_METHOD_BY_VALUE = 1;
  PSTAttachment.ATTACHMENT_METHOD_BY_REFERENCE = 2;
  PSTAttachment.ATTACHMENT_METHOD_BY_REFERENCE_RESOLVE = 3;
  PSTAttachment.ATTACHMENT_METHOD_BY_REFERENCE_ONLY = 4;
  PSTAttachment.ATTACHMENT_METHOD_EMBEDDED = 5;
  PSTAttachment.ATTACHMENT_METHOD_OLE = 6;

  // node_modules/@hiraokahypertools/pst-extractor/dist/PSTRecipient.class.js
  var PSTRecipient = class extends PSTObject {
    /**
     * Creates an instance of PSTRecipient.
     * @internal
     * @param {Map<number, PSTTableItem>} recipientDetails
     */
    constructor(rootProvider, node, subNode, propertyFinder) {
      super(rootProvider, node, subNode, propertyFinder);
    }
    /**
     * Contains the recipient type for a message recipient.
     * https://msdn.microsoft.com/en-us/library/office/cc839620.aspx
     *
     * - {@link Consts.MAPI_ORIG} (0)
     * - {@link Consts.MAPI_TO} (1)
     * - {@link Consts.MAPI_CC} (2)
     * - {@link Consts.MAPI_BCC} (3)
     *
     * @readonly
     * @type {number}
     */
    get recipientType() {
      return this.getIntItem(OutlookProperties.PR_RECIPIENT_TYPE);
    }
    /**
     * Contains the messaging user's e-mail address type, such as SMTP.
     * https://msdn.microsoft.com/en-us/library/office/cc815548.aspx
     * @readonly
     * @type {string}
     */
    get addrType() {
      return this.getStringItem(OutlookProperties.PR_ADDRTYPE);
    }
    /**
     * Contains the messaging user's e-mail address.
     * https://msdn.microsoft.com/en-us/library/office/cc842372.aspx
     * @readonly
     * @type {string}
     */
    get emailAddress() {
      return this.getStringItem(OutlookProperties.PR_EMAIL_ADDRESS);
    }
    /**
     * Specifies a bit field that describes the recipient status.
     * https://msdn.microsoft.com/en-us/library/office/cc815629.aspx
     * @readonly
     * @type {number}
     */
    get recipientFlags() {
      return this.getIntItem(OutlookProperties.PR_RECIPIENT_FLAGS);
    }
    /**
     * Specifies the location of the current recipient in the recipient table.
     * https://msdn.microsoft.com/en-us/library/ee201359(v=exchg.80).aspx
     * @readonly
     * @type {number}
     */
    get recipientOrder() {
      return this.getIntItem(OutlookProperties.PidTagRecipientOrder);
    }
    /**
     * Contains the SMTP address for the address book object.
     * https://msdn.microsoft.com/en-us/library/office/cc842421.aspx
     * @readonly
     * @type {string}
     */
    get smtpAddress() {
      const addressType = this.addrType;
      if (addressType != null && addressType.toLowerCase() === "smtp") {
        const addr = this.emailAddress;
        if (addr != null && addr.length != 0) {
          return addr;
        }
      }
      return this.getStringItem(OutlookProperties.PR_SMTP_ADDRESS);
    }
    /**
     * JSON stringify the object properties.
     * @returns {string}
     */
    toJSON() {
      const clone = Object.assign({
        displayName: this.displayName,
        smtpAddress: this.smtpAddress,
        recipientType: this.recipientType,
        addrType: this.addrType,
        emailAddress: this.emailAddress,
        recipientFlags: this.recipientFlags,
        recipientOrder: this.recipientOrder
      }, this);
      return clone;
    }
  };

  // node_modules/@hiraokahypertools/pst-extractor/dist/msftUuidStringify.js
  var hex = "0123456789abcdef";
  function toHex1(value) {
    return hex[value >> 4 & 15] + hex[value & 15];
  }
  function msftUuidStringify(array, offset) {
    return "" + toHex1(array[offset + 3]) + toHex1(array[offset + 2]) + toHex1(array[offset + 1]) + toHex1(array[offset + 0]) + "-" + toHex1(array[offset + 5]) + toHex1(array[offset + 4]) + "-" + toHex1(array[offset + 7]) + toHex1(array[offset + 6]) + "-" + toHex1(array[offset + 8]) + toHex1(array[offset + 9]) + "-" + toHex1(array[offset + 10]) + toHex1(array[offset + 11]) + toHex1(array[offset + 12]) + toHex1(array[offset + 13]) + toHex1(array[offset + 14]) + toHex1(array[offset + 15]);
  }

  // node_modules/@hiraokahypertools/pst-extractor/dist/NodeMap.class.js
  var NodeMap = class {
    constructor() {
      this.nameToId = /* @__PURE__ */ new Map();
      this.idToNumericName = /* @__PURE__ */ new Map();
      this.idToStringName = /* @__PURE__ */ new Map();
    }
    /**
     * Set a node into the map.
     * @param {*} key
     * @param {number} propId
     * @param {number} [idx]
     */
    setId(key, propId, idx) {
      if (typeof key === "number" && idx !== void 0) {
        const lkey = this.transformKey(key, idx);
        this.nameToId.set(lkey.toString(), propId);
        this.idToNumericName.set(propId, lkey);
      } else if (typeof key === "string") {
        this.nameToId.set(key, propId);
        this.idToStringName.set(propId, key);
      } else {
        throw new Error("NodeMap::setId bad param type " + typeof key);
      }
    }
    /**
     * Get a node from the map.
     * @param {*} key
     * @param {number} [idx]
     * @returns {number}
     */
    getId(key, idx) {
      let id = void 0;
      if (typeof key === "number" && idx) {
        id = this.nameToId.get(this.transformKey(key, idx).toString());
      } else if (typeof key === "string") {
        id = this.nameToId.get(key);
      } else {
        throw new Error("NodeMap::getId bad param type " + typeof key);
      }
      if (!id) {
        return -1;
      }
      return id;
    }
    /**
     * Get a node from the map.
     * @param {number} propId
     * @returns {long}
     */
    getNumericName(propId) {
      const lkey = this.idToNumericName.get(propId);
      if (!lkey) {
      }
      return lkey;
    }
    transformKey(key, idx) {
      let lidx = long_default.fromNumber(idx);
      lidx = lidx.shiftLeft(32);
      lidx = lidx.or(key);
      return lidx;
    }
  };

  // node_modules/@hiraokahypertools/pst-extractor/dist/PHUtil.js
  async function getHeapFrom(node) {
    const data_array = await node.getData();
    const data_chunks = /* @__PURE__ */ new Map();
    let bClientSig = 0;
    let userRootHnid = 0;
    for (let x = 0; x < data_array.length; x++) {
      if (x === 0) {
        ({ bClientSig, userRoot: userRootHnid } = load_root_header(data_chunks, data_array[x]));
      } else {
        load_page_header(data_chunks, data_array[x], x, node.is4K);
      }
    }
    return {
      bClientSig,
      userRootHnid,
      toString() {
        return `${node}`;
      },
      getReader() {
        return {
          async getHeapBuffers(hnid) {
            if (hnid === 0) {
              return [];
            } else if (hnid & 31) {
              const childNode = await node.getChildBy(hnid);
              if (childNode === void 0) {
                throw new Error(`childNode=0x${hnid.toString(16)} of ${node} not found`);
              }
              const data_array2 = await childNode.getData();
              return data_array2;
            } else {
              const data = data_chunks.get(hnid);
              if (data === void 0) {
                throw new Error(`heap=0x${hnid.toString(16)} of ${node} not found`);
              }
              return [data];
            }
          },
          toString() {
            return `reader of ${node}`;
          }
        };
      }
    };
  }
  function load_root_header(data_chunks, data) {
    const view = new DataView(data);
    const page_map = view.getUint16(0, true);
    const sig = view.getUint8(2);
    const bClientSig = view.getUint8(3);
    const userRoot = view.getUint32(4, true);
    if (sig !== 236) {
      throw new Error("invalid HNHDR signature found");
    }
    const offsets_count = view.getUint16(page_map, true) + 1;
    for (let x = 0; x < offsets_count - 1; x++) {
      const from = view.getUint16(page_map + 4 + 2 * x, true);
      const to = view.getUint16(page_map + 4 + 2 * (x + 1), true);
      data_chunks.set(32 * (1 + x), data.slice(from, to));
    }
    return { bClientSig, userRoot };
  }
  function load_page_header(data_chunks, data, page_index, is4K) {
    const view = new DataView(data);
    const page_map = view.getUint16(0, true);
    const offsets_count = view.getUint16(page_map, true) + 1;
    for (let x = 0; x < offsets_count - 1; x++) {
      const from = view.getUint16(page_map + 4 + 2 * x, true);
      const to = view.getUint16(page_map + 4 + 2 * (x + 1), true);
      data_chunks.set(32 * (1 + x) + (is4K ? 65536 * 8 : 65536) * page_index, data.slice(from, to));
    }
  }

  // node_modules/@hiraokahypertools/pst-extractor/dist/BTHeap.js
  async function getBTHeapReaderFrom(heap, hnid) {
    const header = await heap.getHeapBuffers(hnid);
    if (header.length !== 1) {
      throw new Error(`btree heap buffer must be single`);
    }
    const headerView = new DataView(header[0]);
    const bTypeBTH = 181;
    if (headerView.getUint8(0) !== bTypeBTH) {
      throw new Error(`signature must be bTypeBTH`);
    }
    const cbKey = headerView.getUint8(1);
    const cbEnt = headerView.getUint8(2);
    const bIdxLevels = headerView.getUint8(3);
    const hidRoot = headerView.getUint32(4, true);
    const list = [];
    async function recursive(hid, level) {
      if (hid !== 0) {
        if (level === 0) {
          const recordSize = cbKey + cbEnt;
          const records = await heap.getHeapBuffers(hid);
          if (records.length !== 1) {
            throw new Error(`btree heap record must be single`);
          }
          const record = records[0];
          const numRecords = Math.floor(record.byteLength / recordSize);
          for (let x = 0; x < numRecords; x++) {
            const top = recordSize * x;
            list.push({
              key: record.slice(top, top + cbKey),
              data: record.slice(top + cbKey, top + recordSize)
            });
          }
        } else {
          const recordSize = cbKey + 4;
          const records = await heap.getHeapBuffers(hid);
          if (records.length !== 1) {
            throw new Error(`btree intermediate record must be single`);
          }
          const record = records[0];
          const recordView = new DataView(record);
          const numRecords = Math.floor(record.byteLength / recordSize);
          for (let x = 0; x < numRecords; x++) {
            const top = recordSize * x;
            const hidInner = recordView.getUint32(top + cbKey, true);
            await recursive(hidInner, level - 1);
          }
        }
      }
    }
    await recursive(hidRoot, bIdxLevels);
    return {
      async list() {
        return list;
      }
    };
  }

  // node_modules/@hiraokahypertools/pst-extractor/dist/PropertyContextUtil.js
  var bTypePC = 188;
  function copy(array) {
    return array.map((it) => Object.assign({}, it));
  }
  async function getPropertyContext(heap, resolver) {
    if (heap.bClientSig !== bTypePC) {
      throw new Error("bClientSig must be bTypePC");
    }
    const reader = heap.getReader();
    async function getRecords() {
      try {
        const index_data = await getBTHeapReaderFrom(reader, heap.userRootHnid);
        return await index_data.list();
      } catch (ex) {
        throw new Error(`getRecords failure of hnid ${heap.userRootHnid} of ${heap} --> ${ex}`);
      }
    }
    const rawProperties = (await getRecords()).map((record) => {
      const keyView = new DataView(record.key);
      const dataView = new DataView(record.data);
      return {
        key: keyView.getUint16(0, true),
        type: dataView.getUint16(0, true),
        value: record.data.slice(2)
      };
    });
    return {
      async listRaw() {
        return copy(rawProperties);
      },
      async list() {
        const props = [];
        for (let it of rawProperties) {
          try {
            props.push({
              key: it.key,
              type: it.type,
              value: await resolver.resolveValueOf(it.key, it.type, it.value, reader)
            });
          } catch (ex) {
            throw new Error(`getPropertyContext.list() resolving property key=0x${it.key.toString(16).padStart(4, "0")} type=0x${it.type.toString(16).padStart(4, "0")} of ${heap} failure --> ${ex}`);
          }
        }
        return props;
      }
    };
  }

  // node_modules/@hiraokahypertools/pst-extractor/dist/PAUtil.js
  var guidMap = /* @__PURE__ */ new Map([
    ["00020329-0000-0000-C000-000000000046", 0],
    ["00062008-0000-0000-C000-000000000046", 1],
    ["00062004-0000-0000-C000-000000000046", 2],
    ["00020386-0000-0000-C000-000000000046", 3],
    ["00062002-0000-0000-C000-000000000046", 4],
    ["6ED8DA90-450B-101B-98DA-00AA003F1305", 5],
    ["0006200A-0000-0000-C000-000000000046", 6],
    ["41F28F13-83F4-4114-A584-EEDB5A6B0BFF", 7],
    ["0006200E-0000-0000-C000-000000000046", 8],
    ["00062041-0000-0000-C000-000000000046", 9],
    ["00062003-0000-0000-C000-000000000046", 10],
    ["4442858E-A9E3-4E80-B900-317A210CC15B", 11],
    ["00020328-0000-0000-C000-000000000046", 12],
    ["71035549-0739-4DCB-9163-00F0580DBBDF", 13],
    ["00062040-0000-0000-C000-000000000046", 14]
  ]);
  async function processNameToIDMap(nameToIdMapDescriptorNode, resolver) {
    const subNode = nameToIdMapDescriptorNode.getSubNode();
    const bcTable = await (await getPropertyContext(await getHeapFrom(subNode), resolver)).list();
    async function getTableItem(key) {
      const found = bcTable.find((it) => it.key === key);
      if (found === void 0) {
        throw new Error(`processNameToIDMap key:${key} is null`);
      }
      const { value } = found;
      if (value instanceof ArrayBuffer) {
        return value;
      }
      return void 0;
    }
    const guidEntry = await getTableItem(2);
    if (!guidEntry) {
      throw new Error("PSTFile::processNameToIDMap guidEntry is null");
    }
    const guids = new Uint8Array(guidEntry);
    const nGuids = Math.trunc(guids.byteLength / 16);
    const guidIndexes = [];
    let offset = 0;
    for (let i = 0; i < nGuids; ++i) {
      const strUID = msftUuidStringify(guids, offset).toUpperCase();
      const guid = guidMap.get(strUID);
      if (guid) {
        guidIndexes[i] = guid;
      } else {
        guidIndexes[i] = -1;
      }
      offset += 16;
    }
    const mapEntries = await getTableItem(3);
    if (!mapEntries) {
      throw new Error("PSTFile::processNameToIDMap mapEntries is null");
    }
    const nameToIdByte = new Uint8Array(mapEntries);
    const nameToIdByteView = new DataView(mapEntries);
    const stringMapEntries = await getTableItem(4);
    if (!stringMapEntries) {
      throw new Error("PSTFile::processNameToIDMap stringMapEntries is null");
    }
    const stringNameToIdByte = new Uint8Array(stringMapEntries);
    const stringNameToIdByteView = new DataView(stringMapEntries);
    const stringNameToIdByteBuffer = new Uint8Array(stringMapEntries);
    const nodeMap = new NodeMap();
    for (let x = 0; x + 8 < nameToIdByte.length; x += 8) {
      const key = nameToIdByteView.getUint32(x, true);
      let guid = nameToIdByteView.getUint16(x + 4, true);
      let propId = nameToIdByteView.getUint16(x + 6, true);
      if (key == 1431655765) {
        break;
      }
      const PS_PUBLIC_STRINGS = 0;
      const PS_MAPI = 12;
      if ((guid & 1) == 0) {
        propId += 32768;
        guid >>= 1;
        let guidIndex;
        if (guid == 1) {
          guidIndex = PS_MAPI;
        } else if (guid == 2) {
          guidIndex = PS_PUBLIC_STRINGS;
        } else {
          guidIndex = guidIndexes[guid - 3];
        }
        nodeMap.setId(key, propId, guidIndex);
      } else {
        const len = stringNameToIdByteView.getUint32(key, true);
        const keyByteValue = new Uint8Array(len);
        PSTUtil.arraycopy(stringNameToIdByteBuffer, key + 4, keyByteValue, 0, keyByteValue.length);
        propId += 32768;
        nodeMap.setId(PSTUtil.decodeUtf16leString(keyByteValue).replace(/\0/g, ""), propId);
      }
    }
    return nodeMap;
  }
  function createPropertyFinder(props) {
    return {
      findByKey(key) {
        return props.find((it) => it.key === key);
      },
      all() {
        return props;
      }
    };
  }

  // node_modules/@hiraokahypertools/pst-extractor/dist/PLMisc.js
  function* splitPer(array, per) {
    for (let offset = 0; offset < array.byteLength; offset += per) {
      yield array.slice(offset, offset + per);
    }
  }

  // node_modules/@hiraokahypertools/pst-extractor/dist/TableContextUtil.js
  var bTypeTC = 124;
  function copy2(rows) {
    return rows.map((it) => Object.assign({}, it));
  }
  async function getTableContext(heap, resolver) {
    if (heap.bClientSig != bTypeTC) {
      throw new Error("expected type bTypeTC");
    }
    const reader = heap.getReader();
    const headerData = await reader.getHeapBuffers(heap.userRootHnid);
    if (headerData.length !== 1) {
      throw new Error("table context header buffer must be single");
    }
    const headerView = new DataView(headerData[0]);
    const tcSig = headerView.getUint8(0);
    const numCols = headerView.getUint8(1);
    const cebOffset = headerView.getUint16(6, true);
    const numRowBytes = headerView.getUint16(8, true);
    const hidRowIndex = headerView.getUint32(10, true);
    const hnidRows = headerView.getUint32(14, true);
    var tColDesc = headerData[0].slice(22);
    const schema = Array.from(splitPer(tColDesc, 8)).map((it) => {
      const view = new DataView(it);
      return {
        type: view.getUint16(0, true),
        key: view.getUint16(2, true),
        ibData: view.getUint16(4, true),
        cbData: view.getUint8(6),
        iBit: view.getUint8(7)
      };
    });
    if (numCols !== schema.length) {
      throw new Error("schema length not matched");
    }
    if (tcSig !== 124) {
      throw new Error("tcSig is not 0x7c");
    }
    const rows_pages = hnidRows !== 0 ? await reader.getHeapBuffers(hnidRows) : [];
    const rows_per_page = rows_pages.length !== 0 ? Math.floor(rows_pages[0].byteLength / numRowBytes) : 0;
    function get_record(record_index) {
      const page_index = record_index / rows_per_page | 0;
      const heap_index = record_index % rows_per_page | 0;
      const buffer = rows_pages[page_index].slice(numRowBytes * (heap_index + 0), numRowBytes * (heap_index + 1));
      if (buffer.byteLength !== numRowBytes) {
        throw new Error(`get_record(${record_index}) is reaching EOF while reading record. The heap is ${reader}`);
      }
      const ceb = [];
      {
        const rgCEB = new Uint8Array(buffer.slice(cebOffset));
        for (let x = 0; x < numCols; x++) {
          ceb.push((rgCEB[x / 8 | 0] & 1 << 7 - x % 8) != 0);
        }
      }
      return {
        buffer,
        ceb
      };
    }
    const count = rows_pages.reduce((accum, it) => accum + it.byteLength / numRowBytes | 0, 0);
    async function listRaw(index) {
      const record = get_record(index);
      const list2 = [];
      for (let column of schema) {
        list2.push({
          key: column.key,
          type: column.type,
          value: record.ceb[column.iBit] ? record.buffer.slice(column.ibData, column.ibData + column.cbData) : new ArrayBuffer(0)
        });
      }
      return list2;
    }
    async function list(record) {
      const rawProps = await listRaw(record);
      const list2 = [];
      for (let rawProp of rawProps) {
        try {
          list2.push({
            key: rawProp.key,
            type: rawProp.type,
            value: rawProp.value.byteLength !== 0 ? await resolver.resolveValueOf(rawProp.key, rawProp.type, rawProp.value, reader) : void 0
          });
        } catch (ex) {
          throw new Error(`getTableContext.list(rowIndex=${record}) resolving property key=0x${rawProp.key.toString(16).padStart(4, "0")} type=0x${rawProp.type.toString(16).padStart(4, "0")} of ${heap} failure --> ${ex}`);
        }
      }
      return list2;
    }
    const rows = [];
    for (let x = 0; x < count; x++) {
      rows.push({
        async listRaw() {
          return await listRaw(x);
        },
        async list() {
          return await list(x);
        }
      });
    }
    return {
      async rows() {
        return copy2(rows);
      }
    };
  }

  // node_modules/@hiraokahypertools/pst-extractor/dist/SingleAsyncProvider.js
  var SingleAsyncProvider = class {
    constructor() {
      this._ready = false;
    }
    async getOrCreate(provider) {
      if (!this._ready) {
        this._value = await provider();
        this._ready = true;
      }
      if (this._value === void 0) {
        throw new Error("provider must provide non-undefined value");
      }
      return this._value;
    }
  };

  // node_modules/@hiraokahypertools/pst-extractor/dist/KeyedDelay.js
  var KeyedDelay = class {
    constructor() {
      this._map = /* @__PURE__ */ new Map();
    }
    async getOrCreate(key, provider) {
      if (this._map.has(key)) {
        const value = this._map.get(key);
        if (value === void 0) {
          throw new Error("provider must provide a non-undefined value");
        }
        return value;
      } else {
        const value = await provider();
        this._map.set(key, value);
        return value;
      }
    }
  };

  // node_modules/@hiraokahypertools/pst-extractor/dist/CollectionAsyncProvider.js
  var CollectionAsyncProvider = class {
    constructor(count, itemProvider) {
      this._cache = new KeyedDelay();
      this._count = count;
      this._itemProvider = itemProvider;
    }
    get count() {
      return this._count;
    }
    async get(index) {
      return await this._cache.getOrCreate(index.toString(), async () => await this._itemProvider(index));
    }
    /**
     * get all of the children
     */
    async all() {
      const array = [];
      for (let x = 0; x < this._count; x++) {
        array.push(await this.get(x));
      }
      return array;
    }
  };

  // node_modules/@hiraokahypertools/pst-extractor/dist/PUSubNode.js
  var passThruResolver = {
    resolveValueOf: async (key, type, value, heap) => {
      return value;
    }
  };
  function mixIntoOne(array) {
    if (array.length === 0) {
      return new ArrayBuffer(0);
    } else if (array.length === 1) {
      return array[0];
    } else {
      const numBytes = array.reduce((prev, it) => prev + it.byteLength, 0);
      const one = new ArrayBuffer(numBytes);
      const dest = new Uint8Array(one);
      array.reduce((nextPos, source) => {
        dest.set(new Uint8Array(source), nextPos);
        return nextPos + source.byteLength;
      }, 0);
      return one;
    }
  }
  function createResolveHeap(heap) {
    return async (hnid) => {
      return mixIntoOne(await heap.getHeapBuffers(hnid));
    };
  }
  function createPUSubNodeFrom(subNode) {
    return {
      getSubNodeOf: async (childNodeId) => {
        const childNode = await subNode.getChildBy(childNodeId);
        return childNode ? createPUSubNodeFrom(childNode) : void 0;
      },
      extractAsTableContext: async () => {
        const heap = await getHeapFrom(subNode);
        const tc = await getTableContext(heap, passThruResolver);
        const rows = await tc.rows();
        return {
          resolveHeap: createResolveHeap(heap.getReader()),
          numRows: rows.length,
          getRow: async (index) => {
            return await rows[index].listRaw();
          }
        };
      },
      extractAsPropertyContext: async () => {
        const heap = await getHeapFrom(subNode);
        const pc = await getPropertyContext(heap, passThruResolver);
        return {
          resolveHeap: createResolveHeap(heap.getReader()),
          properties: await pc.listRaw()
        };
      }
    };
  }

  // node_modules/@hiraokahypertools/pst-extractor/dist/PSTMessage.class.js
  var PidTagMessageFlags;
  (function(PidTagMessageFlags2) {
    PidTagMessageFlags2[PidTagMessageFlags2["MSGFLAG_READ"] = 1] = "MSGFLAG_READ";
    PidTagMessageFlags2[PidTagMessageFlags2["MSGFLAG_UNMODIFIED"] = 2] = "MSGFLAG_UNMODIFIED";
    PidTagMessageFlags2[PidTagMessageFlags2["MSGFLAG_SUBMIT"] = 4] = "MSGFLAG_SUBMIT";
    PidTagMessageFlags2[PidTagMessageFlags2["MSGFLAG_UNSENT"] = 8] = "MSGFLAG_UNSENT";
    PidTagMessageFlags2[PidTagMessageFlags2["MSGFLAG_HASATTACH"] = 16] = "MSGFLAG_HASATTACH";
    PidTagMessageFlags2[PidTagMessageFlags2["MSGFLAG_FROMME"] = 32] = "MSGFLAG_FROMME";
    PidTagMessageFlags2[PidTagMessageFlags2["MSGFLAG_ASSOCIATED"] = 64] = "MSGFLAG_ASSOCIATED";
    PidTagMessageFlags2[PidTagMessageFlags2["MSGFLAG_RESEND"] = 128] = "MSGFLAG_RESEND";
  })(PidTagMessageFlags || (PidTagMessageFlags = {}));
  var PSTMessage = class _PSTMessage extends PSTObject {
    /**
     * Creates an instance of PSTMessage. PST Message contains functions that are common across most MAPI objects.
     * Note that many of these functions may not be applicable for the item in question,
     * however there seems to be no hard and fast outline for what properties apply to which
     * objects. For properties where no value is set, a blank value is returned (rather than
     * an exception being raised).
     * @internal
     * @param {PSTFile} rootProvider
     * @param {DescriptorIndexNode} descriptorIndexNode
     * @param {Map<number, PSTDescriptorItem>} [localDescriptorItems]
     */
    constructor(rootProvider, node, subNode, propertyFinder) {
      super(rootProvider, node, subNode, propertyFinder);
      this._attachmentsProvider = new SingleAsyncProvider();
      this._recipientsProvider = new SingleAsyncProvider();
    }
    /*
          PidTagMessageFlags
          https://msdn.microsoft.com/en-us/library/ee160304(v=exchg.80).aspx
      */
    /**
     * The message is marked as having been read.
     * https://msdn.microsoft.com/en-us/library/ee160304(v=exchg.80).aspx
     * @readonly
     * @type {boolean}
     */
    get isRead() {
      return (this.getIntItem(OutlookProperties.PR_MESSAGE_FLAGS) & PidTagMessageFlags.MSGFLAG_READ) != 0;
    }
    /**
     * The outgoing message has not been modified since the first time that it was saved; the incoming message has not been modified since it was delivered.
     * https://msdn.microsoft.com/en-us/library/ee160304(v=exchg.80).aspx
     * @readonly
     * @type {boolean}
     */
    get isUnmodified() {
      return (this.getIntItem(OutlookProperties.PR_MESSAGE_FLAGS) & PidTagMessageFlags.MSGFLAG_UNMODIFIED) != 0;
    }
    /**
     * The message is marked for sending as a result of a call to the RopSubmitMessage ROP
     * https://msdn.microsoft.com/en-us/library/ee160304(v=exchg.80).aspx
     * @readonly
     * @type {boolean}
     */
    get isSubmitted() {
      return (this.getIntItem(OutlookProperties.PR_MESSAGE_FLAGS) & PidTagMessageFlags.MSGFLAG_SUBMIT) != 0;
    }
    /**
     * The message is still being composed. It is saved, but has not been sent.
     * https://msdn.microsoft.com/en-us/library/ee160304(v=exchg.80).aspx
     * @readonly
     * @type {boolean}
     */
    get isUnsent() {
      return (this.getIntItem(OutlookProperties.PR_MESSAGE_FLAGS) & PidTagMessageFlags.MSGFLAG_UNSENT) != 0;
    }
    /**
     * The message has at least one attachment.
     * https://msdn.microsoft.com/en-us/library/ee160304(v=exchg.80).aspx
     * @readonly
     * @type {boolean}
     */
    get hasAttachments() {
      return (this.getIntItem(OutlookProperties.PR_MESSAGE_FLAGS) & PidTagMessageFlags.MSGFLAG_HASATTACH) != 0;
    }
    /**
     * The user receiving the message was also the user who sent the message.
     * https://msdn.microsoft.com/en-us/library/ee160304(v=exchg.80).aspx
     * @readonly
     * @type {boolean}
     */
    get isFromMe() {
      return (this.getIntItem(OutlookProperties.PR_MESSAGE_FLAGS) & PidTagMessageFlags.MSGFLAG_FROMME) != 0;
    }
    /**
     * The message is an FAI message.  An FAI Message object is used to store a variety of settings and
     * auxiliary data, including forms, views, calendar options, favorites, and category lists.
     * https://msdn.microsoft.com/en-us/library/ee160304(v=exchg.80).aspx
     * @readonly
     * @type {boolean}
     */
    get isAssociated() {
      return (this.getIntItem(OutlookProperties.PR_MESSAGE_FLAGS) & PidTagMessageFlags.MSGFLAG_ASSOCIATED) != 0;
    }
    /**
     * The message includes a request for a resend operation with a nondelivery report.
     * https://msdn.microsoft.com/en-us/library/ee160304(v=exchg.80).aspx
     * @readonly
     * @type {boolean}
     */
    get isResent() {
      return (this.getIntItem(OutlookProperties.PR_MESSAGE_FLAGS) & PidTagMessageFlags.MSGFLAG_RESEND) != 0;
    }
    //#region Recipients
    //#endregion
    /**
     * Get the recipients table.
     * @readonly
     * @type {number}
     */
    async getNumberOfRecipients() {
      return (await this.getRecipientsProvider()).count;
    }
    /**
     * Get specific recipient.
     * @param {number} recipientNumber
     * @returns {PSTRecipient}
     */
    async getRecipient(recipientNumber) {
      return (await this.getRecipientsProvider()).get(recipientNumber);
    }
    async getRecipients() {
      return (await this.getRecipientsProvider()).all();
    }
    async getRecipientsProvider() {
      return this._recipientsProvider.getOrCreate(async () => {
        try {
          const subNode = this._node.getSubNode();
          const childNode = await subNode.getChildBy(1682);
          if (childNode !== void 0) {
            const heap = await getHeapFrom(childNode);
            const tc = await getTableContext(heap, this._rootProvider.resolver);
            const rows = await tc.rows();
            return new CollectionAsyncProvider(rows.length, async (index) => {
              if (!(index in rows)) {
                throw new RangeError(`recipient index ${index} out of range. maximum index is ${rows.length - 1}.`);
              }
              const propertyFinder = createPropertyFinder(await rows[index].list());
              return new PSTRecipient(this._rootProvider, this._node, this._subNode, propertyFinder);
            });
          }
          return new CollectionAsyncProvider(0, (index) => {
            throw new Error("no recipient exists");
          });
        } catch (err2) {
          console.error("PSTFolder::getSubFolders Can't get child folders for folder " + this.displayName + "\n" + err2);
          throw err2;
        }
      });
    }
    /**
     * Contains TRUE if a message sender wants notification of non-receipt for a specified recipient.
     * https://msdn.microsoft.com/en-us/library/office/cc979208.aspx
     * @readonly
     * @type {boolean}
     */
    get isNonReceiptNotificationRequested() {
      return this.getIntItem(OutlookProperties.PR_NON_RECEIPT_NOTIFICATION_REQUESTED) != 0;
    }
    /**
     * Contains TRUE if a message sender wants notification of non-deliver for a specified recipient.
     * https://msdn.microsoft.com/en-us/library/ms987568(v=exchg.65).aspx
     * @readonly
     * @type {boolean}
     */
    get isOriginatorNonDeliveryReportRequested() {
      return this.getIntItem(OutlookProperties.PR_ORIGINATOR_NON_DELIVERY_REPORT_REQUESTED) != 0;
    }
    /**
     * Contains the recipient type for a message recipient.
     * https://msdn.microsoft.com/en-us/library/office/cc839620.aspx
     *
     * - {@link Consts.MAPI_ORIG} (0)
     * - {@link Consts.MAPI_TO} (1)
     * - {@link Consts.MAPI_CC} (2)
     * - {@link Consts.MAPI_BCC} (3)
     *
     * @readonly
     * @type {number}
     */
    get recipientType() {
      return this.getIntItem(OutlookProperties.PR_RECIPIENT_TYPE);
    }
    /*
          Body (plain text, RTF, HTML)
      */
    /**
     * Plain text message body.
     * https://msdn.microsoft.com/en-us/library/office/cc765874.aspx
     * @readonly
     * @type {string}
     */
    get body() {
      return this.getStringItem(OutlookProperties.PR_BODY);
    }
    /**
     * Plain text body prefix.
     * @readonly
     * @type {string}
     */
    get bodyPrefix() {
      return this.getStringItem(26137);
    }
    /**
     * Contains the Rich Text Format (RTF) version of the message text, usually in compressed form.
     * https://technet.microsoft.com/en-us/library/cc815911
     * @readonly
     */
    get bodyRTF() {
      const item = this._propertyFinder.findByKey(4105);
      if (item !== void 0 && item.value instanceof ArrayBuffer && item.value.byteLength >= 1) {
        return this._rootProvider.convertAnsiStringImmediately(LZFu.decode(new Uint8Array(item.value)));
      }
      return "";
    }
    /**
     * Contains the cyclical redundancy check (CRC) computed for the message text.
     * https://technet.microsoft.com/en-us/library/cc815532(v=office.15).aspx
     * @readonly
     * @type {number}
     */
    get rtfSyncBodyCRC() {
      return this.getIntItem(OutlookProperties.PR_RTF_SYNC_BODY_CRC);
    }
    /**
     * Contains a count of the significant characters of the message text.
     * https://msdn.microsoft.com/en-us/library/windows/desktop/cc842324.aspx
     * @readonly
     * @type {number}
     */
    get rtfSyncBodyCount() {
      return this.getIntItem(OutlookProperties.PR_RTF_SYNC_BODY_COUNT);
    }
    /**
     * Contains significant characters that appear at the beginning of the message text.
     * https://technet.microsoft.com/en-us/library/cc815400(v=office.15).aspx
     * @readonly
     * @type {string}
     */
    get rtfSyncBodyTag() {
      return this.getStringItem(OutlookProperties.PR_RTF_SYNC_BODY_TAG);
    }
    /**
     * Contains a count of the ignorable characters that appear before the significant characters of the message.
     * https://msdn.microsoft.com/en-us/magazine/cc842437.aspx
     * @readonly
     * @type {number}
     */
    get rtfSyncPrefixCount() {
      return this.getIntItem(OutlookProperties.PR_RTF_SYNC_PREFIX_COUNT);
    }
    /**
     * Contains a count of the ignorable characters that appear after the significant characters of the message.
     * https://msdn.microsoft.com/en-us/magazine/cc765795.aspx
     * @readonly
     * @type {number}
     */
    get rtfSyncTrailingCount() {
      return this.getIntItem(OutlookProperties.PR_RTF_SYNC_TRAILING_COUNT);
    }
    /**
     * Contains the HTML version of the message text.
     * @readonly
     * @type {string}
     */
    get bodyHTML() {
      return this.getStringItem(OutlookProperties.PR_BODY_HTML);
    }
    //#region Attachments
    //#endregion
    async getAttachmentsProvider() {
      return this._attachmentsProvider.getOrCreate(async () => {
        try {
          const childNode = await this._subNode.getChildBy(1649);
          if (childNode !== void 0) {
            const heap = await getHeapFrom(childNode);
            const tc = await getTableContext(heap, this._rootProvider.resolver);
            const rows = await tc.rows();
            return new CollectionAsyncProvider(rows.length, async (index) => {
              if (!(index in rows)) {
                throw new RangeError(`attachment index ${index} out of range. maximum index is ${rows.length - 1}.`);
              }
              const list1 = await rows[index].list();
              const propertyFinder1 = createPropertyFinder(list1);
              const ltpRowId = propertyFinder1.findByKey(26610);
              if (ltpRowId === void 0) {
                throw new Error("ltpRowId not found");
              }
              if (typeof ltpRowId.value !== "number") {
                throw new Error(`ltpRowId type '${typeof ltpRowId.value}' must be 'number'`);
              }
              const child2 = await this._subNode.getChildBy(ltpRowId.value);
              if (child2 === void 0) {
                throw new Error(`ltpRowId ${ltpRowId.value} not found from ${this._subNode}`);
              }
              const heap2 = await getHeapFrom(child2);
              const pc2 = await getPropertyContext(heap2, this._rootProvider.resolver);
              const propertyFinder2 = createPropertyFinder(await pc2.list());
              return new PSTAttachment(this._rootProvider, this._node, child2, propertyFinder2);
            });
          }
          return new CollectionAsyncProvider(0, (index) => {
            throw new Error("no attachment exists");
          });
        } catch (err2) {
          console.error("PSTFolder::getSubFolders Can't get child folders for folder " + this.displayName + "\n" + err2);
          throw err2;
        }
      });
    }
    /**
     * Number of attachments by counting rows in attachment table.
     * @readonly
     * @type {number}
     */
    async getNumberOfAttachments() {
      return (await this.getAttachmentsProvider()).count;
    }
    /**
     * Get specific attachment from table using index.
     * @param {number} attachmentNumber
     * @returns {PSTAttachment}
     */
    async getAttachment(attachmentNumber) {
      return await (await this.getAttachmentsProvider()).get(attachmentNumber);
    }
    async getAttachments() {
      return await (await this.getAttachmentsProvider()).all();
    }
    //#region Miscellaneous properties
    //#endregion
    /**
     * Importance of email (sender determined)
     * https://msdn.microsoft.com/en-us/library/cc815346(v=office.12).aspx
     * @readonly
     * @type {number}
     */
    get importance() {
      return this.getIntItem(OutlookProperties.PR_IMPORTANCE, _PSTMessage.IMPORTANCE_NORMAL);
    }
    /**
     * Contains a text string that identifies the sender-defined message class, such as IPM.Note.
     * https://msdn.microsoft.com/en-us/library/office/cc765765.aspx
     * @readonly
     * @type {string}
     */
    get messageClass() {
      return this.getStringItem(OutlookProperties.PR_MESSAGE_CLASS);
    }
    /**
     * Contains the full subject of a message.
     * https://technet.microsoft.com/en-us/library/cc815720
     * @readonly
     * @type {string}
     */
    get subject() {
      let subject = this.getStringItem(OutlookProperties.PR_SUBJECT);
      if (subject != null && subject.length >= 2 && subject.charCodeAt(0) == 1) {
        if (subject.length == 2) {
          subject = "";
        } else {
          subject = subject.substring(2, subject.length);
        }
      }
      return subject;
    }
    /**
     * Contains the date and time the message sender submitted a message.
     * https://technet.microsoft.com/en-us/library/cc839781
     * @readonly
     * @type {Date}
     */
    get clientSubmitTime() {
      return this.getDateItem(OutlookProperties.PR_CLIENT_SUBMIT_TIME);
    }
    /**
     * Contains the display name of the messaging user who receives the message.
     * https://msdn.microsoft.com/en-us/library/office/cc840015.aspx
     * @readonly
     * @type {string}
     */
    get receivedByName() {
      return this.getStringItem(OutlookProperties.PR_RECEIVED_BY_NAME);
    }
    /**
     * Contains the display name for the messaging user represented by the sender.
     * https://msdn.microsoft.com/en-us/library/office/cc842405.aspx
     * @readonly
     * @type {string}
     */
    get sentRepresentingName() {
      return this.getStringItem(OutlookProperties.PR_SENT_REPRESENTING_NAME);
    }
    /**
     * Contains the address type for the messaging user who is represented by the sender.
     * https://msdn.microsoft.com/en-us/library/office/cc839677.aspx
     * @readonly
     * @type {string}
     */
    get sentRepresentingAddressType() {
      return this.getStringItem(OutlookProperties.PR_SENT_REPRESENTING_ADDRTYPE);
    }
    /**
     * Contains the e-mail address for the messaging user who is represented by the sender.
     * https://msdn.microsoft.com/en-us/library/office/cc839552.aspx
     * @readonly
     * @type {string}
     */
    get sentRepresentingEmailAddress() {
      return this.getStringItem(OutlookProperties.PR_SENT_REPRESENTING_EMAIL_ADDRESS);
    }
    /**
     * Contains the topic of the first message in a conversation thread.
     * https://technet.microsoft.com/en-us/windows/cc839841
     * @readonly
     * @type {string}
     */
    get conversationTopic() {
      return this.getStringItem(OutlookProperties.PR_CONVERSATION_TOPIC);
    }
    /**
     * Contains the e-mail address type, such as SMTP, for the messaging user who actually receives the message.
     * https://technet.microsoft.com/en-us/library/cc765641(v=office.14)
     * @readonly
     * @type {string}
     */
    get receivedByAddressType() {
      return this.getStringItem(OutlookProperties.PR_RECEIVED_BY_ADDRTYPE);
    }
    /**
     * Contains the e-mail address for the messaging user who receives the message.
     * https://technet.microsoft.com/en-us/library/cc839550(v=office.14)
     * @readonly
     * @type {string}
     */
    get receivedByAddress() {
      return this.getStringItem(OutlookProperties.PR_RECEIVED_BY_EMAIL_ADDRESS);
    }
    /**
     * Contains transport-specific message envelope information.
     * https://technet.microsoft.com/en-us/library/cc815628
     * @readonly
     * @type {string}
     */
    get transportMessageHeaders() {
      return this.getStringItem(OutlookProperties.PR_TRANSPORT_MESSAGE_HEADERS);
    }
    // Acknowledgment mode Integer 32-bit signed
    get acknowledgementMode() {
      return this.getIntItem(1);
    }
    /**
     * Contains TRUE if a message sender requests a delivery report for a particular recipient from the messaging system before the message is placed in the message store.
     * https://msdn.microsoft.com/en-us/library/office/cc765845.aspx
     * @readonly
     * @type {boolean}
     */
    get originatorDeliveryReportRequested() {
      return this.getIntItem(OutlookProperties.PR_ORIGINATOR_DELIVERY_REPORT_REQUESTED) != 0;
    }
    /**
     * Contains the relative priority of a message.
     * https://msdn.microsoft.com/en-us/library/office/cc765646.aspx
     * @readonly
     * @type {number}
     */
    get priority() {
      return this.getIntItem(38);
    }
    /**
     * Contains TRUE if a message sender wants the messaging system to generate a read report when the recipient has read a message.
     * https://msdn.microsoft.com/en-us/library/office/cc842094.aspx
     * @readonly
     * @type {boolean}
     */
    get readReceiptRequested() {
      return this.getIntItem(OutlookProperties.PR_READ_RECEIPT_REQUESTED) != 0;
    }
    /**
     * Specifies whether adding additional recipients, when forwarding the message, is prohibited for the e-mail message.
     * https://msdn.microsoft.com/en-us/library/office/cc979216.aspx
     * @readonly
     * @type {boolean}
     */
    get recipientReassignmentProhibited() {
      return this.getIntItem(OutlookProperties.PR_RECIPIENT_REASSIGNMENT_PROHIBITED) != 0;
    }
    /**
     * Contains the sensitivity value assigned by the sender of the first version of a message that is, the message before being forwarded or replied to.
     * https://msdn.microsoft.com/en-us/library/cc839694(office.12).aspx
     * @readonly
     * @type {number}
     */
    get originalSensitivity() {
      return this.getIntItem(OutlookProperties.PR_ORIGINAL_SENSITIVITY);
    }
    /**
     * Contains a value that indicates the message sender's opinion of the sensitivity of a message.
     * https://msdn.microsoft.com/en-us/library/office/cc839518.aspx
     * @readonly
     * @type {number}
     */
    get sensitivity() {
      return this.getIntItem(OutlookProperties.PR_SENSITIVITY);
    }
    /**
     * Contains the search key for the messaging user represented by the sender.
     * https://msdn.microsoft.com/en-us/magazine/cc842068.aspx
     * @readonly
     */
    get pidTagSentRepresentingSearchKey() {
      return this.getBinaryItem(OutlookProperties.PR_SENT_REPRESENTING_SEARCH_KEY);
    }
    /**
     * Contains the display name for the messaging user who is represented by the receiving user.
     * https://technet.microsoft.com/en-us/library/cc842260.aspx
     * @readonly
     * @type {string}
     */
    get rcvdRepresentingName() {
      return this.getStringItem(OutlookProperties.PR_RCVD_REPRESENTING_NAME);
    }
    /**
     * Contains the subject of an original message for use in a report about the message.
     * https://msdn.microsoft.com/en-us/library/office/cc842182.aspx
     * @readonly
     * @type {string}
     */
    get originalSubject() {
      return this.getStringItem(OutlookProperties.PR_ORIGINAL_SUBJECT);
    }
    /**
     * Contains a list of display names for recipients that are to get a reply.
     * https://msdn.microsoft.com/en-us/library/windows/desktop/cc815850.aspx
     * @readonly
     * @type {string}
     */
    get replyRecipientNames() {
      return this.getStringItem(OutlookProperties.PR_REPLY_RECIPIENT_NAMES);
    }
    /**
     * Contains TRUE if this messaging user is specifically named as a primary (To) recipient of this message and is not part of a distribution list.
     * https://technet.microsoft.com/en-us/library/cc815755
     * @readonly
     * @type {boolean}
     */
    get messageToMe() {
      return this.getIntItem(OutlookProperties.PR_MESSAGE_TO_ME) != 0;
    }
    /**
     * Contains TRUE if this messaging user is specifically named as a carbon copy (CC) recipient of this message and is not part of a distribution list.
     * https://msdn.microsoft.com/en-us/library/office/cc839713.aspx
     * @readonly
     * @type {boolean}
     */
    get messageCcMe() {
      return this.getIntItem(OutlookProperties.PR_MESSAGE_CC_ME) != 0;
    }
    /**
     * Contains TRUE if this messaging user is specifically named as a primary (To), carbon copy (CC), or blind carbon copy (BCC) recipient of this message and is not part of a distribution list.
     * https://msdn.microsoft.com/en-us/library/office/cc842268.aspx
     * @readonly
     * @type {boolean}
     */
    get messageRecipMe() {
      return this.getIntItem(OutlookProperties.PR_MESSAGE_RECIP_ME) != 0;
    }
    /**
     * Contains TRUE if the message sender wants a response to a meeting request.
     * https://msdn.microsoft.com/en-us/library/office/cc839921.aspx
     * @readonly
     * @type {boolean}
     */
    get responseRequested() {
      return this.getBooleanItem(OutlookProperties.PR_RESPONSE_REQUESTED);
    }
    /**
     * Contains the display names of any carbon copy (CC) recipients of the original message.
     * https://msdn.microsoft.com/en-us/magazine/cc815841(v=office.14).aspx
     * @readonly
     * @type {string}
     */
    get originalDisplayBcc() {
      return this.getStringItem(OutlookProperties.PR_ORIGINAL_DISPLAY_BCC);
    }
    /**
     * Contains the display names of any carbon copy (CC) recipients of the original message.
     * https://msdn.microsoft.com/en-us/magazine/cc815841(v=office.14).aspx
     * @readonly
     * @type {string}
     */
    get originalDisplayCc() {
      return this.getStringItem(OutlookProperties.PR_ORIGINAL_DISPLAY_CC);
    }
    /**
     * Contains the display names of the primary (To) recipients of the original message.
     * https://msdn.microsoft.com/en-us/magazine/cc842235(v=office.14).aspx
     * @readonly
     * @type {string}
     */
    get originalDisplayTo() {
      return this.getStringItem(OutlookProperties.PR_ORIGINAL_DISPLAY_TO);
    }
    /**
     * Contains the address type for the messaging user who is represented by the user actually receiving the message.
     * https://msdn.microsoft.com/en-us/library/office/cc842447.aspx
     * @readonly
     * @type {string}
     */
    get rcvdRepresentingAddrtype() {
      return this.getStringItem(OutlookProperties.PR_RCVD_REPRESENTING_ADDRTYPE);
    }
    /**
     * Contains the e-mail address for the messaging user who is represented by the receiving user.
     * https://msdn.microsoft.com/en-us/library/office/cc815875.aspx
     * @readonly
     * @type {string}
     */
    get rcvdRepresentingEmailAddress() {
      return this.getStringItem(OutlookProperties.PR_RCVD_REPRESENTING_EMAIL_ADDRESS);
    }
    /**
     * Contains TRUE if a message sender requests a reply from a recipient.
     * https://msdn.microsoft.com/en-us/library/office/cc815286.aspx
     * @readonly
     */
    get isReplyRequested() {
      return this.getIntItem(OutlookProperties.PR_REPLY_REQUESTED) != 0;
    }
    /**
     * Contains the message sender's entry identifier.
     * https://msdn.microsoft.com/en-us/library/office/cc815625.aspx
     * @readonly
     */
    get senderEntryId() {
      return this.getBinaryItem(OutlookProperties.PR_SENDER_ENTRYID);
    }
    /**
     * Contains the message sender's display name.
     * https://msdn.microsoft.com/en-us/library/office/cc815457.aspx
     * @readonly
     * @type {string}
     */
    get senderName() {
      return this.getStringItem(OutlookProperties.PR_SENDER_NAME);
    }
    /**
     * Contains the message sender's e-mail address type.
     * https://msdn.microsoft.com/en-us/library/office/cc815748.aspx
     * @readonly
     * @type {string}
     */
    get senderAddrtype() {
      return this.getStringItem(OutlookProperties.PR_SENDER_ADDRTYPE);
    }
    /**
     * Contains the message sender's e-mail address.
     * https://msdn.microsoft.com/en-us/library/office/cc839670.aspx
     * @readonly
     * @type {string}
     */
    get senderEmailAddress() {
      return this.getStringItem(OutlookProperties.PR_SENDER_EMAIL_ADDRESS);
    }
    /**
     * Contains the sum, in bytes, of the sizes of all properties on a message object
     * https://technet.microsoft.com/en-us/library/cc842471
     * @readonly
     * @type {long}
     */
    get messageSize() {
      return this.getLongItem(OutlookProperties.PR_MESSAGE_SIZE);
    }
    /**
     * A number associated with an item in a message store.
     * https://msdn.microsoft.com/en-us/library/office/cc815718.aspx
     * @readonly
     * @type {number}
     */
    get internetArticleNumber() {
      return this.getIntItem(OutlookProperties.PR_INTERNET_ARTICLE_NUMBER);
    }
    /**
     * Contains a string that names the first server that is used to send the message.
     * https://msdn.microsoft.com/en-us/library/office/cc815413.aspx
     * @readonly
     * @type {string}
     */
    get primarySendAccount() {
      return this.getStringItem(OutlookProperties.PR_PRIMARY_SEND_ACCOUNT);
    }
    /**
     * Specifies the server that a client is currently attempting to use to send e-mail.
     * https://technet.microsoft.com/en-us/library/cc842327(v=office.14)
     * @readonly
     * @type {string}
     */
    get nextSendAcct() {
      return this.getStringItem(OutlookProperties.PR_NEXT_SEND_ACCT);
    }
    /**
     * Contains the type of an object.
     * https://msdn.microsoft.com/en-us/library/office/cc815487.aspx
     * @readonly
     * @type {number}
     */
    get objectType() {
      return this.getIntItem(OutlookProperties.PR_OBJECT_TYPE);
    }
    /**
     * Contains TRUE if a client application wants MAPI to delete the associated message after submission.
     * https://msdn.microsoft.com/en-us/library/office/cc842353.aspx
     * @readonly
     * @type {boolean}
     */
    get deleteAfterSubmit() {
      return this.getIntItem(OutlookProperties.PR_DELETE_AFTER_SUBMIT) != 0;
    }
    /**
     * Contains TRUE if some transport provider has already accepted responsibility for delivering the message to this recipient, and FALSE if the MAPI spooler considers that this transport provider should accept responsibility.
     * https://msdn.microsoft.com/en-us/library/office/cc765767.aspx
     * @readonly
     * @type {boolean}
     */
    get responsibility() {
      return this.getIntItem(OutlookProperties.PR_RESPONSIBILITY) != 0;
    }
    /**
     * Contains TRUE if the PR_RTF_COMPRESSED (PidTagRtfCompressed) property has the same text content as the PR_BODY (PidTagBody) property for this message.
     * https://msdn.microsoft.com/en-us/library/office/cc765844.aspx
     * @readonly
     * @type {boolean}
     */
    get isRTFInSync() {
      return this.getIntItem(OutlookProperties.PR_RTF_IN_SYNC) != 0;
    }
    /**
     * Contains an ASCII list of the display names of any blind carbon copy (BCC) message recipients, separated by semicolons (;).
     * https://msdn.microsoft.com/en-us/library/office/cc815730.aspx
     * @readonly
     * @type {string}
     */
    get displayBCC() {
      return this.getStringItem(OutlookProperties.PR_DISPLAY_BCC);
    }
    /**
     * Contains an ASCII list of the display names of any carbon copy (CC) message recipients, separated by semicolons (;).
     * https://msdn.microsoft.com/en-us/library/office/cc765528.aspx
     * @readonly
     * @type {string}
     */
    get displayCC() {
      return this.getStringItem(OutlookProperties.PR_DISPLAY_CC);
    }
    /**
     * Contains a list of the display names of the primary (To) message recipients, separated by semicolons (;).
     * https://msdn.microsoft.com/en-us/library/office/cc839687.aspx
     * @readonly
     * @type {string}
     */
    get displayTo() {
      return this.getStringItem(OutlookProperties.PR_DISPLAY_TO);
    }
    /**
     * Contains the date and time when a message was delivered.
     * https://msdn.microsoft.com/en-us/library/office/cc841961.aspx
     * @readonly
     * @type {Date}
     */
    get messageDeliveryTime() {
      return this.getDateItem(OutlookProperties.PR_MESSAGE_DELIVERY_TIME);
    }
    /**
     * Corresponds to the message ID field as specified in [RFC2822].
     * https://msdn.microsoft.com/en-us/library/office/cc839521.aspx
     * @readonly
     * @type {string}
     */
    get internetMessageId() {
      return this.getStringItem(OutlookProperties.PR_INTERNET_MESSAGE_ID);
    }
    /**
     * Contains the original message's PR_INTERNET_MESSAGE_ID (PidTagInternetMessageId) property value.
     * https://msdn.microsoft.com/en-us/library/office/cc839776.aspx
     * @readonly
     * @type {string}
     */
    get inReplyToId() {
      return this.getStringItem(OutlookProperties.PR_IN_REPLY_TO_ID);
    }
    /**
     * Contains the value of a Multipurpose Internet Mail Extensions (MIME) message's Return-Path header field. The e-mail address of the message's sender.
     * https://msdn.microsoft.com/en-us/library/office/cc765856.aspx
     * @readonly
     * @type {string}
     */
    get returnPath() {
      return this.getStringItem(OutlookProperties.PR_INTERNET_RETURN_PATH);
    }
    /**
     * Contains a number that indicates which icon to use when you display a group of e-mail objects.
     * https://msdn.microsoft.com/en-us/library/office/cc815472.aspx
     * @readonly
     * @type {number}
     */
    get iconIndex() {
      return this.getIntItem(OutlookProperties.PR_ICON_INDEX);
    }
    /**
     * Contains the last verb executed.
     * Todo: Helper methods for each flag.
     * https://msdn.microsoft.com/en-us/library/office/cc841968.aspx
     * @readonly
     * @type {number}
     */
    get lastVerbExecuted() {
      return this.getIntItem(OutlookProperties.PR_LAST_VERB_EXECUTED);
    }
    /**
     * Contains the time when the last verb was executed.
     * https://msdn.microsoft.com/en-us/library/office/cc839918.aspx
     * @readonly
     * @type {Date}
     */
    get lastVerbExecutionTime() {
      return this.getDateItem(OutlookProperties.PR_LAST_VERB_EXECUTION_TIME);
    }
    /**
     * The URL component name for a message.
     * https://msdn.microsoft.com/en-us/library/office/cc815653.aspx
     * @readonly
     * @type {String}
     */
    get urlCompName() {
      return this.getStringItem(OutlookProperties.PR_URL_COMP_NAME);
    }
    /**
     * Specifies the hide or show status of a folder.
     * https://msdn.microsoft.com/en-us/library/ee159038(v=exchg.80).aspx
     * @readonly
     * @type {boolean}
     */
    get attrHidden() {
      return this.getIntItem(OutlookProperties.PR_ATTR_HIDDEN) != 0;
    }
    /**
     * Specifies the date on which the user expects work on the task to begin.
     * https://technet.microsoft.com/en-us/library/cc815922(v=office.12).aspx
     * @readonly
     * @type {Date}
     */
    get taskStartDate() {
      return this.getDateItem(this._rootProvider.getNameToIdMapItem(OutlookProperties.PidLidTaskStartDate, PSTFile.PSETID_Task));
    }
    /**
     * Represents the date when the user expects to complete the task.
     * https://technet.microsoft.com/en-us/library/cc839641(v=office.12).aspx
     * @readonly
     * @type {Date}
     */
    get taskDueDate() {
      return this.getDateItem(this._rootProvider.getNameToIdMapItem(OutlookProperties.PidLidTaskDueDate, PSTFile.PSETID_Task));
    }
    /**
     * Specifies whether a reminder is set on the object.
     * https://msdn.microsoft.com/en-us/library/office/cc765589.aspx
     * @readonly
     * @type {boolean}
     */
    get reminderSet() {
      return this.getBooleanItem(this._rootProvider.getNameToIdMapItem(OutlookProperties.PidLidReminderSet, OutlookProperties.PSETID_Common));
    }
    /**
     * Specifies the interval, in minutes, between the time when the reminder first becomes overdue and the start time of the calendar object.
     * https://msdn.microsoft.com/en-us/library/office/cc765535.aspx
     * @readonly
     * @type {number}
     */
    get reminderDelta() {
      return this.getIntItem(this._rootProvider.getNameToIdMapItem(OutlookProperties.PidLidReminderDelta, OutlookProperties.PSETID_Common));
    }
    /**
     * Color categories
     * @readonly
     */
    get colorCategories() {
      const keywordCategory = this._rootProvider.getStringToIdMapItem("Keywords");
      const categories = [];
      const item = this._propertyFinder.findByKey(keywordCategory);
      if (item !== void 0 && item.value instanceof ArrayBuffer) {
        const data = item.value;
        try {
          if (data.byteLength !== 0) {
            const view = new DataView(data);
            const dataBuffer = new Uint8Array(data);
            const categoryCount = view.getUint8(0);
            if (categoryCount > 0) {
              const categories2 = [];
              const offsets = [];
              for (let x = 0; x < categoryCount; x++) {
                offsets[x] = view.getUint32(x * 4 + 1, true);
              }
              for (let x = 0; x < offsets.length - 1; x++) {
                const start2 = offsets[x];
                const end2 = offsets[x + 1];
                const length2 = end2 - start2;
                const buf2 = new Uint8Array(length2);
                PSTUtil.arraycopy(dataBuffer, start2, buf2, 0, length2);
                const name2 = this._rootProvider.convertAnsiStringImmediately(buf2);
                categories2[x] = name2;
              }
              const start = offsets[offsets.length - 1];
              const end = data.byteLength;
              const length = end - start;
              const buf = new Uint8Array(length);
              PSTUtil.arraycopy(dataBuffer, start, buf, 0, length);
              const name = this._rootProvider.convertAnsiStringImmediately(buf);
              categories2[categories2.length - 1] = name;
            }
          }
        } catch (err2) {
          console.error("PSTMessage::colorCategories Unable to decode category data\n" + err2);
          throw err2;
        }
      }
      return categories;
    }
    /**
     * Contains a computed value derived from other conversation-related properties.
     * https://msdn.microsoft.com/en-us/library/ee204279(v=exchg.80).aspx
     * @readonly
     */
    get conversationId() {
      return this.getBinaryItem(OutlookProperties.PidTagConversationId);
    }
    /**
     * Indicates whether the GUID portion of the PidTagConversationIndex property (section 2.641) is to be used to compute the PidTagConversationId property (section 2.640).
     * https://msdn.microsoft.com/en-us/library/ee218393(v=exchg.80).aspx
     * @readonly
     * @type {boolean}
     */
    get isConversationIndexTracking() {
      return this.getBooleanItem(OutlookProperties.PidTagConversationIndexTracking, false);
    }
    /**
     * Contains the messaging user's e-mail address.
     * https://msdn.microsoft.com/en-us/library/office/cc842372.aspx
     * @readonly
     * @type {string}
     */
    get emailAddress() {
      return this.getStringItem(OutlookProperties.PR_EMAIL_ADDRESS);
    }
    /**
     * Contains the messaging user's e-mail address type, such as SMTP.
     * https://msdn.microsoft.com/en-us/library/office/cc815548.aspx
     * @readonly
     * @type {string}
     */
    get addrType() {
      return this.getStringItem(OutlookProperties.PR_ADDRTYPE);
    }
    /**
     * Contains a comment about the purpose or content of an object.
     * https://msdn.microsoft.com/en-us/library/office/cc842022.aspx
     * @readonly
     * @type {string}
     */
    get comment() {
      return this.getStringItem(OutlookProperties.PR_COMMENT);
    }
    /**
     * Contains the creation date and time of a message.
     * https://msdn.microsoft.com/en-us/library/office/cc765677.aspx
     * @readonly
     * @type {Date}
     */
    get creationTime() {
      return this.getDateItem(OutlookProperties.PR_CREATION_TIME);
    }
    /**
     * Contains the date and time when the object or subobject was last modified.
     * https://msdn.microsoft.com/en-us/library/office/cc815689.aspx
     * @readonly
     * @type {Date}
     */
    get modificationTime() {
      return this.getDateItem(OutlookProperties.PR_LAST_MODIFICATION_TIME);
    }
    /**
     * Requests access to the user sub-node of the internal PST structure.
     */
    async requestAccessToUserSubNode() {
      return createPUSubNodeFrom(this._subNode);
    }
    /**
     * JSON stringify the object properties.  Large fields (like body) aren't included.
     * @returns {string}
     */
    toJSON() {
      const clone = Object.assign({
        messageClass: this.messageClass,
        emailAddress: this.emailAddress,
        subject: this.subject,
        addrType: this.addrType,
        comment: this.comment,
        creationTime: this.creationTime,
        modificationTime: this.modificationTime,
        importance: this.importance,
        transportMessageHeaders: this.transportMessageHeaders,
        clientSubmitTime: this.clientSubmitTime,
        receivedByName: this.receivedByName,
        sentRepresentingName: this.sentRepresentingName,
        sentRepresentingAddressType: this.sentRepresentingAddressType,
        sentRepresentingEmailAddress: this.sentRepresentingEmailAddress,
        conversationTopic: this.conversationTopic,
        receivedByAddressType: this.receivedByAddressType,
        receivedByAddress: this.receivedByAddress,
        isRead: this.isRead,
        isUnmodified: this.isUnmodified,
        isSubmitted: this.isSubmitted,
        isUnsent: this.isUnsent,
        hasAttachments: this.hasAttachments,
        isFromMe: this.isFromMe,
        isAssociated: this.isAssociated,
        isResent: this.isResent,
        acknowledgementMode: this.acknowledgementMode,
        originatorDeliveryReportRequested: this.originatorDeliveryReportRequested,
        readReceiptRequested: this.readReceiptRequested,
        recipientReassignmentProhibited: this.recipientReassignmentProhibited,
        originalSensitivity: this.originalSensitivity,
        sensitivity: this.sensitivity,
        rcvdRepresentingName: this.rcvdRepresentingName,
        bloriginalSubjectah: this.originalSubject,
        replyRecipientNames: this.replyRecipientNames,
        messageToMe: this.messageToMe,
        messageCcMe: this.messageCcMe,
        messageRecipMe: this.messageRecipMe,
        responseRequested: this.responseRequested,
        originalDisplayBcc: this.originalDisplayBcc,
        originalDisplayCc: this.originalDisplayCc,
        originalDisplayTo: this.originalDisplayTo,
        rcvdRepresentingAddrtype: this.rcvdRepresentingAddrtype,
        rcvdRepresentingEmailAddress: this.rcvdRepresentingEmailAddress,
        isNonReceiptNotificationRequested: this.isNonReceiptNotificationRequested,
        isOriginatorNonDeliveryReportRequested: this.isOriginatorNonDeliveryReportRequested,
        recipientType: this.recipientType,
        isReplyRequested: this.isReplyRequested,
        senderName: this.senderName,
        senderAddrtype: this.senderAddrtype,
        senderEmailAddress: this.senderEmailAddress,
        messageSize: this.messageSize,
        internetArticleNumber: this.internetArticleNumber,
        primarySendAccount: this.primarySendAccount,
        nextSendAcct: this.nextSendAcct,
        objectType: this.objectType,
        deleteAfterSubmit: this.deleteAfterSubmit,
        responsibility: this.responsibility,
        isRTFInSync: this.isRTFInSync,
        displayBCC: this.displayBCC,
        displayCC: this.displayCC,
        displayTo: this.displayTo,
        messageDeliveryTime: this.messageDeliveryTime,
        bodyPrefix: this.bodyPrefix,
        rtfSyncBodyCRC: this.rtfSyncBodyCRC,
        rtfSyncBodyCount: this.rtfSyncBodyCount,
        rtfSyncBodyTag: this.rtfSyncBodyTag,
        rtfSyncPrefixCount: this.rtfSyncPrefixCount,
        rtfSyncTrailingCount: this.rtfSyncTrailingCount,
        internetMessageId: this.internetMessageId,
        inReplyToId: this.inReplyToId,
        returnPath: this.returnPath,
        iconIndex: this.iconIndex,
        lastVerbExecutionTime: this.lastVerbExecutionTime,
        urlCompName: this.urlCompName,
        attrHidden: this.attrHidden,
        taskStartDate: this.taskStartDate,
        taskDueDate: this.taskDueDate,
        reminderSet: this.reminderSet,
        reminderDelta: this.reminderDelta,
        colorCategories: this.colorCategories,
        conversationId: this.conversationId,
        isConversationIndexTracking: this.isConversationIndexTracking,
        primaryNodeId: this.primaryNodeId
      }, this);
      return clone;
    }
  };
  PSTMessage.IMPORTANCE_LOW = 0;
  PSTMessage.IMPORTANCE_NORMAL = 1;
  PSTMessage.IMPORTANCE_HIGH = 2;
  PSTMessage.RECIPIENT_TYPE_TO = 1;
  PSTMessage.RECIPIENT_TYPE_CC = 2;

  // node_modules/@hiraokahypertools/pst-extractor/dist/PSTAppointment.class.js
  var PSTAppointment = class extends PSTMessage {
    /**
     *
     * @internal
     */
    constructor(rootProvider, node, subNode, propertyFinder) {
      super(rootProvider, node, subNode, propertyFinder);
    }
    /**
     * Specifies if a meeting request should be sent as an iCal message.
     * https://msdn.microsoft.com/en-us/library/office/cc839802.aspx
     * @readonly
     * @type {boolean}
     */
    get sendAsICAL() {
      return this.getBooleanItem(this._rootProvider.getNameToIdMapItem(OutlookProperties.PidLidSendMeetingAsIcal, OutlookProperties.PSETID_Appointment));
    }
    /**
     * Represents the user’s availability for an appointment.
     * https://msdn.microsoft.com/en-us/library/office/cc841972.aspx
     * @readonly
     * @type {number}
     */
    get busyStatus() {
      return this.getIntItem(this._rootProvider.getNameToIdMapItem(OutlookProperties.PidLidBusyStatus, OutlookProperties.PSETID_Appointment));
    }
    /**
     * The user is busy.
     * https://msdn.microsoft.com/en-us/library/office/cc841972.aspx
     * @readonly
     * @type {boolean}
     */
    get showAsBusy() {
      return this.busyStatus == 2;
    }
    /**
     * Represents the location of an appointment.
     * https://msdn.microsoft.com/en-us/library/office/cc842419.aspx
     * @readonly
     * @type {string}
     */
    get location() {
      return this.getStringItem(this._rootProvider.getNameToIdMapItem(OutlookProperties.PidLidLocation, OutlookProperties.PSETID_Appointment));
    }
    /**
     * Represents the date and time when an appointment begins.
     * https://msdn.microsoft.com/en-us/library/office/cc839929.aspx
     * @readonly
     * @type {Date}
     */
    get startTime() {
      return this.getDateItem(this._rootProvider.getNameToIdMapItem(OutlookProperties.PidLidAppointmentStartWhole, OutlookProperties.PSETID_Appointment));
    }
    /**
     * Represents the date and time that an appointment ends.
     * https://msdn.microsoft.com/en-us/library/office/cc815864.aspx
     * @readonly
     * @type {Date}
     */
    get endTime() {
      return this.getDateItem(this._rootProvider.getNameToIdMapItem(OutlookProperties.PidLidAppointmentEndWhole, OutlookProperties.PSETID_Appointment));
    }
    /**
     * Represents the length of time, in minutes, when an appointment is scheduled.
     * https://msdn.microsoft.com/en-us/library/office/cc842287.aspx
     * @readonly
     * @type {number}
     */
    get duration() {
      return this.getIntItem(this._rootProvider.getNameToIdMapItem(OutlookProperties.PidLidAppointmentDuration, OutlookProperties.PSETID_Appointment));
    }
    /**
     * Specifies the color to use when displaying the calendar.
     * https://msdn.microsoft.com/en-us/library/office/cc842274.aspx
     * @readonly
     * @type {number}
     */
    get color() {
      return this.getIntItem(this._rootProvider.getNameToIdMapItem(OutlookProperties.PidLidAppointmentColor, OutlookProperties.PSETID_Appointment));
    }
    /**
     * Specifies whether or not the event is all day.
     * https://msdn.microsoft.com/en-us/library/office/cc839901.aspx
     * @readonly
     * @type {boolean}
     */
    get subType() {
      return this.getIntItem(this._rootProvider.getNameToIdMapItem(OutlookProperties.PidLidAppointmentSubType, OutlookProperties.PSETID_Appointment)) != 0;
    }
    /**
     * Specifies a bit field that describes the state of the object.
     * https://msdn.microsoft.com/en-us/library/office/cc765762.aspx
     * @readonly
     * @type {number}
     */
    get meetingStatus() {
      return this.getIntItem(this._rootProvider.getNameToIdMapItem(OutlookProperties.PidLidAppointmentStateFlags, OutlookProperties.PSETID_Appointment));
    }
    /**
     * Specifies the response status of an attendee.
     * https://msdn.microsoft.com/en-us/library/office/cc839923.aspx
     * @readonly
     * @type {number}
     */
    get responseStatus() {
      return this.getIntItem(this._rootProvider.getNameToIdMapItem(OutlookProperties.PidLidResponseStatus, OutlookProperties.PSETID_Appointment));
    }
    /**
     * Specifies whether an appointment message is recurrent.
     * https://msdn.microsoft.com/en-us/library/office/cc765772.aspx
     * @readonly
     * @type {boolean}
     */
    get isRecurring() {
      return this.getBooleanItem(this._rootProvider.getNameToIdMapItem(OutlookProperties.PidLidRecurring, OutlookProperties.PSETID_Appointment));
    }
    /**
     * Specifies the date and time within the recurrence pattern that the exception will replace.
     * https://msdn.microsoft.com/en-us/library/office/cc842450.aspx
     * @readonly
     * @type {Date}
     */
    get recurrenceBase() {
      return this.getDateItem(this._rootProvider.getNameToIdMapItem(OutlookProperties.PidLidExceptionReplaceTime, OutlookProperties.PSETID_Appointment));
    }
    /**
     * Specifies the recurrence type of the recurring series.
     * https://msdn.microsoft.com/en-us/library/office/cc842135.aspx
     * @readonly
     * @type {number}
     */
    get recurrenceType() {
      return this.getIntItem(this._rootProvider.getNameToIdMapItem(OutlookProperties.PidLidRecurrenceType, OutlookProperties.PSETID_Appointment));
    }
    /**
     * Specifies a description of the recurrence pattern of the calendar object.
     * https://msdn.microsoft.com/en-us/library/office/cc815733.aspx
     * @readonly
     * @type {string}
     */
    get recurrencePattern() {
      return this.getStringItem(this._rootProvider.getNameToIdMapItem(OutlookProperties.PidLidRecurrencePattern, OutlookProperties.PSETID_Appointment));
    }
    /**
     * Specifies the dates and times when a recurring series occurs by using one of the recurrence patterns and ranges that are specified in [MS-OXOCAL].
     * https://msdn.microsoft.com/en-us/library/office/cc842017.aspx
     * @readonly
     */
    get recurrenceStructure() {
      return this.getBinaryItem(this._rootProvider.getNameToIdMapItem(OutlookProperties.PidLidAppointmentRecur, OutlookProperties.PSETID_Appointment));
    }
    /**
     * Contains a stream that maps to the persisted format of a TZREG structure, which describes the time zone to be used for the start and end time of a recurring appointment or meeting request.
     * https://msdn.microsoft.com/en-us/library/office/cc815376.aspx
     * @readonly
     */
    get timezone() {
      return this.getBinaryItem(this._rootProvider.getNameToIdMapItem(OutlookProperties.PidLidTimeZoneStruct, OutlookProperties.PSETID_Appointment));
    }
    /**
     * Specifies a list of all the attendees except for the organizer, including resources and unsendable attendees.
     * https://msdn.microsoft.com/en-us/library/office/cc815418.aspx
     * @readonly
     * @type {string}
     */
    get allAttendees() {
      return this.getStringItem(this._rootProvider.getNameToIdMapItem(OutlookProperties.PidLidAllAttendeesString, OutlookProperties.PSETID_Appointment));
    }
    /**
     * Contains a list of all the sendable attendees who are also required attendees.
     * https://msdn.microsoft.com/en-us/library/office/cc842502.aspx
     * @readonly
     * @type {string}
     */
    get toAttendees() {
      return this.getStringItem(this._rootProvider.getNameToIdMapItem(OutlookProperties.PidLidToAttendeesString, OutlookProperties.PSETID_Appointment));
    }
    /**
     * Contains a list of all the sendable attendees who are also optional attendees.
     * https://msdn.microsoft.com/en-us/library/office/cc839636.aspx
     * @readonly
     * @type {string}
     */
    get ccAttendees() {
      return this.getStringItem(this._rootProvider.getNameToIdMapItem(OutlookProperties.PidLidCcAttendeesString, OutlookProperties.PSETID_Appointment));
    }
    /**
     * Specifies the sequence number of a Meeting object.
     * https://msdn.microsoft.com/en-us/library/office/cc765937.aspx
     * @readonly
     * @type {number}
     */
    get appointmentSequence() {
      return this.getIntItem(this._rootProvider.getNameToIdMapItem(OutlookProperties.PidLidAppointmentSequence, OutlookProperties.PSETID_Appointment));
    }
    /**
     * Is a hosted meeting?
     * https://msdn.microsoft.com/en-us/library/ee200872(v=exchg.80).aspx
     * @readonly
     * @type {boolean}
     */
    get isOnlineMeeting() {
      return this.getBooleanItem(this._rootProvider.getNameToIdMapItem(OutlookProperties.PidLidConferencingCheck, OutlookProperties.PSETID_Appointment));
    }
    /**
     * Specifies the type of the meeting.
     * https://msdn.microsoft.com/en-us/library/ee158396(v=exchg.80).aspx
     * @readonly
     * @type {number}
     */
    get netMeetingType() {
      return this.getIntItem(this._rootProvider.getNameToIdMapItem(OutlookProperties.PidLidConferencingType, OutlookProperties.PSETID_Appointment));
    }
    /**
     * Specifies the directory server to be used.
     * https://msdn.microsoft.com/en-us/library/ee201516(v=exchg.80).aspx
     * @readonly
     * @type {string}
     */
    get netMeetingServer() {
      return this.getStringItem(this._rootProvider.getNameToIdMapItem(OutlookProperties.PidLidDirectory, OutlookProperties.PSETID_Appointment));
    }
    /**
     * Specifies the email address of the organizer.
     * https://msdn.microsoft.com/en-us/library/ee203317(v=exchg.80).aspx
     * @readonly
     * @type {string}
     */
    get netMeetingOrganizerAlias() {
      return this.getStringItem(this._rootProvider.getNameToIdMapItem(OutlookProperties.PidLidOrganizerAlias, OutlookProperties.PSETID_Appointment));
    }
    /**
     * Specifies the document to be launched when the user joins the meeting.
     * https://msdn.microsoft.com/en-us/library/ee204395(v=exchg.80).aspx
     * @readonly
     * @type {string}
     */
    get netMeetingDocumentPathName() {
      return this.getStringItem(this._rootProvider.getNameToIdMapItem(OutlookProperties.PidLidCollaborateDoc, OutlookProperties.PSETID_Appointment));
    }
    /**
     * The PidLidNetShowUrl property ([MS-OXPROPS] section 2.175) specifies the URL to be launched when the user joins the meeting
     * https://msdn.microsoft.com/en-us/library/ee179451(v=exchg.80).aspx
     * @readonly
     * @type {string}
     */
    get netShowURL() {
      return this.getStringItem(this._rootProvider.getNameToIdMapItem(OutlookProperties.PidLidNetShowUrl, OutlookProperties.PSETID_Appointment));
    }
    /**
     * Specifies the date and time at which the meeting-related object was sent.
     * https://msdn.microsoft.com/en-us/library/ee237112(v=exchg.80).aspx
     * @readonly
     * @type {Date}
     */
    get attendeeCriticalChange() {
      return this.getDateItem(this._rootProvider.getNameToIdMapItem(OutlookProperties.PidLidAttendeeCriticalChange, OutlookProperties.PSETID_Meeting));
    }
    /**
     * Indicates that this meeting response is a counter proposal.
     * https://msdn.microsoft.com/en-us/magazine/cc815846.aspx
     * @readonly
     * @type {boolean}
     */
    get appointmentCounterProposal() {
      return this.getBooleanItem(this._rootProvider.getNameToIdMapItem(OutlookProperties.PidLidAppointmentCounterProposal, OutlookProperties.PSETID_Appointment));
    }
    /**
     * Indicates whether the user did not include any text in the body of the Meeting Response object.
     * https://msdn.microsoft.com/en-us/library/ee159822(v=exchg.80).aspx
     * @readonly
     * @type {boolean}
     */
    get isSilent() {
      return this.getBooleanItem(this._rootProvider.getNameToIdMapItem(OutlookProperties.PidLidIsSilent, OutlookProperties.PSETID_Meeting));
    }
    /**
     * Identifies required attendees for the appointment or meeting.
     * https://msdn.microsoft.com/en-us/library/ee160700(v=exchg.80).aspx
     * @readonly
     * @type {string}
     */
    get requiredAttendees() {
      return this.getStringItem(this._rootProvider.getNameToIdMapItem(OutlookProperties.PidLidRequiredAttendees, OutlookProperties.PSETID_Meeting));
    }
    /**
     * Contains the Windows Locale ID of the end-user who created this message.
     * https://msdn.microsoft.com/en-us/library/ee201602(v=exchg.80).aspx
     * @readonly
     * @type {number}
     */
    get localeId() {
      return this.getIntItem(OutlookProperties.PidTagMessageLocaleId);
    }
    /**
     * JSON stringify the object properties.  Large fields (like body) aren't included.
     * @returns {string}
     */
    toJSON() {
      const clone = Object.assign({
        messageClass: this.messageClass,
        subject: this.subject,
        importance: this.importance,
        transportMessageHeaders: this.transportMessageHeaders,
        sendAsICAL: this.sendAsICAL,
        busyStatus: this.busyStatus,
        showAsBusy: this.showAsBusy,
        location: this.location,
        startTime: this.startTime,
        endTime: this.endTime,
        duration: this.duration,
        color: this.color,
        subType: this.subType,
        meetingStatus: this.meetingStatus,
        isRecurring: this.isRecurring,
        recurrenceBase: this.recurrenceBase,
        recurrenceType: this.recurrenceType,
        recurrencePattern: this.recurrencePattern,
        recurrenceStructure: this.recurrenceStructure,
        timezone: this.timezone,
        allAttendees: this.allAttendees,
        toAttendees: this.toAttendees,
        ccAttendees: this.ccAttendees,
        appointmentSequence: this.appointmentSequence,
        isOnlineMeeting: this.isOnlineMeeting,
        netMeetingType: this.netMeetingType,
        netMeetingServer: this.netMeetingServer,
        netMeetingOrganizerAlias: this.netMeetingOrganizerAlias,
        netMeetingDocumentPathName: this.netMeetingDocumentPathName,
        attendeeCriticalChange: this.attendeeCriticalChange,
        appointmentCounterProposal: this.appointmentCounterProposal,
        isSilent: this.isSilent,
        requiredAttendees: this.requiredAttendees,
        localeId: this.localeId,
        primaryNodeId: this.primaryNodeId
      }, this);
      return clone;
    }
  };

  // node_modules/@hiraokahypertools/pst-extractor/dist/PSTContact.class.js
  var PSTContact = class extends PSTMessage {
    /**
     *
     * @internal
     */
    constructor(rootProvider, node, subNode, propertyFinder) {
      super(rootProvider, node, subNode, propertyFinder);
    }
    /**
     * Contains the recipient's account name.
     * https://msdn.microsoft.com/en-us/library/office/cc842401.aspx
     * @readonly
     * @type {string}
     */
    get account() {
      return this.getStringItem(OutlookProperties.PR_ACCOUNT);
    }
    /**
     * Contains a telephone number that the message recipient can use to reach the sender.
     * https://msdn.microsoft.com/en-us/library/office/cc839943.aspx
     * @readonly
     * @type {string}
     */
    get callbackTelephoneNumber() {
      return this.getStringItem(OutlookProperties.PR_CALLBACK_TELEPHONE_NUMBER);
    }
    /**
     * Contains a generational abbreviation that follows the full name of the recipient.
     * https://msdn.microsoft.com/en-us/library/office/cc842136.aspx
     * @readonly
     * @type {string}
     */
    get generation() {
      return this.getStringItem(OutlookProperties.PR_GENERATION);
    }
    /**
     * Contains the first or given name of the recipient.
     * https://msdn.microsoft.com/en-us/library/office/cc815351.aspx
     * @readonly
     * @type {string}
     */
    get givenName() {
      return this.getStringItem(OutlookProperties.PR_GIVEN_NAME);
    }
    /**
     * Contains a government identifier for the recipient.
     * https://msdn.microsoft.com/en-us/library/office/cc815890.aspx
     * @readonly
     * @type {string}
     */
    get governmentIdNumber() {
      return this.getStringItem(OutlookProperties.PR_GOVERNMENT_ID_NUMBER);
    }
    /**
     * Contains the primary telephone number of the recipient's place of business.
     * https://msdn.microsoft.com/en-us/library/office/cc839937.aspx
     * @readonly
     * @type {string}
     */
    get businessTelephoneNumber() {
      return this.getStringItem(OutlookProperties.PR_BUSINESS_TELEPHONE_NUMBER);
    }
    /**
     * Contains the primary telephone number of the recipient's home.
     * https://msdn.microsoft.com/en-us/library/office/cc815389.aspx
     * @readonly
     * @type {string}
     */
    get homeTelephoneNumber() {
      return this.getStringItem(OutlookProperties.PR_HOME_TELEPHONE_NUMBER);
    }
    /**
     * Contains the initials for parts of the full name of the recipient.
     * https://msdn.microsoft.com/en-us/library/office/cc839843.aspx
     * @readonly
     * @type {string}
     */
    get initials() {
      return this.getStringItem(OutlookProperties.PR_INITIALS);
    }
    /**
     * Contains a keyword that identifies the recipient to the recipient's system administrator.
     * https://msdn.microsoft.com/en-us/library/office/cc842250.aspx
     * @readonly
     * @type {string}
     */
    get keyword() {
      return this.getStringItem(OutlookProperties.PR_KEYWORD);
    }
    /**
     * Contains a value that indicates the language in which the messaging user is writing messages.
     * https://msdn.microsoft.com/en-us/library/office/cc839724.aspx
     * @readonly
     * @type {string}
     */
    get language() {
      return this.getStringItem(OutlookProperties.PR_LANGUAGE);
    }
    /**
     * Contains the location of the recipient in a format that is useful to the recipient's organization.
     * https://msdn.microsoft.com/en-us/library/office/cc815567.aspx
     * @readonly
     * @type {string}
     */
    get location() {
      return this.getStringItem(OutlookProperties.PR_LOCATION);
    }
    /**
     * Contains the common name of the message handling system.
     * https://msdn.microsoft.com/en-us/library/office/cc842474.aspx
     * @readonly
     * @type {string}
     */
    get mhsCommonName() {
      return this.getStringItem(OutlookProperties.PR_MHS_COMMON_NAME);
    }
    /**
     * Contains an organizational ID number for the contact, such as an employee ID number.
     * https://msdn.microsoft.com/en-us/library/office/cc765672.aspx
     * @readonly
     * @type {string}
     */
    get organizationalIdNumber() {
      return this.getStringItem(OutlookProperties.PR_ORGANIZATIONAL_ID_NUMBER);
    }
    /**
     * Contains the last or surname of the recipient.
     * https://msdn.microsoft.com/en-us/library/office/cc765704.aspx
     * @readonly
     * @type {string}
     */
    get surname() {
      return this.getStringItem(OutlookProperties.PR_SURNAME);
    }
    /**
     * Contains the original display name for an entry copied from an address book to a personal address book or other writable address book.
     * https://msdn.microsoft.com/en-us/library/office/cc765709.aspx
     * @readonly
     * @type {string}
     */
    get originalDisplayName() {
      return this.getStringItem(OutlookProperties.PR_ORIGINAL_DISPLAY_NAME);
    }
    /**
     * Contains the recipient's postal address.
     * https://msdn.microsoft.com/en-us/library/office/cc842549.aspx
     * @readonly
     * @type {string}
     */
    get postalAddress() {
      return this.getStringItem(OutlookProperties.PR_POSTAL_ADDRESS);
    }
    /**
     * Contains the recipient's company name.
     * https://msdn.microsoft.com/en-us/library/office/cc842192.aspx
     * @readonly
     * @type {string}
     */
    get companyName() {
      return this.getStringItem(OutlookProperties.PT_UNICODE);
    }
    /**
     * Contains the recipient's job title.
     * https://msdn.microsoft.com/en-us/library/office/cc815831.aspx
     * @readonly
     * @type {string}
     */
    get title() {
      return this.getStringItem(OutlookProperties.PR_TITLE);
    }
    /**
     * Contains a name for the department in which the recipient works.
     * https://msdn.microsoft.com/en-us/library/office/cc839825.aspx
     * @readonly
     * @type {string}
     */
    get departmentName() {
      return this.getStringItem(OutlookProperties.PR_DEPARTMENT_NAME);
    }
    /**
     * Contains the recipient's office location.
     * https://msdn.microsoft.com/en-us/library/office/cc842269.aspx
     * @readonly
     * @type {string}
     */
    get officeLocation() {
      return this.getStringItem(OutlookProperties.PR_OFFICE_LOCATION);
    }
    /**
     * Contains the recipient's primary telephone number.
     * https://msdn.microsoft.com/en-us/library/office/cc839969.aspx
     * @readonly
     * @type {string}
     */
    get primaryTelephoneNumber() {
      return this.getStringItem(OutlookProperties.PR_PRIMARY_TELEPHONE_NUMBER);
    }
    /**
     * Contains a secondary telephone number at the recipient's place of business.
     * https://msdn.microsoft.com/en-us/library/office/cc841990.aspx
     * @readonly
     * @type {string}
     */
    get business2TelephoneNumber() {
      return this.getStringItem(OutlookProperties.PR_BUSINESS2_TELEPHONE_NUMBER);
    }
    /**
     * Contains the recipient's cellular telephone number.
     * https://msdn.microsoft.com/en-us/library/office/cc839798.aspx
     * @readonly
     * @type {string}
     */
    get mobileTelephoneNumber() {
      return this.getStringItem(OutlookProperties.PR_MOBILE_TELEPHONE_NUMBER);
    }
    /**
     * Contains the recipient's radio telephone number.
     * https://msdn.microsoft.com/en-us/library/office/cc839806.aspx
     * @readonly
     * @type {string}
     */
    get radioTelephoneNumber() {
      return this.getStringItem(OutlookProperties.PR_RADIO_TELEPHONE_NUMBER);
    }
    /**
     * Contains the recipient's car telephone number.
     * https://msdn.microsoft.com/en-us/library/office/cc815394.aspx
     * @readonly
     * @type {string}
     */
    get carTelephoneNumber() {
      return this.getStringItem(OutlookProperties.PR_CAR_TELEPHONE_NUMBER);
    }
    /**
     * Contains an alternate telephone number for the recipient.
     * https://msdn.microsoft.com/en-us/library/office/cc839561.aspx
     * @readonly
     * @type {string}
     */
    get otherTelephoneNumber() {
      return this.getStringItem(OutlookProperties.PR_OTHER_TELEPHONE_NUMBER);
    }
    /**
     * Contains a recipient's display name in a secure form that cannot be changed.
     * https://msdn.microsoft.com/en-us/library/office/cc815723.aspx
     * @readonly
     * @type {string}
     */
    get transmittableDisplayName() {
      return this.getStringItem(OutlookProperties.PR_TRANSMITABLE_DISPLAY_NAME);
    }
    /**
     * Contains the recipient's pager telephone number.
     * https://msdn.microsoft.com/en-us/library/office/cc765824.aspx
     * @readonly
     * @type {string}
     */
    get pagerTelephoneNumber() {
      return this.getStringItem(OutlookProperties.PR_PAGER_TELEPHONE_NUMBER);
    }
    /**
     * Contains the telephone number of the recipient's primary fax machine.
     * https://msdn.microsoft.com/en-us/library/office/cc815713.aspx
     * @readonly
     * @type {string}
     */
    get primaryFaxNumber() {
      return this.getStringItem(OutlookProperties.PR_PRIMARY_FAX_NUMBER);
    }
    /**
     * Contains the telephone number of the recipient's business fax machine.
     * https://msdn.microsoft.com/en-us/library/office/cc765799.aspx
     * @readonly
     * @type {string}
     */
    get businessFaxNumber() {
      return this.getStringItem(OutlookProperties.PR_BUSINESS_FAX_NUMBER);
    }
    /**
     * Contains the telephone number of the recipient's home fax machine.
     * https://msdn.microsoft.com/en-us/library/office/cc842109.aspx
     * @readonly
     * @type {string}
     */
    get homeFaxNumber() {
      return this.getStringItem(OutlookProperties.PR_HOME_FAX_NUMBER);
    }
    /**
     * Contains the name of the recipient's country/region.
     * https://msdn.microsoft.com/en-us/library/office/cc842494.aspx
     * @readonly
     * @type {string}
     */
    get businessAddressCountry() {
      return this.getStringItem(OutlookProperties.PR_COUNTRY);
    }
    /**
     * Contains the name of the recipient's locality, such as the town or city.
     * https://msdn.microsoft.com/en-us/library/office/cc815711.aspx
     * @readonly
     * @type {string}
     */
    get businessAddressCity() {
      return this.getStringItem(OutlookProperties.PR_LOCALITY);
    }
    /**
     * Contains the name of the recipient's state or province.
     * https://msdn.microsoft.com/en-us/library/office/cc839544.aspx
     * @readonly
     * @type {string}
     */
    get businessAddressStateOrProvince() {
      return this.getStringItem(OutlookProperties.PR_STATE_OR_PROVINCE);
    }
    /**
     * Contains the recipient's street address.
     * https://msdn.microsoft.com/en-us/library/office/cc765810.aspx
     * @readonly
     * @type {string}
     */
    get businessAddressStreet() {
      return this.getStringItem(OutlookProperties.PR_STREET_ADDRESS);
    }
    /**
     * Contains the postal code for the recipient's postal address.
     * https://msdn.microsoft.com/en-us/library/office/cc839851.aspx
     * @readonly
     * @type {string}
     */
    get businessPostalCode() {
      return this.getStringItem(OutlookProperties.PR_POSTAL_CODE);
    }
    /**
     * Contains the number or identifier of the recipient's post office box.
     * https://msdn.microsoft.com/en-us/library/office/cc815522.aspx
     * @readonly
     * @type {string}
     */
    get businessPoBox() {
      return this.getStringItem(OutlookProperties.PR_POST_OFFICE_BOX);
    }
    /**
     * Contains the recipient's telex number.
     * https://msdn.microsoft.com/en-us/library/office/cc765894.aspx
     * @readonly
     * @type {string}
     */
    get telexNumber() {
      return this.getStringItem(OutlookProperties.PR_TELEX_NUMBER);
    }
    /**
     * Contains the recipient's ISDN-capable telephone number.
     * https://msdn.microsoft.com/en-us/library/office/cc765863.aspx
     * @readonly
     * @type {string}
     */
    get isdnNumber() {
      return this.getStringItem(OutlookProperties.PR_ISDN_NUMBER);
    }
    /**
     * Contains the telephone number of the recipient's administrative assistant.
     * https://msdn.microsoft.com/en-us/library/office/cc840012.aspx
     * @readonly
     * @type {string}
     */
    get assistantTelephoneNumber() {
      return this.getStringItem(OutlookProperties.PR_ASSISTANT_TELEPHONE_NUMBER);
    }
    /**
     * Contains a secondary telephone number at the recipient's home.
     * https://msdn.microsoft.com/en-us/library/office/cc815540.aspx
     * @readonly
     * @type {string}
     */
    get home2TelephoneNumber() {
      return this.getStringItem(OutlookProperties.PR_HOME2_TELEPHONE_NUMBER);
    }
    /**
     * Contains the name of the recipient's administrative assistant.
     * https://msdn.microsoft.com/en-us/library/office/cc815319.aspx
     * @readonly
     * @type {string}
     */
    get assistant() {
      return this.getStringItem(OutlookProperties.PR_ASSISTANT);
    }
    /**
     * Contains the names of the hobbies of the messaging user.
     * https://msdn.microsoft.com/en-us/library/office/cc815391.aspx
     * @readonly
     * @type {string}
     */
    get hobbies() {
      return this.getStringItem(OutlookProperties.PR_HOBBIES);
    }
    /**
     * Contains the middle name of a contact.
     * https://msdn.microsoft.com/en-us/library/office/cc815329.aspx
     * @readonly
     * @type {string}
     */
    get middleName() {
      return this.getStringItem(OutlookProperties.PR_MIDDLE_NAME);
    }
    /**
     * Contains the display name prefix (such as Miss, Mr., Mrs.) for the messaging user.
     * https://msdn.microsoft.com/en-us/library/office/cc765538.aspx
     * @readonly
     * @type {string}
     */
    get displayNamePrefix() {
      return this.getStringItem(OutlookProperties.PR_DISPLAY_NAME_PREFIX);
    }
    /**
     * Contains the profession of the user.
     * https://msdn.microsoft.com/en-us/library/office/cc765792.aspx
     * @readonly
     * @type {string}
     */
    get profession() {
      return this.getStringItem(OutlookProperties.PR_PROFESSION);
    }
    /**
     * Contains the name of the mail user's referral.
     * https://msdn.microsoft.com/en-us/library/office/cc765803.aspx
     * @readonly
     * @type {string}
     */
    get preferredByName() {
      return this.getStringItem(OutlookProperties.PR_REFERRED_BY_NAME);
    }
    /**
     * Contains the user’s spouse name.
     * https://msdn.microsoft.com/en-us/library/office/cc765832.aspx
     * @readonly
     * @type {string}
     */
    get spouseName() {
      return this.getStringItem(OutlookProperties.PR_SPOUSE_NAME);
    }
    /**
     * Contains the name of the network used to transmit the message.
     * https://msdn.microsoft.com/en-us/library/office/cc839633.aspx
     * @readonly
     * @type {string}
     */
    get computerNetworkName() {
      return this.getStringItem(OutlookProperties.PR_COMPUTER_NETWORK_NAME);
    }
    /**
     * Contains the contact’s customer ID number.
     * https://msdn.microsoft.com/en-us/library/office/cc842178.aspx
     * @readonly
     * @type {string}
     */
    get customerId() {
      return this.getStringItem(OutlookProperties.PR_CUSTOMER_ID);
    }
    /**
     * Contains the telephone number for the contact’s text telephone (TTY) or telecommunication device for the deaf (TDD).
     * https://msdn.microsoft.com/en-us/library/office/cc765580.aspx
     * @readonly
     * @type {string}
     */
    get ttytddPhoneNumber() {
      return this.getStringItem(OutlookProperties.PR_TTYTDD_PHONE_NUMBER);
    }
    /**
     * Contains the contact’s File Transfer Protocol (FTP) URL. FTP is a protocol that is used to transfer data, as specified in [RFC959].
     * https://msdn.microsoft.com/en-us/library/office/cc839830.aspx
     * @readonly
     * @type {string}
     */
    get ftpSite() {
      return this.getStringItem(OutlookProperties.PR_FTP_SITE);
    }
    /**
     * Contains the name of the recipient's manager.
     * https://msdn.microsoft.com/en-us/library/office/cc842009.aspx
     * @readonly
     * @type {string}
     */
    get managerName() {
      return this.getStringItem(OutlookProperties.PR_MANAGER_NAME);
    }
    /**
     * Contains the nickname of the contact.
     * https://msdn.microsoft.com/en-us/library/office/cc765603.aspx
     * @readonly
     * @type {string}
     */
    get nickname() {
      return this.getStringItem(OutlookProperties.PR_NICKNAME);
    }
    /**
     * Contains the URL of a user's personal home page.
     * https://msdn.microsoft.com/en-us/library/office/cc765751.aspx
     * @readonly
     * @type {string}
     */
    get personalHomePage() {
      return this.getStringItem(OutlookProperties.PR_PERSONAL_HOME_PAGE);
    }
    /**
     * Contains the URL of the home page for the business.
     * https://msdn.microsoft.com/en-us/library/office/cc842385.aspx
     * @readonly
     * @type {string}
     */
    get businessHomePage() {
      return this.getStringItem(OutlookProperties.PR_BUSINESS_HOME_PAGE);
    }
    /**
     * Get the note associated with the contact.
     * @readonly
     * @type {string}
     */
    get note() {
      return this.getStringItem(26137);
    }
    /**
     * Get a named string item from the map
     * @param {number} key
     * @returns {string}
     */
    getNamedStringItem(key) {
      const id = this._rootProvider.getNameToIdMapItem(key, OutlookProperties.PSETID_Address);
      if (id != -1) {
        return this.getStringItem(id);
      }
      return "";
    }
    /**
     * Contains the main telephone number for a company
     * https://msdn.microsoft.com/en-us/library/office/cc839651.aspx
     * @readonly
     * @type {string}
     */
    get companyMainPhoneNumber() {
      return this.getStringItem(OutlookProperties.PR_COMPANY_MAIN_PHONE_NUMBER);
    }
    /**
     * Contains a list of names of children
     * https://msdn.microsoft.com/en-us/library/office/cc839533.aspx
     * @readonly
     * @type {string}
     */
    get childrensNames() {
      return this.getStringItem(OutlookProperties.PR_CHILDRENS_NAMES);
    }
    /**
     * Contains the city for the recipient's home address.
     * https://msdn.microsoft.com/en-us/library/office/cc815582.aspx
     * @readonly
     * @type {string}
     */
    get homeAddressCity() {
      return this.getStringItem(OutlookProperties.PR_HOME_ADDRESS_CITY);
    }
    /**
     * Contains the county in a contact's address.
     * https://msdn.microsoft.com/en-us/library/office/cc842548.aspx
     * @readonly
     * @type {string}
     */
    get homeAddressCountry() {
      return this.getStringItem(OutlookProperties.PR_HOME_ADDRESS_COUNTRY);
    }
    /**
     * Contains the postal code for the user's home address.
     * https://msdn.microsoft.com/en-us/library/office/cc815880.aspx
     * @readonly
     * @type {string}
     */
    get homeAddressPostalCode() {
      return this.getStringItem(OutlookProperties.PR_HOME_ADDRESS_POSTAL_CODE);
    }
    /**
     * Contains the state or province portion of a user's address.
     * https://msdn.microsoft.com/en-us/library/office/cc839958.aspx
     * @readonly
     * @type {string}
     */
    get homeAddressStateOrProvince() {
      return this.getStringItem(OutlookProperties.PR_HOME_ADDRESS_STATE_OR_PROVINCE);
    }
    /**
     * Contains the street portion of a user's address.
     * https://msdn.microsoft.com/en-us/library/office/cc841997.aspx
     * @readonly
     * @type {string}
     */
    get homeAddressStreet() {
      return this.getStringItem(OutlookProperties.PR_HOME_ADDRESS_STREET);
    }
    /**
     * Contains the post office box information for a user's address.
     * https://msdn.microsoft.com/en-us/library/office/cc842440.aspx
     * @readonly
     * @type {string}
     */
    get homeAddressPostOfficeBox() {
      return this.getStringItem(OutlookProperties.PR_HOME_ADDRESS_POST_OFFICE_BOX);
    }
    /**
     * Contains the name of the mail user's other locality, such as the town or city.
     * https://msdn.microsoft.com/en-us/library/office/cc765881.aspx
     * @readonly
     * @type {string}
     */
    get otherAddressCity() {
      return this.getStringItem(OutlookProperties.PR_OTHER_ADDRESS_CITY);
    }
    /**
     * Contains the mail user's other country/region.
     * https://msdn.microsoft.com/en-us/library/office/cc765814.aspx
     * @readonly
     * @type {string}
     */
    get otherAddressCountry() {
      return this.getStringItem(OutlookProperties.PR_OTHER_ADDRESS_CITY);
    }
    /**
     * Contains the postal code for the mail user's other postal address.
     * https://msdn.microsoft.com/en-us/library/office/cc842261.aspx
     * @readonly
     * @type {string}
     */
    get otherAddressPostalCode() {
      return this.getStringItem(OutlookProperties.PR_OTHER_ADDRESS_POSTAL_CODE);
    }
    /**
     * Contains the name of state or province used in the other address.
     * https://msdn.microsoft.com/en-us/library/office/cc815782.aspx
     * @readonly
     * @type {string}
     */
    get otherAddressStateOrProvince() {
      return this.getStringItem(OutlookProperties.PR_OTHER_ADDRESS_STATE_OR_PROVINCE);
    }
    /**
     * Contains the mail user's other street address.
     * https://msdn.microsoft.com/en-us/library/office/cc839546.aspx
     * @readonly
     * @type {string}
     */
    get otherAddressStreet() {
      return this.getStringItem(OutlookProperties.PR_OTHER_ADDRESS_STREET);
    }
    /**
     * Contains the post office box for a contact's other address.
     * https://msdn.microsoft.com/en-us/library/office/cc842396.aspx
     * @readonly
     * @type {string}
     */
    get otherAddressPostOfficeBox() {
      return this.getStringItem(OutlookProperties.PR_OTHER_ADDRESS_POST_OFFICE_BOX);
    }
    ///////////////////////////////////////////////////
    // Below are the values from the name to id map...
    ///////////////////////////////////////////////////
    /**
     * Specifies the name under which the contact is filed when displaying a list of contacts.
     * https://msdn.microsoft.com/en-us/library/office/cc842002.aspx
     * @readonly
     * @type {string}
     */
    get fileUnder() {
      return this.getNamedStringItem(OutlookProperties.PidLidFileUnder);
    }
    /**
     * Specifies the complete address of the contact’s home address.
     * https://msdn.microsoft.com/en-us/library/office/cc839539.aspx
     * @readonly
     * @type {string}
     */
    get homeAddress() {
      return this.getNamedStringItem(OutlookProperties.PidLidHomeAddress);
    }
    /**
     * Specifies the contact's complete work address.
     * https://msdn.microsoft.com/en-us/library/office/cc815905.aspx
     * @readonly
     * @type {string}
     */
    get workAddress() {
      return this.getNamedStringItem(OutlookProperties.PidLidWorkAddress);
    }
    /**
     * Specifies the complete address of the contact’s other address.
     * https://msdn.microsoft.com/en-us/library/office/cc815383.aspx
     * @readonly
     * @type {string}
     */
    get otherAddress() {
      return this.getNamedStringItem(OutlookProperties.PidLidOtherAddress);
    }
    /**
     * Specifies which physical address is the contact’s mailing address.
     * https://msdn.microsoft.com/en-us/library/office/cc815430.aspx
     * @readonly
     * @type {number}
     */
    get postalAddressId() {
      return this.getIntItem(this._rootProvider.getNameToIdMapItem(OutlookProperties.PidLidPostalAddressId, OutlookProperties.PSETID_Address));
    }
    /**
     * Specifies the contact’s business Web page URL.
     * https://msdn.microsoft.com/en-us/library/office/cc842001.aspx
     * @readonly
     * @type {string}
     */
    get html() {
      return this.getNamedStringItem(OutlookProperties.PidLidHtml);
    }
    /**
     * Specifies the street portion of the contact's work mailing address.
     * https://msdn.microsoft.com/en-us/library/office/cc815537.aspx
     * @readonly
     * @type {string}
     */
    get workAddressStreet() {
      return this.getNamedStringItem(OutlookProperties.PidLidWorkAddressStreet);
    }
    /**
     * Specifies the city or locality portion of the contact's work address.
     * https://msdn.microsoft.com/en-us/library/office/cc765923.aspx
     * @readonly
     * @type {string}
     */
    get workAddressCity() {
      return this.getNamedStringItem(OutlookProperties.PidLidWorkAddressCity);
    }
    /**
     * Specifies the state or province portion of the contact's work mailing address.
     * https://msdn.microsoft.com/en-us/library/office/cc842152.aspx
     * @readonly
     * @type {string}
     */
    get workAddressState() {
      return this.getNamedStringItem(OutlookProperties.PidLidWorkAddressState);
    }
    /**
     * Specifies the postal code (ZIP code) portion of the contact's work address.
     * https://msdn.microsoft.com/en-us/library/office/cc842066.aspx
     * @readonly
     * @type {string}
     */
    get workAddressPostalCode() {
      return this.getNamedStringItem(OutlookProperties.PidLidWorkAddressPostalCode);
    }
    /**
     * Specifies the country or region portion of the contact's work address.
     * https://msdn.microsoft.com/en-us/library/office/cc765698.aspx
     * @readonly
     * @type {string}
     */
    get workAddressCountry() {
      return this.getNamedStringItem(OutlookProperties.PidLidWorkAddressCountry);
    }
    /**
     * Specifies the post office box portion of the contact's work.
     * https://msdn.microsoft.com/en-us/library/office/cc815563.aspx
     * @readonly
     * @type {string}
     */
    get workAddressPostOfficeBox() {
      return this.getNamedStringItem(OutlookProperties.PidLidWorkAddressPostOfficeBox);
    }
    /**
     * Specifies the contact’s instant messaging address.
     * https://msdn.microsoft.com/en-us/library/office/cc815607.aspx
     * @readonly
     * @type {string}
     */
    get instantMessagingAddress() {
      return this.getNamedStringItem(OutlookProperties.PidLidInstantMessagingAddress);
    }
    /**
     * Specifies the user-readable display name for the first e-mail address.
     * https://msdn.microsoft.com/en-us/library/office/cc815460.aspx
     * @readonly
     * @type {string}
     */
    get email1DisplayName() {
      return this.getNamedStringItem(OutlookProperties.PidLidEmail1DisplayName);
    }
    /**
     * Specifies the address type of the first e-mail address.
     * https://msdn.microsoft.com/en-us/library/office/cc815570.aspx
     * @readonly
     * @type {string}
     */
    get email1AddressType() {
      return this.getNamedStringItem(OutlookProperties.PidLidEmail1AddressType);
    }
    /**
     * Specifies the first e-mail address of the contact.
     * https://msdn.microsoft.com/en-us/library/office/cc842050.aspx
     * @readonly
     * @type {string}
     */
    get email1EmailAddress() {
      return this.getNamedStringItem(OutlookProperties.PidLidEmail1EmailAddress);
    }
    /**
     * Specifies the first display name that corresponds to the e-mail address that is specified for the contact.
     * https://msdn.microsoft.com/en-us/library/office/cc815564.aspx
     * @readonly
     * @type {string}
     */
    get email1OriginalDisplayName() {
      return this.getNamedStringItem(OutlookProperties.PidLidEmail1OriginalDisplayName);
    }
    /**
     * Specifies the user-readable display name for the second e-mail address.
     * https://msdn.microsoft.com/en-us/library/office/cc839675.aspx
     * @readonly
     * @type {string}
     */
    get email2DisplayName() {
      return this.getNamedStringItem(OutlookProperties.PidLidEmail2DisplayName);
    }
    /**
     * Specifies the address type of the second e-mail address.
     * https://msdn.microsoft.com/en-us/library/office/cc815361.aspx
     * @readonly
     * @type {string}
     */
    get email2AddressType() {
      return this.getNamedStringItem(OutlookProperties.PidLidEmail2DisplayName);
    }
    /**
     * Specifies the second e-mail address of the contact.
     * https://msdn.microsoft.com/en-us/library/office/cc842205.aspx
     * @readonly
     * @type {string}
     */
    get email2EmailAddress() {
      return this.getNamedStringItem(OutlookProperties.PidLidEmail2EmailAddress);
    }
    /**
     * Specifies the second display name that corresponds to the e-mail address specified for the contact.
     * https://msdn.microsoft.com/en-us/library/office/cc765618.aspx
     * @readonly
     * @type {string}
     */
    get email2OriginalDisplayName() {
      return this.getNamedStringItem(OutlookProperties.PidLidEmail2OriginalDisplayName);
    }
    /**
     * Specifies the user-readable display name for the third e-mail address.
     * https://msdn.microsoft.com/en-us/library/office/cc815669.aspx
     * @readonly
     * @type {string}
     */
    get email3DisplayName() {
      return this.getNamedStringItem(OutlookProperties.PidLidEmail3DisplayName);
    }
    /**
     * Specifies the address type of the third e-mail address.
     * https://msdn.microsoft.com/en-us/library/office/cc842438.aspx
     * @readonly
     * @type {string}
     */
    get email3AddressType() {
      return this.getNamedStringItem(OutlookProperties.PidLidEmail3AddressType);
    }
    /**
     * Specifies the third e-mail address of the contact.
     * https://msdn.microsoft.com/en-us/library/office/cc815504.aspx
     * @readonly
     * @type {string}
     */
    get email3EmailAddress() {
      return this.getNamedStringItem(OutlookProperties.PidLidEmail3EmailAddress);
    }
    /**
     * Specifies the third display name that corresponds to the e-mail address that is specified for the contact.
     * https://msdn.microsoft.com/en-us/library/office/cc815833.aspx
     * @readonly
     * @type {string}
     */
    get email3OriginalDisplayName() {
      return this.getNamedStringItem(OutlookProperties.PidLidEmail3OriginalDisplayName);
    }
    /**
     * Specifies the address type for the business fax address for a contact.
     * https://msdn.microsoft.com/en-us/library/office/cc842026.aspx
     * @readonly
     * @type {string}
     */
    get fax1AddressType() {
      return this.getNamedStringItem(OutlookProperties.PidLidFax1AddressType);
    }
    /**
     * Specifies the e-mail address of the contact’s business fax.
     * https://msdn.microsoft.com/en-us/library/office/cc765813.aspx
     * @readonly
     * @type {string}
     */
    get fax1EmailAddress() {
      return this.getNamedStringItem(OutlookProperties.PidLidFax1EmailAddress);
    }
    /**
     * Specifies the original display name of the contact’s business fax address.
     * https://msdn.microsoft.com/en-us/library/office/cc765694.aspx
     * @readonly
     * @type {string}
     */
    get fax1OriginalDisplayName() {
      return this.getNamedStringItem(OutlookProperties.PidLidFax1OriginalDisplayName);
    }
    /**
     * Specifies the address type for the contact’s home fax address.
     * https://msdn.microsoft.com/en-us/library/office/cc839741.aspx
     * @readonly
     * @type {string}
     */
    get fax2AddressType() {
      return this.getNamedStringItem(OutlookProperties.PidLidFax2AddressType);
    }
    /**
     * Specifies the e-mail address of the contact’s home fax address.
     * https://msdn.microsoft.com/en-us/library/office/cc765668.aspx
     * @readonly
     * @type {string}
     */
    get fax2EmailAddress() {
      return this.getNamedStringItem(OutlookProperties.PidLidFax2EmailAddress);
    }
    /**
     * Specifies the original display name of the contact’s home fax address.
     * https://msdn.microsoft.com/en-us/library/office/cc842101.aspx
     * @readonly
     * @type {string}
     */
    get fax2OriginalDisplayName() {
      return this.getNamedStringItem(OutlookProperties.PidLidFax2OriginalDisplayName);
    }
    /**
     * Specifies the address type for the other contact’s fax address.
     * https://msdn.microsoft.com/en-us/library/office/cc839752.aspx
     * @readonly
     * @type {string}
     */
    get fax3AddressType() {
      return this.getNamedStringItem(OutlookProperties.PidLidFax3AddressType);
    }
    /**
     * Specifies the email address of the contact’s other fax address.
     * https://msdn.microsoft.com/en-us/library/office/cc842217.aspx
     * @readonly
     * @type {string}
     */
    get fax3EmailAddress() {
      return this.getNamedStringItem(OutlookProperties.PidLidFax3EmailAddress);
    }
    /**
     * Specifies the original display name of the contact’s other fax address.
     * https://msdn.microsoft.com/en-us/library/office/cc765682.aspx
     * @readonly
     * @type {string}
     */
    get fax3OriginalDisplayName() {
      return this.getNamedStringItem(OutlookProperties.PidLidFax3OriginalDisplayName);
    }
    /**
     * Specifies a URL path from which a client can retrieve free/busy information for the contact as an iCal file, as specified in [MS-OXCICAL].
     * https://msdn.microsoft.com/en-us/library/office/cc765766.aspx
     * @readonly
     * @type {string}
     */
    get freeBusyLocation() {
      return this.getNamedStringItem(OutlookProperties.PidLidFreeBusyLocation);
    }
    /**
     * Contains the birthday of the contact.
     * https://msdn.microsoft.com/en-us/library/office/cc842301.aspx
     * @readonly
     * @type {Date}
     */
    get birthday() {
      return this.getDateItem(OutlookProperties.PidTagBirthday);
    }
    /**
     * Contains the date of a user's wedding anniversary.
     * https://msdn.microsoft.com/en-us/library/office/cc842132.aspx
     * @readonly
     * @type {Date}
     */
    get anniversary() {
      return this.getDateItem(OutlookProperties.PidTagWeddingAnniversary);
    }
    /**
     * Specifies the phonetic pronunciation of the surname of the contact.
     */
    get yomiLastName() {
      return this.getStringItem(this._rootProvider.getNameToIdMapItem(OutlookProperties.PidLidYomiLastName, OutlookProperties.PSETID_Address));
    }
    /**
     * Specifies the phonetic pronunciation of the contact's given name.
     */
    get yomiFirstName() {
      return this.getStringItem(this._rootProvider.getNameToIdMapItem(OutlookProperties.PidLidYomiFirstName, OutlookProperties.PSETID_Address));
    }
    /**
     * Specifies the phonetic pronunciation of the contact's company name.
     */
    get yomiCompanyName() {
      return this.getStringItem(this._rootProvider.getNameToIdMapItem(OutlookProperties.PidLidYomiCompanyName, OutlookProperties.PSETID_Address));
    }
    /**
     * JSON stringify the object properties.
     * @returns {string}
     */
    toJSON() {
      const clone = Object.assign({
        messageClass: this.messageClass,
        subject: this.subject,
        importance: this.importance,
        transportMessageHeaders: this.transportMessageHeaders,
        account: this.account,
        callbackTelephoneNumber: this.callbackTelephoneNumber,
        generation: this.generation,
        givenName: this.givenName,
        governmentIdNumber: this.governmentIdNumber,
        businessTelephoneNumber: this.businessTelephoneNumber,
        homeTelephoneNumber: this.homeTelephoneNumber,
        initials: this.initials,
        keyword: this.keyword,
        language: this.language,
        location: this.location,
        mhsCommonName: this.mhsCommonName,
        organizationalIdNumber: this.organizationalIdNumber,
        surname: this.surname,
        originalDisplayName: this.originalDisplayName,
        postalAddress: this.postalAddress,
        companyName: this.companyName,
        title: this.title,
        departmentName: this.departmentName,
        officeLocation: this.officeLocation,
        primaryTelephoneNumber: this.primaryTelephoneNumber,
        business2TelephoneNumber: this.business2TelephoneNumber,
        mobileTelephoneNumber: this.mobileTelephoneNumber,
        radioTelephoneNumber: this.radioTelephoneNumber,
        carTelephoneNumber: this.carTelephoneNumber,
        otherTelephoneNumber: this.otherTelephoneNumber,
        transmittableDisplayName: this.transmittableDisplayName,
        pagerTelephoneNumber: this.pagerTelephoneNumber,
        primaryFaxNumber: this.primaryFaxNumber,
        businessFaxNumber: this.businessFaxNumber,
        homeFaxNumber: this.homeFaxNumber,
        businessAddressCountry: this.businessAddressCountry,
        businessAddressCity: this.businessAddressCity,
        businessAddressStateOrProvince: this.businessAddressStateOrProvince,
        businessAddressStreet: this.businessAddressStreet,
        businessPostalCode: this.businessPostalCode,
        businessPoBox: this.businessPoBox,
        telexNumber: this.telexNumber,
        isdnNumber: this.isdnNumber,
        assistantTelephoneNumber: this.assistantTelephoneNumber,
        home2TelephoneNumber: this.home2TelephoneNumber,
        assistant: this.assistant,
        hobbies: this.hobbies,
        middleName: this.middleName,
        displayNamePrefix: this.displayNamePrefix,
        profession: this.profession,
        preferredByName: this.preferredByName,
        spouseName: this.spouseName,
        computerNetworkName: this.computerNetworkName,
        customerId: this.customerId,
        ttytddPhoneNumber: this.ttytddPhoneNumber,
        ftpSite: this.ftpSite,
        managerName: this.managerName,
        nickname: this.nickname,
        personalHomePage: this.personalHomePage,
        businessHomePage: this.businessHomePage,
        companyMainPhoneNumber: this.companyMainPhoneNumber,
        childrensNames: this.childrensNames,
        homeAddressCity: this.homeAddressCity,
        homeAddressCountry: this.homeAddressCountry,
        homeAddressPostalCode: this.homeAddressPostalCode,
        homeAddressStateOrProvince: this.homeAddressStateOrProvince,
        homeAddressStreet: this.homeAddressStreet,
        homeAddressPostOfficeBox: this.homeAddressPostOfficeBox,
        otherAddressCity: this.otherAddressCity,
        otherAddressCountry: this.otherAddressCountry,
        otherAddressPostalCode: this.otherAddressPostalCode,
        otherAddressStateOrProvince: this.otherAddressStateOrProvince,
        otherAddressStreet: this.otherAddressStreet,
        otherAddressPostOfficeBox: this.otherAddressPostOfficeBox,
        fileUnder: this.fileUnder,
        homeAddress: this.homeAddress,
        workAddress: this.workAddress,
        otherAddress: this.otherAddress,
        postalAddressId: this.postalAddressId,
        html: this.html,
        workAddressStreet: this.workAddressStreet,
        workAddressCity: this.workAddressCity,
        workAddressState: this.workAddressState,
        workAddressPostalCode: this.workAddressPostalCode,
        workAddressCountry: this.workAddressCountry,
        workAddressPostOfficeBox: this.workAddressPostOfficeBox,
        instantMessagingAddress: this.instantMessagingAddress,
        email1DisplayName: this.email1DisplayName,
        email1AddressType: this.email1AddressType,
        email1EmailAddress: this.email1EmailAddress,
        email1OriginalDisplayName: this.email1OriginalDisplayName,
        email2DisplayName: this.email2DisplayName,
        email2AddressType: this.email2AddressType,
        email2EmailAddress: this.email2EmailAddress,
        email2OriginalDisplayName: this.email2OriginalDisplayName,
        email3DisplayName: this.email3DisplayName,
        email3AddressType: this.email3AddressType,
        email3EmailAddress: this.email3EmailAddress,
        email3OriginalDisplayName: this.email3OriginalDisplayName,
        fax1AddressType: this.fax1AddressType,
        fax1EmailAddress: this.fax1EmailAddress,
        fax1OriginalDisplayName: this.fax1OriginalDisplayName,
        fax2AddressType: this.fax2AddressType,
        fax2EmailAddress: this.fax2EmailAddress,
        fax2OriginalDisplayName: this.fax2OriginalDisplayName,
        fax3AddressType: this.fax3AddressType,
        fax3EmailAddress: this.fax3EmailAddress,
        fax3OriginalDisplayName: this.fax3OriginalDisplayName,
        freeBusyLocation: this.freeBusyLocation,
        birthday: this.birthday,
        anniversary: this.anniversary,
        yomiLastName: this.yomiLastName,
        yomiFirstName: this.yomiFirstName,
        yomiCompanyName: this.yomiCompanyName,
        primaryNodeId: this.primaryNodeId
      }, this);
      return clone;
    }
  };

  // node_modules/@hiraokahypertools/pst-extractor/dist/RecurrencePattern.class.js
  var OFFSETS = {
    RecurFrequency: 4,
    PatternType: 6,
    FirstDateTime: 10,
    Period: 14,
    PatternTypeSpecific: 22,
    EndType: 22,
    OccurrenceCount: 26,
    FirstDOW: 30,
    StartDate: -8,
    EndDate: -4
  };
  var RecurFrequency;
  (function(RecurFrequency2) {
    RecurFrequency2[RecurFrequency2["Daily"] = 8202] = "Daily";
    RecurFrequency2[RecurFrequency2["Weekly"] = 8203] = "Weekly";
    RecurFrequency2[RecurFrequency2["Monthly"] = 8204] = "Monthly";
    RecurFrequency2[RecurFrequency2["Yearly"] = 8205] = "Yearly";
  })(RecurFrequency || (RecurFrequency = {}));
  var PatternType;
  (function(PatternType2) {
    PatternType2[PatternType2["Day"] = 0] = "Day";
    PatternType2[PatternType2["Week"] = 1] = "Week";
    PatternType2[PatternType2["Month"] = 2] = "Month";
    PatternType2[PatternType2["MonthEnd"] = 4] = "MonthEnd";
    PatternType2[PatternType2["MonthNth"] = 3] = "MonthNth";
  })(PatternType || (PatternType = {}));
  var EndType;
  (function(EndType2) {
    EndType2[EndType2["AfterDate"] = 8225] = "AfterDate";
    EndType2[EndType2["AfterNOccurrences"] = 8226] = "AfterNOccurrences";
    EndType2[EndType2["NeverEnd"] = 8227] = "NeverEnd";
  })(EndType || (EndType = {}));
  var NthOccurrence;
  (function(NthOccurrence2) {
    NthOccurrence2[NthOccurrence2["First"] = 1] = "First";
    NthOccurrence2[NthOccurrence2["Second"] = 2] = "Second";
    NthOccurrence2[NthOccurrence2["Third"] = 3] = "Third";
    NthOccurrence2[NthOccurrence2["Fourth"] = 4] = "Fourth";
    NthOccurrence2[NthOccurrence2["Last"] = 5] = "Last";
  })(NthOccurrence || (NthOccurrence = {}));
  var RecurrencePattern = class {
    constructor(buffer) {
      this._view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
      const bufferEnd = buffer.length;
      let patternTypeOffset = 0;
      this.recurFrequency = this.readInt(OFFSETS.RecurFrequency, 1);
      this.patternType = this.readInt(OFFSETS.PatternType, 1);
      this.firstDateTime = winToJsDate(this.readInt(OFFSETS.FirstDateTime, 2));
      this.period = this.readInt(OFFSETS.Period, 2);
      this.patternTypeSpecific = this.readPatternTypeSpecific(this.patternType);
      switch (this.patternType) {
        case PatternType.Week:
        case PatternType.Month:
        case PatternType.MonthEnd:
          patternTypeOffset = 4;
          break;
        case PatternType.MonthNth:
          patternTypeOffset = 8;
          break;
      }
      this.endType = this.readInt(OFFSETS.EndType + patternTypeOffset, 2);
      this.occurrenceCount = this.readInt(OFFSETS.OccurrenceCount + patternTypeOffset, 2);
      this.firstDOW = this.readInt(OFFSETS.FirstDOW + patternTypeOffset, 2);
      this.startDate = winToJsDate(this.readInt(bufferEnd + OFFSETS.StartDate, 2));
      this.endDate = winToJsDate(this.readInt(bufferEnd + OFFSETS.EndDate, 2));
    }
    toJSON() {
      return {
        recurFrequency: RecurFrequency[this.recurFrequency],
        patternType: PatternType[this.patternType],
        firstDateTime: this.firstDateTime,
        period: this.period,
        patternTypeSpecific: this.patternTypeSpecific,
        endType: EndType[this.endType],
        occurrenceCount: this.occurrenceCount,
        firstDOW: this.firstDOW,
        startDate: this.startDate,
        endDate: this.endDate
      };
    }
    readInt(offset, size) {
      switch (size) {
        case 1:
          return this._view.getUint16(offset, true);
        case 2:
          return this._view.getUint32(offset, true);
      }
    }
    readPatternTypeSpecific(type) {
      switch (type) {
        case PatternType.Day:
          return null;
        case PatternType.Week:
          return readWeekByte(this._view.getUint8(OFFSETS.PatternTypeSpecific));
        case PatternType.Month:
        case PatternType.MonthEnd:
          return this.readInt(OFFSETS.PatternTypeSpecific, 2);
        case PatternType.MonthNth:
          return {
            weekdays: readWeekByte(this._view.getUint8(OFFSETS.PatternTypeSpecific)),
            nth: this.readInt(OFFSETS.PatternTypeSpecific + 4, 2)
          };
      }
    }
  };
  function winToJsDate(dateInt) {
    return new Date(dateInt * 60 * 1e3 - 116444736e5);
  }
  function readWeekByte(byte) {
    const weekArr = [];
    for (let i = 0; i < 7; ++i) {
      weekArr.push(Boolean(byte & 1 << i));
    }
    return weekArr;
  }

  // node_modules/@hiraokahypertools/pst-extractor/dist/PSTTask.class.js
  var PSTTask = class extends PSTMessage {
    /**
     * Creates an instance of PSTTask.
     * @internal
     * @param {PSTFile} rootProvider
     * @param {DescriptorIndexNode} descriptorIndexNode
     * @param {Map<number, PSTDescriptorItem>} [localDescriptorItems]
     */
    constructor(rootProvider, node, subNode, propertyFinder) {
      super(rootProvider, node, subNode, propertyFinder);
    }
    /**
     * Specifies the status of the user's progress on the task.
     * https://msdn.microsoft.com/en-us/library/office/cc842120.aspx
     * @readonly
     * @type {number}
     */
    get taskStatus() {
      return this.getIntItem(this._rootProvider.getNameToIdMapItem(OutlookProperties.PidLidTaskStatus, PSTFile.PSETID_Task));
    }
    /**
     * Indicates the progress the user has made on a task.
     * https://msdn.microsoft.com/en-us/library/office/cc839932.aspx
     * @readonly
     * @type {number}
     */
    get percentComplete() {
      return this.getDoubleItem(this._rootProvider.getNameToIdMapItem(OutlookProperties.PidLidPercentComplete, PSTFile.PSETID_Task));
    }
    /**
     * Specifies the date when the user completes the task.
     * https://msdn.microsoft.com/en-us/library/office/cc815753.aspx
     * @readonly
     * @type {Date}
     */
    get taskDateCompleted() {
      return this.getDateItem(this._rootProvider.getNameToIdMapItem(OutlookProperties.PidLidTaskDateCompleted, PSTFile.PSETID_Task));
    }
    /**
     * Indicates the number of minutes that the user performed a task.
     * https://msdn.microsoft.com/en-us/library/office/cc842253.aspx
     * @readonly
     * @type {number}
     */
    get taskActualEffort() {
      return this.getIntItem(this._rootProvider.getNameToIdMapItem(OutlookProperties.PidLidTaskActualEffort, PSTFile.PSETID_Task));
    }
    /**
     * Indicates the amount of time, in minutes, that the user expects to perform a task.
     * https://msdn.microsoft.com/en-us/library/office/cc842485.aspx
     * @readonly
     * @type {number}
     */
    get taskEstimatedEffort() {
      return this.getIntItem(this._rootProvider.getNameToIdMapItem(OutlookProperties.PidLidTaskEstimatedEffort, PSTFile.PSETID_Task));
    }
    /**
     * Indicates which copy is the latest update of a task.
     * https://msdn.microsoft.com/en-us/library/office/cc815510.aspx
     * @readonly
     * @type {number}
     */
    get taskVersion() {
      return this.getIntItem(this._rootProvider.getNameToIdMapItem(OutlookProperties.PidLidTaskVersion, PSTFile.PSETID_Task));
    }
    /**
     * Indicates the task is complete.
     * https://msdn.microsoft.com/en-us/library/office/cc839514.aspx
     * @readonly
     * @type {boolean}
     */
    get isTaskComplete() {
      return this.getBooleanItem(this._rootProvider.getNameToIdMapItem(OutlookProperties.PidLidTaskComplete, PSTFile.PSETID_Task));
    }
    /**
     * Contains the name of the task owner.
     * https://msdn.microsoft.com/en-us/library/office/cc842363.aspx
     * @readonly
     * @type {string}
     */
    get taskOwner() {
      return this.getStringItem(this._rootProvider.getNameToIdMapItem(OutlookProperties.PidLidTaskOwner, PSTFile.PSETID_Task));
    }
    /**
     * Names the user who was last assigned the task.
     * https://msdn.microsoft.com/en-us/library/office/cc815865.aspx
     * @readonly
     * @type {string}
     */
    get taskAssigner() {
      return this.getStringItem(this._rootProvider.getNameToIdMapItem(OutlookProperties.PidLidTaskAssigner, PSTFile.PSETID_Task));
    }
    /**
     * Names the most recent user who was the task owner.
     * https://msdn.microsoft.com/en-us/library/office/cc842278.aspx
     * @readonly
     * @type {string}
     */
    get taskLastUser() {
      return this.getStringItem(this._rootProvider.getNameToIdMapItem(OutlookProperties.PidLidTaskLastUser, PSTFile.PSETID_Task));
    }
    /**
     * Provides an aid to custom sorting tasks.
     * https://msdn.microsoft.com/en-us/library/office/cc765654.aspx
     * @readonly
     * @type {number}
     */
    get taskOrdinal() {
      return this.getIntItem(this._rootProvider.getNameToIdMapItem(OutlookProperties.PidLidTaskOrdinal, PSTFile.PSETID_Task));
    }
    /**
     * Indicates whether the task includes a recurrence pattern.
     * https://msdn.microsoft.com/en-us/library/office/cc765875.aspx
     * @type {boolean}
     */
    get isTaskRecurring() {
      return this.getBooleanItem(this._rootProvider.getNameToIdMapItem(OutlookProperties.PidLidTaskFRecurring, PSTFile.PSETID_Task));
    }
    /**
     * https://docs.microsoft.com/en-us/office/client-developer/outlook/mapi/pidlidtaskrecurrence-canonical-property
     * @type {RecurrencePattern}
     */
    get taskRecurrencePattern() {
      const recurrenceBLOB = this.getBinaryItem(this._rootProvider.getNameToIdMapItem(OutlookProperties.PidLidTaskRecurrence, PSTFile.PSETID_Task));
      return recurrenceBLOB && new RecurrencePattern(recurrenceBLOB);
    }
    /**
     * https://docs.microsoft.com/en-us/office/client-developer/outlook/mapi/pidlidtaskdeadoccurrence-canonical-property
     * @type {boolean}
     */
    get taskDeadOccurrence() {
      return this.getBooleanItem(this._rootProvider.getNameToIdMapItem(OutlookProperties.PidLidTaskDeadOccurrence, PSTFile.PSETID_Task));
    }
    /**
     * Indicates the role of the current user relative to the task.
     * https://msdn.microsoft.com/en-us/library/office/cc842113.aspx
     * @readonly
     * @type {number}
     */
    get taskOwnership() {
      return this.getIntItem(this._rootProvider.getNameToIdMapItem(OutlookProperties.PidLidTaskOwnership, PSTFile.PSETID_Task));
    }
    /**
     * Indicates the acceptance state of the task.
     * https://msdn.microsoft.com/en-us/library/office/cc839689.aspx
     * @readonly
     * @type {number}
     */
    get acceptanceState() {
      return this.getIntItem(this._rootProvider.getNameToIdMapItem(OutlookProperties.PidLidTaskAcceptanceState, PSTFile.PSETID_Task));
    }
    /**
     * JSON stringify the object properties.
     * @returns {string}
     */
    toJSON() {
      const clone = Object.assign({
        messageClass: this.messageClass,
        subject: this.subject,
        importance: this.importance,
        transportMessageHeaders: this.transportMessageHeaders,
        taskStatus: this.taskStatus,
        percentComplete: this.percentComplete,
        taskDateCompleted: this.taskDateCompleted,
        taskActualEffort: this.taskActualEffort,
        taskEstimatedEffort: this.taskEstimatedEffort,
        taskVersion: this.taskVersion,
        isTaskComplete: this.isTaskComplete,
        taskOwner: this.taskOwner,
        taskAssigner: this.taskAssigner,
        taskLastUser: this.taskLastUser,
        taskOrdinal: this.taskOrdinal,
        isTaskRecurring: this.isTaskRecurring,
        taskOwnership: this.taskOwnership,
        acceptanceState: this.acceptanceState
      }, this);
      return clone;
    }
  };

  // node_modules/@hiraokahypertools/pst-extractor/dist/PSTActivity.class.js
  var PSTActivity = class extends PSTMessage {
    /**
     * Creates an instance of PSTActivity.  Represents Journal entries, class IPM.Activity.
     * https://msdn.microsoft.com/en-us/library/office/aa204771(v=office.11).aspx
     * @internal
     * @param {PSTFile} rootProvider
     * @param {DescriptorIndexNode} descriptorIndexNode
     * @param {Map<number, PSTDescriptorItem>} [localDescriptorItems]
     */
    constructor(rootProvider, node, subNode, propertyFinder) {
      super(rootProvider, node, subNode, propertyFinder);
    }
    /**
     * Contains the display name of the journaling application (for example, "MSWord"), and is typically a free-form attribute of a journal message, usually a string.
     * https://msdn.microsoft.com/en-us/library/office/cc839662.aspx
     * @readonly
     * @type {string}
     */
    get logType() {
      return this.getStringItem(this._rootProvider.getNameToIdMapItem(OutlookProperties.PidLidLogType, OutlookProperties.PSETID_Log));
    }
    /**
     * Represents the start date and time for the journal message.
     * https://msdn.microsoft.com/en-us/library/office/cc842339.aspx
     * @readonly
     * @type {Date}
     */
    get logStart() {
      return this.getDateItem(this._rootProvider.getNameToIdMapItem(OutlookProperties.PidLidLogStart, OutlookProperties.PSETID_Log));
    }
    /**
     * Represents the duration, in minutes, of a journal message.
     * https://msdn.microsoft.com/en-us/library/office/cc765536.aspx
     * @readonly
     * @type {number}
     */
    get logDuration() {
      return this.getIntItem(this._rootProvider.getNameToIdMapItem(OutlookProperties.PidLidLogDuration, OutlookProperties.PSETID_Log));
    }
    /**
     * Represents the end date and time for the journal message.
     * https://msdn.microsoft.com/en-us/library/office/cc839572.aspx
     * @readonly
     * @type {Date}
     */
    get logEnd() {
      return this.getDateItem(this._rootProvider.getNameToIdMapItem(OutlookProperties.PidLidLogEnd, OutlookProperties.PSETID_Log));
    }
    /**
     * Contains metadata about the journal.
     * https://msdn.microsoft.com/en-us/library/office/cc815433.aspx
     * @readonly
     * @type {number}
     */
    get logFlags() {
      return this.getIntItem(this._rootProvider.getNameToIdMapItem(OutlookProperties.PidLidLogFlags, OutlookProperties.PSETID_Log));
    }
    /**
     * Indicates whether the document was printed during journaling.
     * https://msdn.microsoft.com/en-us/library/office/cc839873.aspx
     * @readonly
     * @type {boolean}
     */
    get isDocumentPrinted() {
      return this.getBooleanItem(this._rootProvider.getNameToIdMapItem(OutlookProperties.PidLidLogDocumentPrinted, OutlookProperties.PSETID_Log));
    }
    /**
     * Indicates whether the document was saved during journaling.
     * https://msdn.microsoft.com/en-us/library/office/cc815488.aspx
     * @readonly
     * @type {boolean}
     */
    get isDocumentSaved() {
      return this.getBooleanItem(this._rootProvider.getNameToIdMapItem(OutlookProperties.PidLidLogDocumentSaved, OutlookProperties.PSETID_Log));
    }
    /**
     * Indicates whether the document was sent to a routing recipient during journaling.
     * https://msdn.microsoft.com/en-us/library/office/cc839558.aspx
     * @readonly
     * @type {boolean}
     */
    get isDocumentRouted() {
      return this.getBooleanItem(this._rootProvider.getNameToIdMapItem(OutlookProperties.PidLidLogDocumentRouted, OutlookProperties.PSETID_Log));
    }
    /**
     * Indicates whether the document was sent by e-mail or posted to a server folder during journaling.
     * https://msdn.microsoft.com/en-us/library/office/cc815353.aspx
     * @readonly
     * @type {boolean}
     */
    get isDocumentPosted() {
      return this.getBooleanItem(this._rootProvider.getNameToIdMapItem(OutlookProperties.PidLidLogDocumentPosted, OutlookProperties.PSETID_Log));
    }
    /**
     * Describes the activity that is being recorded.
     * https://msdn.microsoft.com/en-us/library/office/cc815500.aspx
     * @readonly
     * @type {string}
     */
    get logTypeDesc() {
      return this.getStringItem(this._rootProvider.getNameToIdMapItem(OutlookProperties.PidLidLogTypeDesc, OutlookProperties.PSETID_Log));
    }
    /**
     * JSON stringify the object properties.
     * @returns {string}
     */
    toJSON() {
      const clone = Object.assign({
        messageClass: this.messageClass,
        subject: this.subject,
        importance: this.importance,
        transportMessageHeaders: this.transportMessageHeaders,
        logType: this.logType,
        logStart: this.logStart,
        logDuration: this.logDuration,
        logEnd: this.logEnd,
        logFlags: this.logFlags,
        isDocumentPrinted: this.isDocumentPrinted,
        isDocumentSaved: this.isDocumentSaved,
        isDocumentRouted: this.isDocumentRouted,
        isDocumentPosted: this.isDocumentPosted,
        logTypeDesc: this.logTypeDesc,
        primaryNodeId: this.primaryNodeId
      }, this);
      return clone;
    }
  };

  // node_modules/@hiraokahypertools/pst-extractor/dist/PSTUtil.class.js
  var utf8Encoder = new TextEncoder();
  var utf16Decoder = new TextDecoder("utf-16le");
  var PSTUtil = class {
    /**
     * Convert little endian bytes to long
     */
    static convertLittleEndianBytesToLong(data, start, end) {
      if (!start) {
        start = 0;
      }
      if (!end) {
        end = data.length;
      }
      let offset = long_default.fromNumber(data[end - 1] & 255);
      let tmpLongValue;
      for (let x = end - 2; x >= start; x--) {
        offset = offset.shiftLeft(8);
        tmpLongValue = long_default.fromNumber(data[x] & 255);
        offset = offset.xor(tmpLongValue);
      }
      return offset;
    }
    /**
     * Convert big endian bytes to long
     */
    static convertBigEndianBytesToLong(data, start, end) {
      if (!start) {
        start = 0;
      }
      if (!end) {
        end = data.length;
      }
      let offset = long_default.ZERO;
      for (let x = start; x < end; ++x) {
        offset = offset.shiftLeft(8);
        const tmpLongValue = long_default.fromNumber(data[x] & 255);
        offset = offset.xor(tmpLongValue);
      }
      return offset;
    }
    /**
     * Handle strings using codepages.
     */
    static getInternetCodePageCharset(propertyId) {
      return this.codePages.get(propertyId);
    }
    /**
     * Copy from one array to another
     */
    static arraycopy(src, srcPos, dest, destPos, length) {
      let s = srcPos;
      let d = destPos;
      let i = 0;
      while (i++ < length) {
        dest[d++] = src[s++];
      }
    }
    /**
     * Decode a lump of data that has been encrypted with the compressible encryption
     */
    static decode(data) {
      let temp;
      for (let x = 0; x < data.length; x++) {
        temp = data[x] & 255;
        data[x] = this.compEnc[temp];
      }
      return data;
    }
    /**
     * Decode a lump of data that has been encrypted with the compressible encryption
     */
    static decodeArray(data) {
      let temp;
      for (let x = 0; x < data.length; x++) {
        temp = data[x] & 255;
        data[x] = this.compEnc[temp];
      }
      return data;
    }
    /**
     * Creates object based on message class
     * https://msdn.microsoft.com/en-us/vba/outlook-vba/articles/item-types-and-message-classes
     * @static
     * @param {PSTFile} rootProvider
     * @param {DescriptorIndexNode} folderIndexNode
     * @param {PSTTableBC} table
     * @param {Map<number, PSTDescriptorItem>} localDescriptorItems
     * @returns {PSTMessage}
     */
    static async createAppropriatePSTMessageObject(rootProvider, node, subNode, resolver) {
      const heap = await getHeapFrom(subNode);
      const pc = await getPropertyContext(heap, resolver);
      const propList = await pc.list();
      const propertyFinder = createPropertyFinder(propList);
      const item = propertyFinder.findByKey(26);
      let messageClass = "";
      if (item !== void 0 && typeof item.value === "string") {
        messageClass = item.value;
      }
      switch (messageClass) {
        case "IPM.Note":
        case "IPM.Note.SMIME.MultipartSigned":
        case "IPM.Note.Agenda":
          const msg = new PSTMessage(rootProvider, node, subNode, propertyFinder);
          return msg;
        case "IPM.Appointment":
        case "IPM.OLE.CLASS.{00061055-0000-0000-C000-000000000046}":
        case "IPM.Schedule.Meeting.Canceled":
        case "IPM.Schedule.Meeting.Resp.Pos":
        case "IPM.Schedule.Meeting.Resp.Tent":
        case "IPM.Schedule.Meeting.Notification.Forward":
        case "IPM.Schedule.Meeting.Resp.Neg":
          const apt = new PSTAppointment(rootProvider, node, subNode, propertyFinder);
          return apt;
        case "IPM.Contact":
          const contact = new PSTContact(rootProvider, node, subNode, propertyFinder);
          return contact;
        case "IPM.Task":
          const task = new PSTTask(rootProvider, node, subNode, propertyFinder);
          return task;
        case "IPM.Activity":
          const activity = new PSTActivity(rootProvider, node, subNode, propertyFinder);
          return activity;
        case "IPM.Post.Rss":
          const rss = new PSTMessage(rootProvider, node, subNode, propertyFinder);
          return rss;
        case "IPM.DistList":
          const dl = new PSTMessage(rootProvider, node, subNode, propertyFinder);
          return dl;
        // return new PSTDistList(theFile, folderIndexNode, table, localDescriptorItems);
        case "IPM.Note.Rules.OofTemplate.Microsoft":
          const oof = new PSTMessage(rootProvider, node, subNode, propertyFinder);
          return oof;
        case "IPM.Schedule.Meeting.Request":
          const meetReq = new PSTMessage(rootProvider, node, subNode, propertyFinder);
          return meetReq;
        case "REPORT.IPM.Note.NDR":
          const ndr = new PSTMessage(rootProvider, node, subNode, propertyFinder);
          return ndr;
        case "IPM.StickyNote":
          const sticky = new PSTMessage(rootProvider, node, subNode, propertyFinder);
          return sticky;
        case "REPORT.IPM.Note.IPNRN":
          return new PSTMessage(rootProvider, node, subNode, propertyFinder);
        case "REPORT.IPM.Note.IPNNRN":
          return new PSTMessage(rootProvider, node, subNode, propertyFinder);
        case "IPM.Schedule.Meeting.Request":
          return new PSTMessage(rootProvider, node, subNode, propertyFinder);
        case "REPORT.IPM.Note.DR":
          return new PSTMessage(rootProvider, node, subNode, propertyFinder);
        default:
          console.error("PSTUtil::createAppropriatePSTMessageObject unknown message type: " + messageClass);
      }
      return new PSTMessage(rootProvider, node, subNode, propertyFinder);
    }
    /**
     * Converts a Windows FILETIME into a {@link Date}. The Windows FILETIME structure holds a date and time associated with a
     * file. The structure identifies a 64-bit integer specifying the number of 100-nanosecond intervals which have passed since
     * January 1, 1601. This 64-bit value is split into the two double words stored in the structure.
     *
     * @static
     * @param {long} hi
     * @param {long} low
     * @returns {Date}
     */
    static filetimeToDate(hi, low) {
      const h = hi.shiftLeft(32);
      const l = low.and(4294967295);
      const filetime = h.or(l);
      const msSince16010101 = filetime.divide(1e3 * 10);
      const epochDiff = long_default.fromValue("11644473600000");
      const msSince19700101 = msSince16010101.subtract(epochDiff);
      return new Date(msSince19700101.toNumber());
    }
    static createConvertAnsiString(encoding) {
      const decoder = new TextDecoder(encoding);
      return async (data) => {
        return decoder.decode(data);
      };
    }
    static createConvertAnsiStringImm(encoding) {
      const decoder = new TextDecoder(encoding);
      return (data) => {
        return decoder.decode(data);
      };
    }
    static encodeUtf8String(str) {
      return utf8Encoder.encode(str);
    }
    static decodeUtf16leString(data) {
      return utf16Decoder.decode(data);
    }
  };
  PSTUtil.compEnc = [
    71,
    241,
    180,
    230,
    11,
    106,
    114,
    72,
    133,
    78,
    158,
    235,
    226,
    248,
    148,
    83,
    224,
    187,
    160,
    2,
    232,
    90,
    9,
    171,
    219,
    227,
    186,
    198,
    124,
    195,
    16,
    221,
    57,
    5,
    150,
    48,
    245,
    55,
    96,
    130,
    140,
    201,
    19,
    74,
    107,
    29,
    243,
    251,
    143,
    38,
    151,
    202,
    145,
    23,
    1,
    196,
    50,
    45,
    110,
    49,
    149,
    255,
    217,
    35,
    209,
    0,
    94,
    121,
    220,
    68,
    59,
    26,
    40,
    197,
    97,
    87,
    32,
    144,
    61,
    131,
    185,
    67,
    190,
    103,
    210,
    70,
    66,
    118,
    192,
    109,
    91,
    126,
    178,
    15,
    22,
    41,
    60,
    169,
    3,
    84,
    13,
    218,
    93,
    223,
    246,
    183,
    199,
    98,
    205,
    141,
    6,
    211,
    105,
    92,
    134,
    214,
    20,
    247,
    165,
    102,
    117,
    172,
    177,
    233,
    69,
    33,
    112,
    12,
    135,
    159,
    116,
    164,
    34,
    76,
    111,
    191,
    31,
    86,
    170,
    46,
    179,
    120,
    51,
    80,
    176,
    163,
    146,
    188,
    207,
    25,
    28,
    167,
    99,
    203,
    30,
    77,
    62,
    75,
    27,
    155,
    79,
    231,
    240,
    238,
    173,
    58,
    181,
    89,
    4,
    234,
    64,
    85,
    37,
    81,
    229,
    122,
    137,
    56,
    104,
    82,
    123,
    252,
    39,
    174,
    215,
    189,
    250,
    7,
    244,
    204,
    142,
    95,
    239,
    53,
    156,
    132,
    43,
    21,
    213,
    119,
    52,
    73,
    182,
    18,
    10,
    127,
    113,
    136,
    253,
    157,
    24,
    65,
    125,
    147,
    216,
    88,
    44,
    206,
    254,
    36,
    175,
    222,
    184,
    54,
    200,
    161,
    128,
    166,
    153,
    152,
    168,
    47,
    14,
    129,
    101,
    115,
    228,
    194,
    162,
    138,
    212,
    225,
    17,
    208,
    8,
    139,
    42,
    242,
    237,
    154,
    100,
    63,
    193,
    108,
    249,
    236
  ];
  PSTUtil.codePages = /* @__PURE__ */ new Map([
    [28596, "iso-8859-6"],
    [1256, "windows-1256"],
    [28594, "iso-8859-4"],
    [1257, "windows-1257"],
    [28592, "iso-8859-2"],
    [1250, "windows-1250"],
    [936, "gb2312"],
    [52936, "hz-gb-2312"],
    [54936, "gb18030"],
    [950, "big5"],
    [28595, "iso-8859-5"],
    [20866, "koi8-r"],
    [21866, "koi8-u"],
    [1251, "windows-1251"],
    [28597, "iso-8859-7"],
    [1253, "windows-1253"],
    [38598, "iso-8859-8-i"],
    [1255, "windows-1255"],
    [51932, "euc-jp"],
    [50220, "iso-2022-jp"],
    [50221, "csISO2022JP"],
    [932, "iso-2022-jp"],
    [949, "ks_c_5601-1987"],
    [51949, "euc-kr"],
    [28593, "iso-8859-3"],
    [28605, "iso-8859-15"],
    [874, "windows-874"],
    [28599, "iso-8859-9"],
    [1254, "windows-1254"],
    [65e3, "utf-7"],
    [65001, "utf-8"],
    [20127, "us-ascii"],
    [1258, "windows-1258"],
    [28591, "iso-8859-1"],
    [1252, "Windows-1252"]
  ]);
  PSTUtil.propertyName = /* @__PURE__ */ new Map([
    [2, "PidTagAlternateRecipientAllowed"],
    [3, "PidTagNameidStreamEntry"],
    [4, "PidTagNameidStreamString"],
    [23, "PidTagImportance"],
    [26, "PidTagMessageClass"],
    [35, "PidTagOriginatorDeliveryReportRequested"],
    [38, "PidTagPriority"],
    [41, "PidLidOldWhenStartWhole"],
    [43, "PidTagRecipientReassignmentProhibited"],
    [46, "PidTagOriginalSensitivity"],
    [54, "PidTagSensitivity"],
    [55, "PidTagSubject"],
    [57, "PidTagClientSubmitTime"],
    [59, "PidTagSentRepresentingSearchKey"],
    [63, "PidTagReceivedByEntryId"],
    [64, "PidTagReceivedByName"],
    [65, "PidTagSentRepresentingEntryId"],
    [66, "PidTagSentRepresentingName"],
    [67, "PidTagReceivedRepresentingEntryId"],
    [68, "PidTagReceivedRepresentingName"],
    [77, "PidTagOriginalAuthorName"],
    [82, "PidTagReceivedRepresentingSearchKey"],
    [87, "PidTagMessageToMe"],
    [88, "PidTagMessageCcMe"],
    [96, "PidTagStartDate"],
    [97, "PidTagEndDate"],
    [98, "PidTagOwnerAppointmentId"],
    [99, "PidTagResponseRequested"],
    [100, "PidTagSentRepresentingAddressType"],
    [101, "PidTagSentRepresentingEmailAddress"],
    [112, "PidTagConversationTopic"],
    [113, "PidTagConversationIndex"],
    [117, "PidTagReceivedByAddressType"],
    [118, "PidTagReceivedByEmailAddress"],
    [119, "PidTagReceivedRepresentingAddressType"],
    [120, "PidTagReceivedRepresentingEmailAddress"],
    [125, "PidTagTransportMessageHeaders"],
    [3093, "PidTagRecipientType"],
    [3095, "PidTagReplyRequested"],
    [3097, "PidTagSenderEntryId"],
    [3098, "PidTagSenderName"],
    [3101, "PidTagSenderSearchKey"],
    [3102, "PidTagSenderAddressType"],
    [3103, "PidTagSenderEmailAddress"],
    [3585, "PidTagDeleteAfterSubmit"],
    [3586, "PidTagDisplayBcc"],
    [3587, "PidTagDisplayCc"],
    [3588, "PidTagDisplayTo"],
    [3590, "PidTagMessageDeliveryTime"],
    [3591, "PidTagMessageFlags"],
    [3592, "PidTagMessageSize"],
    [3599, "PidTagResponsibility"],
    [3616, "PidTagAttachSize"],
    [3619, "PidTagInternetArticleNumber"],
    [3640, "PidTagReplFlags"],
    [3682, "PidTagUrlCompNameSet"],
    [3705, "PidTagTrustSender"],
    [4089, "PidTagRecordKey"],
    [4094, "PidTagObjectType"],
    [4095, "PidTagEntryId"],
    [4096, "PidTagBody"],
    [4105, "PidTagRtfCompressed"],
    [4115, "PidTagBodyHtml"],
    [4149, "PidTagInternetMessageId"],
    [4153, "PidTagInternetReferences"],
    [4162, "PidTagInReplyToId"],
    [4224, "PidTagIconIndex"],
    [4225, "PidTagLastVerbExecuted"],
    [4226, "PidTagLastVerbExecutionTime"],
    [4246, "PidTagBlockStatus"],
    [4291, "PidTagICalendarStartTime"],
    [4292, "PidTagICalendarEndTime"],
    [4338, "Unknown_10F2"],
    [4339, "PidTagUrlCompName"],
    [4340, "PidTagAttributeHidden"],
    [4341, "PidTagAttributeSystem"],
    [4342, "PidTagAttributeReadOnly"],
    [12289, "PidTagDisplayName"],
    [12290, "PidTagAddressType"],
    [12291, "PidTagEmailAddress"],
    [12295, "PidTagCreationTime"],
    [12296, "PidTagLastModificationTime"],
    [12299, "PidTagSearchKey"],
    [14081, "PidTagAttachDataBinary"],
    [14082, "PidTagAttachEncoding"],
    [14083, "PidTagAttachExtension"],
    [14084, "PidTagAttachFilename"],
    [14085, "PidTagAttachMethod"],
    [14089, "PidTagAttachRendering"],
    [14091, "PidTagRenderingPosition"],
    [14094, "PidTagAttachMimeTag"],
    [14090, "PidTagAttachTag"],
    [14098, "PidTagAttachContentId"],
    [14100, "PidTagAttachFlags"],
    [14592, "PidTagDisplayType"],
    [14846, "PidTagPrimarySmtpAddress"],
    [14847, "PidTag7BitDisplayName"],
    [14848, "PidTagAccount"],
    [14856, "PidTagBusinessTelephoneNumber"],
    [14880, "PidTagTransmittableDisplayName"],
    [14912, "PidTagSendRichInfo"],
    [14960, "PidTagUserX509Certificate"],
    [14961, "PidTagSendInternetEncoding"],
    [16350, "PidTagInternetCodepage"],
    [16369, "PidTagMessageLocaleId"],
    [16381, "PidTagMessageCodepage"],
    [16377, "PidTagCreatorName"],
    [16409, "PidTagSenderFlags"],
    [16410, "PidTagSentRepresentingFlags"],
    [16411, "PidTagReceivedByFlags"],
    [16412, "PidTagReceivedRepresentingFlags"],
    [16446, "Unknown_403E"],
    [18952, "Unknown_4A08"],
    [22786, "PidTagInternetMailOverrideFormat"],
    [22793, "PidTagMessageEditorFormat"],
    [24542, "PidTagRecipientResourceState"],
    [24543, "PidTagRecipientOrder"],
    [24555, "Unknown_5FEB"],
    [24559, "Unknown_5FEF"],
    [24562, "Unknown_5FF2"],
    [24565, "Unknown_5FF5"],
    [24566, "PidTagRecipientDisplayName"],
    [24567, "PidTagRecipientEntryId"],
    [24571, "PidTagRecipientTrackStatusTime"],
    [24573, "PidTagRecipientFlags"],
    [24575, "PidTagRecipientTrackStatus"],
    [24577, "PidTagNickname"],
    [26128, "Unknown_6610"],
    [26132, "Unknown_6614"],
    [26135, "Unknown_6617"],
    [26137, "PidTagUserEntryId"],
    [26435, "Unknown_6743"],
    [26436, "Unknown_6744"],
    [26610, "PidTagLtpRowId"],
    [26611, "PidTagLtpRowVer"],
    [26612, "Unknown_67F4"],
    [32762, "PidTagAttachmentLinkId"],
    [32763, "PidTagExceptionStartTime"],
    [32764, "PidTagExceptionEndTime"],
    [32765, "PidTagAttachmentFlags"],
    [32766, "PidTagAttachmentHidden"],
    [32767, "PidTagAttachmentContactPhoto"],
    [16378, "PidTagLastModifiedName_W"],
    [16379, "PidTagLastModifierEntryId"]
  ]);
  PSTUtil.NID_TYPE_HID = 0;
  PSTUtil.NID_TYPE_INTERNAL = 1;
  PSTUtil.NID_TYPE_NORMAL_FOLDER = 2;
  PSTUtil.NID_TYPE_SEARCH_FOLDER = 3;
  PSTUtil.NID_TYPE_NORMAL_MESSAGE = 4;
  PSTUtil.NID_TYPE_ATTACHMENT = 5;
  PSTUtil.NID_TYPE_SEARCH_UPDATE_QUEUE = 6;
  PSTUtil.NID_TYPE_SEARCH_CRITERIA_OBJECT = 7;
  PSTUtil.NID_TYPE_ASSOC_MESSAGE = 8;
  PSTUtil.NID_TYPE_CONTENTS_TABLE_INDEX = 10;
  PSTUtil.NID_TYPE_RECEIVE_FOLDER_TABLE = 11;
  PSTUtil.NID_TYPE_OUTGOING_QUEUE_TABLE = 12;
  PSTUtil.NID_TYPE_HIERARCHY_TABLE = 13;
  PSTUtil.NID_TYPE_CONTENTS_TABLE = 14;
  PSTUtil.NID_TYPE_ASSOC_CONTENTS_TABLE = 15;
  PSTUtil.NID_TYPE_SEARCH_CONTENTS_TABLE = 16;
  PSTUtil.NID_TYPE_ATTACHMENT_TABLE = 17;
  PSTUtil.NID_TYPE_RECIPIENT_TABLE = 18;
  PSTUtil.NID_TYPE_SEARCH_TABLE_INDEX = 19;
  PSTUtil.NID_TYPE_LTP = 31;
  PSTUtil.isAlphaNumeric = (ch) => {
    return ch.match(/^[a-z0-9]+$/i) !== null;
  };

  // node_modules/@hiraokahypertools/pst-extractor/dist/PUNode.js
  function createPUNodeFromOr(node) {
    return node ? createPUNodeFrom(node) : void 0;
  }
  function createPUNodeFrom(node) {
    return {
      nodeId: node.nodeId,
      getParent: async () => createPUNodeFromOr(node.getParent()),
      getChildren: async () => node.getChildren().map(createPUNodeFrom),
      getSubNode: async () => createPUSubNodeFrom(node.getSubNode()),
      getSiblingNode: async (nidType) => createPUNodeFromOr(node.getSiblingNode(nidType))
    };
  }

  // node_modules/@hiraokahypertools/pst-extractor/dist/PSTFolder.class.js
  var PSTFolder = class extends PSTObject {
    /**
     * Creates an instance of PSTFolder.
     * Represents a folder in the PST File.  Allows you to access child folders or items.
     * Items are accessed through a sort of cursor arrangement.  This allows for
     * incremental reading of a folder which may have _lots_ of emails.
     * @internal
     * @param {PSTFile} rootProvider
     * @param {DescriptorIndexNode} descriptorIndexNode
     * @param {Map<number, PSTDescriptorItem>} [localDescriptorItems]
     */
    constructor(rootProvider, node, subNode, propertyFinder) {
      super(rootProvider, node, subNode, propertyFinder);
      this._subFoldersProvider = new SingleAsyncProvider();
      this._emailsProvider = new SingleAsyncProvider();
    }
    async getEmailsProvider() {
      return this._emailsProvider.getOrCreate(async () => {
        const targets = [];
        if (this.getNodeType() === PSTUtil.NID_TYPE_SEARCH_FOLDER) {
        } else {
          const contentsTableNode = this._node.getSiblingNode(PSTUtil.NID_TYPE_CONTENTS_TABLE);
          let doFallback = true;
          if (contentsTableNode !== void 0) {
            try {
              const contentsTableNodeReader = contentsTableNode.getSubNode();
              const heap = await getHeapFrom(contentsTableNodeReader);
              const tc = await getTableContext(heap, this._rootProvider.resolver);
              const rows = await tc.rows();
              const orderOfNodes = [];
              for (let row of rows) {
                const props = createPropertyFinder(await row.list());
                const prop = props.findByKey(26610);
                if (prop !== void 0 && typeof prop.value === "number") {
                  orderOfNodes.push({ nodeId: prop.value, propertyFinder: props });
                }
              }
              const childNodeIdMap = new Map(this._node.getChildren().map((node) => [node.nodeId, node]));
              for (let { nodeId, propertyFinder } of orderOfNodes) {
                const found = childNodeIdMap.get(nodeId);
                if (found !== void 0) {
                  targets.push({
                    node: found,
                    propertyFinder
                  });
                }
              }
              doFallback = false;
            } catch (ex) {
            }
          }
          if (doFallback) {
            targets.length = 0;
            for (let node of this._node.getChildren()) {
              if (this.getNodeType(node.nodeId) === PSTUtil.NID_TYPE_NORMAL_MESSAGE) {
                targets.push({ node, propertyFinder: void 0 });
              }
            }
          }
        }
        return new CollectionAsyncProvider(targets.length, async (index) => {
          if (!(index in targets)) {
            throw new RangeError(`email index ${index} out of range. maximum index is ${targets.length - 1}.`);
          }
          return await this._rootProvider.getItemOf(targets[index].node, targets[index].node.getSubNode());
        });
      });
    }
    async getSubFoldersProvider() {
      return this._subFoldersProvider.getOrCreate(async () => {
        try {
          const targets = [];
          for (let node of this._node.getChildren()) {
            const nodeType = this.getNodeType(node.nodeId);
            if (nodeType === PSTUtil.NID_TYPE_NORMAL_FOLDER) {
              targets.push(node);
            }
          }
          return new CollectionAsyncProvider(targets.length, async (index) => {
            if (!(index in targets)) {
              throw new RangeError(`folder index ${index} out of range. maximum index is ${targets.length - 1}.`);
            }
            return await this._rootProvider.getFolderOf(targets[index]);
          });
        } catch (err2) {
          console.error("PSTFolder::getSubFolders Can't get child folders for folder " + this.displayName + "\n" + err2);
          throw err2;
        }
      });
    }
    /**
     * Get folders in one fell swoop, since there's not usually thousands of them.
     * @returns {PSTFolder[]}
     */
    async getSubFolders() {
      return await (await this.getSubFoldersProvider()).all();
    }
    async getSubFolder(index) {
      return await (await this.getSubFoldersProvider()).get(index);
    }
    /**
     * The number of child folders in this folder
     * @readonly
     * @type {number}
     */
    async getSubFolderCount() {
      return (await this.getSubFoldersProvider()).count;
    }
    /**
     * Number of emails in this folder
     * @readonly
     * @type {number}
     */
    async getEmailCount() {
      return (await this.getEmailsProvider()).count;
    }
    async getEmail(index) {
      return await (await this.getEmailsProvider()).get(index);
    }
    async getEmails() {
      return await (await this.getEmailsProvider()).all();
    }
    async getFasterEmailList(options) {
      const list = [];
      if (this.getNodeType() === PSTUtil.NID_TYPE_SEARCH_FOLDER) {
      } else {
        const rootProvider = this._rootProvider;
        const innerResolver = {
          async resolveValueOf(key, type, value, heap) {
            if (key === OutlookProperties.PR_DISPLAY_NAME || key === OutlookProperties.PR_SUBJECT || key === OutlookProperties.PR_MESSAGE_CLASS) {
              return rootProvider.resolver.resolveValueOf(key, type, value, heap);
            }
            return void 0;
          }
        };
        const nodes = this._node.getChildren();
        const progress = options?.progress || ((_, __) => {
        });
        const count = nodes.length;
        let index = -1;
        for (let node of nodes) {
          progress(++index, count);
          if (this.getNodeType(node.nodeId) === PSTUtil.NID_TYPE_NORMAL_MESSAGE) {
            let getValueOfAny = function(keys) {
              return `${propList.filter((it) => keys.indexOf(it.key) !== -1)[0]?.value}`;
            };
            const subNode = node.getSubNode();
            const heap = await getHeapFrom(subNode);
            const pc = await getPropertyContext(heap, innerResolver);
            const propList = await pc.list();
            list.push({
              displayName: getValueOfAny([OutlookProperties.PR_SUBJECT, OutlookProperties.PR_DISPLAY_NAME]),
              messageClass: getValueOfAny([OutlookProperties.PR_MESSAGE_CLASS]),
              primaryNodeId: node.nodeId,
              async getMessage() {
                return await rootProvider.getItemOf(node, node.getSubNode());
              }
            });
          }
        }
      }
      return list;
    }
    /**
     * Contains a constant that indicates the folder type.
     * https://msdn.microsoft.com/en-us/library/office/cc815373.aspx
     * @readonly
     * @type {number}
     */
    get folderType() {
      return this.getIntItem(OutlookProperties.PR_FOLDER_TYPE);
    }
    /**
     * Contains the number of messages in a folder, as computed by the message store.
     * For a number calculated by the library use getEmailCount
     * @readonly
     * @type {number}
     */
    get contentCount() {
      return this.getIntItem(OutlookProperties.PR_CONTENT_COUNT);
    }
    /**
     * Contains the number of unread messages in a folder, as computed by the message store.
     * https://msdn.microsoft.com/en-us/library/office/cc841964.aspx
     * @readonly
     * @type {number}
     */
    get unreadCount() {
      return this.getIntItem(OutlookProperties.PR_CONTENT_UNREAD);
    }
    /**
     * Contains TRUE if a folder contains subfolders.
     * once again, read from the PST, use getSubFolderCount if you want to know
     * @readonly
     * @type {boolean}
     */
    get hasSubfolders() {
      return this.getBooleanItem(OutlookProperties.PR_SUBFOLDERS) || this.getIntItem(OutlookProperties.PR_SUBFOLDERS) != 0;
    }
    /**
     * Contains a text string describing the type of a folder. Although this property is
     * generally ignored, versions of Microsoft® Exchange Server prior to Exchange Server
     * 2003 Mailbox Manager expect this property to be present.
     * https://msdn.microsoft.com/en-us/library/office/cc839839.aspx
     * @readonly
     * @type {string}
     */
    get containerClass() {
      return this.getStringItem(OutlookProperties.PR_CONTAINER_CLASS);
    }
    /**
     * Contains a bitmask of flags describing capabilities of an address book container.
     * https://msdn.microsoft.com/en-us/library/office/cc839610.aspx
     * @readonly
     * @type {number}
     */
    get containerFlags() {
      return this.getIntItem(OutlookProperties.PR_CONTAINER_FLAGS);
    }
    /**
     * Requests access to the user node of the internal PST structure.
     */
    async requestAccessToUserNode() {
      return createPUNodeFrom(this._node);
    }
    /**
     * JSON stringify the object properties.
     * @returns {string}
     */
    toJSON() {
      const clone = Object.assign({
        folderType: this.folderType,
        contentCount: this.contentCount,
        unreadCount: this.unreadCount,
        hasSubfolders: this.hasSubfolders,
        containerClass: this.containerClass,
        containerFlags: this.containerFlags,
        primaryNodeId: this.primaryNodeId
      }, this);
      return clone;
    }
  };

  // node_modules/@hiraokahypertools/pst-extractor/dist/PSTMessageStore.class.js
  var PSTMessageStore = class extends PSTObject {
    /**
     * Creates an instance of PSTMessageStore.
     * Not much use other than to get the "name" of the PST file.
     * @internal
     * @param {PSTFile} rootProvider
     * @param {DescriptorIndexNode} descriptorIndexNode
     */
    constructor(rootProvider, node, subNode, propertyFinder) {
      super(rootProvider, node, subNode, propertyFinder);
    }
    /**
     * Requests access to the user node of the internal PST structure.
     */
    async requestAccessToUserNode() {
      return createPUNodeFrom(this._node);
    }
  };

  // node_modules/pako/dist/pako.esm.mjs
  /*! pako 2.2.0 https://github.com/nodeca/pako @license (MIT AND Zlib) */
  var Z_FIXED$1 = 4;
  var Z_BINARY = 0;
  var Z_TEXT = 1;
  var Z_UNKNOWN$1 = 2;
  function zero$1(buf) {
    let len = buf.length;
    while (--len >= 0) {
      buf[len] = 0;
    }
  }
  var STORED_BLOCK = 0;
  var STATIC_TREES = 1;
  var DYN_TREES = 2;
  var MIN_MATCH$1 = 3;
  var MAX_MATCH$1 = 258;
  var LENGTH_CODES$1 = 29;
  var LITERALS$1 = 256;
  var L_CODES$1 = LITERALS$1 + 1 + LENGTH_CODES$1;
  var D_CODES$1 = 30;
  var BL_CODES$1 = 19;
  var HEAP_SIZE$1 = 2 * L_CODES$1 + 1;
  var MAX_BITS$1 = 15;
  var Buf_size = 16;
  var MAX_BL_BITS = 7;
  var END_BLOCK = 256;
  var REP_3_6 = 16;
  var REPZ_3_10 = 17;
  var REPZ_11_138 = 18;
  var extra_lbits = (
    /* extra bits for each length code */
    new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0])
  );
  var extra_dbits = (
    /* extra bits for each distance code */
    new Uint8Array([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13])
  );
  var extra_blbits = (
    /* extra bits for each bit length code */
    new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 7])
  );
  var bl_order = new Uint8Array([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]);
  var DIST_CODE_LEN = 512;
  var static_ltree = new Array((L_CODES$1 + 2) * 2);
  zero$1(static_ltree);
  var static_dtree = new Array(D_CODES$1 * 2);
  zero$1(static_dtree);
  var _dist_code = new Array(DIST_CODE_LEN);
  zero$1(_dist_code);
  var _length_code = new Array(MAX_MATCH$1 - MIN_MATCH$1 + 1);
  zero$1(_length_code);
  var base_length = new Array(LENGTH_CODES$1);
  zero$1(base_length);
  var base_dist = new Array(D_CODES$1);
  zero$1(base_dist);
  function StaticTreeDesc(static_tree, extra_bits, extra_base, elems, max_length) {
    this.static_tree = static_tree;
    this.extra_bits = extra_bits;
    this.extra_base = extra_base;
    this.elems = elems;
    this.max_length = max_length;
    this.has_stree = static_tree && static_tree.length;
  }
  var static_l_desc;
  var static_d_desc;
  var static_bl_desc;
  function TreeDesc(dyn_tree, stat_desc) {
    this.dyn_tree = dyn_tree;
    this.max_code = 0;
    this.stat_desc = stat_desc;
  }
  var d_code = (dist) => {
    return dist < 256 ? _dist_code[dist] : _dist_code[256 + (dist >>> 7)];
  };
  var put_short = (s, w) => {
    s.pending_buf[s.pending++] = w & 255;
    s.pending_buf[s.pending++] = w >>> 8 & 255;
  };
  var send_bits = (s, value, length) => {
    if (s.bi_valid > Buf_size - length) {
      s.bi_buf |= value << s.bi_valid & 65535;
      put_short(s, s.bi_buf);
      s.bi_buf = value >> Buf_size - s.bi_valid;
      s.bi_valid += length - Buf_size;
    } else {
      s.bi_buf |= value << s.bi_valid & 65535;
      s.bi_valid += length;
    }
  };
  var send_code = (s, c, tree) => {
    send_bits(
      s,
      tree[c * 2],
      tree[c * 2 + 1]
      /*.Len*/
    );
  };
  var bi_reverse = (code, len) => {
    let res = 0;
    do {
      res |= code & 1;
      code >>>= 1;
      res <<= 1;
    } while (--len > 0);
    return res >>> 1;
  };
  var bi_flush = (s) => {
    if (s.bi_valid === 16) {
      put_short(s, s.bi_buf);
      s.bi_buf = 0;
      s.bi_valid = 0;
    } else if (s.bi_valid >= 8) {
      s.pending_buf[s.pending++] = s.bi_buf & 255;
      s.bi_buf >>= 8;
      s.bi_valid -= 8;
    }
  };
  var gen_bitlen = (s, desc) => {
    const tree = desc.dyn_tree;
    const max_code = desc.max_code;
    const stree = desc.stat_desc.static_tree;
    const has_stree = desc.stat_desc.has_stree;
    const extra = desc.stat_desc.extra_bits;
    const base = desc.stat_desc.extra_base;
    const max_length = desc.stat_desc.max_length;
    let h;
    let n, m;
    let bits;
    let xbits;
    let f;
    let overflow = 0;
    for (bits = 0; bits <= MAX_BITS$1; bits++) {
      s.bl_count[bits] = 0;
    }
    tree[s.heap[s.heap_max] * 2 + 1] = 0;
    for (h = s.heap_max + 1; h < HEAP_SIZE$1; h++) {
      n = s.heap[h];
      bits = tree[tree[n * 2 + 1] * 2 + 1] + 1;
      if (bits > max_length) {
        bits = max_length;
        overflow++;
      }
      tree[n * 2 + 1] = bits;
      if (n > max_code) {
        continue;
      }
      s.bl_count[bits]++;
      xbits = 0;
      if (n >= base) {
        xbits = extra[n - base];
      }
      f = tree[n * 2];
      s.opt_len += f * (bits + xbits);
      if (has_stree) {
        s.static_len += f * (stree[n * 2 + 1] + xbits);
      }
    }
    if (overflow === 0) {
      return;
    }
    do {
      bits = max_length - 1;
      while (s.bl_count[bits] === 0) {
        bits--;
      }
      s.bl_count[bits]--;
      s.bl_count[bits + 1] += 2;
      s.bl_count[max_length]--;
      overflow -= 2;
    } while (overflow > 0);
    for (bits = max_length; bits !== 0; bits--) {
      n = s.bl_count[bits];
      while (n !== 0) {
        m = s.heap[--h];
        if (m > max_code) {
          continue;
        }
        if (tree[m * 2 + 1] !== bits) {
          s.opt_len += (bits - tree[m * 2 + 1]) * tree[m * 2];
          tree[m * 2 + 1] = bits;
        }
        n--;
      }
    }
  };
  var gen_codes = (tree, max_code, bl_count) => {
    const next_code = new Array(MAX_BITS$1 + 1);
    let code = 0;
    let bits;
    let n;
    for (bits = 1; bits <= MAX_BITS$1; bits++) {
      code = code + bl_count[bits - 1] << 1;
      next_code[bits] = code;
    }
    for (n = 0; n <= max_code; n++) {
      let len = tree[n * 2 + 1];
      if (len === 0) {
        continue;
      }
      tree[n * 2] = bi_reverse(next_code[len]++, len);
    }
  };
  var tr_static_init = () => {
    let n;
    let bits;
    let length;
    let code;
    let dist;
    const bl_count = new Array(MAX_BITS$1 + 1);
    length = 0;
    for (code = 0; code < LENGTH_CODES$1 - 1; code++) {
      base_length[code] = length;
      for (n = 0; n < 1 << extra_lbits[code]; n++) {
        _length_code[length++] = code;
      }
    }
    _length_code[length - 1] = code;
    dist = 0;
    for (code = 0; code < 16; code++) {
      base_dist[code] = dist;
      for (n = 0; n < 1 << extra_dbits[code]; n++) {
        _dist_code[dist++] = code;
      }
    }
    dist >>= 7;
    for (; code < D_CODES$1; code++) {
      base_dist[code] = dist << 7;
      for (n = 0; n < 1 << extra_dbits[code] - 7; n++) {
        _dist_code[256 + dist++] = code;
      }
    }
    for (bits = 0; bits <= MAX_BITS$1; bits++) {
      bl_count[bits] = 0;
    }
    n = 0;
    while (n <= 143) {
      static_ltree[n * 2 + 1] = 8;
      n++;
      bl_count[8]++;
    }
    while (n <= 255) {
      static_ltree[n * 2 + 1] = 9;
      n++;
      bl_count[9]++;
    }
    while (n <= 279) {
      static_ltree[n * 2 + 1] = 7;
      n++;
      bl_count[7]++;
    }
    while (n <= 287) {
      static_ltree[n * 2 + 1] = 8;
      n++;
      bl_count[8]++;
    }
    gen_codes(static_ltree, L_CODES$1 + 1, bl_count);
    for (n = 0; n < D_CODES$1; n++) {
      static_dtree[n * 2 + 1] = 5;
      static_dtree[n * 2] = bi_reverse(n, 5);
    }
    static_l_desc = new StaticTreeDesc(static_ltree, extra_lbits, LITERALS$1 + 1, L_CODES$1, MAX_BITS$1);
    static_d_desc = new StaticTreeDesc(static_dtree, extra_dbits, 0, D_CODES$1, MAX_BITS$1);
    static_bl_desc = new StaticTreeDesc(new Array(0), extra_blbits, 0, BL_CODES$1, MAX_BL_BITS);
  };
  var init_block = (s) => {
    let n;
    for (n = 0; n < L_CODES$1; n++) {
      s.dyn_ltree[n * 2] = 0;
    }
    for (n = 0; n < D_CODES$1; n++) {
      s.dyn_dtree[n * 2] = 0;
    }
    for (n = 0; n < BL_CODES$1; n++) {
      s.bl_tree[n * 2] = 0;
    }
    s.dyn_ltree[END_BLOCK * 2] = 1;
    s.opt_len = s.static_len = 0;
    s.sym_next = s.matches = 0;
  };
  var bi_windup = (s) => {
    if (s.bi_valid > 8) {
      put_short(s, s.bi_buf);
    } else if (s.bi_valid > 0) {
      s.pending_buf[s.pending++] = s.bi_buf;
    }
    s.bi_buf = 0;
    s.bi_valid = 0;
  };
  var smaller = (tree, n, m, depth) => {
    const _n2 = n * 2;
    const _m2 = m * 2;
    return tree[_n2] < tree[_m2] || tree[_n2] === tree[_m2] && depth[n] <= depth[m];
  };
  var pqdownheap = (s, tree, k) => {
    const v = s.heap[k];
    let j = k << 1;
    while (j <= s.heap_len) {
      if (j < s.heap_len && smaller(tree, s.heap[j + 1], s.heap[j], s.depth)) {
        j++;
      }
      if (smaller(tree, v, s.heap[j], s.depth)) {
        break;
      }
      s.heap[k] = s.heap[j];
      k = j;
      j <<= 1;
    }
    s.heap[k] = v;
  };
  var compress_block = (s, ltree, dtree) => {
    let dist;
    let lc;
    let sx = 0;
    let code;
    let extra;
    if (s.sym_next !== 0) {
      do {
        dist = s.pending_buf[s.sym_buf + sx++] & 255;
        dist += (s.pending_buf[s.sym_buf + sx++] & 255) << 8;
        lc = s.pending_buf[s.sym_buf + sx++];
        if (dist === 0) {
          send_code(s, lc, ltree);
        } else {
          code = _length_code[lc];
          send_code(s, code + LITERALS$1 + 1, ltree);
          extra = extra_lbits[code];
          if (extra !== 0) {
            lc -= base_length[code];
            send_bits(s, lc, extra);
          }
          dist--;
          code = d_code(dist);
          send_code(s, code, dtree);
          extra = extra_dbits[code];
          if (extra !== 0) {
            dist -= base_dist[code];
            send_bits(s, dist, extra);
          }
        }
      } while (sx < s.sym_next);
    }
    send_code(s, END_BLOCK, ltree);
  };
  var build_tree = (s, desc) => {
    const tree = desc.dyn_tree;
    const stree = desc.stat_desc.static_tree;
    const has_stree = desc.stat_desc.has_stree;
    const elems = desc.stat_desc.elems;
    let n, m;
    let max_code = -1;
    let node;
    s.heap_len = 0;
    s.heap_max = HEAP_SIZE$1;
    for (n = 0; n < elems; n++) {
      if (tree[n * 2] !== 0) {
        s.heap[++s.heap_len] = max_code = n;
        s.depth[n] = 0;
      } else {
        tree[n * 2 + 1] = 0;
      }
    }
    while (s.heap_len < 2) {
      node = s.heap[++s.heap_len] = max_code < 2 ? ++max_code : 0;
      tree[node * 2] = 1;
      s.depth[node] = 0;
      s.opt_len--;
      if (has_stree) {
        s.static_len -= stree[node * 2 + 1];
      }
    }
    desc.max_code = max_code;
    for (n = s.heap_len >> 1; n >= 1; n--) {
      pqdownheap(s, tree, n);
    }
    node = elems;
    do {
      n = s.heap[
        1
        /*SMALLEST*/
      ];
      s.heap[
        1
        /*SMALLEST*/
      ] = s.heap[s.heap_len--];
      pqdownheap(
        s,
        tree,
        1
        /*SMALLEST*/
      );
      m = s.heap[
        1
        /*SMALLEST*/
      ];
      s.heap[--s.heap_max] = n;
      s.heap[--s.heap_max] = m;
      tree[node * 2] = tree[n * 2] + tree[m * 2];
      s.depth[node] = (s.depth[n] >= s.depth[m] ? s.depth[n] : s.depth[m]) + 1;
      tree[n * 2 + 1] = tree[m * 2 + 1] = node;
      s.heap[
        1
        /*SMALLEST*/
      ] = node++;
      pqdownheap(
        s,
        tree,
        1
        /*SMALLEST*/
      );
    } while (s.heap_len >= 2);
    s.heap[--s.heap_max] = s.heap[
      1
      /*SMALLEST*/
    ];
    gen_bitlen(s, desc);
    gen_codes(tree, max_code, s.bl_count);
  };
  var scan_tree = (s, tree, max_code) => {
    let n;
    let prevlen = -1;
    let curlen;
    let nextlen = tree[0 * 2 + 1];
    let count = 0;
    let max_count = 7;
    let min_count = 4;
    if (nextlen === 0) {
      max_count = 138;
      min_count = 3;
    }
    tree[(max_code + 1) * 2 + 1] = 65535;
    for (n = 0; n <= max_code; n++) {
      curlen = nextlen;
      nextlen = tree[(n + 1) * 2 + 1];
      if (++count < max_count && curlen === nextlen) {
        continue;
      } else if (count < min_count) {
        s.bl_tree[curlen * 2] += count;
      } else if (curlen !== 0) {
        if (curlen !== prevlen) {
          s.bl_tree[curlen * 2]++;
        }
        s.bl_tree[REP_3_6 * 2]++;
      } else if (count <= 10) {
        s.bl_tree[REPZ_3_10 * 2]++;
      } else {
        s.bl_tree[REPZ_11_138 * 2]++;
      }
      count = 0;
      prevlen = curlen;
      if (nextlen === 0) {
        max_count = 138;
        min_count = 3;
      } else if (curlen === nextlen) {
        max_count = 6;
        min_count = 3;
      } else {
        max_count = 7;
        min_count = 4;
      }
    }
  };
  var send_tree = (s, tree, max_code) => {
    let n;
    let prevlen = -1;
    let curlen;
    let nextlen = tree[0 * 2 + 1];
    let count = 0;
    let max_count = 7;
    let min_count = 4;
    if (nextlen === 0) {
      max_count = 138;
      min_count = 3;
    }
    for (n = 0; n <= max_code; n++) {
      curlen = nextlen;
      nextlen = tree[(n + 1) * 2 + 1];
      if (++count < max_count && curlen === nextlen) {
        continue;
      } else if (count < min_count) {
        do {
          send_code(s, curlen, s.bl_tree);
        } while (--count !== 0);
      } else if (curlen !== 0) {
        if (curlen !== prevlen) {
          send_code(s, curlen, s.bl_tree);
          count--;
        }
        send_code(s, REP_3_6, s.bl_tree);
        send_bits(s, count - 3, 2);
      } else if (count <= 10) {
        send_code(s, REPZ_3_10, s.bl_tree);
        send_bits(s, count - 3, 3);
      } else {
        send_code(s, REPZ_11_138, s.bl_tree);
        send_bits(s, count - 11, 7);
      }
      count = 0;
      prevlen = curlen;
      if (nextlen === 0) {
        max_count = 138;
        min_count = 3;
      } else if (curlen === nextlen) {
        max_count = 6;
        min_count = 3;
      } else {
        max_count = 7;
        min_count = 4;
      }
    }
  };
  var build_bl_tree = (s) => {
    let max_blindex;
    scan_tree(s, s.dyn_ltree, s.l_desc.max_code);
    scan_tree(s, s.dyn_dtree, s.d_desc.max_code);
    build_tree(s, s.bl_desc);
    for (max_blindex = BL_CODES$1 - 1; max_blindex >= 3; max_blindex--) {
      if (s.bl_tree[bl_order[max_blindex] * 2 + 1] !== 0) {
        break;
      }
    }
    s.opt_len += 3 * (max_blindex + 1) + 5 + 5 + 4;
    return max_blindex;
  };
  var send_all_trees = (s, lcodes, dcodes, blcodes) => {
    let rank2;
    send_bits(s, lcodes - 257, 5);
    send_bits(s, dcodes - 1, 5);
    send_bits(s, blcodes - 4, 4);
    for (rank2 = 0; rank2 < blcodes; rank2++) {
      send_bits(s, s.bl_tree[bl_order[rank2] * 2 + 1], 3);
    }
    send_tree(s, s.dyn_ltree, lcodes - 1);
    send_tree(s, s.dyn_dtree, dcodes - 1);
  };
  var detect_data_type = (s) => {
    let block_mask = 4093624447;
    let n;
    for (n = 0; n <= 31; n++, block_mask >>>= 1) {
      if (block_mask & 1 && s.dyn_ltree[n * 2] !== 0) {
        return Z_BINARY;
      }
    }
    if (s.dyn_ltree[9 * 2] !== 0 || s.dyn_ltree[10 * 2] !== 0 || s.dyn_ltree[13 * 2] !== 0) {
      return Z_TEXT;
    }
    for (n = 32; n < LITERALS$1; n++) {
      if (s.dyn_ltree[n * 2] !== 0) {
        return Z_TEXT;
      }
    }
    return Z_BINARY;
  };
  var static_init_done = false;
  var _tr_init$1 = (s) => {
    if (!static_init_done) {
      tr_static_init();
      static_init_done = true;
    }
    s.l_desc = new TreeDesc(s.dyn_ltree, static_l_desc);
    s.d_desc = new TreeDesc(s.dyn_dtree, static_d_desc);
    s.bl_desc = new TreeDesc(s.bl_tree, static_bl_desc);
    s.bi_buf = 0;
    s.bi_valid = 0;
    init_block(s);
  };
  var _tr_stored_block$1 = (s, buf, stored_len, last) => {
    send_bits(s, (STORED_BLOCK << 1) + (last ? 1 : 0), 3);
    bi_windup(s);
    put_short(s, stored_len);
    put_short(s, ~stored_len);
    if (stored_len) {
      s.pending_buf.set(s.window.subarray(buf, buf + stored_len), s.pending);
    }
    s.pending += stored_len;
  };
  var _tr_align$1 = (s) => {
    send_bits(s, STATIC_TREES << 1, 3);
    send_code(s, END_BLOCK, static_ltree);
    bi_flush(s);
  };
  var _tr_flush_block$1 = (s, buf, stored_len, last) => {
    let opt_lenb, static_lenb;
    let max_blindex = 0;
    if (s.level > 0) {
      if (s.strm.data_type === Z_UNKNOWN$1) {
        s.strm.data_type = detect_data_type(s);
      }
      build_tree(s, s.l_desc);
      build_tree(s, s.d_desc);
      max_blindex = build_bl_tree(s);
      opt_lenb = s.opt_len + 3 + 7 >>> 3;
      static_lenb = s.static_len + 3 + 7 >>> 3;
      if (static_lenb <= opt_lenb) {
        opt_lenb = static_lenb;
      }
    } else {
      opt_lenb = static_lenb = stored_len + 5;
    }
    if (stored_len + 4 <= opt_lenb && buf !== -1) {
      _tr_stored_block$1(s, buf, stored_len, last);
    } else if (s.strategy === Z_FIXED$1 || static_lenb === opt_lenb) {
      send_bits(s, (STATIC_TREES << 1) + (last ? 1 : 0), 3);
      compress_block(s, static_ltree, static_dtree);
    } else {
      send_bits(s, (DYN_TREES << 1) + (last ? 1 : 0), 3);
      send_all_trees(s, s.l_desc.max_code + 1, s.d_desc.max_code + 1, max_blindex + 1);
      compress_block(s, s.dyn_ltree, s.dyn_dtree);
    }
    init_block(s);
    if (last) {
      bi_windup(s);
    }
  };
  var _tr_tally$1 = (s, dist, lc) => {
    s.pending_buf[s.sym_buf + s.sym_next++] = dist;
    s.pending_buf[s.sym_buf + s.sym_next++] = dist >> 8;
    s.pending_buf[s.sym_buf + s.sym_next++] = lc;
    if (dist === 0) {
      s.dyn_ltree[lc * 2]++;
    } else {
      s.matches++;
      dist--;
      s.dyn_ltree[(_length_code[lc] + LITERALS$1 + 1) * 2]++;
      s.dyn_dtree[d_code(dist) * 2]++;
    }
    return s.sym_next === s.sym_end;
  };
  var _tr_init_1 = _tr_init$1;
  var _tr_stored_block_1 = _tr_stored_block$1;
  var _tr_flush_block_1 = _tr_flush_block$1;
  var _tr_tally_1 = _tr_tally$1;
  var _tr_align_1 = _tr_align$1;
  var trees = {
    _tr_init: _tr_init_1,
    _tr_stored_block: _tr_stored_block_1,
    _tr_flush_block: _tr_flush_block_1,
    _tr_tally: _tr_tally_1,
    _tr_align: _tr_align_1
  };
  var adler32 = (adler, buf, len, pos) => {
    let s1 = adler & 65535 | 0, s2 = adler >>> 16 & 65535 | 0, n = 0;
    while (len !== 0) {
      n = len > 2e3 ? 2e3 : len;
      len -= n;
      do {
        s1 = s1 + buf[pos++] | 0;
        s2 = s2 + s1 | 0;
      } while (--n);
      s1 %= 65521;
      s2 %= 65521;
    }
    return s1 | s2 << 16 | 0;
  };
  var adler32_1 = adler32;
  var makeTable = () => {
    let c, table = [];
    for (var n = 0; n < 256; n++) {
      c = n;
      for (var k = 0; k < 8; k++) {
        c = c & 1 ? 3988292384 ^ c >>> 1 : c >>> 1;
      }
      table[n] = c;
    }
    return table;
  };
  var crcTable = new Uint32Array(makeTable());
  var crc32 = (crc, buf, len, pos) => {
    const t = crcTable;
    const end = pos + len;
    crc ^= -1;
    for (let i = pos; i < end; i++) {
      crc = crc >>> 8 ^ t[(crc ^ buf[i]) & 255];
    }
    return crc ^ -1;
  };
  var crc32_1 = crc32;
  var messages = {
    2: "need dictionary",
    /* Z_NEED_DICT       2  */
    1: "stream end",
    /* Z_STREAM_END      1  */
    0: "",
    /* Z_OK              0  */
    "-1": "file error",
    /* Z_ERRNO         (-1) */
    "-2": "stream error",
    /* Z_STREAM_ERROR  (-2) */
    "-3": "data error",
    /* Z_DATA_ERROR    (-3) */
    "-4": "insufficient memory",
    /* Z_MEM_ERROR     (-4) */
    "-5": "buffer error",
    /* Z_BUF_ERROR     (-5) */
    "-6": "incompatible version"
    /* Z_VERSION_ERROR (-6) */
  };
  var constants$2 = {
    /* Allowed flush values; see deflate() and inflate() below for details */
    Z_NO_FLUSH: 0,
    Z_PARTIAL_FLUSH: 1,
    Z_SYNC_FLUSH: 2,
    Z_FULL_FLUSH: 3,
    Z_FINISH: 4,
    Z_BLOCK: 5,
    Z_TREES: 6,
    /* Return codes for the compression/decompression functions. Negative values
    * are errors, positive values are used for special but normal events.
    */
    Z_OK: 0,
    Z_STREAM_END: 1,
    Z_NEED_DICT: 2,
    Z_ERRNO: -1,
    Z_STREAM_ERROR: -2,
    Z_DATA_ERROR: -3,
    Z_MEM_ERROR: -4,
    Z_BUF_ERROR: -5,
    //Z_VERSION_ERROR: -6,
    /* compression levels */
    Z_NO_COMPRESSION: 0,
    Z_BEST_SPEED: 1,
    Z_BEST_COMPRESSION: 9,
    Z_DEFAULT_COMPRESSION: -1,
    Z_FILTERED: 1,
    Z_HUFFMAN_ONLY: 2,
    Z_RLE: 3,
    Z_FIXED: 4,
    Z_DEFAULT_STRATEGY: 0,
    /* Possible values of the data_type field (though see inflate()) */
    Z_BINARY: 0,
    Z_TEXT: 1,
    //Z_ASCII:                1, // = Z_TEXT (deprecated)
    Z_UNKNOWN: 2,
    /* The deflate compression method */
    Z_DEFLATED: 8
    //Z_NULL:                 null // Use -1 or null inline, depending on var type
  };
  var { _tr_init, _tr_stored_block, _tr_flush_block, _tr_tally, _tr_align } = trees;
  var {
    Z_NO_FLUSH: Z_NO_FLUSH$2,
    Z_PARTIAL_FLUSH,
    Z_FULL_FLUSH: Z_FULL_FLUSH$1,
    Z_FINISH: Z_FINISH$3,
    Z_BLOCK: Z_BLOCK$1,
    Z_OK: Z_OK$3,
    Z_STREAM_END: Z_STREAM_END$3,
    Z_STREAM_ERROR: Z_STREAM_ERROR$2,
    Z_DATA_ERROR: Z_DATA_ERROR$2,
    Z_BUF_ERROR: Z_BUF_ERROR$2,
    Z_DEFAULT_COMPRESSION: Z_DEFAULT_COMPRESSION$1,
    Z_FILTERED,
    Z_HUFFMAN_ONLY,
    Z_RLE,
    Z_FIXED,
    Z_DEFAULT_STRATEGY: Z_DEFAULT_STRATEGY$1,
    Z_UNKNOWN,
    Z_DEFLATED: Z_DEFLATED$2
  } = constants$2;
  var MAX_MEM_LEVEL = 9;
  var MAX_WBITS$1 = 15;
  var DEF_MEM_LEVEL = 8;
  var LENGTH_CODES = 29;
  var LITERALS = 256;
  var L_CODES = LITERALS + 1 + LENGTH_CODES;
  var D_CODES = 30;
  var BL_CODES = 19;
  var HEAP_SIZE = 2 * L_CODES + 1;
  var MAX_BITS = 15;
  var MIN_MATCH = 3;
  var MAX_MATCH = 258;
  var MIN_LOOKAHEAD = MAX_MATCH + MIN_MATCH + 1;
  var PRESET_DICT = 32;
  var INIT_STATE = 42;
  var GZIP_STATE = 57;
  var EXTRA_STATE = 69;
  var NAME_STATE = 73;
  var COMMENT_STATE = 91;
  var HCRC_STATE = 103;
  var BUSY_STATE = 113;
  var FINISH_STATE = 666;
  var BS_NEED_MORE = 1;
  var BS_BLOCK_DONE = 2;
  var BS_FINISH_STARTED = 3;
  var BS_FINISH_DONE = 4;
  var OS_CODE = 3;
  var err = (strm, errorCode) => {
    strm.msg = messages[errorCode];
    return errorCode;
  };
  var rank = (f) => {
    return f * 2 - (f > 4 ? 9 : 0);
  };
  var zero = (buf) => {
    let len = buf.length;
    while (--len >= 0) {
      buf[len] = 0;
    }
  };
  var slide_hash = (s) => {
    let n, m;
    let p;
    let wsize = s.w_size;
    n = s.hash_size;
    p = n;
    do {
      m = s.head[--p];
      s.head[p] = m >= wsize ? m - wsize : 0;
    } while (--n);
    n = wsize;
    p = n;
    do {
      m = s.prev[--p];
      s.prev[p] = m >= wsize ? m - wsize : 0;
    } while (--n);
  };
  var HASH = (s, prev, data) => (prev << s.hash_shift ^ data) & s.hash_mask;
  var INSERT_STRING = (s, str) => {
    let h;
    if (s.legacy_hash) {
      h = s.ins_h = HASH(s, s.ins_h, s.window[str + MIN_MATCH - 1]);
    } else {
      const w = s.window;
      const value = w[str] | w[str + 1] << 8 | w[str + 2] << 16 | w[str + 3] << 24;
      h = s.ins_h = Math.imul(value, 66521) + 66521 >>> 16 & s.hash_mask;
    }
    const hash_head = s.prev[str & s.w_mask] = s.head[h];
    s.head[h] = str;
    return hash_head;
  };
  var flush_pending = (strm) => {
    const s = strm.state;
    let len = s.pending;
    if (len > strm.avail_out) {
      len = strm.avail_out;
    }
    if (len === 0) {
      return;
    }
    strm.output.set(s.pending_buf.subarray(s.pending_out, s.pending_out + len), strm.next_out);
    strm.next_out += len;
    s.pending_out += len;
    strm.total_out += len;
    strm.avail_out -= len;
    s.pending -= len;
    if (s.pending === 0) {
      s.pending_out = 0;
    }
  };
  var flush_block_only = (s, last) => {
    _tr_flush_block(s, s.block_start >= 0 ? s.block_start : -1, s.strstart - s.block_start, last);
    s.block_start = s.strstart;
    flush_pending(s.strm);
  };
  var put_byte = (s, b) => {
    s.pending_buf[s.pending++] = b;
  };
  var putShortMSB = (s, b) => {
    s.pending_buf[s.pending++] = b >>> 8 & 255;
    s.pending_buf[s.pending++] = b & 255;
  };
  var read_buf = (strm, buf, start, size) => {
    let len = strm.avail_in;
    if (len > size) {
      len = size;
    }
    if (len === 0) {
      return 0;
    }
    strm.avail_in -= len;
    buf.set(strm.input.subarray(strm.next_in, strm.next_in + len), start);
    if (strm.state.wrap === 1) {
      strm.adler = adler32_1(strm.adler, buf, len, start);
    } else if (strm.state.wrap === 2) {
      strm.adler = crc32_1(strm.adler, buf, len, start);
    }
    strm.next_in += len;
    strm.total_in += len;
    return len;
  };
  var longest_match = (s, cur_match) => {
    let chain_length = s.max_chain_length;
    let scan = s.strstart;
    let match;
    let len;
    let best_len = s.prev_length;
    let nice_match = s.nice_match;
    const limit = s.strstart > s.w_size - MIN_LOOKAHEAD ? s.strstart - (s.w_size - MIN_LOOKAHEAD) : 0;
    const _win = s.window;
    const wmask = s.w_mask;
    const prev = s.prev;
    const strend = s.strstart + MAX_MATCH;
    let scan_end1 = _win[scan + best_len - 1];
    let scan_end = _win[scan + best_len];
    if (s.prev_length >= s.good_match) {
      chain_length >>= 2;
    }
    if (nice_match > s.lookahead) {
      nice_match = s.lookahead;
    }
    do {
      match = cur_match;
      if (_win[match + best_len] !== scan_end || _win[match + best_len - 1] !== scan_end1 || _win[match] !== _win[scan] || _win[++match] !== _win[scan + 1]) {
        continue;
      }
      scan += 2;
      match++;
      do {
      } while (_win[++scan] === _win[++match] && _win[++scan] === _win[++match] && _win[++scan] === _win[++match] && _win[++scan] === _win[++match] && _win[++scan] === _win[++match] && _win[++scan] === _win[++match] && _win[++scan] === _win[++match] && _win[++scan] === _win[++match] && scan < strend);
      len = MAX_MATCH - (strend - scan);
      scan = strend - MAX_MATCH;
      if (len > best_len) {
        s.match_start = cur_match;
        best_len = len;
        if (len >= nice_match) {
          break;
        }
        scan_end1 = _win[scan + best_len - 1];
        scan_end = _win[scan + best_len];
      }
    } while ((cur_match = prev[cur_match & wmask]) > limit && --chain_length !== 0);
    if (best_len <= s.lookahead) {
      return best_len;
    }
    return s.lookahead;
  };
  var fill_window = (s) => {
    const _w_size = s.w_size;
    let n, more, str;
    do {
      more = s.window_size - s.lookahead - s.strstart;
      if (s.strstart >= _w_size + (_w_size - MIN_LOOKAHEAD)) {
        s.window.set(s.window.subarray(_w_size, _w_size + _w_size - more), 0);
        s.match_start -= _w_size;
        s.strstart -= _w_size;
        s.block_start -= _w_size;
        if (s.insert > s.strstart) {
          s.insert = s.strstart;
        }
        slide_hash(s);
        more += _w_size;
      }
      if (s.strm.avail_in === 0) {
        break;
      }
      n = read_buf(s.strm, s.window, s.strstart + s.lookahead, more);
      s.lookahead += n;
      if (!s.legacy_hash) {
        if (s.lookahead + s.insert > MIN_MATCH) {
          str = s.strstart - s.insert;
          while (s.insert) {
            INSERT_STRING(s, str);
            str++;
            s.insert--;
            if (s.lookahead + s.insert <= MIN_MATCH) {
              break;
            }
          }
        }
      } else if (s.lookahead + s.insert >= MIN_MATCH) {
        str = s.strstart - s.insert;
        s.ins_h = s.window[str];
        s.ins_h = HASH(s, s.ins_h, s.window[str + 1]);
        while (s.insert) {
          INSERT_STRING(s, str);
          str++;
          s.insert--;
          if (s.lookahead + s.insert < MIN_MATCH) {
            break;
          }
        }
      }
    } while (s.lookahead < MIN_LOOKAHEAD && s.strm.avail_in !== 0);
  };
  var deflate_stored = (s, flush) => {
    let min_block = s.pending_buf_size - 5 > s.w_size ? s.w_size : s.pending_buf_size - 5;
    let len, left, have, last = 0;
    let used = s.strm.avail_in;
    do {
      len = 65535;
      have = s.bi_valid + 42 >> 3;
      if (s.strm.avail_out < have) {
        break;
      }
      have = s.strm.avail_out - have;
      left = s.strstart - s.block_start;
      if (len > left + s.strm.avail_in) {
        len = left + s.strm.avail_in;
      }
      if (len > have) {
        len = have;
      }
      if (len < min_block && (len === 0 && flush !== Z_FINISH$3 || flush === Z_NO_FLUSH$2 || len !== left + s.strm.avail_in)) {
        break;
      }
      last = flush === Z_FINISH$3 && len === left + s.strm.avail_in ? 1 : 0;
      _tr_stored_block(s, 0, 0, last);
      s.pending_buf[s.pending - 4] = len;
      s.pending_buf[s.pending - 3] = len >> 8;
      s.pending_buf[s.pending - 2] = ~len;
      s.pending_buf[s.pending - 1] = ~len >> 8;
      flush_pending(s.strm);
      if (left) {
        if (left > len) {
          left = len;
        }
        s.strm.output.set(s.window.subarray(s.block_start, s.block_start + left), s.strm.next_out);
        s.strm.next_out += left;
        s.strm.avail_out -= left;
        s.strm.total_out += left;
        s.block_start += left;
        len -= left;
      }
      if (len) {
        read_buf(s.strm, s.strm.output, s.strm.next_out, len);
        s.strm.next_out += len;
        s.strm.avail_out -= len;
        s.strm.total_out += len;
      }
    } while (last === 0);
    used -= s.strm.avail_in;
    if (used) {
      if (used >= s.w_size) {
        s.matches = 2;
        s.window.set(s.strm.input.subarray(s.strm.next_in - s.w_size, s.strm.next_in), 0);
        s.strstart = s.w_size;
        s.insert = s.strstart;
      } else {
        if (s.window_size - s.strstart <= used) {
          s.strstart -= s.w_size;
          s.window.set(s.window.subarray(s.w_size, s.w_size + s.strstart), 0);
          if (s.matches < 2) {
            s.matches++;
          }
          if (s.insert > s.strstart) {
            s.insert = s.strstart;
          }
        }
        s.window.set(s.strm.input.subarray(s.strm.next_in - used, s.strm.next_in), s.strstart);
        s.strstart += used;
        s.insert += used > s.w_size - s.insert ? s.w_size - s.insert : used;
      }
      s.block_start = s.strstart;
    }
    if (s.high_water < s.strstart) {
      s.high_water = s.strstart;
    }
    if (last) {
      return BS_FINISH_DONE;
    }
    if (flush !== Z_NO_FLUSH$2 && flush !== Z_FINISH$3 && s.strm.avail_in === 0 && s.strstart === s.block_start) {
      return BS_BLOCK_DONE;
    }
    have = s.window_size - s.strstart;
    if (s.strm.avail_in > have && s.block_start >= s.w_size) {
      s.block_start -= s.w_size;
      s.strstart -= s.w_size;
      s.window.set(s.window.subarray(s.w_size, s.w_size + s.strstart), 0);
      if (s.matches < 2) {
        s.matches++;
      }
      have += s.w_size;
      if (s.insert > s.strstart) {
        s.insert = s.strstart;
      }
    }
    if (have > s.strm.avail_in) {
      have = s.strm.avail_in;
    }
    if (have) {
      read_buf(s.strm, s.window, s.strstart, have);
      s.strstart += have;
      s.insert += have > s.w_size - s.insert ? s.w_size - s.insert : have;
    }
    if (s.high_water < s.strstart) {
      s.high_water = s.strstart;
    }
    have = s.bi_valid + 42 >> 3;
    have = s.pending_buf_size - have > 65535 ? 65535 : s.pending_buf_size - have;
    min_block = have > s.w_size ? s.w_size : have;
    left = s.strstart - s.block_start;
    if (left >= min_block || (left || flush === Z_FINISH$3) && flush !== Z_NO_FLUSH$2 && s.strm.avail_in === 0 && left <= have) {
      len = left > have ? have : left;
      last = flush === Z_FINISH$3 && s.strm.avail_in === 0 && len === left ? 1 : 0;
      _tr_stored_block(s, s.block_start, len, last);
      s.block_start += len;
      flush_pending(s.strm);
    }
    return last ? BS_FINISH_STARTED : BS_NEED_MORE;
  };
  var deflate_fast = (s, flush) => {
    let hash_head;
    let bflush;
    for (; ; ) {
      if (s.lookahead < MIN_LOOKAHEAD) {
        fill_window(s);
        if (s.lookahead < MIN_LOOKAHEAD && flush === Z_NO_FLUSH$2) {
          return BS_NEED_MORE;
        }
        if (s.lookahead === 0) {
          break;
        }
      }
      hash_head = 0;
      if (s.lookahead >= MIN_MATCH) {
        hash_head = INSERT_STRING(s, s.strstart);
      }
      if (hash_head !== 0 && s.strstart - hash_head <= s.w_size - MIN_LOOKAHEAD) {
        s.match_length = longest_match(s, hash_head);
      }
      if (s.match_length >= MIN_MATCH) {
        bflush = _tr_tally(s, s.strstart - s.match_start, s.match_length - MIN_MATCH);
        s.lookahead -= s.match_length;
        if (s.match_length <= s.max_lazy_match && s.lookahead >= MIN_MATCH) {
          s.match_length--;
          do {
            s.strstart++;
            hash_head = INSERT_STRING(s, s.strstart);
          } while (--s.match_length !== 0);
          s.strstart++;
        } else {
          s.strstart += s.match_length;
          s.match_length = 0;
          if (s.legacy_hash) {
            s.ins_h = s.window[s.strstart];
            s.ins_h = HASH(s, s.ins_h, s.window[s.strstart + 1]);
          }
        }
      } else {
        bflush = _tr_tally(s, 0, s.window[s.strstart]);
        s.lookahead--;
        s.strstart++;
      }
      if (bflush) {
        flush_block_only(s, false);
        if (s.strm.avail_out === 0) {
          return BS_NEED_MORE;
        }
      }
    }
    s.insert = s.strstart < MIN_MATCH - 1 ? s.strstart : MIN_MATCH - 1;
    if (flush === Z_FINISH$3) {
      flush_block_only(s, true);
      if (s.strm.avail_out === 0) {
        return BS_FINISH_STARTED;
      }
      return BS_FINISH_DONE;
    }
    if (s.sym_next) {
      flush_block_only(s, false);
      if (s.strm.avail_out === 0) {
        return BS_NEED_MORE;
      }
    }
    return BS_BLOCK_DONE;
  };
  var deflate_slow = (s, flush) => {
    let hash_head;
    let bflush;
    let max_insert;
    for (; ; ) {
      if (s.lookahead < MIN_LOOKAHEAD) {
        fill_window(s);
        if (s.lookahead < MIN_LOOKAHEAD && flush === Z_NO_FLUSH$2) {
          return BS_NEED_MORE;
        }
        if (s.lookahead === 0) {
          break;
        }
      }
      hash_head = 0;
      if (s.lookahead >= MIN_MATCH) {
        hash_head = INSERT_STRING(s, s.strstart);
      }
      s.prev_length = s.match_length;
      s.prev_match = s.match_start;
      s.match_length = MIN_MATCH - 1;
      if (hash_head !== 0 && s.prev_length < s.max_lazy_match && s.strstart - hash_head <= s.w_size - MIN_LOOKAHEAD) {
        s.match_length = longest_match(s, hash_head);
        if (s.match_length <= 5 && (s.strategy === Z_FILTERED || s.match_length === MIN_MATCH && s.strstart - s.match_start > 4096)) {
          s.match_length = MIN_MATCH - 1;
        }
      }
      if (s.prev_length >= MIN_MATCH && s.match_length <= s.prev_length) {
        max_insert = s.strstart + s.lookahead - MIN_MATCH;
        bflush = _tr_tally(s, s.strstart - 1 - s.prev_match, s.prev_length - MIN_MATCH);
        s.lookahead -= s.prev_length - 1;
        s.prev_length -= 2;
        do {
          if (++s.strstart <= max_insert) {
            hash_head = INSERT_STRING(s, s.strstart);
          }
        } while (--s.prev_length !== 0);
        s.match_available = 0;
        s.match_length = MIN_MATCH - 1;
        s.strstart++;
        if (bflush) {
          flush_block_only(s, false);
          if (s.strm.avail_out === 0) {
            return BS_NEED_MORE;
          }
        }
      } else if (s.match_available) {
        bflush = _tr_tally(s, 0, s.window[s.strstart - 1]);
        if (bflush) {
          flush_block_only(s, false);
        }
        s.strstart++;
        s.lookahead--;
        if (s.strm.avail_out === 0) {
          return BS_NEED_MORE;
        }
      } else {
        s.match_available = 1;
        s.strstart++;
        s.lookahead--;
      }
    }
    if (s.match_available) {
      bflush = _tr_tally(s, 0, s.window[s.strstart - 1]);
      s.match_available = 0;
    }
    s.insert = s.strstart < MIN_MATCH - 1 ? s.strstart : MIN_MATCH - 1;
    if (flush === Z_FINISH$3) {
      flush_block_only(s, true);
      if (s.strm.avail_out === 0) {
        return BS_FINISH_STARTED;
      }
      return BS_FINISH_DONE;
    }
    if (s.sym_next) {
      flush_block_only(s, false);
      if (s.strm.avail_out === 0) {
        return BS_NEED_MORE;
      }
    }
    return BS_BLOCK_DONE;
  };
  var deflate_rle = (s, flush) => {
    let bflush;
    let prev;
    let scan, strend;
    const _win = s.window;
    for (; ; ) {
      if (s.lookahead <= MAX_MATCH) {
        fill_window(s);
        if (s.lookahead <= MAX_MATCH && flush === Z_NO_FLUSH$2) {
          return BS_NEED_MORE;
        }
        if (s.lookahead === 0) {
          break;
        }
      }
      s.match_length = 0;
      if (s.lookahead >= MIN_MATCH && s.strstart > 0) {
        scan = s.strstart - 1;
        prev = _win[scan];
        if (prev === _win[++scan] && prev === _win[++scan] && prev === _win[++scan]) {
          strend = s.strstart + MAX_MATCH;
          do {
          } while (prev === _win[++scan] && prev === _win[++scan] && prev === _win[++scan] && prev === _win[++scan] && prev === _win[++scan] && prev === _win[++scan] && prev === _win[++scan] && prev === _win[++scan] && scan < strend);
          s.match_length = MAX_MATCH - (strend - scan);
          if (s.match_length > s.lookahead) {
            s.match_length = s.lookahead;
          }
        }
      }
      if (s.match_length >= MIN_MATCH) {
        bflush = _tr_tally(s, 1, s.match_length - MIN_MATCH);
        s.lookahead -= s.match_length;
        s.strstart += s.match_length;
        s.match_length = 0;
      } else {
        bflush = _tr_tally(s, 0, s.window[s.strstart]);
        s.lookahead--;
        s.strstart++;
      }
      if (bflush) {
        flush_block_only(s, false);
        if (s.strm.avail_out === 0) {
          return BS_NEED_MORE;
        }
      }
    }
    s.insert = 0;
    if (flush === Z_FINISH$3) {
      flush_block_only(s, true);
      if (s.strm.avail_out === 0) {
        return BS_FINISH_STARTED;
      }
      return BS_FINISH_DONE;
    }
    if (s.sym_next) {
      flush_block_only(s, false);
      if (s.strm.avail_out === 0) {
        return BS_NEED_MORE;
      }
    }
    return BS_BLOCK_DONE;
  };
  var deflate_huff = (s, flush) => {
    let bflush;
    for (; ; ) {
      if (s.lookahead === 0) {
        fill_window(s);
        if (s.lookahead === 0) {
          if (flush === Z_NO_FLUSH$2) {
            return BS_NEED_MORE;
          }
          break;
        }
      }
      s.match_length = 0;
      bflush = _tr_tally(s, 0, s.window[s.strstart]);
      s.lookahead--;
      s.strstart++;
      if (bflush) {
        flush_block_only(s, false);
        if (s.strm.avail_out === 0) {
          return BS_NEED_MORE;
        }
      }
    }
    s.insert = 0;
    if (flush === Z_FINISH$3) {
      flush_block_only(s, true);
      if (s.strm.avail_out === 0) {
        return BS_FINISH_STARTED;
      }
      return BS_FINISH_DONE;
    }
    if (s.sym_next) {
      flush_block_only(s, false);
      if (s.strm.avail_out === 0) {
        return BS_NEED_MORE;
      }
    }
    return BS_BLOCK_DONE;
  };
  function Config(good_length, max_lazy, nice_length, max_chain, func) {
    this.good_length = good_length;
    this.max_lazy = max_lazy;
    this.nice_length = nice_length;
    this.max_chain = max_chain;
    this.func = func;
  }
  var configuration_table = [
    /*      good lazy nice chain */
    new Config(0, 0, 0, 0, deflate_stored),
    /* 0 store only */
    new Config(4, 4, 8, 4, deflate_fast),
    /* 1 max speed, no lazy matches */
    new Config(4, 5, 16, 8, deflate_fast),
    /* 2 */
    new Config(4, 6, 32, 32, deflate_fast),
    /* 3 */
    new Config(4, 4, 16, 16, deflate_slow),
    /* 4 lazy matches */
    new Config(8, 16, 32, 32, deflate_slow),
    /* 5 */
    new Config(8, 16, 128, 128, deflate_slow),
    /* 6 */
    new Config(8, 32, 128, 256, deflate_slow),
    /* 7 */
    new Config(32, 128, 258, 1024, deflate_slow),
    /* 8 */
    new Config(32, 258, 258, 4096, deflate_slow)
    /* 9 max compression */
  ];
  var lm_init = (s) => {
    s.window_size = 2 * s.w_size;
    zero(s.head);
    s.max_lazy_match = configuration_table[s.level].max_lazy;
    s.good_match = configuration_table[s.level].good_length;
    s.nice_match = configuration_table[s.level].nice_length;
    s.max_chain_length = configuration_table[s.level].max_chain;
    s.strstart = 0;
    s.block_start = 0;
    s.lookahead = 0;
    s.insert = 0;
    s.match_length = s.prev_length = MIN_MATCH - 1;
    s.match_available = 0;
    s.ins_h = 0;
  };
  function DeflateState() {
    this.strm = null;
    this.status = 0;
    this.pending_buf = null;
    this.pending_buf_size = 0;
    this.pending_out = 0;
    this.pending = 0;
    this.wrap = 0;
    this.gzhead = null;
    this.gzindex = 0;
    this.method = Z_DEFLATED$2;
    this.last_flush = -1;
    this.w_size = 0;
    this.w_bits = 0;
    this.w_mask = 0;
    this.window = null;
    this.window_size = 0;
    this.prev = null;
    this.head = null;
    this.ins_h = 0;
    this.legacy_hash = 0;
    this.hash_size = 0;
    this.hash_bits = 0;
    this.hash_mask = 0;
    this.hash_shift = 0;
    this.block_start = 0;
    this.match_length = 0;
    this.prev_match = 0;
    this.match_available = 0;
    this.strstart = 0;
    this.match_start = 0;
    this.lookahead = 0;
    this.prev_length = 0;
    this.max_chain_length = 0;
    this.max_lazy_match = 0;
    this.level = 0;
    this.strategy = 0;
    this.good_match = 0;
    this.nice_match = 0;
    this.dyn_ltree = new Uint16Array(HEAP_SIZE * 2);
    this.dyn_dtree = new Uint16Array((2 * D_CODES + 1) * 2);
    this.bl_tree = new Uint16Array((2 * BL_CODES + 1) * 2);
    zero(this.dyn_ltree);
    zero(this.dyn_dtree);
    zero(this.bl_tree);
    this.l_desc = null;
    this.d_desc = null;
    this.bl_desc = null;
    this.bl_count = new Uint16Array(MAX_BITS + 1);
    this.heap = new Uint16Array(2 * L_CODES + 1);
    zero(this.heap);
    this.heap_len = 0;
    this.heap_max = 0;
    this.depth = new Uint16Array(2 * L_CODES + 1);
    zero(this.depth);
    this.sym_buf = 0;
    this.lit_bufsize = 0;
    this.sym_next = 0;
    this.sym_end = 0;
    this.opt_len = 0;
    this.static_len = 0;
    this.matches = 0;
    this.insert = 0;
    this.bi_buf = 0;
    this.bi_valid = 0;
  }
  var deflateStateCheck = (strm) => {
    if (!strm) {
      return 1;
    }
    const s = strm.state;
    if (!s || s.strm !== strm || s.status !== INIT_STATE && //#ifdef GZIP
    s.status !== GZIP_STATE && //#endif
    s.status !== EXTRA_STATE && s.status !== NAME_STATE && s.status !== COMMENT_STATE && s.status !== HCRC_STATE && s.status !== BUSY_STATE && s.status !== FINISH_STATE) {
      return 1;
    }
    return 0;
  };
  var deflateResetKeep = (strm) => {
    if (deflateStateCheck(strm)) {
      return err(strm, Z_STREAM_ERROR$2);
    }
    strm.total_in = strm.total_out = 0;
    strm.data_type = Z_UNKNOWN;
    const s = strm.state;
    s.pending = 0;
    s.pending_out = 0;
    if (s.wrap < 0) {
      s.wrap = -s.wrap;
    }
    s.status = //#ifdef GZIP
    s.wrap === 2 ? GZIP_STATE : (
      //#endif
      s.wrap ? INIT_STATE : BUSY_STATE
    );
    strm.adler = s.wrap === 2 ? 0 : 1;
    s.last_flush = -2;
    _tr_init(s);
    return Z_OK$3;
  };
  var deflateReset = (strm) => {
    const ret = deflateResetKeep(strm);
    if (ret === Z_OK$3) {
      lm_init(strm.state);
    }
    return ret;
  };
  var deflateSetHeader = (strm, head) => {
    if (deflateStateCheck(strm) || strm.state.wrap !== 2) {
      return Z_STREAM_ERROR$2;
    }
    strm.state.gzhead = head;
    return Z_OK$3;
  };
  var deflateInit2 = (strm, level, method, windowBits, memLevel, strategy, legacyHash) => {
    if (!strm) {
      return Z_STREAM_ERROR$2;
    }
    let wrap = 1;
    if (level === Z_DEFAULT_COMPRESSION$1) {
      level = 6;
    }
    if (windowBits < 0) {
      wrap = 0;
      windowBits = -windowBits;
    } else if (windowBits > 15) {
      wrap = 2;
      windowBits -= 16;
    }
    if (memLevel < 1 || memLevel > MAX_MEM_LEVEL || method !== Z_DEFLATED$2 || windowBits < 8 || windowBits > 15 || level < 0 || level > 9 || strategy < 0 || strategy > Z_FIXED || windowBits === 8 && wrap !== 1) {
      return err(strm, Z_STREAM_ERROR$2);
    }
    if (windowBits === 8) {
      windowBits = 9;
    }
    const s = new DeflateState();
    strm.state = s;
    s.strm = strm;
    s.status = INIT_STATE;
    s.wrap = wrap;
    s.gzhead = null;
    s.w_bits = windowBits;
    s.w_size = 1 << s.w_bits;
    s.w_mask = s.w_size - 1;
    s.legacy_hash = legacyHash ? 1 : 0;
    s.hash_bits = memLevel + 7;
    if (!s.legacy_hash && s.hash_bits < 15) {
      s.hash_bits = 15;
    }
    s.hash_size = 1 << s.hash_bits;
    s.hash_mask = s.hash_size - 1;
    s.hash_shift = ~~((s.hash_bits + MIN_MATCH - 1) / MIN_MATCH);
    s.window = new Uint8Array(s.w_size * 2);
    s.head = new Uint16Array(s.hash_size);
    s.prev = new Uint16Array(s.w_size);
    s.lit_bufsize = 1 << memLevel + 6;
    s.pending_buf_size = s.lit_bufsize * 4;
    s.pending_buf = new Uint8Array(s.pending_buf_size);
    s.sym_buf = s.lit_bufsize;
    s.sym_end = (s.lit_bufsize - 1) * 3;
    s.level = level;
    s.strategy = strategy;
    s.method = method;
    return deflateReset(strm);
  };
  var deflateInit = (strm, level) => {
    return deflateInit2(strm, level, Z_DEFLATED$2, MAX_WBITS$1, DEF_MEM_LEVEL, Z_DEFAULT_STRATEGY$1);
  };
  var deflate$2 = (strm, flush) => {
    if (deflateStateCheck(strm) || flush > Z_BLOCK$1 || flush < 0) {
      return strm ? err(strm, Z_STREAM_ERROR$2) : Z_STREAM_ERROR$2;
    }
    const s = strm.state;
    if (!strm.output || strm.avail_in !== 0 && !strm.input || s.status === FINISH_STATE && flush !== Z_FINISH$3) {
      return err(strm, strm.avail_out === 0 ? Z_BUF_ERROR$2 : Z_STREAM_ERROR$2);
    }
    const old_flush = s.last_flush;
    s.last_flush = flush;
    if (s.pending !== 0) {
      flush_pending(strm);
      if (strm.avail_out === 0) {
        s.last_flush = -1;
        return Z_OK$3;
      }
    } else if (strm.avail_in === 0 && rank(flush) <= rank(old_flush) && flush !== Z_FINISH$3) {
      return err(strm, Z_BUF_ERROR$2);
    }
    if (s.status === FINISH_STATE && strm.avail_in !== 0) {
      return err(strm, Z_BUF_ERROR$2);
    }
    if (s.status === INIT_STATE && s.wrap === 0) {
      s.status = BUSY_STATE;
    }
    if (s.status === INIT_STATE) {
      let header = Z_DEFLATED$2 + (s.w_bits - 8 << 4) << 8;
      let level_flags = -1;
      if (s.strategy >= Z_HUFFMAN_ONLY || s.level < 2) {
        level_flags = 0;
      } else if (s.level < 6) {
        level_flags = 1;
      } else if (s.level === 6) {
        level_flags = 2;
      } else {
        level_flags = 3;
      }
      header |= level_flags << 6;
      if (s.strstart !== 0) {
        header |= PRESET_DICT;
      }
      header += 31 - header % 31;
      putShortMSB(s, header);
      if (s.strstart !== 0) {
        putShortMSB(s, strm.adler >>> 16);
        putShortMSB(s, strm.adler & 65535);
      }
      strm.adler = 1;
      s.status = BUSY_STATE;
      flush_pending(strm);
      if (s.pending !== 0) {
        s.last_flush = -1;
        return Z_OK$3;
      }
    }
    if (s.status === GZIP_STATE) {
      strm.adler = 0;
      put_byte(s, 31);
      put_byte(s, 139);
      put_byte(s, 8);
      if (!s.gzhead) {
        put_byte(s, 0);
        put_byte(s, 0);
        put_byte(s, 0);
        put_byte(s, 0);
        put_byte(s, 0);
        put_byte(s, s.level === 9 ? 2 : s.strategy >= Z_HUFFMAN_ONLY || s.level < 2 ? 4 : 0);
        put_byte(s, OS_CODE);
        s.status = BUSY_STATE;
        flush_pending(strm);
        if (s.pending !== 0) {
          s.last_flush = -1;
          return Z_OK$3;
        }
      } else {
        put_byte(
          s,
          (s.gzhead.text ? 1 : 0) + (s.gzhead.hcrc ? 2 : 0) + (!s.gzhead.extra ? 0 : 4) + (!s.gzhead.name ? 0 : 8) + (!s.gzhead.comment ? 0 : 16)
        );
        put_byte(s, s.gzhead.time & 255);
        put_byte(s, s.gzhead.time >> 8 & 255);
        put_byte(s, s.gzhead.time >> 16 & 255);
        put_byte(s, s.gzhead.time >> 24 & 255);
        put_byte(s, s.level === 9 ? 2 : s.strategy >= Z_HUFFMAN_ONLY || s.level < 2 ? 4 : 0);
        put_byte(s, s.gzhead.os & 255);
        if (s.gzhead.extra && s.gzhead.extra.length) {
          put_byte(s, s.gzhead.extra.length & 255);
          put_byte(s, s.gzhead.extra.length >> 8 & 255);
        }
        if (s.gzhead.hcrc) {
          strm.adler = crc32_1(strm.adler, s.pending_buf, s.pending, 0);
        }
        s.gzindex = 0;
        s.status = EXTRA_STATE;
      }
    }
    if (s.status === EXTRA_STATE) {
      if (s.gzhead.extra) {
        let beg = s.pending;
        let left = (s.gzhead.extra.length & 65535) - s.gzindex;
        while (s.pending + left > s.pending_buf_size) {
          let copy3 = s.pending_buf_size - s.pending;
          s.pending_buf.set(s.gzhead.extra.subarray(s.gzindex, s.gzindex + copy3), s.pending);
          s.pending = s.pending_buf_size;
          if (s.gzhead.hcrc && s.pending > beg) {
            strm.adler = crc32_1(strm.adler, s.pending_buf, s.pending - beg, beg);
          }
          s.gzindex += copy3;
          flush_pending(strm);
          if (s.pending !== 0) {
            s.last_flush = -1;
            return Z_OK$3;
          }
          beg = 0;
          left -= copy3;
        }
        let gzhead_extra = new Uint8Array(s.gzhead.extra);
        s.pending_buf.set(gzhead_extra.subarray(s.gzindex, s.gzindex + left), s.pending);
        s.pending += left;
        if (s.gzhead.hcrc && s.pending > beg) {
          strm.adler = crc32_1(strm.adler, s.pending_buf, s.pending - beg, beg);
        }
        s.gzindex = 0;
      }
      s.status = NAME_STATE;
    }
    if (s.status === NAME_STATE) {
      if (s.gzhead.name) {
        let beg = s.pending;
        let val;
        do {
          if (s.pending === s.pending_buf_size) {
            if (s.gzhead.hcrc && s.pending > beg) {
              strm.adler = crc32_1(strm.adler, s.pending_buf, s.pending - beg, beg);
            }
            flush_pending(strm);
            if (s.pending !== 0) {
              s.last_flush = -1;
              return Z_OK$3;
            }
            beg = 0;
          }
          if (s.gzindex < s.gzhead.name.length) {
            val = s.gzhead.name.charCodeAt(s.gzindex++) & 255;
          } else {
            val = 0;
          }
          put_byte(s, val);
        } while (val !== 0);
        if (s.gzhead.hcrc && s.pending > beg) {
          strm.adler = crc32_1(strm.adler, s.pending_buf, s.pending - beg, beg);
        }
        s.gzindex = 0;
      }
      s.status = COMMENT_STATE;
    }
    if (s.status === COMMENT_STATE) {
      if (s.gzhead.comment) {
        let beg = s.pending;
        let val;
        do {
          if (s.pending === s.pending_buf_size) {
            if (s.gzhead.hcrc && s.pending > beg) {
              strm.adler = crc32_1(strm.adler, s.pending_buf, s.pending - beg, beg);
            }
            flush_pending(strm);
            if (s.pending !== 0) {
              s.last_flush = -1;
              return Z_OK$3;
            }
            beg = 0;
          }
          if (s.gzindex < s.gzhead.comment.length) {
            val = s.gzhead.comment.charCodeAt(s.gzindex++) & 255;
          } else {
            val = 0;
          }
          put_byte(s, val);
        } while (val !== 0);
        if (s.gzhead.hcrc && s.pending > beg) {
          strm.adler = crc32_1(strm.adler, s.pending_buf, s.pending - beg, beg);
        }
      }
      s.status = HCRC_STATE;
    }
    if (s.status === HCRC_STATE) {
      if (s.gzhead.hcrc) {
        if (s.pending + 2 > s.pending_buf_size) {
          flush_pending(strm);
          if (s.pending !== 0) {
            s.last_flush = -1;
            return Z_OK$3;
          }
        }
        put_byte(s, strm.adler & 255);
        put_byte(s, strm.adler >> 8 & 255);
        strm.adler = 0;
      }
      s.status = BUSY_STATE;
      flush_pending(strm);
      if (s.pending !== 0) {
        s.last_flush = -1;
        return Z_OK$3;
      }
    }
    if (strm.avail_in !== 0 || s.lookahead !== 0 || flush !== Z_NO_FLUSH$2 && s.status !== FINISH_STATE) {
      let bstate = s.level === 0 ? deflate_stored(s, flush) : s.strategy === Z_HUFFMAN_ONLY ? deflate_huff(s, flush) : s.strategy === Z_RLE ? deflate_rle(s, flush) : configuration_table[s.level].func(s, flush);
      if (bstate === BS_FINISH_STARTED || bstate === BS_FINISH_DONE) {
        s.status = FINISH_STATE;
      }
      if (bstate === BS_NEED_MORE || bstate === BS_FINISH_STARTED) {
        if (strm.avail_out === 0) {
          s.last_flush = -1;
        }
        return Z_OK$3;
      }
      if (bstate === BS_BLOCK_DONE) {
        if (flush === Z_PARTIAL_FLUSH) {
          _tr_align(s);
        } else if (flush !== Z_BLOCK$1) {
          _tr_stored_block(s, 0, 0, false);
          if (flush === Z_FULL_FLUSH$1) {
            zero(s.head);
            if (s.lookahead === 0) {
              s.strstart = 0;
              s.block_start = 0;
              s.insert = 0;
            }
          }
        }
        flush_pending(strm);
        if (strm.avail_out === 0) {
          s.last_flush = -1;
          return Z_OK$3;
        }
      }
    }
    if (flush !== Z_FINISH$3) {
      return Z_OK$3;
    }
    if (s.wrap <= 0) {
      return Z_STREAM_END$3;
    }
    if (s.wrap === 2) {
      put_byte(s, strm.adler & 255);
      put_byte(s, strm.adler >> 8 & 255);
      put_byte(s, strm.adler >> 16 & 255);
      put_byte(s, strm.adler >> 24 & 255);
      put_byte(s, strm.total_in & 255);
      put_byte(s, strm.total_in >> 8 & 255);
      put_byte(s, strm.total_in >> 16 & 255);
      put_byte(s, strm.total_in >> 24 & 255);
    } else {
      putShortMSB(s, strm.adler >>> 16);
      putShortMSB(s, strm.adler & 65535);
    }
    flush_pending(strm);
    if (s.wrap > 0) {
      s.wrap = -s.wrap;
    }
    return s.pending !== 0 ? Z_OK$3 : Z_STREAM_END$3;
  };
  var deflateEnd = (strm) => {
    if (deflateStateCheck(strm)) {
      return Z_STREAM_ERROR$2;
    }
    const status = strm.state.status;
    strm.state = null;
    return status === BUSY_STATE ? err(strm, Z_DATA_ERROR$2) : Z_OK$3;
  };
  var deflateSetDictionary = (strm, dictionary) => {
    let dictLength = dictionary.length;
    if (deflateStateCheck(strm)) {
      return Z_STREAM_ERROR$2;
    }
    const s = strm.state;
    const wrap = s.wrap;
    if (wrap === 2 || wrap === 1 && s.status !== INIT_STATE || s.lookahead) {
      return Z_STREAM_ERROR$2;
    }
    if (wrap === 1) {
      strm.adler = adler32_1(strm.adler, dictionary, dictLength, 0);
    }
    s.wrap = 0;
    if (dictLength >= s.w_size) {
      if (wrap === 0) {
        zero(s.head);
        s.strstart = 0;
        s.block_start = 0;
        s.insert = 0;
      }
      let tmpDict = new Uint8Array(s.w_size);
      tmpDict.set(dictionary.subarray(dictLength - s.w_size, dictLength), 0);
      dictionary = tmpDict;
      dictLength = s.w_size;
    }
    const avail = strm.avail_in;
    const next = strm.next_in;
    const input = strm.input;
    strm.avail_in = dictLength;
    strm.next_in = 0;
    strm.input = dictionary;
    fill_window(s);
    while (s.lookahead >= MIN_MATCH) {
      let str = s.strstart;
      let n = s.lookahead - (MIN_MATCH - 1);
      do {
        INSERT_STRING(s, str);
        str++;
      } while (--n);
      s.strstart = str;
      s.lookahead = MIN_MATCH - 1;
      fill_window(s);
    }
    s.strstart += s.lookahead;
    s.block_start = s.strstart;
    s.insert = s.lookahead;
    s.lookahead = 0;
    s.match_length = s.prev_length = MIN_MATCH - 1;
    s.match_available = 0;
    strm.next_in = next;
    strm.input = input;
    strm.avail_in = avail;
    s.wrap = wrap;
    return Z_OK$3;
  };
  var deflateInit_1 = deflateInit;
  var deflateInit2_1 = deflateInit2;
  var deflateReset_1 = deflateReset;
  var deflateResetKeep_1 = deflateResetKeep;
  var deflateSetHeader_1 = deflateSetHeader;
  var deflate_2$1 = deflate$2;
  var deflateEnd_1 = deflateEnd;
  var deflateSetDictionary_1 = deflateSetDictionary;
  var deflateInfo = "pako deflate (from Nodeca project)";
  var deflate_1$2 = {
    deflateInit: deflateInit_1,
    deflateInit2: deflateInit2_1,
    deflateReset: deflateReset_1,
    deflateResetKeep: deflateResetKeep_1,
    deflateSetHeader: deflateSetHeader_1,
    deflate: deflate_2$1,
    deflateEnd: deflateEnd_1,
    deflateSetDictionary: deflateSetDictionary_1,
    deflateInfo
  };
  var _has = (obj, key) => {
    return Object.prototype.hasOwnProperty.call(obj, key);
  };
  var assign = function(obj) {
    const sources = Array.prototype.slice.call(arguments, 1);
    while (sources.length) {
      const source = sources.shift();
      if (!source) {
        continue;
      }
      if (typeof source !== "object") {
        throw new TypeError(source + "must be non-object");
      }
      for (const p in source) {
        if (_has(source, p)) {
          obj[p] = source[p];
        }
      }
    }
    return obj;
  };
  var flattenChunks = (chunks) => {
    let len = 0;
    for (let i = 0, l = chunks.length; i < l; i++) {
      len += chunks[i].length;
    }
    const result = new Uint8Array(len);
    for (let i = 0, pos = 0, l = chunks.length; i < l; i++) {
      let chunk = chunks[i];
      result.set(chunk, pos);
      pos += chunk.length;
    }
    return result;
  };
  var common = {
    assign,
    flattenChunks
  };
  var STR_APPLY_UIA_OK = true;
  try {
    String.fromCharCode.apply(null, new Uint8Array(1));
  } catch (__) {
    STR_APPLY_UIA_OK = false;
  }
  var _utf8len = new Uint8Array(256);
  for (let q = 0; q < 256; q++) {
    _utf8len[q] = q >= 252 ? 6 : q >= 248 ? 5 : q >= 240 ? 4 : q >= 224 ? 3 : q >= 192 ? 2 : 1;
  }
  _utf8len[254] = _utf8len[255] = 1;
  var string2buf = (str) => {
    if (typeof TextEncoder === "function" && TextEncoder.prototype.encode) {
      return new TextEncoder().encode(str);
    }
    let buf, c, c2, m_pos, i, str_len = str.length, buf_len = 0;
    for (m_pos = 0; m_pos < str_len; m_pos++) {
      c = str.charCodeAt(m_pos);
      if ((c & 64512) === 55296 && m_pos + 1 < str_len) {
        c2 = str.charCodeAt(m_pos + 1);
        if ((c2 & 64512) === 56320) {
          c = 65536 + (c - 55296 << 10) + (c2 - 56320);
          m_pos++;
        }
      }
      buf_len += c < 128 ? 1 : c < 2048 ? 2 : c < 65536 ? 3 : 4;
    }
    buf = new Uint8Array(buf_len);
    for (i = 0, m_pos = 0; i < buf_len; m_pos++) {
      c = str.charCodeAt(m_pos);
      if ((c & 64512) === 55296 && m_pos + 1 < str_len) {
        c2 = str.charCodeAt(m_pos + 1);
        if ((c2 & 64512) === 56320) {
          c = 65536 + (c - 55296 << 10) + (c2 - 56320);
          m_pos++;
        }
      }
      if (c < 128) {
        buf[i++] = c;
      } else if (c < 2048) {
        buf[i++] = 192 | c >>> 6;
        buf[i++] = 128 | c & 63;
      } else if (c < 65536) {
        buf[i++] = 224 | c >>> 12;
        buf[i++] = 128 | c >>> 6 & 63;
        buf[i++] = 128 | c & 63;
      } else {
        buf[i++] = 240 | c >>> 18;
        buf[i++] = 128 | c >>> 12 & 63;
        buf[i++] = 128 | c >>> 6 & 63;
        buf[i++] = 128 | c & 63;
      }
    }
    return buf;
  };
  var buf2binstring = (buf, len) => {
    if (len < 65534) {
      if (buf.subarray && STR_APPLY_UIA_OK) {
        return String.fromCharCode.apply(null, buf.length === len ? buf : buf.subarray(0, len));
      }
    }
    let result = "";
    for (let i = 0; i < len; i++) {
      result += String.fromCharCode(buf[i]);
    }
    return result;
  };
  var buf2string = (buf, max) => {
    const len = max || buf.length;
    if (typeof TextDecoder === "function" && TextDecoder.prototype.decode) {
      return new TextDecoder().decode(buf.subarray(0, max));
    }
    let i, out;
    const utf16buf = new Array(len * 2);
    for (out = 0, i = 0; i < len; ) {
      let c = buf[i++];
      if (c < 128) {
        utf16buf[out++] = c;
        continue;
      }
      let c_len = _utf8len[c];
      if (c_len > 4) {
        utf16buf[out++] = 65533;
        i += c_len - 1;
        continue;
      }
      c &= c_len === 2 ? 31 : c_len === 3 ? 15 : 7;
      while (c_len > 1 && i < len) {
        c = c << 6 | buf[i++] & 63;
        c_len--;
      }
      if (c_len > 1) {
        utf16buf[out++] = 65533;
        continue;
      }
      if (c < 65536) {
        utf16buf[out++] = c;
      } else {
        c -= 65536;
        utf16buf[out++] = 55296 | c >> 10 & 1023;
        utf16buf[out++] = 56320 | c & 1023;
      }
    }
    return buf2binstring(utf16buf, out);
  };
  var utf8border = (buf, max) => {
    max = max || buf.length;
    if (max > buf.length) {
      max = buf.length;
    }
    let pos = max - 1;
    while (pos >= 0 && (buf[pos] & 192) === 128) {
      pos--;
    }
    if (pos < 0) {
      return max;
    }
    if (pos === 0) {
      return max;
    }
    return pos + _utf8len[buf[pos]] > max ? pos : max;
  };
  var strings = {
    string2buf,
    buf2string,
    utf8border
  };
  function ZStream() {
    this.input = null;
    this.next_in = 0;
    this.avail_in = 0;
    this.total_in = 0;
    this.output = null;
    this.next_out = 0;
    this.avail_out = 0;
    this.total_out = 0;
    this.msg = "";
    this.state = null;
    this.data_type = 2;
    this.adler = 0;
  }
  var zstream = ZStream;
  var toString$1 = Object.prototype.toString;
  var {
    Z_NO_FLUSH: Z_NO_FLUSH$1,
    Z_SYNC_FLUSH,
    Z_FULL_FLUSH,
    Z_FINISH: Z_FINISH$2,
    Z_OK: Z_OK$2,
    Z_STREAM_END: Z_STREAM_END$2,
    Z_DEFAULT_COMPRESSION,
    Z_DEFAULT_STRATEGY,
    Z_DEFLATED: Z_DEFLATED$1
  } = constants$2;
  var defaultOptions$1 = {
    level: Z_DEFAULT_COMPRESSION,
    method: Z_DEFLATED$1,
    chunkSize: 16384,
    windowBits: 15,
    memLevel: 8,
    strategy: Z_DEFAULT_STRATEGY,
    legacyHash: true
  };
  function Deflate$1(options) {
    this.options = common.assign({}, defaultOptions$1, options || {});
    let opt = this.options;
    if (opt.raw && opt.windowBits > 0) {
      opt.windowBits = -opt.windowBits;
    } else if (opt.gzip && opt.windowBits > 0 && opt.windowBits < 16) {
      opt.windowBits += 16;
    }
    this.err = 0;
    this.msg = "";
    this.ended = false;
    this.chunks = [];
    this.strm = new zstream();
    this.strm.avail_out = 0;
    let status = deflate_1$2.deflateInit2(
      this.strm,
      opt.level,
      opt.method,
      opt.windowBits,
      opt.memLevel,
      opt.strategy,
      opt.legacyHash
    );
    if (status !== Z_OK$2) {
      throw new Error(messages[status]);
    }
    if (opt.header) {
      deflate_1$2.deflateSetHeader(this.strm, opt.header);
    }
    if (opt.dictionary) {
      let dict;
      if (typeof opt.dictionary === "string") {
        dict = strings.string2buf(opt.dictionary);
      } else if (toString$1.call(opt.dictionary) === "[object ArrayBuffer]") {
        dict = new Uint8Array(opt.dictionary);
      } else {
        dict = opt.dictionary;
      }
      status = deflate_1$2.deflateSetDictionary(this.strm, dict);
      if (status !== Z_OK$2) {
        throw new Error(messages[status]);
      }
      this._dict_set = true;
    }
  }
  Deflate$1.prototype.push = function(data, flush_mode) {
    const strm = this.strm;
    const chunkSize = this.options.chunkSize;
    let status, _flush_mode;
    if (this.ended) {
      return false;
    }
    if (flush_mode === ~~flush_mode) _flush_mode = flush_mode;
    else _flush_mode = flush_mode === true ? Z_FINISH$2 : Z_NO_FLUSH$1;
    if (typeof data === "string") {
      strm.input = strings.string2buf(data);
    } else if (toString$1.call(data) === "[object ArrayBuffer]") {
      strm.input = new Uint8Array(data);
    } else {
      strm.input = data;
    }
    strm.next_in = 0;
    strm.avail_in = strm.input.length;
    for (; ; ) {
      if (strm.avail_out === 0) {
        strm.output = new Uint8Array(chunkSize);
        strm.next_out = 0;
        strm.avail_out = chunkSize;
      }
      if ((_flush_mode === Z_SYNC_FLUSH || _flush_mode === Z_FULL_FLUSH) && strm.avail_out <= 6) {
        this.onData(strm.output.subarray(0, strm.next_out));
        strm.avail_out = 0;
        continue;
      }
      status = deflate_1$2.deflate(strm, _flush_mode);
      if (status === Z_STREAM_END$2) {
        if (strm.next_out > 0) {
          this.onData(strm.output.subarray(0, strm.next_out));
        }
        status = deflate_1$2.deflateEnd(this.strm);
        this.onEnd(status);
        this.ended = true;
        return status === Z_OK$2;
      }
      if (strm.avail_out === 0) {
        this.onData(strm.output);
        continue;
      }
      if (_flush_mode > 0 && strm.next_out > 0) {
        this.onData(strm.output.subarray(0, strm.next_out));
        strm.avail_out = 0;
        continue;
      }
      if (strm.avail_in === 0) break;
    }
    return true;
  };
  Deflate$1.prototype.onData = function(chunk) {
    this.chunks.push(chunk);
  };
  Deflate$1.prototype.onEnd = function(status) {
    if (status === Z_OK$2) {
      this.result = common.flattenChunks(this.chunks);
    }
    this.chunks = [];
    this.err = status;
    this.msg = this.strm.msg;
  };
  function deflate$1(input, options) {
    const deflator = new Deflate$1(options);
    deflator.push(input, true);
    if (deflator.err) {
      throw deflator.msg || messages[deflator.err];
    }
    return deflator.result;
  }
  function deflateRaw$1(input, options) {
    options = options || {};
    options.raw = true;
    return deflate$1(input, options);
  }
  function gzip$1(input, options) {
    options = options || {};
    options.gzip = true;
    return deflate$1(input, options);
  }
  var Deflate_1$1 = Deflate$1;
  var deflate_2 = deflate$1;
  var deflateRaw_1$1 = deflateRaw$1;
  var gzip_1$1 = gzip$1;
  var constants$1 = constants$2;
  var deflate_1$1 = {
    Deflate: Deflate_1$1,
    deflate: deflate_2,
    deflateRaw: deflateRaw_1$1,
    gzip: gzip_1$1,
    constants: constants$1
  };
  var BAD$1 = 16209;
  var TYPE$1 = 16191;
  var inffast = function inflate_fast(strm, start) {
    let _in;
    let last;
    let _out;
    let beg;
    let end;
    let dmax;
    let wsize;
    let whave;
    let wnext;
    let s_window;
    let hold;
    let bits;
    let lcode;
    let dcode;
    let lmask;
    let dmask;
    let here;
    let op;
    let len;
    let dist;
    let from;
    let from_source;
    let input, output;
    const state = strm.state;
    _in = strm.next_in;
    input = strm.input;
    last = _in + (strm.avail_in - 5);
    _out = strm.next_out;
    output = strm.output;
    beg = _out - (start - strm.avail_out);
    end = _out + (strm.avail_out - 257);
    dmax = state.dmax;
    wsize = state.wsize;
    whave = state.whave;
    wnext = state.wnext;
    s_window = state.window;
    hold = state.hold;
    bits = state.bits;
    lcode = state.lencode;
    dcode = state.distcode;
    lmask = (1 << state.lenbits) - 1;
    dmask = (1 << state.distbits) - 1;
    top:
      do {
        if (bits < 15) {
          hold += input[_in++] << bits;
          bits += 8;
          hold += input[_in++] << bits;
          bits += 8;
        }
        here = lcode[hold & lmask];
        dolen:
          for (; ; ) {
            op = here >>> 24;
            hold >>>= op;
            bits -= op;
            op = here >>> 16 & 255;
            if (op === 0) {
              output[_out++] = here & 65535;
            } else if (op & 16) {
              len = here & 65535;
              op &= 15;
              if (op) {
                if (bits < op) {
                  hold += input[_in++] << bits;
                  bits += 8;
                }
                len += hold & (1 << op) - 1;
                hold >>>= op;
                bits -= op;
              }
              if (bits < 15) {
                hold += input[_in++] << bits;
                bits += 8;
                hold += input[_in++] << bits;
                bits += 8;
              }
              here = dcode[hold & dmask];
              dodist:
                for (; ; ) {
                  op = here >>> 24;
                  hold >>>= op;
                  bits -= op;
                  op = here >>> 16 & 255;
                  if (op & 16) {
                    dist = here & 65535;
                    op &= 15;
                    if (bits < op) {
                      hold += input[_in++] << bits;
                      bits += 8;
                      if (bits < op) {
                        hold += input[_in++] << bits;
                        bits += 8;
                      }
                    }
                    dist += hold & (1 << op) - 1;
                    if (dist > dmax) {
                      strm.msg = "invalid distance too far back";
                      state.mode = BAD$1;
                      break top;
                    }
                    hold >>>= op;
                    bits -= op;
                    op = _out - beg;
                    if (dist > op) {
                      op = dist - op;
                      if (op > whave) {
                        if (state.sane) {
                          strm.msg = "invalid distance too far back";
                          state.mode = BAD$1;
                          break top;
                        }
                      }
                      from = 0;
                      from_source = s_window;
                      if (wnext === 0) {
                        from += wsize - op;
                        if (op < len) {
                          len -= op;
                          do {
                            output[_out++] = s_window[from++];
                          } while (--op);
                          from = _out - dist;
                          from_source = output;
                        }
                      } else if (wnext < op) {
                        from += wsize + wnext - op;
                        op -= wnext;
                        if (op < len) {
                          len -= op;
                          do {
                            output[_out++] = s_window[from++];
                          } while (--op);
                          from = 0;
                          if (wnext < len) {
                            op = wnext;
                            len -= op;
                            do {
                              output[_out++] = s_window[from++];
                            } while (--op);
                            from = _out - dist;
                            from_source = output;
                          }
                        }
                      } else {
                        from += wnext - op;
                        if (op < len) {
                          len -= op;
                          do {
                            output[_out++] = s_window[from++];
                          } while (--op);
                          from = _out - dist;
                          from_source = output;
                        }
                      }
                      while (len > 2) {
                        output[_out++] = from_source[from++];
                        output[_out++] = from_source[from++];
                        output[_out++] = from_source[from++];
                        len -= 3;
                      }
                      if (len) {
                        output[_out++] = from_source[from++];
                        if (len > 1) {
                          output[_out++] = from_source[from++];
                        }
                      }
                    } else {
                      from = _out - dist;
                      do {
                        output[_out++] = output[from++];
                        output[_out++] = output[from++];
                        output[_out++] = output[from++];
                        len -= 3;
                      } while (len > 2);
                      if (len) {
                        output[_out++] = output[from++];
                        if (len > 1) {
                          output[_out++] = output[from++];
                        }
                      }
                    }
                  } else if ((op & 64) === 0) {
                    here = dcode[(here & 65535) + (hold & (1 << op) - 1)];
                    continue dodist;
                  } else {
                    strm.msg = "invalid distance code";
                    state.mode = BAD$1;
                    break top;
                  }
                  break;
                }
            } else if ((op & 64) === 0) {
              here = lcode[(here & 65535) + (hold & (1 << op) - 1)];
              continue dolen;
            } else if (op & 32) {
              state.mode = TYPE$1;
              break top;
            } else {
              strm.msg = "invalid literal/length code";
              state.mode = BAD$1;
              break top;
            }
            break;
          }
      } while (_in < last && _out < end);
    len = bits >> 3;
    _in -= len;
    bits -= len << 3;
    hold &= (1 << bits) - 1;
    strm.next_in = _in;
    strm.next_out = _out;
    strm.avail_in = _in < last ? 5 + (last - _in) : 5 - (_in - last);
    strm.avail_out = _out < end ? 257 + (end - _out) : 257 - (_out - end);
    state.hold = hold;
    state.bits = bits;
    return;
  };
  var MAXBITS = 15;
  var ENOUGH_LENS$1 = 852;
  var ENOUGH_DISTS$1 = 592;
  var CODES$1 = 0;
  var LENS$1 = 1;
  var DISTS$1 = 2;
  var lbase = new Uint16Array([
    /* Length codes 257..285 base */
    3,
    4,
    5,
    6,
    7,
    8,
    9,
    10,
    11,
    13,
    15,
    17,
    19,
    23,
    27,
    31,
    35,
    43,
    51,
    59,
    67,
    83,
    99,
    115,
    131,
    163,
    195,
    227,
    258,
    0,
    0
  ]);
  var lext = new Uint8Array([
    /* Length codes 257..285 extra */
    16,
    16,
    16,
    16,
    16,
    16,
    16,
    16,
    17,
    17,
    17,
    17,
    18,
    18,
    18,
    18,
    19,
    19,
    19,
    19,
    20,
    20,
    20,
    20,
    21,
    21,
    21,
    21,
    16,
    199,
    75
  ]);
  var dbase = new Uint16Array([
    /* Distance codes 0..29 base */
    1,
    2,
    3,
    4,
    5,
    7,
    9,
    13,
    17,
    25,
    33,
    49,
    65,
    97,
    129,
    193,
    257,
    385,
    513,
    769,
    1025,
    1537,
    2049,
    3073,
    4097,
    6145,
    8193,
    12289,
    16385,
    24577,
    0,
    0
  ]);
  var dext = new Uint8Array([
    /* Distance codes 0..29 extra */
    16,
    16,
    16,
    16,
    17,
    17,
    18,
    18,
    19,
    19,
    20,
    20,
    21,
    21,
    22,
    22,
    23,
    23,
    24,
    24,
    25,
    25,
    26,
    26,
    27,
    27,
    28,
    28,
    29,
    29,
    64,
    64
  ]);
  var inflate_table = (type, lens, lens_index, codes, table, table_index, work, opts) => {
    const bits = opts.bits;
    let len = 0;
    let sym = 0;
    let min = 0, max = 0;
    let root = 0;
    let curr = 0;
    let drop = 0;
    let left = 0;
    let used = 0;
    let huff = 0;
    let incr;
    let fill;
    let low;
    let mask;
    let next;
    let base = null;
    let match;
    const count = new Uint16Array(MAXBITS + 1);
    const offs = new Uint16Array(MAXBITS + 1);
    let extra = null;
    let here_bits, here_op, here_val;
    for (len = 0; len <= MAXBITS; len++) {
      count[len] = 0;
    }
    for (sym = 0; sym < codes; sym++) {
      count[lens[lens_index + sym]]++;
    }
    root = bits;
    for (max = MAXBITS; max >= 1; max--) {
      if (count[max] !== 0) {
        break;
      }
    }
    if (root > max) {
      root = max;
    }
    if (max === 0) {
      table[table_index++] = 1 << 24 | 64 << 16 | 0;
      table[table_index++] = 1 << 24 | 64 << 16 | 0;
      opts.bits = 1;
      return 0;
    }
    for (min = 1; min < max; min++) {
      if (count[min] !== 0) {
        break;
      }
    }
    if (root < min) {
      root = min;
    }
    left = 1;
    for (len = 1; len <= MAXBITS; len++) {
      left <<= 1;
      left -= count[len];
      if (left < 0) {
        return -1;
      }
    }
    if (left > 0 && (type === CODES$1 || max !== 1)) {
      return -1;
    }
    offs[1] = 0;
    for (len = 1; len < MAXBITS; len++) {
      offs[len + 1] = offs[len] + count[len];
    }
    for (sym = 0; sym < codes; sym++) {
      if (lens[lens_index + sym] !== 0) {
        work[offs[lens[lens_index + sym]]++] = sym;
      }
    }
    if (type === CODES$1) {
      base = extra = work;
      match = 20;
    } else if (type === LENS$1) {
      base = lbase;
      extra = lext;
      match = 257;
    } else {
      base = dbase;
      extra = dext;
      match = 0;
    }
    huff = 0;
    sym = 0;
    len = min;
    next = table_index;
    curr = root;
    drop = 0;
    low = -1;
    used = 1 << root;
    mask = used - 1;
    if (type === LENS$1 && used > ENOUGH_LENS$1 || type === DISTS$1 && used > ENOUGH_DISTS$1) {
      return 1;
    }
    for (; ; ) {
      here_bits = len - drop;
      if (work[sym] + 1 < match) {
        here_op = 0;
        here_val = work[sym];
      } else if (work[sym] >= match) {
        here_op = extra[work[sym] - match];
        here_val = base[work[sym] - match];
      } else {
        here_op = 32 + 64;
        here_val = 0;
      }
      incr = 1 << len - drop;
      fill = 1 << curr;
      min = fill;
      do {
        fill -= incr;
        table[next + (huff >> drop) + fill] = here_bits << 24 | here_op << 16 | here_val | 0;
      } while (fill !== 0);
      incr = 1 << len - 1;
      while (huff & incr) {
        incr >>= 1;
      }
      if (incr !== 0) {
        huff &= incr - 1;
        huff += incr;
      } else {
        huff = 0;
      }
      sym++;
      if (--count[len] === 0) {
        if (len === max) {
          break;
        }
        len = lens[lens_index + work[sym]];
      }
      if (len > root && (huff & mask) !== low) {
        if (drop === 0) {
          drop = root;
        }
        next += min;
        curr = len - drop;
        left = 1 << curr;
        while (curr + drop < max) {
          left -= count[curr + drop];
          if (left <= 0) {
            break;
          }
          curr++;
          left <<= 1;
        }
        used += 1 << curr;
        if (type === LENS$1 && used > ENOUGH_LENS$1 || type === DISTS$1 && used > ENOUGH_DISTS$1) {
          return 1;
        }
        low = huff & mask;
        table[low] = root << 24 | curr << 16 | next - table_index | 0;
      }
    }
    if (huff !== 0) {
      table[next + huff] = len - drop << 24 | 64 << 16 | 0;
    }
    opts.bits = root;
    return 0;
  };
  var inftrees = inflate_table;
  var CODES = 0;
  var LENS = 1;
  var DISTS = 2;
  var {
    Z_FINISH: Z_FINISH$1,
    Z_BLOCK,
    Z_TREES,
    Z_OK: Z_OK$1,
    Z_STREAM_END: Z_STREAM_END$1,
    Z_NEED_DICT: Z_NEED_DICT$1,
    Z_STREAM_ERROR: Z_STREAM_ERROR$1,
    Z_DATA_ERROR: Z_DATA_ERROR$1,
    Z_MEM_ERROR: Z_MEM_ERROR$1,
    Z_BUF_ERROR: Z_BUF_ERROR$1,
    Z_DEFLATED
  } = constants$2;
  var HEAD = 16180;
  var FLAGS = 16181;
  var TIME = 16182;
  var OS = 16183;
  var EXLEN = 16184;
  var EXTRA = 16185;
  var NAME = 16186;
  var COMMENT = 16187;
  var HCRC = 16188;
  var DICTID = 16189;
  var DICT = 16190;
  var TYPE = 16191;
  var TYPEDO = 16192;
  var STORED = 16193;
  var COPY_ = 16194;
  var COPY = 16195;
  var TABLE = 16196;
  var LENLENS = 16197;
  var CODELENS = 16198;
  var LEN_ = 16199;
  var LEN = 16200;
  var LENEXT = 16201;
  var DIST = 16202;
  var DISTEXT = 16203;
  var MATCH = 16204;
  var LIT = 16205;
  var CHECK = 16206;
  var LENGTH = 16207;
  var DONE = 16208;
  var BAD = 16209;
  var MEM = 16210;
  var SYNC = 16211;
  var ENOUGH_LENS = 852;
  var ENOUGH_DISTS = 592;
  var MAX_WBITS = 15;
  var DEF_WBITS = MAX_WBITS;
  var zswap32 = (q) => {
    return (q >>> 24 & 255) + (q >>> 8 & 65280) + ((q & 65280) << 8) + ((q & 255) << 24);
  };
  function InflateState() {
    this.strm = null;
    this.mode = 0;
    this.last = false;
    this.wrap = 0;
    this.havedict = false;
    this.flags = 0;
    this.dmax = 0;
    this.check = 0;
    this.total = 0;
    this.head = null;
    this.wbits = 0;
    this.wsize = 0;
    this.whave = 0;
    this.wnext = 0;
    this.window = null;
    this.hold = 0;
    this.bits = 0;
    this.length = 0;
    this.offset = 0;
    this.extra = 0;
    this.lencode = null;
    this.distcode = null;
    this.lenbits = 0;
    this.distbits = 0;
    this.ncode = 0;
    this.nlen = 0;
    this.ndist = 0;
    this.have = 0;
    this.next = null;
    this.lens = new Uint16Array(320);
    this.work = new Uint16Array(288);
    this.lendyn = null;
    this.distdyn = null;
    this.sane = 0;
    this.back = 0;
    this.was = 0;
  }
  var inflateStateCheck = (strm) => {
    if (!strm) {
      return 1;
    }
    const state = strm.state;
    if (!state || state.strm !== strm || state.mode < HEAD || state.mode > SYNC) {
      return 1;
    }
    return 0;
  };
  var inflateResetKeep = (strm) => {
    if (inflateStateCheck(strm)) {
      return Z_STREAM_ERROR$1;
    }
    const state = strm.state;
    strm.total_in = strm.total_out = state.total = 0;
    strm.msg = "";
    if (state.wrap) {
      strm.adler = state.wrap & 1;
    }
    state.mode = HEAD;
    state.last = 0;
    state.havedict = 0;
    state.flags = -1;
    state.dmax = 32768;
    state.head = null;
    state.hold = 0;
    state.bits = 0;
    state.lencode = state.lendyn = new Int32Array(ENOUGH_LENS);
    state.distcode = state.distdyn = new Int32Array(ENOUGH_DISTS);
    state.sane = 1;
    state.back = -1;
    return Z_OK$1;
  };
  var inflateReset = (strm) => {
    if (inflateStateCheck(strm)) {
      return Z_STREAM_ERROR$1;
    }
    const state = strm.state;
    state.wsize = 0;
    state.whave = 0;
    state.wnext = 0;
    return inflateResetKeep(strm);
  };
  var inflateReset2 = (strm, windowBits) => {
    let wrap;
    if (inflateStateCheck(strm)) {
      return Z_STREAM_ERROR$1;
    }
    const state = strm.state;
    if (windowBits < 0) {
      wrap = 0;
      windowBits = -windowBits;
    } else {
      wrap = (windowBits >> 4) + 5;
      if (windowBits < 48) {
        windowBits &= 15;
      }
    }
    if (windowBits && (windowBits < 8 || windowBits > 15)) {
      return Z_STREAM_ERROR$1;
    }
    if (state.window !== null && state.wbits !== windowBits) {
      state.window = null;
    }
    state.wrap = wrap;
    state.wbits = windowBits;
    return inflateReset(strm);
  };
  var inflateInit2 = (strm, windowBits) => {
    if (!strm) {
      return Z_STREAM_ERROR$1;
    }
    const state = new InflateState();
    strm.state = state;
    state.strm = strm;
    state.window = null;
    state.mode = HEAD;
    const ret = inflateReset2(strm, windowBits);
    if (ret !== Z_OK$1) {
      strm.state = null;
    }
    return ret;
  };
  var inflateInit = (strm) => {
    return inflateInit2(strm, DEF_WBITS);
  };
  var virgin = true;
  var lenfix;
  var distfix;
  var fixedtables = (state) => {
    if (virgin) {
      lenfix = new Int32Array(512);
      distfix = new Int32Array(32);
      let sym = 0;
      while (sym < 144) {
        state.lens[sym++] = 8;
      }
      while (sym < 256) {
        state.lens[sym++] = 9;
      }
      while (sym < 280) {
        state.lens[sym++] = 7;
      }
      while (sym < 288) {
        state.lens[sym++] = 8;
      }
      inftrees(LENS, state.lens, 0, 288, lenfix, 0, state.work, { bits: 9 });
      sym = 0;
      while (sym < 32) {
        state.lens[sym++] = 5;
      }
      inftrees(DISTS, state.lens, 0, 32, distfix, 0, state.work, { bits: 5 });
      virgin = false;
    }
    state.lencode = lenfix;
    state.lenbits = 9;
    state.distcode = distfix;
    state.distbits = 5;
  };
  var updatewindow = (strm, src, end, copy3) => {
    let dist;
    const state = strm.state;
    if (state.window === null) {
      state.window = new Uint8Array(1 << state.wbits);
    }
    if (state.wsize === 0) {
      state.wsize = 1 << state.wbits;
      state.wnext = 0;
      state.whave = 0;
    }
    if (copy3 >= state.wsize) {
      state.window.set(src.subarray(end - state.wsize, end), 0);
      state.wnext = 0;
      state.whave = state.wsize;
    } else {
      dist = state.wsize - state.wnext;
      if (dist > copy3) {
        dist = copy3;
      }
      state.window.set(src.subarray(end - copy3, end - copy3 + dist), state.wnext);
      copy3 -= dist;
      if (copy3) {
        state.window.set(src.subarray(end - copy3, end), 0);
        state.wnext = copy3;
        state.whave = state.wsize;
      } else {
        state.wnext += dist;
        if (state.wnext === state.wsize) {
          state.wnext = 0;
        }
        if (state.whave < state.wsize) {
          state.whave += dist;
        }
      }
    }
    return 0;
  };
  var inflate$2 = (strm, flush) => {
    let state;
    let input, output;
    let next;
    let put;
    let have, left;
    let hold;
    let bits;
    let _in, _out;
    let copy3;
    let from;
    let from_source;
    let here = 0;
    let here_bits, here_op, here_val;
    let last_bits, last_op, last_val;
    let len;
    let ret;
    const hbuf = new Uint8Array(4);
    let opts;
    let n;
    const order = (
      /* permutation of code lengths */
      new Uint8Array([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15])
    );
    if (inflateStateCheck(strm) || !strm.output || !strm.input && strm.avail_in !== 0) {
      return Z_STREAM_ERROR$1;
    }
    state = strm.state;
    if (state.mode === TYPE) {
      state.mode = TYPEDO;
    }
    put = strm.next_out;
    output = strm.output;
    left = strm.avail_out;
    next = strm.next_in;
    input = strm.input;
    have = strm.avail_in;
    hold = state.hold;
    bits = state.bits;
    _in = have;
    _out = left;
    ret = Z_OK$1;
    inf_leave:
      for (; ; ) {
        switch (state.mode) {
          case HEAD:
            if (state.wrap === 0) {
              state.mode = TYPEDO;
              break;
            }
            while (bits < 16) {
              if (have === 0) {
                break inf_leave;
              }
              have--;
              hold += input[next++] << bits;
              bits += 8;
            }
            if (state.wrap & 2 && hold === 35615) {
              if (state.wbits === 0) {
                state.wbits = 15;
              }
              state.check = 0;
              hbuf[0] = hold & 255;
              hbuf[1] = hold >>> 8 & 255;
              state.check = crc32_1(state.check, hbuf, 2, 0);
              hold = 0;
              bits = 0;
              state.mode = FLAGS;
              break;
            }
            if (state.head) {
              state.head.done = false;
            }
            if (!(state.wrap & 1) || /* check if zlib header allowed */
            (((hold & 255) << 8) + (hold >> 8)) % 31) {
              strm.msg = "incorrect header check";
              state.mode = BAD;
              break;
            }
            if ((hold & 15) !== Z_DEFLATED) {
              strm.msg = "unknown compression method";
              state.mode = BAD;
              break;
            }
            hold >>>= 4;
            bits -= 4;
            len = (hold & 15) + 8;
            if (state.wbits === 0) {
              state.wbits = len;
            }
            if (len > 15 || len > state.wbits) {
              strm.msg = "invalid window size";
              state.mode = BAD;
              break;
            }
            state.dmax = 1 << state.wbits;
            state.flags = 0;
            strm.adler = state.check = 1;
            state.mode = hold & 512 ? DICTID : TYPE;
            hold = 0;
            bits = 0;
            break;
          case FLAGS:
            while (bits < 16) {
              if (have === 0) {
                break inf_leave;
              }
              have--;
              hold += input[next++] << bits;
              bits += 8;
            }
            state.flags = hold;
            if ((state.flags & 255) !== Z_DEFLATED) {
              strm.msg = "unknown compression method";
              state.mode = BAD;
              break;
            }
            if (state.flags & 57344) {
              strm.msg = "unknown header flags set";
              state.mode = BAD;
              break;
            }
            if (state.head) {
              state.head.text = hold >> 8 & 1;
            }
            if (state.flags & 512 && state.wrap & 4) {
              hbuf[0] = hold & 255;
              hbuf[1] = hold >>> 8 & 255;
              state.check = crc32_1(state.check, hbuf, 2, 0);
            }
            hold = 0;
            bits = 0;
            state.mode = TIME;
          /* falls through */
          case TIME:
            while (bits < 32) {
              if (have === 0) {
                break inf_leave;
              }
              have--;
              hold += input[next++] << bits;
              bits += 8;
            }
            if (state.head) {
              state.head.time = hold;
            }
            if (state.flags & 512 && state.wrap & 4) {
              hbuf[0] = hold & 255;
              hbuf[1] = hold >>> 8 & 255;
              hbuf[2] = hold >>> 16 & 255;
              hbuf[3] = hold >>> 24 & 255;
              state.check = crc32_1(state.check, hbuf, 4, 0);
            }
            hold = 0;
            bits = 0;
            state.mode = OS;
          /* falls through */
          case OS:
            while (bits < 16) {
              if (have === 0) {
                break inf_leave;
              }
              have--;
              hold += input[next++] << bits;
              bits += 8;
            }
            if (state.head) {
              state.head.xflags = hold & 255;
              state.head.os = hold >> 8;
            }
            if (state.flags & 512 && state.wrap & 4) {
              hbuf[0] = hold & 255;
              hbuf[1] = hold >>> 8 & 255;
              state.check = crc32_1(state.check, hbuf, 2, 0);
            }
            hold = 0;
            bits = 0;
            state.mode = EXLEN;
          /* falls through */
          case EXLEN:
            if (state.flags & 1024) {
              while (bits < 16) {
                if (have === 0) {
                  break inf_leave;
                }
                have--;
                hold += input[next++] << bits;
                bits += 8;
              }
              state.length = hold;
              if (state.head) {
                state.head.extra_len = hold;
              }
              if (state.flags & 512 && state.wrap & 4) {
                hbuf[0] = hold & 255;
                hbuf[1] = hold >>> 8 & 255;
                state.check = crc32_1(state.check, hbuf, 2, 0);
              }
              hold = 0;
              bits = 0;
            } else if (state.head) {
              state.head.extra = null;
            }
            state.mode = EXTRA;
          /* falls through */
          case EXTRA:
            if (state.flags & 1024) {
              copy3 = state.length;
              if (copy3 > have) {
                copy3 = have;
              }
              if (copy3) {
                if (state.head) {
                  len = state.head.extra_len - state.length;
                  if (!state.head.extra) {
                    state.head.extra = new Uint8Array(state.head.extra_len);
                  }
                  state.head.extra.set(
                    input.subarray(
                      next,
                      // extra field is limited to 65536 bytes
                      // - no need for additional size check
                      next + copy3
                    ),
                    /*len + copy > state.head.extra_max - len ? state.head.extra_max : copy,*/
                    len
                  );
                }
                if (state.flags & 512 && state.wrap & 4) {
                  state.check = crc32_1(state.check, input, copy3, next);
                }
                have -= copy3;
                next += copy3;
                state.length -= copy3;
              }
              if (state.length) {
                break inf_leave;
              }
            }
            state.length = 0;
            state.mode = NAME;
          /* falls through */
          case NAME:
            if (state.flags & 2048) {
              if (have === 0) {
                break inf_leave;
              }
              copy3 = 0;
              do {
                len = input[next + copy3++];
                if (state.head && len && state.length < 65536) {
                  state.head.name += String.fromCharCode(len);
                }
              } while (len && copy3 < have);
              if (state.flags & 512 && state.wrap & 4) {
                state.check = crc32_1(state.check, input, copy3, next);
              }
              have -= copy3;
              next += copy3;
              if (len) {
                break inf_leave;
              }
            } else if (state.head) {
              state.head.name = null;
            }
            state.length = 0;
            state.mode = COMMENT;
          /* falls through */
          case COMMENT:
            if (state.flags & 4096) {
              if (have === 0) {
                break inf_leave;
              }
              copy3 = 0;
              do {
                len = input[next + copy3++];
                if (state.head && len && state.length < 65536) {
                  state.head.comment += String.fromCharCode(len);
                }
              } while (len && copy3 < have);
              if (state.flags & 512 && state.wrap & 4) {
                state.check = crc32_1(state.check, input, copy3, next);
              }
              have -= copy3;
              next += copy3;
              if (len) {
                break inf_leave;
              }
            } else if (state.head) {
              state.head.comment = null;
            }
            state.mode = HCRC;
          /* falls through */
          case HCRC:
            if (state.flags & 512) {
              while (bits < 16) {
                if (have === 0) {
                  break inf_leave;
                }
                have--;
                hold += input[next++] << bits;
                bits += 8;
              }
              if (state.wrap & 4 && hold !== (state.check & 65535)) {
                strm.msg = "header crc mismatch";
                state.mode = BAD;
                break;
              }
              hold = 0;
              bits = 0;
            }
            if (state.head) {
              state.head.hcrc = state.flags >> 9 & 1;
              state.head.done = true;
            }
            strm.adler = state.check = 0;
            state.mode = TYPE;
            break;
          case DICTID:
            while (bits < 32) {
              if (have === 0) {
                break inf_leave;
              }
              have--;
              hold += input[next++] << bits;
              bits += 8;
            }
            strm.adler = state.check = zswap32(hold);
            hold = 0;
            bits = 0;
            state.mode = DICT;
          /* falls through */
          case DICT:
            if (state.havedict === 0) {
              strm.next_out = put;
              strm.avail_out = left;
              strm.next_in = next;
              strm.avail_in = have;
              state.hold = hold;
              state.bits = bits;
              return Z_NEED_DICT$1;
            }
            strm.adler = state.check = 1;
            state.mode = TYPE;
          /* falls through */
          case TYPE:
            if (flush === Z_BLOCK || flush === Z_TREES) {
              break inf_leave;
            }
          /* falls through */
          case TYPEDO:
            if (state.last) {
              hold >>>= bits & 7;
              bits -= bits & 7;
              state.mode = CHECK;
              break;
            }
            while (bits < 3) {
              if (have === 0) {
                break inf_leave;
              }
              have--;
              hold += input[next++] << bits;
              bits += 8;
            }
            state.last = hold & 1;
            hold >>>= 1;
            bits -= 1;
            switch (hold & 3) {
              case 0:
                state.mode = STORED;
                break;
              case 1:
                fixedtables(state);
                state.mode = LEN_;
                if (flush === Z_TREES) {
                  hold >>>= 2;
                  bits -= 2;
                  break inf_leave;
                }
                break;
              case 2:
                state.mode = TABLE;
                break;
              case 3:
                strm.msg = "invalid block type";
                state.mode = BAD;
            }
            hold >>>= 2;
            bits -= 2;
            break;
          case STORED:
            hold >>>= bits & 7;
            bits -= bits & 7;
            while (bits < 32) {
              if (have === 0) {
                break inf_leave;
              }
              have--;
              hold += input[next++] << bits;
              bits += 8;
            }
            if ((hold & 65535) !== (hold >>> 16 ^ 65535)) {
              strm.msg = "invalid stored block lengths";
              state.mode = BAD;
              break;
            }
            state.length = hold & 65535;
            hold = 0;
            bits = 0;
            state.mode = COPY_;
            if (flush === Z_TREES) {
              break inf_leave;
            }
          /* falls through */
          case COPY_:
            state.mode = COPY;
          /* falls through */
          case COPY:
            copy3 = state.length;
            if (copy3) {
              if (copy3 > have) {
                copy3 = have;
              }
              if (copy3 > left) {
                copy3 = left;
              }
              if (copy3 === 0) {
                break inf_leave;
              }
              output.set(input.subarray(next, next + copy3), put);
              have -= copy3;
              next += copy3;
              left -= copy3;
              put += copy3;
              state.length -= copy3;
              break;
            }
            state.mode = TYPE;
            break;
          case TABLE:
            while (bits < 14) {
              if (have === 0) {
                break inf_leave;
              }
              have--;
              hold += input[next++] << bits;
              bits += 8;
            }
            state.nlen = (hold & 31) + 257;
            hold >>>= 5;
            bits -= 5;
            state.ndist = (hold & 31) + 1;
            hold >>>= 5;
            bits -= 5;
            state.ncode = (hold & 15) + 4;
            hold >>>= 4;
            bits -= 4;
            if (state.nlen > 286 || state.ndist > 30) {
              strm.msg = "too many length or distance symbols";
              state.mode = BAD;
              break;
            }
            state.have = 0;
            state.mode = LENLENS;
          /* falls through */
          case LENLENS:
            while (state.have < state.ncode) {
              while (bits < 3) {
                if (have === 0) {
                  break inf_leave;
                }
                have--;
                hold += input[next++] << bits;
                bits += 8;
              }
              state.lens[order[state.have++]] = hold & 7;
              hold >>>= 3;
              bits -= 3;
            }
            while (state.have < 19) {
              state.lens[order[state.have++]] = 0;
            }
            state.lencode = state.lendyn;
            state.lenbits = 7;
            opts = { bits: state.lenbits };
            ret = inftrees(CODES, state.lens, 0, 19, state.lencode, 0, state.work, opts);
            state.lenbits = opts.bits;
            if (ret) {
              strm.msg = "invalid code lengths set";
              state.mode = BAD;
              break;
            }
            state.have = 0;
            state.mode = CODELENS;
          /* falls through */
          case CODELENS:
            while (state.have < state.nlen + state.ndist) {
              for (; ; ) {
                here = state.lencode[hold & (1 << state.lenbits) - 1];
                here_bits = here >>> 24;
                here_op = here >>> 16 & 255;
                here_val = here & 65535;
                if (here_bits <= bits) {
                  break;
                }
                if (have === 0) {
                  break inf_leave;
                }
                have--;
                hold += input[next++] << bits;
                bits += 8;
              }
              if (here_val < 16) {
                hold >>>= here_bits;
                bits -= here_bits;
                state.lens[state.have++] = here_val;
              } else {
                if (here_val === 16) {
                  n = here_bits + 2;
                  while (bits < n) {
                    if (have === 0) {
                      break inf_leave;
                    }
                    have--;
                    hold += input[next++] << bits;
                    bits += 8;
                  }
                  hold >>>= here_bits;
                  bits -= here_bits;
                  if (state.have === 0) {
                    strm.msg = "invalid bit length repeat";
                    state.mode = BAD;
                    break;
                  }
                  len = state.lens[state.have - 1];
                  copy3 = 3 + (hold & 3);
                  hold >>>= 2;
                  bits -= 2;
                } else if (here_val === 17) {
                  n = here_bits + 3;
                  while (bits < n) {
                    if (have === 0) {
                      break inf_leave;
                    }
                    have--;
                    hold += input[next++] << bits;
                    bits += 8;
                  }
                  hold >>>= here_bits;
                  bits -= here_bits;
                  len = 0;
                  copy3 = 3 + (hold & 7);
                  hold >>>= 3;
                  bits -= 3;
                } else {
                  n = here_bits + 7;
                  while (bits < n) {
                    if (have === 0) {
                      break inf_leave;
                    }
                    have--;
                    hold += input[next++] << bits;
                    bits += 8;
                  }
                  hold >>>= here_bits;
                  bits -= here_bits;
                  len = 0;
                  copy3 = 11 + (hold & 127);
                  hold >>>= 7;
                  bits -= 7;
                }
                if (state.have + copy3 > state.nlen + state.ndist) {
                  strm.msg = "invalid bit length repeat";
                  state.mode = BAD;
                  break;
                }
                while (copy3--) {
                  state.lens[state.have++] = len;
                }
              }
            }
            if (state.mode === BAD) {
              break;
            }
            if (state.lens[256] === 0) {
              strm.msg = "invalid code -- missing end-of-block";
              state.mode = BAD;
              break;
            }
            state.lenbits = 9;
            opts = { bits: state.lenbits };
            ret = inftrees(LENS, state.lens, 0, state.nlen, state.lencode, 0, state.work, opts);
            state.lenbits = opts.bits;
            if (ret) {
              strm.msg = "invalid literal/lengths set";
              state.mode = BAD;
              break;
            }
            state.distbits = 6;
            state.distcode = state.distdyn;
            opts = { bits: state.distbits };
            ret = inftrees(DISTS, state.lens, state.nlen, state.ndist, state.distcode, 0, state.work, opts);
            state.distbits = opts.bits;
            if (ret) {
              strm.msg = "invalid distances set";
              state.mode = BAD;
              break;
            }
            state.mode = LEN_;
            if (flush === Z_TREES) {
              break inf_leave;
            }
          /* falls through */
          case LEN_:
            state.mode = LEN;
          /* falls through */
          case LEN:
            if (have >= 6 && left >= 258) {
              strm.next_out = put;
              strm.avail_out = left;
              strm.next_in = next;
              strm.avail_in = have;
              state.hold = hold;
              state.bits = bits;
              inffast(strm, _out);
              put = strm.next_out;
              output = strm.output;
              left = strm.avail_out;
              next = strm.next_in;
              input = strm.input;
              have = strm.avail_in;
              hold = state.hold;
              bits = state.bits;
              if (state.mode === TYPE) {
                state.back = -1;
              }
              break;
            }
            state.back = 0;
            for (; ; ) {
              here = state.lencode[hold & (1 << state.lenbits) - 1];
              here_bits = here >>> 24;
              here_op = here >>> 16 & 255;
              here_val = here & 65535;
              if (here_bits <= bits) {
                break;
              }
              if (have === 0) {
                break inf_leave;
              }
              have--;
              hold += input[next++] << bits;
              bits += 8;
            }
            if (here_op && (here_op & 240) === 0) {
              last_bits = here_bits;
              last_op = here_op;
              last_val = here_val;
              for (; ; ) {
                here = state.lencode[last_val + ((hold & (1 << last_bits + last_op) - 1) >> last_bits)];
                here_bits = here >>> 24;
                here_op = here >>> 16 & 255;
                here_val = here & 65535;
                if (last_bits + here_bits <= bits) {
                  break;
                }
                if (have === 0) {
                  break inf_leave;
                }
                have--;
                hold += input[next++] << bits;
                bits += 8;
              }
              hold >>>= last_bits;
              bits -= last_bits;
              state.back += last_bits;
            }
            hold >>>= here_bits;
            bits -= here_bits;
            state.back += here_bits;
            state.length = here_val;
            if (here_op === 0) {
              state.mode = LIT;
              break;
            }
            if (here_op & 32) {
              state.back = -1;
              state.mode = TYPE;
              break;
            }
            if (here_op & 64) {
              strm.msg = "invalid literal/length code";
              state.mode = BAD;
              break;
            }
            state.extra = here_op & 15;
            state.mode = LENEXT;
          /* falls through */
          case LENEXT:
            if (state.extra) {
              n = state.extra;
              while (bits < n) {
                if (have === 0) {
                  break inf_leave;
                }
                have--;
                hold += input[next++] << bits;
                bits += 8;
              }
              state.length += hold & (1 << state.extra) - 1;
              hold >>>= state.extra;
              bits -= state.extra;
              state.back += state.extra;
            }
            state.was = state.length;
            state.mode = DIST;
          /* falls through */
          case DIST:
            for (; ; ) {
              here = state.distcode[hold & (1 << state.distbits) - 1];
              here_bits = here >>> 24;
              here_op = here >>> 16 & 255;
              here_val = here & 65535;
              if (here_bits <= bits) {
                break;
              }
              if (have === 0) {
                break inf_leave;
              }
              have--;
              hold += input[next++] << bits;
              bits += 8;
            }
            if ((here_op & 240) === 0) {
              last_bits = here_bits;
              last_op = here_op;
              last_val = here_val;
              for (; ; ) {
                here = state.distcode[last_val + ((hold & (1 << last_bits + last_op) - 1) >> last_bits)];
                here_bits = here >>> 24;
                here_op = here >>> 16 & 255;
                here_val = here & 65535;
                if (last_bits + here_bits <= bits) {
                  break;
                }
                if (have === 0) {
                  break inf_leave;
                }
                have--;
                hold += input[next++] << bits;
                bits += 8;
              }
              hold >>>= last_bits;
              bits -= last_bits;
              state.back += last_bits;
            }
            hold >>>= here_bits;
            bits -= here_bits;
            state.back += here_bits;
            if (here_op & 64) {
              strm.msg = "invalid distance code";
              state.mode = BAD;
              break;
            }
            state.offset = here_val;
            state.extra = here_op & 15;
            state.mode = DISTEXT;
          /* falls through */
          case DISTEXT:
            if (state.extra) {
              n = state.extra;
              while (bits < n) {
                if (have === 0) {
                  break inf_leave;
                }
                have--;
                hold += input[next++] << bits;
                bits += 8;
              }
              state.offset += hold & (1 << state.extra) - 1;
              hold >>>= state.extra;
              bits -= state.extra;
              state.back += state.extra;
            }
            if (state.offset > state.dmax) {
              strm.msg = "invalid distance too far back";
              state.mode = BAD;
              break;
            }
            state.mode = MATCH;
          /* falls through */
          case MATCH:
            if (left === 0) {
              break inf_leave;
            }
            copy3 = _out - left;
            if (state.offset > copy3) {
              copy3 = state.offset - copy3;
              if (copy3 > state.whave) {
                if (state.sane) {
                  strm.msg = "invalid distance too far back";
                  state.mode = BAD;
                  break;
                }
              }
              if (copy3 > state.wnext) {
                copy3 -= state.wnext;
                from = state.wsize - copy3;
              } else {
                from = state.wnext - copy3;
              }
              if (copy3 > state.length) {
                copy3 = state.length;
              }
              from_source = state.window;
            } else {
              from_source = output;
              from = put - state.offset;
              copy3 = state.length;
            }
            if (copy3 > left) {
              copy3 = left;
            }
            left -= copy3;
            state.length -= copy3;
            do {
              output[put++] = from_source[from++];
            } while (--copy3);
            if (state.length === 0) {
              state.mode = LEN;
            }
            break;
          case LIT:
            if (left === 0) {
              break inf_leave;
            }
            output[put++] = state.length;
            left--;
            state.mode = LEN;
            break;
          case CHECK:
            if (state.wrap) {
              while (bits < 32) {
                if (have === 0) {
                  break inf_leave;
                }
                have--;
                hold |= input[next++] << bits;
                bits += 8;
              }
              _out -= left;
              strm.total_out += _out;
              state.total += _out;
              if (state.wrap & 4 && _out) {
                strm.adler = state.check = /*UPDATE_CHECK(state.check, put - _out, _out);*/
                state.flags ? crc32_1(state.check, output, _out, put - _out) : adler32_1(state.check, output, _out, put - _out);
              }
              _out = left;
              if (state.wrap & 4 && (state.flags ? hold : zswap32(hold)) !== state.check) {
                strm.msg = "incorrect data check";
                state.mode = BAD;
                break;
              }
              hold = 0;
              bits = 0;
            }
            state.mode = LENGTH;
          /* falls through */
          case LENGTH:
            if (state.wrap && state.flags) {
              while (bits < 32) {
                if (have === 0) {
                  break inf_leave;
                }
                have--;
                hold += input[next++] << bits;
                bits += 8;
              }
              if (state.wrap & 4 && hold !== (state.total & 4294967295)) {
                strm.msg = "incorrect length check";
                state.mode = BAD;
                break;
              }
              hold = 0;
              bits = 0;
            }
            state.mode = DONE;
          /* falls through */
          case DONE:
            ret = Z_STREAM_END$1;
            break inf_leave;
          case BAD:
            ret = Z_DATA_ERROR$1;
            break inf_leave;
          case MEM:
            return Z_MEM_ERROR$1;
          case SYNC:
          /* falls through */
          default:
            return Z_STREAM_ERROR$1;
        }
      }
    strm.next_out = put;
    strm.avail_out = left;
    strm.next_in = next;
    strm.avail_in = have;
    state.hold = hold;
    state.bits = bits;
    if (state.wsize || _out !== strm.avail_out && state.mode < BAD && (state.mode < CHECK || flush !== Z_FINISH$1)) {
      if (updatewindow(strm, strm.output, strm.next_out, _out - strm.avail_out)) ;
    }
    _in -= strm.avail_in;
    _out -= strm.avail_out;
    strm.total_in += _in;
    strm.total_out += _out;
    state.total += _out;
    if (state.wrap & 4 && _out) {
      strm.adler = state.check = /*UPDATE_CHECK(state.check, strm.next_out - _out, _out);*/
      state.flags ? crc32_1(state.check, output, _out, strm.next_out - _out) : adler32_1(state.check, output, _out, strm.next_out - _out);
    }
    strm.data_type = state.bits + (state.last ? 64 : 0) + (state.mode === TYPE ? 128 : 0) + (state.mode === LEN_ || state.mode === COPY_ ? 256 : 0);
    if ((_in === 0 && _out === 0 || flush === Z_FINISH$1) && ret === Z_OK$1) {
      ret = Z_BUF_ERROR$1;
    }
    return ret;
  };
  var inflateEnd = (strm) => {
    if (inflateStateCheck(strm)) {
      return Z_STREAM_ERROR$1;
    }
    let state = strm.state;
    if (state.window) {
      state.window = null;
    }
    strm.state = null;
    return Z_OK$1;
  };
  var inflateGetHeader = (strm, head) => {
    if (inflateStateCheck(strm)) {
      return Z_STREAM_ERROR$1;
    }
    const state = strm.state;
    if ((state.wrap & 2) === 0) {
      return Z_STREAM_ERROR$1;
    }
    state.head = head;
    head.done = false;
    return Z_OK$1;
  };
  var inflateSetDictionary = (strm, dictionary) => {
    const dictLength = dictionary.length;
    let state;
    let dictid;
    let ret;
    if (inflateStateCheck(strm)) {
      return Z_STREAM_ERROR$1;
    }
    state = strm.state;
    if (state.wrap !== 0 && state.mode !== DICT) {
      return Z_STREAM_ERROR$1;
    }
    if (state.mode === DICT) {
      dictid = 1;
      dictid = adler32_1(dictid, dictionary, dictLength, 0);
      if (dictid !== state.check) {
        return Z_DATA_ERROR$1;
      }
    }
    ret = updatewindow(strm, dictionary, dictLength, dictLength);
    if (ret) {
      state.mode = MEM;
      return Z_MEM_ERROR$1;
    }
    state.havedict = 1;
    return Z_OK$1;
  };
  var inflateReset_1 = inflateReset;
  var inflateReset2_1 = inflateReset2;
  var inflateResetKeep_1 = inflateResetKeep;
  var inflateInit_1 = inflateInit;
  var inflateInit2_1 = inflateInit2;
  var inflate_2$1 = inflate$2;
  var inflateEnd_1 = inflateEnd;
  var inflateGetHeader_1 = inflateGetHeader;
  var inflateSetDictionary_1 = inflateSetDictionary;
  var inflateInfo = "pako inflate (from Nodeca project)";
  var inflate_1$2 = {
    inflateReset: inflateReset_1,
    inflateReset2: inflateReset2_1,
    inflateResetKeep: inflateResetKeep_1,
    inflateInit: inflateInit_1,
    inflateInit2: inflateInit2_1,
    inflate: inflate_2$1,
    inflateEnd: inflateEnd_1,
    inflateGetHeader: inflateGetHeader_1,
    inflateSetDictionary: inflateSetDictionary_1,
    inflateInfo
  };
  function GZheader() {
    this.text = 0;
    this.time = 0;
    this.xflags = 0;
    this.os = 0;
    this.extra = null;
    this.extra_len = 0;
    this.name = "";
    this.comment = "";
    this.hcrc = 0;
    this.done = false;
  }
  var gzheader = GZheader;
  var toString2 = Object.prototype.toString;
  var {
    Z_NO_FLUSH,
    Z_FINISH,
    Z_OK,
    Z_STREAM_END,
    Z_NEED_DICT,
    Z_STREAM_ERROR,
    Z_DATA_ERROR,
    Z_MEM_ERROR,
    Z_BUF_ERROR
  } = constants$2;
  var defaultOptions = {
    chunkSize: 1024 * 64,
    windowBits: 15,
    to: ""
  };
  function Inflate$1(options) {
    this.options = common.assign({}, defaultOptions, options || {});
    const opt = this.options;
    if (opt.raw && opt.windowBits >= 0 && opt.windowBits < 16) {
      opt.windowBits = -opt.windowBits;
      if (opt.windowBits === 0) {
        opt.windowBits = -15;
      }
    }
    if (opt.windowBits >= 0 && opt.windowBits < 16 && !(options && options.windowBits)) {
      opt.windowBits += 32;
    }
    if (opt.windowBits > 15 && opt.windowBits < 48) {
      if ((opt.windowBits & 15) === 0) {
        opt.windowBits |= 15;
      }
    }
    this.err = 0;
    this.msg = "";
    this.ended = false;
    this.chunks = [];
    this.strm = new zstream();
    this.strm.avail_out = 0;
    let status = inflate_1$2.inflateInit2(
      this.strm,
      opt.windowBits
    );
    if (status !== Z_OK) {
      throw new Error(messages[status]);
    }
    this.header = new gzheader();
    inflate_1$2.inflateGetHeader(this.strm, this.header);
    if (opt.dictionary) {
      if (typeof opt.dictionary === "string") {
        opt.dictionary = strings.string2buf(opt.dictionary);
      } else if (toString2.call(opt.dictionary) === "[object ArrayBuffer]") {
        opt.dictionary = new Uint8Array(opt.dictionary);
      }
      if (opt.raw) {
        status = inflate_1$2.inflateSetDictionary(this.strm, opt.dictionary);
        if (status !== Z_OK) {
          throw new Error(messages[status]);
        }
      }
    }
  }
  Inflate$1.prototype.push = function(data, flush_mode) {
    const strm = this.strm;
    const chunkSize = this.options.chunkSize;
    const dictionary = this.options.dictionary;
    let status, _flush_mode, last_avail_out;
    if (this.ended) return false;
    if (flush_mode === ~~flush_mode) _flush_mode = flush_mode;
    else _flush_mode = flush_mode === true ? Z_FINISH : Z_NO_FLUSH;
    if (toString2.call(data) === "[object ArrayBuffer]") {
      strm.input = new Uint8Array(data);
    } else {
      strm.input = data;
    }
    strm.next_in = 0;
    strm.avail_in = strm.input.length;
    for (; ; ) {
      if (strm.avail_out === 0) {
        strm.output = new Uint8Array(chunkSize);
        strm.next_out = 0;
        strm.avail_out = chunkSize;
      }
      status = inflate_1$2.inflate(strm, _flush_mode);
      if (status === Z_NEED_DICT && dictionary) {
        status = inflate_1$2.inflateSetDictionary(strm, dictionary);
        if (status === Z_OK) {
          status = inflate_1$2.inflate(strm, _flush_mode);
        } else if (status === Z_DATA_ERROR) {
          status = Z_NEED_DICT;
        }
      }
      while (strm.avail_in > 0 && status === Z_STREAM_END && strm.state.wrap & 2 && strm.state.flags !== 0 && strm.input[strm.next_in] !== 0) {
        inflate_1$2.inflateReset(strm);
        status = inflate_1$2.inflate(strm, _flush_mode);
      }
      switch (status) {
        case Z_STREAM_ERROR:
        case Z_DATA_ERROR:
        case Z_NEED_DICT:
        case Z_MEM_ERROR:
          this.onEnd(status);
          this.ended = true;
          return false;
      }
      last_avail_out = strm.avail_out;
      if (strm.next_out) {
        if (strm.avail_out === 0 || status === Z_STREAM_END || _flush_mode > 0) {
          if (this.options.to === "string") {
            let next_out_utf8 = strings.utf8border(strm.output, strm.next_out);
            let tail = strm.next_out - next_out_utf8;
            let utf8str = strings.buf2string(strm.output, next_out_utf8);
            strm.next_out = tail;
            strm.avail_out = chunkSize - tail;
            if (tail) strm.output.set(strm.output.subarray(next_out_utf8, next_out_utf8 + tail), 0);
            this.onData(utf8str);
          } else {
            this.onData(strm.output.length === strm.next_out ? strm.output : strm.output.subarray(0, strm.next_out));
            strm.avail_out = 0;
            strm.next_out = 0;
          }
        }
      }
      if ((status === Z_OK || status === Z_BUF_ERROR) && last_avail_out === 0) continue;
      if (status === Z_STREAM_END) {
        status = inflate_1$2.inflateEnd(this.strm);
        this.onEnd(status);
        this.ended = true;
        return true;
      }
      if (strm.avail_in === 0) {
        if (_flush_mode === Z_FINISH) {
          status = inflate_1$2.inflateEnd(this.strm);
          this.onEnd(status === Z_OK ? Z_BUF_ERROR : status);
          this.ended = true;
          return false;
        }
        break;
      }
    }
    return true;
  };
  Inflate$1.prototype.onData = function(chunk) {
    this.chunks.push(chunk);
  };
  Inflate$1.prototype.onEnd = function(status) {
    if (status === Z_OK) {
      if (this.options.to === "string") {
        this.result = this.chunks.join("");
      } else {
        this.result = common.flattenChunks(this.chunks);
      }
    }
    this.chunks = [];
    this.err = status;
    this.msg = this.strm.msg;
  };
  function inflate$1(input, options) {
    const inflator = new Inflate$1(options);
    inflator.push(input, true);
    if (inflator.err) throw inflator.msg || messages[inflator.err];
    return inflator.result;
  }
  function inflateRaw$1(input, options) {
    options = options || {};
    options.raw = true;
    return inflate$1(input, options);
  }
  var Inflate_1$1 = Inflate$1;
  var inflate_2 = inflate$1;
  var inflateRaw_1$1 = inflateRaw$1;
  var ungzip$1 = inflate$1;
  var constants = constants$2;
  var inflate_1$1 = {
    Inflate: Inflate_1$1,
    inflate: inflate_2,
    inflateRaw: inflateRaw_1$1,
    ungzip: ungzip$1,
    constants
  };
  var { Deflate, deflate, deflateRaw, gzip } = deflate_1$1;
  var { Inflate, inflate, inflateRaw, ungzip } = inflate_1$1;
  var inflate_1 = inflate;

  // node_modules/@hiraokahypertools/pst-extractor/dist/PLUtil.js
  function surelyReader(readFile) {
    return async (buffer, offset, length, position) => {
      const bytesRead = await readFile(buffer, offset, length, position);
      if (bytesRead !== length) {
        throw new Error(`file reader must provide buffer ${length} bytes from position ${position}, while we got ${bytesRead} bytes`);
      }
      return length;
    };
  }
  function readNumber64(view, offset) {
    return new long_default(view.getUint32(offset, true), view.getUint32(offset + 4, true), true).toNumber();
  }
  function readLong(view, offset) {
    return new long_default(view.getUint32(offset, true), view.getUint32(offset + 4, true), true);
  }
  async function passThru1(data) {
    return data;
  }
  async function willUnzip1(data) {
    if (data.byteLength >= 4) {
      const view = new DataView(data);
      if (view.getUint16(0, true) === 40056) {
        const inflated = inflate_1(data);
        return inflated.buffer;
      }
    }
    return data;
  }
  var ptr32;
  (function(ptr322) {
    function readBlockPtr(view, offset, footer) {
      const array = [];
      for (let x = 0; x < footer.itemCount; x++) {
        const top = offset + 12 * x;
        const blockId = view.getUint32(top + 0, true);
        array.push({
          blockId,
          offset: new long_default(view.getUint32(top + 4, true)),
          size: view.getUint16(top + 8, true),
          isData: (blockId & 2) === 0
        });
      }
      return array;
    }
    ptr322.readBlockPtr = readBlockPtr;
    function readTablePtr(view, offset, footer) {
      const array = [];
      for (let x = 0; x < footer.itemCount; x++) {
        const top = offset + 12 * x;
        array.push({
          start: new long_default(view.getUint32(top + 0, true)),
          u1: new long_default(view.getUint32(top + 4, true)),
          offset: new long_default(view.getUint32(top + 8, true))
        });
      }
      return array;
    }
    ptr322.readTablePtr = readTablePtr;
    function readNodePtr(view, offset, footer) {
      const array = [];
      for (let x = 0; x < footer.itemCount; x++) {
        const top = offset + 16 * x;
        array.push({
          nodeId: view.getUint32(top + 0, true),
          blockId: view.getUint32(top + 4, true),
          subBlockId: view.getUint32(top + 8, true),
          parentNodeId: view.getUint32(top + 12, true)
        });
      }
      return array;
    }
    ptr322.readNodePtr = readNodePtr;
    function readSLBlock(view, offset) {
      const count = view.getUint16(offset + 2, true);
      const entries = [];
      for (let x = 0; x < count; x++) {
        const top = offset + 4 + 12 * x;
        entries.push({
          nodeId: view.getUint32(top + 0, true),
          blockId: view.getUint32(top + 4, true),
          subBlockId: view.getUint32(top + 8, true)
        });
      }
      return {
        entries
      };
    }
    ptr322.readSLBlock = readSLBlock;
    function readXBlock(view, offset, itemCount) {
      const entries = [];
      for (let x = 0; x < itemCount; x++) {
        const top = offset + 8 + 4 * x;
        entries.push({
          blockId: view.getUint32(top + 0, true)
        });
      }
      return entries;
    }
    ptr322.readXBlock = readXBlock;
    function readXXBlock(view, offset, itemCount) {
      const entries = [];
      for (let x = 0; x < itemCount; x++) {
        const top = offset + 8 + 4 * x;
        entries.push({
          blockId: view.getUint32(top + 0, true)
        });
      }
      return entries;
    }
    ptr322.readXXBlock = readXXBlock;
    function readSIBlock(view, offset) {
      const count = view.getUint16(offset + 2, true);
      const entries = [];
      for (let x = 0; x < count; x++) {
        const top = offset + 4 + 12 * x;
        entries.push({
          nodeId: view.getUint32(top + 0, true),
          blockId: view.getUint32(top + 4, true)
        });
      }
      return {
        entries
      };
    }
    ptr322.readSIBlock = readSIBlock;
  })(ptr32 || (ptr32 = {}));
  var ptr64;
  (function(ptr642) {
    function readBlockPtr(view, offset, footer) {
      const array = [];
      for (let x = 0; x < footer.itemCount; x++) {
        const top = offset + 24 * x;
        const blockId = readNumber64(view, top + 0);
        array.push({
          blockId,
          offset: readLong(view, top + 8),
          size: view.getUint16(top + 16, true),
          isData: (blockId & 2) === 0
        });
      }
      return array;
    }
    ptr642.readBlockPtr = readBlockPtr;
    function readTablePtr(view, offset, footer) {
      const array = [];
      for (let x = 0; x < footer.itemCount; x++) {
        const top = offset + 24 * x;
        array.push({
          start: readLong(view, top + 0),
          u1: readLong(view, top + 8),
          offset: readLong(view, top + 16)
        });
      }
      return array;
    }
    ptr642.readTablePtr = readTablePtr;
    function readNodePtr(view, offset, footer) {
      const array = [];
      for (let x = 0; x < footer.itemCount; x++) {
        const top = offset + 32 * x;
        array.push({
          nodeId: readNumber64(view, top + 0),
          blockId: readNumber64(view, top + 8),
          subBlockId: readNumber64(view, top + 16),
          parentNodeId: view.getUint32(top + 24, true)
        });
      }
      return array;
    }
    ptr642.readNodePtr = readNodePtr;
    function readSLBlock(view, offset) {
      const count = view.getUint16(offset + 2, true);
      const entries = [];
      for (let x = 0; x < count; x++) {
        const top = offset + 8 + 24 * x;
        entries.push({
          nodeId: view.getUint32(top + 0, true),
          blockId: readNumber64(view, top + 8),
          subBlockId: readNumber64(view, top + 16)
        });
      }
      return {
        entries
      };
    }
    ptr642.readSLBlock = readSLBlock;
    function readXBlock(view, offset, itemCount) {
      const entries = [];
      for (let x = 0; x < itemCount; x++) {
        const top = offset + 8 + 8 * x;
        entries.push({
          blockId: readNumber64(view, top + 0)
        });
      }
      return entries;
    }
    ptr642.readXBlock = readXBlock;
    function readXXBlock(view, offset, itemCount) {
      const entries = [];
      for (let x = 0; x < itemCount; x++) {
        const top = offset + 8 + 8 * x;
        entries.push({
          blockId: readNumber64(view, top + 0)
        });
      }
      return entries;
    }
    ptr642.readXXBlock = readXXBlock;
    function readSIBlock(view, offset) {
      const count = view.getUint16(offset + 2, true);
      const entries = [];
      for (let x = 0; x < count; x++) {
        const top = offset + 8 + 24 * x;
        entries.push({
          nodeId: view.getUint32(top + 0, true),
          blockId: readNumber64(view, top + 8)
        });
      }
      return {
        entries
      };
    }
    ptr642.readSIBlock = readSIBlock;
  })(ptr64 || (ptr64 = {}));
  var ver0x0e = {
    BACKLINK_OFFSET: 504,
    LEVEL_INDICATOR_OFFSET: 499,
    ITEM_COUNT_OFFSET: 496,
    ENC_OFFSET: 461,
    SECOND_POINTER_COUNT: 184,
    SECOND_POINTER: 188,
    INDEX_POINTER_COUNT: 192,
    INDEX_POINTER: 196,
    BlockSize: 512,
    readId: (view, offset) => new long_default(view.getUint32(offset, true)),
    readBlockPtr: ptr32.readBlockPtr,
    readTablePtr: ptr32.readTablePtr,
    readNodePtr: ptr32.readNodePtr,
    readSLBlock: ptr32.readSLBlock,
    readSIBlock: ptr32.readSIBlock,
    readXBlock: ptr32.readXBlock,
    readXXBlock: ptr32.readXXBlock,
    unzipHook: passThru1,
    is4K: false,
    storeSupportMask: void 0
  };
  var ver0x17 = {
    BACKLINK_OFFSET: 504,
    LEVEL_INDICATOR_OFFSET: 491,
    ITEM_COUNT_OFFSET: 488,
    ENC_OFFSET: 513,
    SECOND_POINTER_COUNT: 216,
    SECOND_POINTER: 224,
    INDEX_POINTER_COUNT: 232,
    INDEX_POINTER: 240,
    BlockSize: 512,
    readId: readLong,
    readBlockPtr: ptr64.readBlockPtr,
    readTablePtr: ptr64.readTablePtr,
    readNodePtr: ptr64.readNodePtr,
    readSLBlock: ptr64.readSLBlock,
    readSIBlock: ptr64.readSIBlock,
    readXBlock: ptr64.readXBlock,
    readXXBlock: ptr64.readXXBlock,
    unzipHook: passThru1,
    is4K: false,
    /**
     * STORE_ENTRYID_UNIQUE | STORE_MODIFY_OK | STORE_CREATE_OK | STORE_ATTACH_OK | STORE_OLE_OK | STORE_MV_PROPS_OK | STORE_CATEGORIZE_OK | STORE_RTF_OK | STORE_UNICODE_OK
     */
    storeSupportMask: 265849
  };
  var ver0x24 = {
    BACKLINK_OFFSET: 4080,
    LEVEL_INDICATOR_OFFSET: 4061,
    ITEM_COUNT_OFFSET: 4056,
    ENC_OFFSET: 513,
    SECOND_POINTER_COUNT: 216,
    SECOND_POINTER: 224,
    INDEX_POINTER_COUNT: 232,
    INDEX_POINTER: 240,
    BlockSize: 4096,
    readId: readLong,
    readBlockPtr: ptr64.readBlockPtr,
    readTablePtr: ptr64.readTablePtr,
    readNodePtr: ptr64.readNodePtr,
    readSLBlock: ptr64.readSLBlock,
    readSIBlock: ptr64.readSIBlock,
    readXBlock: ptr64.readXBlock,
    readXXBlock: ptr64.readXXBlock,
    unzipHook: willUnzip1,
    is4K: true,
    /**
     * STORE_ENTRYID_UNIQUE | STORE_MODIFY_OK | STORE_CREATE_OK | STORE_ATTACH_OK | STORE_OLE_OK | STORE_MV_PROPS_OK | STORE_CATEGORIZE_OK | STORE_RTF_OK | STORE_UNICODE_OK
     */
    storeSupportMask: 265849
  };
  async function openLowPst(api) {
    const surelyRead = surelyReader(api.readFile);
    const buffer = new ArrayBuffer(1024);
    const view = new DataView(buffer, 0, 1024);
    await surelyRead(buffer, 0, 1024, 0);
    const key = "!BDN";
    if (view.getUint8(0) !== key.charCodeAt(0) || view.getUint8(1) !== key.charCodeAt(1) || view.getUint8(2) !== key.charCodeAt(2) || view.getUint8(3) !== key.charCodeAt(3)) {
      throw new Error('PSTFile::open Invalid file header (expected: "!BDN"): ' + buffer.slice(0, 4));
    }
    const version = view.getUint8(10);
    let trait;
    if (false) {
    } else if (version === 14) {
      trait = ver0x0e;
    } else if (version === 23) {
      trait = ver0x17;
    } else if (version === 36) {
      trait = ver0x24;
    } else {
      throw new Error("PSTFile::open Unrecognised PST File version: " + version);
    }
    const encryptionType = view.getUint8(trait.ENC_OFFSET);
    if (encryptionType === 2) {
      throw new Error("PSTFile::open PST is encrypted");
    }
    const unzipHook = trait.unzipHook;
    async function pst_read_block_size(position, size, decrypt) {
      const buffer2 = new ArrayBuffer(size);
      await surelyRead(buffer2, 0, size, position.toNumber());
      if (decrypt) {
        if (false) {
        } else if (encryptionType === 0) {
        } else if (encryptionType === 1) {
          PSTUtil.decodeArray(new Uint8Array(buffer2, 0, size));
        } else {
          throw new Error(`Unknown encryptionType ${encryptionType}`);
        }
      }
      return await unzipHook(buffer2);
    }
    async function readBlock(block, decrypt) {
      return await unzipHook(await pst_read_block_size(block.offset, block.size, block.isData && decrypt));
    }
    const blockMap = /* @__PURE__ */ new Map();
    const nodeMap = /* @__PURE__ */ new Map();
    async function loadBlockTree(offset, linku1, start_val) {
      const buf = await pst_read_block_size(offset, trait.BlockSize, false);
      const view2 = new DataView(buf);
      const footer = {
        itemCount: view2.getUint8(trait.ITEM_COUNT_OFFSET),
        level: view2.getUint8(trait.LEVEL_INDICATOR_OFFSET),
        thisId: trait.readId(view2, trait.BACKLINK_OFFSET)
      };
      if (footer.thisId.neq(linku1)) {
        throw new Error(`block buffer seems to be broken. footer id is ${footer.thisId.toNumber()}, while ${linku1.toNumber()} is expected`);
      }
      if (footer.level === 0) {
        const array = trait.readBlockPtr(view2, 0, footer);
        for (let x = 0; x < footer.itemCount; x++) {
          if (x === 0 && start_val.neq(0) && start_val.neq(array[x].blockId)) {
            throw new Error(`block buffer seems to be broken. first blockId is ${array[x].blockId}, while ${start_val.toNumber()} is expected`);
          }
          if (array[x].blockId === 0) {
            throw new Error(`blockId must not be 0`);
          }
          blockMap.set(array[x].blockId & ~1, array[x]);
        }
      } else {
        const array = trait.readTablePtr(view2, 0, footer);
        for (let x = 0; x < footer.itemCount; x++) {
          if (x === 0 && start_val.neq(0) && start_val.neq(array[x].start)) {
            throw new Error(`block buffer seems to be broken. first table id is ${array[x].start.toNumber()}, while ${start_val.toNumber()} is expected`);
          }
          if (array[x].start.eq(0)) {
            throw new Error(`table id must not be 0`);
          }
          await loadBlockTree(array[x].offset, array[x].u1, array[x].start);
        }
      }
    }
    const block_btree_count = trait.readId(view, trait.INDEX_POINTER_COUNT);
    const block_btree = trait.readId(view, trait.INDEX_POINTER);
    await loadBlockTree(block_btree, block_btree_count, long_default.ZERO);
    async function loadNodeTree(offset, linku1, start_val, prevLevel) {
      const buf = await pst_read_block_size(offset, trait.BlockSize, false);
      const view2 = new DataView(buf);
      const footer = {
        itemCount: view2.getUint8(trait.ITEM_COUNT_OFFSET),
        level: view2.getUint8(trait.LEVEL_INDICATOR_OFFSET),
        thisId: trait.readId(view2, trait.BACKLINK_OFFSET)
      };
      if (prevLevel !== Infinity) {
        if (footer.level !== prevLevel - 1) {
          throw new Error(`node level descending mismatched`);
        }
      }
      if (footer.thisId.neq(linku1)) {
        throw new Error(`node buffer seems to be broken. footer id is ${footer.thisId.toNumber()}, while ${linku1.toNumber()} is expected`);
      }
      if (footer.level === 0) {
        const array = trait.readNodePtr(view2, 0, footer);
        for (let x = 0; x < footer.itemCount; x++) {
          if (x === 0 && start_val !== 0 && start_val !== array[x].nodeId) {
            throw new Error(`node buffer seems to be broken. first nodeId is ${array[x].nodeId}, while ${start_val} is expected`);
          }
          if (array[x].nodeId === 0) {
            break;
          }
          nodeMap.set(array[x].nodeId, array[x]);
        }
      } else {
        const array = trait.readTablePtr(view2, 0, footer);
        for (let x = 0; x < footer.itemCount; x++) {
          if (x === 0 && start_val !== 0 && array[x].start.neq(start_val)) {
            throw new Error(`node buffer seems to be broken. table id is ${array[x].start.toNumber()}, while ${start_val} is expected`);
          }
          if (array[x].start.isZero()) {
            throw new Error(`table id must not be 0`);
          }
          await loadNodeTree(array[x].offset, array[x].u1, array[x].start.toNumber(), footer.level);
        }
      }
    }
    const node_btree_count = trait.readId(view, trait.SECOND_POINTER_COUNT);
    const node_btree = trait.readId(view, trait.SECOND_POINTER);
    await loadNodeTree(node_btree, node_btree_count, 33, Infinity);
    async function loadMainBlockTo(blockId, consumer) {
      if (blockId === 0) {
        return;
      }
      const block = blockMap.get(blockId & ~1);
      if (block === void 0) {
        throw new Error(`blockId=${blockId} not found`);
      }
      if (block.isData) {
        await consumer(block);
      } else {
        const buf = await readBlock(block, true);
        const view2 = new DataView(buf);
        const bType = view2.getUint8(0);
        if (bType !== 1) {
          throw new Error("btype != 1");
        }
        const level = view2.getUint8(1);
        const itemCount = view2.getUint16(2, true);
        if (false) {
        } else if (level === 1) {
          const entries = trait.readXBlock(view2, 0, itemCount);
          for (let x = 0; x < entries.length; x++) {
            await loadMainBlockTo(entries[x].blockId, consumer);
          }
        } else if (level === 2) {
          const entries = trait.readXXBlock(view2, 0, itemCount);
          for (let x = 0; x < entries.length; x++) {
            await loadMainBlockTo(entries[x].blockId, consumer);
          }
        } else {
          throw new Error(`invalid level ${level}`);
        }
      }
    }
    async function readSubNode(blockId, subNodeMap) {
      if (blockId === 0) {
        return;
      }
      const block = blockMap.get(blockId);
      if (block === void 0) {
        throw new Error(`blockId ${blockId} not found`);
      }
      const buf = await readBlock(block, true);
      const view2 = new DataView(buf);
      if (view2.getUint8(0) !== 2) {
        throw new Error("btype != 2");
      }
      const level = view2.getUint8(1);
      if (level === 0) {
        const { entries } = trait.readSLBlock(view2, 0);
        for (let index = 0; index < entries.length; index++) {
          subNodeMap.set(entries[index].nodeId, {
            dataBlockId: entries[index].blockId,
            subBlockId: entries[index].subBlockId
          });
        }
      } else {
        const struc = trait.readSIBlock(view2, 0);
        const { entries } = struc;
        for (let index = 0; index < entries.length; index++) {
          await readSubNode(entries[index].blockId, subNodeMap);
        }
      }
    }
    function getOneNodeBy(nodeId) {
      if (nodeId === 0) {
        return void 0;
      }
      const ptr = nodeMap.get(nodeId);
      if (ptr === void 0) {
        return void 0;
      }
      const { blockId } = ptr;
      async function getData() {
        const array = [];
        await loadMainBlockTo(blockId, async (block) => {
          const buf = await readBlock(block, true);
          array.push(buf);
        });
        if (array.length === 0) {
          return new ArrayBuffer(0);
        } else {
          return array[0];
        }
      }
      async function getDataOf(blockId2) {
        const array = [];
        await loadMainBlockTo(blockId2, async (block) => {
          array.push(await readBlock(block, true));
        });
        return array;
      }
      async function getChildOf(blockId2, childNodeId, parentToString) {
        if (blockId2 === 0) {
          return void 0;
        }
        const block = blockMap.get(blockId2 & ~1);
        if (block === void 0) {
          throw new Error(`blockId=${blockId2} for childNodeId=0x${childNodeId.toString(16)} of ${parentToString} not found`);
        }
        const subNodeMap = /* @__PURE__ */ new Map();
        await readSubNode(block.blockId, subNodeMap);
        const thisToString = `childNodeId=0x${childNodeId.toString(16)},nidType=0x${(childNodeId & 31).toString(16)} of ${parentToString}`;
        const subNode = subNodeMap.get(childNodeId);
        if (subNode === void 0) {
          return void 0;
        }
        return {
          nodeId: childNodeId,
          is4K: trait.is4K,
          getChildBy: async (childNodeId2) => await getChildOf(subNode.subBlockId, childNodeId2, thisToString),
          getData: async () => await getDataOf(subNode.dataBlockId),
          toString: () => thisToString
        };
      }
      function getSubNodeOf(nodeId2) {
        const node = nodeMap.get(nodeId2);
        if (node === void 0) {
          throw new Error(`nodeId=${nodeId2} not found`);
        }
        const thisToString = `subNode of nodeId=${nodeId2},nidType=${nodeId2 & 31}`;
        return {
          nodeId: nodeId2,
          is4K: trait.is4K,
          getChildBy: async (childNodeId) => getChildOf(node.subBlockId, childNodeId, thisToString),
          getData: async () => await getDataOf(node.blockId),
          toString: () => thisToString
        };
      }
      return {
        nodeId: ptr.nodeId,
        getParent: () => getOneNodeBy(ptr.parentNodeId),
        getChildren: () => Array.from(nodeMap.values()).filter((it) => it.parentNodeId === ptr.nodeId && it.nodeId !== ptr.nodeId).map((it) => getOneNodeBy(it.nodeId)).filter((it) => it !== void 0),
        getSubNode: () => getSubNodeOf(ptr.nodeId),
        getSiblingNode: (nidType) => getOneNodeBy(nodeId & ~31 | nidType & 31)
      };
    }
    ;
    function getOneNodeByOrError(nodeId) {
      const node = getOneNodeBy(nodeId);
      if (node === void 0) {
        throw new Error(`node ${nodeId} must exist and must be valid`);
      }
      return node;
    }
    return {
      getOneNodeBy,
      getOneNodeByOrError,
      close: () => api.close(),
      storeSupportMask: trait.storeSupportMask
    };
  }

  // node_modules/@hiraokahypertools/pst-extractor/dist/PropertyValueResolverV1.js
  var typeConverters = {};
  var PT_BOOLEAN = 11;
  var PT_DOUBLE = 5;
  var PT_LONG = 3;
  var PT_OBJECT = 13;
  var PT_LONGLONG = 20;
  var PT_STRING8 = 30;
  var PT_UNICODE = 31;
  var PT_SYSTIME = 64;
  var PT_CLSID = 72;
  var PT_SHORT = 2;
  var PT_FLOAT = 4;
  var PT_MV_UNICODE = 4127;
  var PT_MV_STRING8 = 4126;
  var PT_MV_BINARY = 4354;
  var PT_MV_LONG = 4099;
  var PT_MV_CLSID = 4168;
  var PT_MV_SHORT = 4098;
  var PT_MVPV_BINARY = 8450;
  typeConverters[PT_SHORT] = async (arg) => {
    return arg.view.getInt16(0, true);
  };
  typeConverters[PT_FLOAT] = async (arg) => {
    return arg.view.getFloat32(0, true);
  };
  typeConverters[PT_LONG] = async (arg) => {
    return arg.view.getInt32(0, true);
  };
  typeConverters[PT_OBJECT] = async (arg) => {
    const heap = arg.view.getUint32(0, true);
    const bytes = await arg.resolveHeap(heap);
    if (bytes !== void 0) {
      const view = new DataView(bytes);
      return new PropertyTypeObject(view.getUint32(0, true), view.getUint32(4, true));
    }
    return bytes;
  };
  typeConverters[PT_LONGLONG] = async (arg) => {
    const bytes = await arg.getBytes(8);
    if (bytes !== void 0) {
      const view = new DataView(bytes);
      return readLong(view, 0);
    } else {
      return void 0;
    }
  };
  typeConverters[PT_DOUBLE] = async (arg) => {
    const bytes = await arg.getBytes(8);
    return bytes !== void 0 ? new DataView(bytes).getFloat64(0, true) : void 0;
  };
  typeConverters[PT_BOOLEAN] = async (arg) => {
    return arg.view.getUint8(0) !== 0;
  };
  typeConverters[PT_STRING8] = async (arg) => {
    const heap = arg.view.getUint32(0, true);
    const bytes = await arg.resolveHeap(heap);
    return bytes !== void 0 ? arg.convertAnsiStringImmediately(new Uint8Array(bytes)) : void 0;
  };
  typeConverters[PT_UNICODE] = async (arg) => {
    const heap = arg.view.getUint32(0, true);
    const bytes = await arg.resolveHeap(heap);
    return bytes !== void 0 ? PSTUtil.decodeUtf16leString(new Uint8Array(bytes)).replace(/\0/g, "") : void 0;
  };
  typeConverters[PT_SYSTIME] = async (arg) => {
    const bytes = await arg.getBytes(8);
    if (bytes !== void 0) {
      const view = new DataView(bytes);
      return PSTUtil.filetimeToDate(new long_default(view.getUint32(4, true)), new long_default(view.getUint32(0, true)));
    } else {
      return void 0;
    }
  };
  typeConverters[PT_CLSID] = async (arg) => {
    const heap = arg.view.getUint32(0, true);
    const bytes = await arg.resolveHeap(heap);
    return bytes;
  };
  typeConverters[258] = async (arg) => {
    const heap = arg.view.getUint32(0, true);
    const bytes = await arg.resolveHeap(heap);
    return bytes;
  };
  typeConverters[PT_MV_UNICODE] = async (arg) => {
    const heap = arg.view.getUint32(0, true);
    const list = [];
    if (heap !== 0) {
      const bytes = await arg.resolveHeap(heap);
      if (bytes !== void 0) {
        const view = new DataView(bytes);
        const count = view.getUint32(0, true);
        for (let x = 0; x < count - 1; x++) {
          const from = view.getUint32(4 + 4 * x, true);
          const to = view.getUint32(4 + 4 * (x + 1), true);
          const elementBytes = bytes.slice(from, to);
          list.push(PSTUtil.decodeUtf16leString(new Uint8Array(elementBytes)).replace(/\0/g, ""));
        }
      }
    }
    return list;
  };
  typeConverters[PT_MV_BINARY] = async (arg) => {
    const heap = arg.view.getUint32(0, true);
    const list = [];
    if (heap !== 0) {
      const bytes = await arg.resolveHeap(heap);
      if (bytes !== void 0) {
        const view = new DataView(bytes);
        const count = view.getUint32(0, true);
        for (let x = 0; x < count - 1; x++) {
          const from = view.getUint32(4 + 4 * x, true);
          const to = view.getUint32(4 + 4 * (x + 1), true);
          const elementBytes = bytes.slice(from, to);
          list.push(elementBytes);
        }
      }
    }
    return list;
  };
  typeConverters[PT_MV_LONG] = async (arg) => {
    const heap = arg.view.getUint32(0, true);
    const list = [];
    if (heap !== 0) {
      const bytes = await arg.resolveHeap(heap);
      if (bytes !== void 0) {
        const view = new DataView(bytes);
        const count = bytes.byteLength / 4;
        for (let x = 0; x < count; x++) {
          list.push(view.getInt32(4 * x, true));
        }
      }
    }
    return list;
  };
  typeConverters[PT_MV_CLSID] = async (arg) => {
    const heap = arg.view.getUint32(0, true);
    const list = [];
    if (heap !== 0) {
      const bytes = await arg.resolveHeap(heap);
      if (bytes !== void 0) {
        const count = bytes.byteLength / 16;
        for (let x = 0; x < count; x++) {
          const from = 16 * x;
          const to = 16 * (x + 1);
          const elementBytes = bytes.slice(from, to);
          list.push(elementBytes);
        }
      }
    }
    return list;
  };
  typeConverters[PT_MV_SHORT] = async (arg) => {
    const heap = arg.view.getUint32(0, true);
    const list = [];
    if (heap !== 0) {
      const bytes = await arg.resolveHeap(heap);
      if (bytes !== void 0) {
        const view = new DataView(bytes);
        const count = bytes.byteLength / 2;
        for (let x = 0; x < count; x++) {
          list.push(view.getInt16(2 * x, true));
        }
      }
    }
    return list;
  };
  typeConverters[PT_MV_STRING8] = async (arg) => {
    const heap = arg.view.getUint32(0, true);
    const list = [];
    if (heap !== 0) {
      const bytes = await arg.resolveHeap(heap);
      if (bytes !== void 0) {
        const view = new DataView(bytes);
        const count = view.getUint32(0, true);
        for (let x = 0; x < count - 1; x++) {
          const from = view.getUint32(4 + 4 * x, true);
          const to = view.getUint32(4 + 4 * (x + 1), true);
          list.push(await arg.convertAnsiStringImmediately(new Uint8Array(bytes, from, to - from)));
        }
      }
    }
    return list;
  };
  typeConverters[PT_MVPV_BINARY] = async (arg) => {
    const heap = arg.view.getUint32(0, true);
    const list = [];
    if (heap !== 0) {
      const bytes = await arg.resolveHeap(heap);
      if (bytes !== void 0) {
        const view = new DataView(bytes);
        const count = view.getUint32(0, true);
        for (let x = 0; x < count - 1; x++) {
          const from = view.getUint32(4 + 4 * x, true);
          const to = view.getUint32(4 + 4 * (x + 1), true);
          const elementBytes = bytes.slice(from, to);
          list.push(elementBytes);
        }
      }
    }
    return list;
  };
  function mixIntoOne2(array) {
    if (array.length === 0) {
      return new ArrayBuffer(0);
    } else if (array.length === 1) {
      return array[0];
    } else {
      const numBytes = array.reduce((prev, it) => prev + it.byteLength, 0);
      const one = new ArrayBuffer(numBytes);
      const dest = new Uint8Array(one);
      array.reduce((nextPos, source) => {
        dest.set(new Uint8Array(source), nextPos);
        return nextPos + source.byteLength;
      }, 0);
      return one;
    }
  }
  var PropertyValueResolverV1 = class {
    constructor(convertAnsiString, provideTypeConverterOf, provideFallbackTypeConverterOf) {
      this.convertAnsiString = convertAnsiString;
      this.provideTypeConverterOf = (type) => {
        if (provideTypeConverterOf) {
          const converter2 = provideTypeConverterOf(type);
          if (converter2) {
            return converter2;
          }
        }
        const converter = typeConverters[type];
        if (converter) {
          return converter;
        }
        if (provideFallbackTypeConverterOf) {
          const converter2 = provideFallbackTypeConverterOf(type);
          if (converter2) {
            return converter2;
          }
        }
        return void 0;
      };
    }
    async resolveValueOf(key, type, value, heap) {
      const view = new DataView(value);
      async function resolveHeap(hnid) {
        return mixIntoOne2(await heap.getHeapBuffers(hnid));
      }
      const converter = this.provideTypeConverterOf(type);
      if (converter === void 0 || converter === null) {
        throw new Error(`property type 0x${type.toString(16)} is unknown. please define a typeConverter in PropertyValueResolverV1.ts`);
      }
      return await converter({
        view,
        heap,
        async getBytes(numBytes) {
          const { byteLength } = value;
          if (byteLength === 4 && byteLength < numBytes) {
            const hnid = view.getUint32(0, true);
            return await resolveHeap(hnid);
          } else if (byteLength !== 4 && numBytes <= byteLength) {
            return value.slice(0, numBytes);
          } else {
            throw new Error("dont know how to provide buffer");
          }
        },
        resolveHeap,
        convertAnsiStringImmediately: this.convertAnsiString
      });
    }
  };

  // node_modules/@hiraokahypertools/pst-extractor/dist/PSTFile.class.js
  var PSTFile = class _PSTFile {
    /**
     * Creates an instance of PSTFile.  File is opened in constructor.
     * @internal
     * @param {string} fileName
     */
    constructor(store, nodeMap, opts) {
      this._nodeMap = new NodeMap();
      const convertAnsiStringImmediately = opts && opts.convertAnsiStringImmediately || PSTUtil.createConvertAnsiStringImm(opts && opts.ansiEncoding || "latin1");
      this._nodeMap = nodeMap;
      this._store = store;
      this._resolver = new PropertyValueResolverV1(convertAnsiStringImmediately, opts?.provideTypeConverterOf, opts?.provideFallbackTypeConverterOf);
      this._convertAnsiStringImmediately = convertAnsiStringImmediately;
    }
    /**
     * Close the file.
     */
    async close() {
      await this._store.close();
    }
    /**
     * Get name to ID map item.
     * @param {number} key
     * @param {number} idx
     * @returns {number}
     */
    getNameToIdMapItem(key, idx) {
      return this._nodeMap.getId(key, idx);
    }
    /**
     * Get public string to id map item.
     * @param {string} key
     */
    getPublicStringToIdMapItem(key) {
      return this._nodeMap.getId(key);
    }
    /**
     * Get property name from id.
     * @param {number} propertyId
     * @param {boolean} bNamed
     * @returns {string}
     */
    getPropertyName(propertyId, bNamed) {
      return PSTUtil.propertyName.get(propertyId);
    }
    /**
     * Get name to id map key.
     * @param {number} propId
     * @returns {long}
     */
    getNameToIdMapKey(propId) {
      return this._nodeMap.getNumericName(propId);
    }
    /**
     * Get the message store of the PST file.  Note that this doesn't really
     * have much information, better to look under the root folder.
     * @returns {PSTMessageStore}
     */
    async getMessageStore() {
      const node = this._store.getOneNodeBy(_PSTFile.MESSAGE_STORE_DESCRIPTOR_IDENTIFIER);
      if (node === void 0) {
        throw new Error("MESSAGE_STORE_DESCRIPTOR not found");
      }
      const heap = await getHeapFrom(node.getSubNode());
      const pc = await getPropertyContext(heap, this._resolver);
      const propertyFinder = createPropertyFinder(await pc.list());
      return new PSTMessageStore(this.getRootProvider(), node, node.getSubNode(), propertyFinder);
    }
    async getFolderOf(node) {
      const heap = await getHeapFrom(node.getSubNode());
      const pc = await getPropertyContext(heap, this._resolver);
      const propertyFinder = createPropertyFinder(await pc.list());
      const output = new PSTFolder(this.getRootProvider(), node, node.getSubNode(), propertyFinder);
      return output;
    }
    async getItemOf(node, subNode) {
      return await PSTUtil.createAppropriatePSTMessageObject(this.getRootProvider(), node, subNode, this._resolver);
    }
    /**
     * Get the root folder for the PST file
     */
    async getRootFolder() {
      const node = this._store.getOneNodeBy(_PSTFile.ROOT_FOLDER_DESCRIPTOR_IDENTIFIER);
      if (node === void 0) {
        throw new Error("ROOT_FOLDER_DESCRIPTOR not found");
      }
      return await this.getFolderOf(node);
    }
    /**
     * Get the `Top of Outlook data file` of the PST file
     */
    async getTopOfOutlookDataFile() {
      const node = this._store.getOneNodeBy(32802);
      if (node === void 0) {
        throw new Error("Top of Outlook data file not found");
      }
      return await this.getFolderOf(node);
    }
    getRootProvider() {
      return {
        resolver: this._resolver,
        getNameToIdMapItem: this.getNameToIdMapItem.bind(this),
        getItemOf: this.getItemOf.bind(this),
        getFolderOf: this.getFolderOf.bind(this),
        getStringToIdMapItem: this.getPublicStringToIdMapItem.bind(this),
        convertAnsiStringImmediately: this._convertAnsiStringImmediately.bind(this)
      };
    }
    /**
     * Requests access to the user node of the internal PST structure.
     *
     * - `NID_MESSAGE_STORE` 33
     * - `NID_NAME_TO_ID_MAP` 97
     * - `ROOT_FOLDER_DESCRIPTOR_IDENTIFIER` 290 (unsafe)
     */
    async requestAccessToUserNode(nodeId) {
      const node = this._store.getOneNodeBy(nodeId);
      return node ? createPUNodeFrom(node) : void 0;
    }
    /**
     * Get the store support mask should be set to `PidTagStoreSupportMask`.
     */
    getStoreSupportMask() {
      return this._store.storeSupportMask;
    }
    /**
     * JSON stringify the object properties.
     * @returns {string}
     */
    toJSON() {
      return this;
    }
  };
  PSTFile.ENCRYPTION_TYPE_NONE = 0;
  PSTFile.ENCRYPTION_TYPE_COMPRESSIBLE = 1;
  PSTFile.MESSAGE_STORE_DESCRIPTOR_IDENTIFIER = 33;
  PSTFile.ROOT_FOLDER_DESCRIPTOR_IDENTIFIER = 290;
  PSTFile.PST_TYPE_ANSI = 14;
  PSTFile.PST_TYPE_ANSI_2 = 15;
  PSTFile.PST_TYPE_UNICODE = 23;
  PSTFile.PST_TYPE_2013_UNICODE = 36;
  PSTFile.PS_PUBLIC_STRINGS = 0;
  PSTFile.PS_INTERNET_HEADERS = 3;
  PSTFile.PSETID_Messaging = 7;
  PSTFile.PSETID_Note = 8;
  PSTFile.PSETID_PostRss = 9;
  PSTFile.PSETID_Task = 10;
  PSTFile.PSETID_UnifiedMessaging = 11;
  PSTFile.PS_MAPI = 12;
  PSTFile.PSETID_AirSync = 13;
  PSTFile.PSETID_Sharing = 14;

  // node_modules/@hiraokahypertools/pst-extractor/dist/openPstFile.js
  async function openPst(api, opts) {
    const lowPst = await openLowPst(api);
    const convertAnsiStringImmediately = opts && opts.convertAnsiStringImmediately || PSTUtil.createConvertAnsiStringImm(opts && opts.ansiEncoding || "latin1");
    const resolver = new PropertyValueResolverV1(convertAnsiStringImmediately, opts?.provideTypeConverterOf, opts?.provideFallbackTypeConverterOf);
    const nodeMap = await processNameToIDMap(await lowPst.getOneNodeByOrError(97), resolver);
    return new PSTFile(lowPst, nodeMap, opts);
  }

  // node_modules/@hiraokahypertools/pst-extractor/dist/Consts.js
  var Consts = class {
  };
  Consts.NO_ATTACHMENT = 0;
  Consts.ATTACH_BY_VALUE = 1;
  Consts.ATTACH_BY_REFERENCE = 2;
  Consts.ATTACH_BY_REF_RESOLVE = 3;
  Consts.ATTACH_BY_REF_ONLY = 4;
  Consts.ATTACH_EMBEDDED_MSG = 5;
  Consts.ATTACH_OLE = 6;
  Consts.MAPI_ORIG = 0;
  Consts.MAPI_TO = 1;
  Consts.MAPI_CC = 2;
  Consts.MAPI_BCC = 3;
  Consts.MAPI_P1 = 268435456;
  Consts.MAPI_SUBMITTED = 2147483648;
  return __toCommonJS(in_exports);
})();

return PST;
};
