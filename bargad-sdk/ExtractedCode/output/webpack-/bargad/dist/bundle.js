/*! For license information please see bundle.js.LICENSE.txt */
var t = {
    251: (t, e) => {
      (e.read = function (t, e, n, r, i) {
        var s,
          o,
          a = 8 * i - r - 1,
          c = (1 << a) - 1,
          u = c >> 1,
          l = -7,
          h = n ? i - 1 : 0,
          d = n ? -1 : 1,
          f = t[e + h];
        for (
          h += d, s = f & ((1 << -l) - 1), f >>= -l, l += a;
          l > 0;
          s = 256 * s + t[e + h], h += d, l -= 8
        );
        for (
          o = s & ((1 << -l) - 1), s >>= -l, l += r;
          l > 0;
          o = 256 * o + t[e + h], h += d, l -= 8
        );
        if (0 === s) s = 1 - u;
        else {
          if (s === c) return o ? NaN : (1 / 0) * (f ? -1 : 1);
          (o += Math.pow(2, r)), (s -= u);
        }
        return (f ? -1 : 1) * o * Math.pow(2, s - r);
      }),
        (e.write = function (t, e, n, r, i, s) {
          var o,
            a,
            c,
            u = 8 * s - i - 1,
            l = (1 << u) - 1,
            h = l >> 1,
            d = 23 === i ? Math.pow(2, -24) - Math.pow(2, -77) : 0,
            f = r ? 0 : s - 1,
            p = r ? 1 : -1,
            m = e < 0 || (0 === e && 1 / e < 0) ? 1 : 0;
          for (
            e = Math.abs(e),
              isNaN(e) || e === 1 / 0
                ? ((a = isNaN(e) ? 1 : 0), (o = l))
                : ((o = Math.floor(Math.log(e) / Math.LN2)),
                  e * (c = Math.pow(2, -o)) < 1 && (o--, (c *= 2)),
                  (e += o + h >= 1 ? d / c : d * Math.pow(2, 1 - h)) * c >= 2 &&
                    (o++, (c /= 2)),
                  o + h >= l
                    ? ((a = 0), (o = l))
                    : o + h >= 1
                      ? ((a = (e * c - 1) * Math.pow(2, i)), (o += h))
                      : ((a = e * Math.pow(2, h - 1) * Math.pow(2, i)),
                        (o = 0)));
            i >= 8;
            t[n + f] = 255 & a, f += p, a /= 256, i -= 8
          );
          for (
            o = (o << i) | a, u += i;
            u > 0;
            t[n + f] = 255 & o, f += p, o /= 256, u -= 8
          );
          t[n + f - p] |= 128 * m;
        });
    },
    287: (t, e, n) => {
      const r = n(526),
        i = n(251),
        s =
          "function" == typeof Symbol && "function" == typeof Symbol.for
            ? Symbol.for("nodejs.util.inspect.custom")
            : null;
      (e.hp = c), (e.IS = 50);
      const o = 2147483647;
      function a(t) {
        if (t > o)
          throw new RangeError(
            'The value "' + t + '" is invalid for option "size"',
          );
        const e = new Uint8Array(t);
        return Object.setPrototypeOf(e, c.prototype), e;
      }
      function c(t, e, n) {
        if ("number" == typeof t) {
          if ("string" == typeof e)
            throw new TypeError(
              'The "string" argument must be of type string. Received type number',
            );
          return h(t);
        }
        return u(t, e, n);
      }
      function u(t, e, n) {
        if ("string" == typeof t)
          return (function (t, e) {
            if (
              (("string" == typeof e && "" !== e) || (e = "utf8"),
              !c.isEncoding(e))
            )
              throw new TypeError("Unknown encoding: " + e);
            const n = 0 | m(t, e);
            let r = a(n);
            const i = r.write(t, e);
            return i !== n && (r = r.slice(0, i)), r;
          })(t, e);
        if (ArrayBuffer.isView(t))
          return (function (t) {
            if (X(t, Uint8Array)) {
              const e = new Uint8Array(t);
              return f(e.buffer, e.byteOffset, e.byteLength);
            }
            return d(t);
          })(t);
        if (null == t)
          throw new TypeError(
            "The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " +
              typeof t,
          );
        if (X(t, ArrayBuffer) || (t && X(t.buffer, ArrayBuffer)))
          return f(t, e, n);
        if (
          "undefined" != typeof SharedArrayBuffer &&
          (X(t, SharedArrayBuffer) || (t && X(t.buffer, SharedArrayBuffer)))
        )
          return f(t, e, n);
        if ("number" == typeof t)
          throw new TypeError(
            'The "value" argument must not be of type number. Received type number',
          );
        const r = t.valueOf && t.valueOf();
        if (null != r && r !== t) return c.from(r, e, n);
        const i = (function (t) {
          if (c.isBuffer(t)) {
            const e = 0 | p(t.length),
              n = a(e);
            return 0 === n.length || t.copy(n, 0, 0, e), n;
          }
          return void 0 !== t.length
            ? "number" != typeof t.length || Y(t.length)
              ? a(0)
              : d(t)
            : "Buffer" === t.type && Array.isArray(t.data)
              ? d(t.data)
              : void 0;
        })(t);
        if (i) return i;
        if (
          "undefined" != typeof Symbol &&
          null != Symbol.toPrimitive &&
          "function" == typeof t[Symbol.toPrimitive]
        )
          return c.from(t[Symbol.toPrimitive]("string"), e, n);
        throw new TypeError(
          "The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " +
            typeof t,
        );
      }
      function l(t) {
        if ("number" != typeof t)
          throw new TypeError('"size" argument must be of type number');
        if (t < 0)
          throw new RangeError(
            'The value "' + t + '" is invalid for option "size"',
          );
      }
      function h(t) {
        return l(t), a(t < 0 ? 0 : 0 | p(t));
      }
      function d(t) {
        const e = t.length < 0 ? 0 : 0 | p(t.length),
          n = a(e);
        for (let r = 0; r < e; r += 1) n[r] = 255 & t[r];
        return n;
      }
      function f(t, e, n) {
        if (e < 0 || t.byteLength < e)
          throw new RangeError('"offset" is outside of buffer bounds');
        if (t.byteLength < e + (n || 0))
          throw new RangeError('"length" is outside of buffer bounds');
        let r;
        return (
          (r =
            void 0 === e && void 0 === n
              ? new Uint8Array(t)
              : void 0 === n
                ? new Uint8Array(t, e)
                : new Uint8Array(t, e, n)),
          Object.setPrototypeOf(r, c.prototype),
          r
        );
      }
      function p(t) {
        if (t >= o)
          throw new RangeError(
            "Attempt to allocate Buffer larger than maximum size: 0x" +
              o.toString(16) +
              " bytes",
          );
        return 0 | t;
      }
      function m(t, e) {
        if (c.isBuffer(t)) return t.length;
        if (ArrayBuffer.isView(t) || X(t, ArrayBuffer)) return t.byteLength;
        if ("string" != typeof t)
          throw new TypeError(
            'The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type ' +
              typeof t,
          );
        const n = t.length,
          r = arguments.length > 2 && !0 === arguments[2];
        if (!r && 0 === n) return 0;
        let i = !1;
        for (;;)
          switch (e) {
            case "ascii":
            case "latin1":
            case "binary":
              return n;
            case "utf8":
            case "utf-8":
              return W(t).length;
            case "ucs2":
            case "ucs-2":
            case "utf16le":
            case "utf-16le":
              return 2 * n;
            case "hex":
              return n >>> 1;
            case "base64":
              return $(t).length;
            default:
              if (i) return r ? -1 : W(t).length;
              (e = ("" + e).toLowerCase()), (i = !0);
          }
      }
      function g(t, e, n) {
        let r = !1;
        if (((void 0 === e || e < 0) && (e = 0), e > this.length)) return "";
        if (((void 0 === n || n > this.length) && (n = this.length), n <= 0))
          return "";
        if ((n >>>= 0) <= (e >>>= 0)) return "";
        for (t || (t = "utf8"); ; )
          switch (t) {
            case "hex":
              return D(this, e, n);
            case "utf8":
            case "utf-8":
              return k(this, e, n);
            case "ascii":
              return A(this, e, n);
            case "latin1":
            case "binary":
              return N(this, e, n);
            case "base64":
              return _(this, e, n);
            case "ucs2":
            case "ucs-2":
            case "utf16le":
            case "utf-16le":
              return L(this, e, n);
            default:
              if (r) throw new TypeError("Unknown encoding: " + t);
              (t = (t + "").toLowerCase()), (r = !0);
          }
      }
      function y(t, e, n) {
        const r = t[e];
        (t[e] = t[n]), (t[n] = r);
      }
      function v(t, e, n, r, i) {
        if (0 === t.length) return -1;
        if (
          ("string" == typeof n
            ? ((r = n), (n = 0))
            : n > 2147483647
              ? (n = 2147483647)
              : n < -2147483648 && (n = -2147483648),
          Y((n = +n)) && (n = i ? 0 : t.length - 1),
          n < 0 && (n = t.length + n),
          n >= t.length)
        ) {
          if (i) return -1;
          n = t.length - 1;
        } else if (n < 0) {
          if (!i) return -1;
          n = 0;
        }
        if (("string" == typeof e && (e = c.from(e, r)), c.isBuffer(e)))
          return 0 === e.length ? -1 : w(t, e, n, r, i);
        if ("number" == typeof e)
          return (
            (e &= 255),
            "function" == typeof Uint8Array.prototype.indexOf
              ? i
                ? Uint8Array.prototype.indexOf.call(t, e, n)
                : Uint8Array.prototype.lastIndexOf.call(t, e, n)
              : w(t, [e], n, r, i)
          );
        throw new TypeError("val must be string, number or Buffer");
      }
      function w(t, e, n, r, i) {
        let s,
          o = 1,
          a = t.length,
          c = e.length;
        if (
          void 0 !== r &&
          ("ucs2" === (r = String(r).toLowerCase()) ||
            "ucs-2" === r ||
            "utf16le" === r ||
            "utf-16le" === r)
        ) {
          if (t.length < 2 || e.length < 2) return -1;
          (o = 2), (a /= 2), (c /= 2), (n /= 2);
        }
        function u(t, e) {
          return 1 === o ? t[e] : t.readUInt16BE(e * o);
        }
        if (i) {
          let r = -1;
          for (s = n; s < a; s++)
            if (u(t, s) === u(e, -1 === r ? 0 : s - r)) {
              if ((-1 === r && (r = s), s - r + 1 === c)) return r * o;
            } else -1 !== r && (s -= s - r), (r = -1);
        } else
          for (n + c > a && (n = a - c), s = n; s >= 0; s--) {
            let n = !0;
            for (let r = 0; r < c; r++)
              if (u(t, s + r) !== u(e, r)) {
                n = !1;
                break;
              }
            if (n) return s;
          }
        return -1;
      }
      function b(t, e, n, r) {
        n = Number(n) || 0;
        const i = t.length - n;
        r ? (r = Number(r)) > i && (r = i) : (r = i);
        const s = e.length;
        let o;
        for (r > s / 2 && (r = s / 2), o = 0; o < r; ++o) {
          const r = parseInt(e.substr(2 * o, 2), 16);
          if (Y(r)) return o;
          t[n + o] = r;
        }
        return o;
      }
      function E(t, e, n, r) {
        return K(W(e, t.length - n), t, n, r);
      }
      function I(t, e, n, r) {
        return K(
          (function (t) {
            const e = [];
            for (let n = 0; n < t.length; ++n) e.push(255 & t.charCodeAt(n));
            return e;
          })(e),
          t,
          n,
          r,
        );
      }
      function T(t, e, n, r) {
        return K($(e), t, n, r);
      }
      function S(t, e, n, r) {
        return K(
          (function (t, e) {
            let n, r, i;
            const s = [];
            for (let o = 0; o < t.length && !((e -= 2) < 0); ++o)
              (n = t.charCodeAt(o)),
                (r = n >> 8),
                (i = n % 256),
                s.push(i),
                s.push(r);
            return s;
          })(e, t.length - n),
          t,
          n,
          r,
        );
      }
      function _(t, e, n) {
        return 0 === e && n === t.length
          ? r.fromByteArray(t)
          : r.fromByteArray(t.slice(e, n));
      }
      function k(t, e, n) {
        n = Math.min(t.length, n);
        const r = [];
        let i = e;
        for (; i < n; ) {
          const e = t[i];
          let s = null,
            o = e > 239 ? 4 : e > 223 ? 3 : e > 191 ? 2 : 1;
          if (i + o <= n) {
            let n, r, a, c;
            switch (o) {
              case 1:
                e < 128 && (s = e);
                break;
              case 2:
                (n = t[i + 1]),
                  128 == (192 & n) &&
                    ((c = ((31 & e) << 6) | (63 & n)), c > 127 && (s = c));
                break;
              case 3:
                (n = t[i + 1]),
                  (r = t[i + 2]),
                  128 == (192 & n) &&
                    128 == (192 & r) &&
                    ((c = ((15 & e) << 12) | ((63 & n) << 6) | (63 & r)),
                    c > 2047 && (c < 55296 || c > 57343) && (s = c));
                break;
              case 4:
                (n = t[i + 1]),
                  (r = t[i + 2]),
                  (a = t[i + 3]),
                  128 == (192 & n) &&
                    128 == (192 & r) &&
                    128 == (192 & a) &&
                    ((c =
                      ((15 & e) << 18) |
                      ((63 & n) << 12) |
                      ((63 & r) << 6) |
                      (63 & a)),
                    c > 65535 && c < 1114112 && (s = c));
            }
          }
          null === s
            ? ((s = 65533), (o = 1))
            : s > 65535 &&
              ((s -= 65536),
              r.push(((s >>> 10) & 1023) | 55296),
              (s = 56320 | (1023 & s))),
            r.push(s),
            (i += o);
        }
        return (function (t) {
          const e = t.length;
          if (e <= C) return String.fromCharCode.apply(String, t);
          let n = "",
            r = 0;
          for (; r < e; )
            n += String.fromCharCode.apply(String, t.slice(r, (r += C)));
          return n;
        })(r);
      }
      (c.TYPED_ARRAY_SUPPORT = (function () {
        try {
          const t = new Uint8Array(1),
            e = {
              foo: function () {
                return 42;
              },
            };
          return (
            Object.setPrototypeOf(e, Uint8Array.prototype),
            Object.setPrototypeOf(t, e),
            42 === t.foo()
          );
        } catch (t) {
          return !1;
        }
      })()),
        c.TYPED_ARRAY_SUPPORT ||
          "undefined" == typeof console ||
          "function" != typeof console.error ||
          console.error(
            "This browser lacks typed array (Uint8Array) support which is required by `buffer` v5.x. Use `buffer` v4.x if you require old browser support.",
          ),
        Object.defineProperty(c.prototype, "parent", {
          enumerable: !0,
          get: function () {
            if (c.isBuffer(this)) return this.buffer;
          },
        }),
        Object.defineProperty(c.prototype, "offset", {
          enumerable: !0,
          get: function () {
            if (c.isBuffer(this)) return this.byteOffset;
          },
        }),
        (c.poolSize = 8192),
        (c.from = function (t, e, n) {
          return u(t, e, n);
        }),
        Object.setPrototypeOf(c.prototype, Uint8Array.prototype),
        Object.setPrototypeOf(c, Uint8Array),
        (c.alloc = function (t, e, n) {
          return (function (t, e, n) {
            return (
              l(t),
              t <= 0
                ? a(t)
                : void 0 !== e
                  ? "string" == typeof n
                    ? a(t).fill(e, n)
                    : a(t).fill(e)
                  : a(t)
            );
          })(t, e, n);
        }),
        (c.allocUnsafe = function (t) {
          return h(t);
        }),
        (c.allocUnsafeSlow = function (t) {
          return h(t);
        }),
        (c.isBuffer = function (t) {
          return null != t && !0 === t._isBuffer && t !== c.prototype;
        }),
        (c.compare = function (t, e) {
          if (
            (X(t, Uint8Array) && (t = c.from(t, t.offset, t.byteLength)),
            X(e, Uint8Array) && (e = c.from(e, e.offset, e.byteLength)),
            !c.isBuffer(t) || !c.isBuffer(e))
          )
            throw new TypeError(
              'The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array',
            );
          if (t === e) return 0;
          let n = t.length,
            r = e.length;
          for (let i = 0, s = Math.min(n, r); i < s; ++i)
            if (t[i] !== e[i]) {
              (n = t[i]), (r = e[i]);
              break;
            }
          return n < r ? -1 : r < n ? 1 : 0;
        }),
        (c.isEncoding = function (t) {
          switch (String(t).toLowerCase()) {
            case "hex":
            case "utf8":
            case "utf-8":
            case "ascii":
            case "latin1":
            case "binary":
            case "base64":
            case "ucs2":
            case "ucs-2":
            case "utf16le":
            case "utf-16le":
              return !0;
            default:
              return !1;
          }
        }),
        (c.concat = function (t, e) {
          if (!Array.isArray(t))
            throw new TypeError('"list" argument must be an Array of Buffers');
          if (0 === t.length) return c.alloc(0);
          let n;
          if (void 0 === e)
            for (e = 0, n = 0; n < t.length; ++n) e += t[n].length;
          const r = c.allocUnsafe(e);
          let i = 0;
          for (n = 0; n < t.length; ++n) {
            let e = t[n];
            if (X(e, Uint8Array))
              i + e.length > r.length
                ? (c.isBuffer(e) || (e = c.from(e)), e.copy(r, i))
                : Uint8Array.prototype.set.call(r, e, i);
            else {
              if (!c.isBuffer(e))
                throw new TypeError(
                  '"list" argument must be an Array of Buffers',
                );
              e.copy(r, i);
            }
            i += e.length;
          }
          return r;
        }),
        (c.byteLength = m),
        (c.prototype._isBuffer = !0),
        (c.prototype.swap16 = function () {
          const t = this.length;
          if (t % 2 != 0)
            throw new RangeError("Buffer size must be a multiple of 16-bits");
          for (let e = 0; e < t; e += 2) y(this, e, e + 1);
          return this;
        }),
        (c.prototype.swap32 = function () {
          const t = this.length;
          if (t % 4 != 0)
            throw new RangeError("Buffer size must be a multiple of 32-bits");
          for (let e = 0; e < t; e += 4)
            y(this, e, e + 3), y(this, e + 1, e + 2);
          return this;
        }),
        (c.prototype.swap64 = function () {
          const t = this.length;
          if (t % 8 != 0)
            throw new RangeError("Buffer size must be a multiple of 64-bits");
          for (let e = 0; e < t; e += 8)
            y(this, e, e + 7),
              y(this, e + 1, e + 6),
              y(this, e + 2, e + 5),
              y(this, e + 3, e + 4);
          return this;
        }),
        (c.prototype.toString = function () {
          const t = this.length;
          return 0 === t
            ? ""
            : 0 === arguments.length
              ? k(this, 0, t)
              : g.apply(this, arguments);
        }),
        (c.prototype.toLocaleString = c.prototype.toString),
        (c.prototype.equals = function (t) {
          if (!c.isBuffer(t)) throw new TypeError("Argument must be a Buffer");
          return this === t || 0 === c.compare(this, t);
        }),
        (c.prototype.inspect = function () {
          let t = "";
          const n = e.IS;
          return (
            (t = this.toString("hex", 0, n)
              .replace(/(.{2})/g, "$1 ")
              .trim()),
            this.length > n && (t += " ... "),
            "<Buffer " + t + ">"
          );
        }),
        s && (c.prototype[s] = c.prototype.inspect),
        (c.prototype.compare = function (t, e, n, r, i) {
          if (
            (X(t, Uint8Array) && (t = c.from(t, t.offset, t.byteLength)),
            !c.isBuffer(t))
          )
            throw new TypeError(
              'The "target" argument must be one of type Buffer or Uint8Array. Received type ' +
                typeof t,
            );
          if (
            (void 0 === e && (e = 0),
            void 0 === n && (n = t ? t.length : 0),
            void 0 === r && (r = 0),
            void 0 === i && (i = this.length),
            e < 0 || n > t.length || r < 0 || i > this.length)
          )
            throw new RangeError("out of range index");
          if (r >= i && e >= n) return 0;
          if (r >= i) return -1;
          if (e >= n) return 1;
          if (this === t) return 0;
          let s = (i >>>= 0) - (r >>>= 0),
            o = (n >>>= 0) - (e >>>= 0);
          const a = Math.min(s, o),
            u = this.slice(r, i),
            l = t.slice(e, n);
          for (let t = 0; t < a; ++t)
            if (u[t] !== l[t]) {
              (s = u[t]), (o = l[t]);
              break;
            }
          return s < o ? -1 : o < s ? 1 : 0;
        }),
        (c.prototype.includes = function (t, e, n) {
          return -1 !== this.indexOf(t, e, n);
        }),
        (c.prototype.indexOf = function (t, e, n) {
          return v(this, t, e, n, !0);
        }),
        (c.prototype.lastIndexOf = function (t, e, n) {
          return v(this, t, e, n, !1);
        }),
        (c.prototype.write = function (t, e, n, r) {
          if (void 0 === e) (r = "utf8"), (n = this.length), (e = 0);
          else if (void 0 === n && "string" == typeof e)
            (r = e), (n = this.length), (e = 0);
          else {
            if (!isFinite(e))
              throw new Error(
                "Buffer.write(string, encoding, offset[, length]) is no longer supported",
              );
            (e >>>= 0),
              isFinite(n)
                ? ((n >>>= 0), void 0 === r && (r = "utf8"))
                : ((r = n), (n = void 0));
          }
          const i = this.length - e;
          if (
            ((void 0 === n || n > i) && (n = i),
            (t.length > 0 && (n < 0 || e < 0)) || e > this.length)
          )
            throw new RangeError("Attempt to write outside buffer bounds");
          r || (r = "utf8");
          let s = !1;
          for (;;)
            switch (r) {
              case "hex":
                return b(this, t, e, n);
              case "utf8":
              case "utf-8":
                return E(this, t, e, n);
              case "ascii":
              case "latin1":
              case "binary":
                return I(this, t, e, n);
              case "base64":
                return T(this, t, e, n);
              case "ucs2":
              case "ucs-2":
              case "utf16le":
              case "utf-16le":
                return S(this, t, e, n);
              default:
                if (s) throw new TypeError("Unknown encoding: " + r);
                (r = ("" + r).toLowerCase()), (s = !0);
            }
        }),
        (c.prototype.toJSON = function () {
          return {
            type: "Buffer",
            data: Array.prototype.slice.call(this._arr || this, 0),
          };
        });
      const C = 4096;
      function A(t, e, n) {
        let r = "";
        n = Math.min(t.length, n);
        for (let i = e; i < n; ++i) r += String.fromCharCode(127 & t[i]);
        return r;
      }
      function N(t, e, n) {
        let r = "";
        n = Math.min(t.length, n);
        for (let i = e; i < n; ++i) r += String.fromCharCode(t[i]);
        return r;
      }
      function D(t, e, n) {
        const r = t.length;
        (!e || e < 0) && (e = 0), (!n || n < 0 || n > r) && (n = r);
        let i = "";
        for (let r = e; r < n; ++r) i += Z[t[r]];
        return i;
      }
      function L(t, e, n) {
        const r = t.slice(e, n);
        let i = "";
        for (let t = 0; t < r.length - 1; t += 2)
          i += String.fromCharCode(r[t] + 256 * r[t + 1]);
        return i;
      }
      function R(t, e, n) {
        if (t % 1 != 0 || t < 0) throw new RangeError("offset is not uint");
        if (t + e > n)
          throw new RangeError("Trying to access beyond buffer length");
      }
      function M(t, e, n, r, i, s) {
        if (!c.isBuffer(t))
          throw new TypeError('"buffer" argument must be a Buffer instance');
        if (e > i || e < s)
          throw new RangeError('"value" argument is out of bounds');
        if (n + r > t.length) throw new RangeError("Index out of range");
      }
      function x(t, e, n, r, i) {
        z(e, r, i, t, n, 7);
        let s = Number(e & BigInt(4294967295));
        (t[n++] = s),
          (s >>= 8),
          (t[n++] = s),
          (s >>= 8),
          (t[n++] = s),
          (s >>= 8),
          (t[n++] = s);
        let o = Number((e >> BigInt(32)) & BigInt(4294967295));
        return (
          (t[n++] = o),
          (o >>= 8),
          (t[n++] = o),
          (o >>= 8),
          (t[n++] = o),
          (o >>= 8),
          (t[n++] = o),
          n
        );
      }
      function O(t, e, n, r, i) {
        z(e, r, i, t, n, 7);
        let s = Number(e & BigInt(4294967295));
        (t[n + 7] = s),
          (s >>= 8),
          (t[n + 6] = s),
          (s >>= 8),
          (t[n + 5] = s),
          (s >>= 8),
          (t[n + 4] = s);
        let o = Number((e >> BigInt(32)) & BigInt(4294967295));
        return (
          (t[n + 3] = o),
          (o >>= 8),
          (t[n + 2] = o),
          (o >>= 8),
          (t[n + 1] = o),
          (o >>= 8),
          (t[n] = o),
          n + 8
        );
      }
      function P(t, e, n, r, i, s) {
        if (n + r > t.length) throw new RangeError("Index out of range");
        if (n < 0) throw new RangeError("Index out of range");
      }
      function V(t, e, n, r, s) {
        return (
          (e = +e),
          (n >>>= 0),
          s || P(t, 0, n, 4),
          i.write(t, e, n, r, 23, 4),
          n + 4
        );
      }
      function F(t, e, n, r, s) {
        return (
          (e = +e),
          (n >>>= 0),
          s || P(t, 0, n, 8),
          i.write(t, e, n, r, 52, 8),
          n + 8
        );
      }
      (c.prototype.slice = function (t, e) {
        const n = this.length;
        (t = ~~t) < 0 ? (t += n) < 0 && (t = 0) : t > n && (t = n),
          (e = void 0 === e ? n : ~~e) < 0
            ? (e += n) < 0 && (e = 0)
            : e > n && (e = n),
          e < t && (e = t);
        const r = this.subarray(t, e);
        return Object.setPrototypeOf(r, c.prototype), r;
      }),
        (c.prototype.readUintLE = c.prototype.readUIntLE =
          function (t, e, n) {
            (t >>>= 0), (e >>>= 0), n || R(t, e, this.length);
            let r = this[t],
              i = 1,
              s = 0;
            for (; ++s < e && (i *= 256); ) r += this[t + s] * i;
            return r;
          }),
        (c.prototype.readUintBE = c.prototype.readUIntBE =
          function (t, e, n) {
            (t >>>= 0), (e >>>= 0), n || R(t, e, this.length);
            let r = this[t + --e],
              i = 1;
            for (; e > 0 && (i *= 256); ) r += this[t + --e] * i;
            return r;
          }),
        (c.prototype.readUint8 = c.prototype.readUInt8 =
          function (t, e) {
            return (t >>>= 0), e || R(t, 1, this.length), this[t];
          }),
        (c.prototype.readUint16LE = c.prototype.readUInt16LE =
          function (t, e) {
            return (
              (t >>>= 0),
              e || R(t, 2, this.length),
              this[t] | (this[t + 1] << 8)
            );
          }),
        (c.prototype.readUint16BE = c.prototype.readUInt16BE =
          function (t, e) {
            return (
              (t >>>= 0),
              e || R(t, 2, this.length),
              (this[t] << 8) | this[t + 1]
            );
          }),
        (c.prototype.readUint32LE = c.prototype.readUInt32LE =
          function (t, e) {
            return (
              (t >>>= 0),
              e || R(t, 4, this.length),
              (this[t] | (this[t + 1] << 8) | (this[t + 2] << 16)) +
                16777216 * this[t + 3]
            );
          }),
        (c.prototype.readUint32BE = c.prototype.readUInt32BE =
          function (t, e) {
            return (
              (t >>>= 0),
              e || R(t, 4, this.length),
              16777216 * this[t] +
                ((this[t + 1] << 16) | (this[t + 2] << 8) | this[t + 3])
            );
          }),
        (c.prototype.readBigUInt64LE = Q(function (t) {
          G((t >>>= 0), "offset");
          const e = this[t],
            n = this[t + 7];
          (void 0 !== e && void 0 !== n) || q(t, this.length - 8);
          const r =
              e + 256 * this[++t] + 65536 * this[++t] + this[++t] * 2 ** 24,
            i = this[++t] + 256 * this[++t] + 65536 * this[++t] + n * 2 ** 24;
          return BigInt(r) + (BigInt(i) << BigInt(32));
        })),
        (c.prototype.readBigUInt64BE = Q(function (t) {
          G((t >>>= 0), "offset");
          const e = this[t],
            n = this[t + 7];
          (void 0 !== e && void 0 !== n) || q(t, this.length - 8);
          const r =
              e * 2 ** 24 + 65536 * this[++t] + 256 * this[++t] + this[++t],
            i = this[++t] * 2 ** 24 + 65536 * this[++t] + 256 * this[++t] + n;
          return (BigInt(r) << BigInt(32)) + BigInt(i);
        })),
        (c.prototype.readIntLE = function (t, e, n) {
          (t >>>= 0), (e >>>= 0), n || R(t, e, this.length);
          let r = this[t],
            i = 1,
            s = 0;
          for (; ++s < e && (i *= 256); ) r += this[t + s] * i;
          return (i *= 128), r >= i && (r -= Math.pow(2, 8 * e)), r;
        }),
        (c.prototype.readIntBE = function (t, e, n) {
          (t >>>= 0), (e >>>= 0), n || R(t, e, this.length);
          let r = e,
            i = 1,
            s = this[t + --r];
          for (; r > 0 && (i *= 256); ) s += this[t + --r] * i;
          return (i *= 128), s >= i && (s -= Math.pow(2, 8 * e)), s;
        }),
        (c.prototype.readInt8 = function (t, e) {
          return (
            (t >>>= 0),
            e || R(t, 1, this.length),
            128 & this[t] ? -1 * (255 - this[t] + 1) : this[t]
          );
        }),
        (c.prototype.readInt16LE = function (t, e) {
          (t >>>= 0), e || R(t, 2, this.length);
          const n = this[t] | (this[t + 1] << 8);
          return 32768 & n ? 4294901760 | n : n;
        }),
        (c.prototype.readInt16BE = function (t, e) {
          (t >>>= 0), e || R(t, 2, this.length);
          const n = this[t + 1] | (this[t] << 8);
          return 32768 & n ? 4294901760 | n : n;
        }),
        (c.prototype.readInt32LE = function (t, e) {
          return (
            (t >>>= 0),
            e || R(t, 4, this.length),
            this[t] |
              (this[t + 1] << 8) |
              (this[t + 2] << 16) |
              (this[t + 3] << 24)
          );
        }),
        (c.prototype.readInt32BE = function (t, e) {
          return (
            (t >>>= 0),
            e || R(t, 4, this.length),
            (this[t] << 24) |
              (this[t + 1] << 16) |
              (this[t + 2] << 8) |
              this[t + 3]
          );
        }),
        (c.prototype.readBigInt64LE = Q(function (t) {
          G((t >>>= 0), "offset");
          const e = this[t],
            n = this[t + 7];
          (void 0 !== e && void 0 !== n) || q(t, this.length - 8);
          const r =
            this[t + 4] + 256 * this[t + 5] + 65536 * this[t + 6] + (n << 24);
          return (
            (BigInt(r) << BigInt(32)) +
            BigInt(
              e + 256 * this[++t] + 65536 * this[++t] + this[++t] * 2 ** 24,
            )
          );
        })),
        (c.prototype.readBigInt64BE = Q(function (t) {
          G((t >>>= 0), "offset");
          const e = this[t],
            n = this[t + 7];
          (void 0 !== e && void 0 !== n) || q(t, this.length - 8);
          const r = (e << 24) + 65536 * this[++t] + 256 * this[++t] + this[++t];
          return (
            (BigInt(r) << BigInt(32)) +
            BigInt(
              this[++t] * 2 ** 24 + 65536 * this[++t] + 256 * this[++t] + n,
            )
          );
        })),
        (c.prototype.readFloatLE = function (t, e) {
          return (
            (t >>>= 0), e || R(t, 4, this.length), i.read(this, t, !0, 23, 4)
          );
        }),
        (c.prototype.readFloatBE = function (t, e) {
          return (
            (t >>>= 0), e || R(t, 4, this.length), i.read(this, t, !1, 23, 4)
          );
        }),
        (c.prototype.readDoubleLE = function (t, e) {
          return (
            (t >>>= 0), e || R(t, 8, this.length), i.read(this, t, !0, 52, 8)
          );
        }),
        (c.prototype.readDoubleBE = function (t, e) {
          return (
            (t >>>= 0), e || R(t, 8, this.length), i.read(this, t, !1, 52, 8)
          );
        }),
        (c.prototype.writeUintLE = c.prototype.writeUIntLE =
          function (t, e, n, r) {
            (t = +t),
              (e >>>= 0),
              (n >>>= 0),
              r || M(this, t, e, n, Math.pow(2, 8 * n) - 1, 0);
            let i = 1,
              s = 0;
            for (this[e] = 255 & t; ++s < n && (i *= 256); )
              this[e + s] = (t / i) & 255;
            return e + n;
          }),
        (c.prototype.writeUintBE = c.prototype.writeUIntBE =
          function (t, e, n, r) {
            (t = +t),
              (e >>>= 0),
              (n >>>= 0),
              r || M(this, t, e, n, Math.pow(2, 8 * n) - 1, 0);
            let i = n - 1,
              s = 1;
            for (this[e + i] = 255 & t; --i >= 0 && (s *= 256); )
              this[e + i] = (t / s) & 255;
            return e + n;
          }),
        (c.prototype.writeUint8 = c.prototype.writeUInt8 =
          function (t, e, n) {
            return (
              (t = +t),
              (e >>>= 0),
              n || M(this, t, e, 1, 255, 0),
              (this[e] = 255 & t),
              e + 1
            );
          }),
        (c.prototype.writeUint16LE = c.prototype.writeUInt16LE =
          function (t, e, n) {
            return (
              (t = +t),
              (e >>>= 0),
              n || M(this, t, e, 2, 65535, 0),
              (this[e] = 255 & t),
              (this[e + 1] = t >>> 8),
              e + 2
            );
          }),
        (c.prototype.writeUint16BE = c.prototype.writeUInt16BE =
          function (t, e, n) {
            return (
              (t = +t),
              (e >>>= 0),
              n || M(this, t, e, 2, 65535, 0),
              (this[e] = t >>> 8),
              (this[e + 1] = 255 & t),
              e + 2
            );
          }),
        (c.prototype.writeUint32LE = c.prototype.writeUInt32LE =
          function (t, e, n) {
            return (
              (t = +t),
              (e >>>= 0),
              n || M(this, t, e, 4, 4294967295, 0),
              (this[e + 3] = t >>> 24),
              (this[e + 2] = t >>> 16),
              (this[e + 1] = t >>> 8),
              (this[e] = 255 & t),
              e + 4
            );
          }),
        (c.prototype.writeUint32BE = c.prototype.writeUInt32BE =
          function (t, e, n) {
            return (
              (t = +t),
              (e >>>= 0),
              n || M(this, t, e, 4, 4294967295, 0),
              (this[e] = t >>> 24),
              (this[e + 1] = t >>> 16),
              (this[e + 2] = t >>> 8),
              (this[e + 3] = 255 & t),
              e + 4
            );
          }),
        (c.prototype.writeBigUInt64LE = Q(function (t, e = 0) {
          return x(this, t, e, BigInt(0), BigInt("0xffffffffffffffff"));
        })),
        (c.prototype.writeBigUInt64BE = Q(function (t, e = 0) {
          return O(this, t, e, BigInt(0), BigInt("0xffffffffffffffff"));
        })),
        (c.prototype.writeIntLE = function (t, e, n, r) {
          if (((t = +t), (e >>>= 0), !r)) {
            const r = Math.pow(2, 8 * n - 1);
            M(this, t, e, n, r - 1, -r);
          }
          let i = 0,
            s = 1,
            o = 0;
          for (this[e] = 255 & t; ++i < n && (s *= 256); )
            t < 0 && 0 === o && 0 !== this[e + i - 1] && (o = 1),
              (this[e + i] = (((t / s) | 0) - o) & 255);
          return e + n;
        }),
        (c.prototype.writeIntBE = function (t, e, n, r) {
          if (((t = +t), (e >>>= 0), !r)) {
            const r = Math.pow(2, 8 * n - 1);
            M(this, t, e, n, r - 1, -r);
          }
          let i = n - 1,
            s = 1,
            o = 0;
          for (this[e + i] = 255 & t; --i >= 0 && (s *= 256); )
            t < 0 && 0 === o && 0 !== this[e + i + 1] && (o = 1),
              (this[e + i] = (((t / s) | 0) - o) & 255);
          return e + n;
        }),
        (c.prototype.writeInt8 = function (t, e, n) {
          return (
            (t = +t),
            (e >>>= 0),
            n || M(this, t, e, 1, 127, -128),
            t < 0 && (t = 255 + t + 1),
            (this[e] = 255 & t),
            e + 1
          );
        }),
        (c.prototype.writeInt16LE = function (t, e, n) {
          return (
            (t = +t),
            (e >>>= 0),
            n || M(this, t, e, 2, 32767, -32768),
            (this[e] = 255 & t),
            (this[e + 1] = t >>> 8),
            e + 2
          );
        }),
        (c.prototype.writeInt16BE = function (t, e, n) {
          return (
            (t = +t),
            (e >>>= 0),
            n || M(this, t, e, 2, 32767, -32768),
            (this[e] = t >>> 8),
            (this[e + 1] = 255 & t),
            e + 2
          );
        }),
        (c.prototype.writeInt32LE = function (t, e, n) {
          return (
            (t = +t),
            (e >>>= 0),
            n || M(this, t, e, 4, 2147483647, -2147483648),
            (this[e] = 255 & t),
            (this[e + 1] = t >>> 8),
            (this[e + 2] = t >>> 16),
            (this[e + 3] = t >>> 24),
            e + 4
          );
        }),
        (c.prototype.writeInt32BE = function (t, e, n) {
          return (
            (t = +t),
            (e >>>= 0),
            n || M(this, t, e, 4, 2147483647, -2147483648),
            t < 0 && (t = 4294967295 + t + 1),
            (this[e] = t >>> 24),
            (this[e + 1] = t >>> 16),
            (this[e + 2] = t >>> 8),
            (this[e + 3] = 255 & t),
            e + 4
          );
        }),
        (c.prototype.writeBigInt64LE = Q(function (t, e = 0) {
          return x(
            this,
            t,
            e,
            -BigInt("0x8000000000000000"),
            BigInt("0x7fffffffffffffff"),
          );
        })),
        (c.prototype.writeBigInt64BE = Q(function (t, e = 0) {
          return O(
            this,
            t,
            e,
            -BigInt("0x8000000000000000"),
            BigInt("0x7fffffffffffffff"),
          );
        })),
        (c.prototype.writeFloatLE = function (t, e, n) {
          return V(this, t, e, !0, n);
        }),
        (c.prototype.writeFloatBE = function (t, e, n) {
          return V(this, t, e, !1, n);
        }),
        (c.prototype.writeDoubleLE = function (t, e, n) {
          return F(this, t, e, !0, n);
        }),
        (c.prototype.writeDoubleBE = function (t, e, n) {
          return F(this, t, e, !1, n);
        }),
        (c.prototype.copy = function (t, e, n, r) {
          if (!c.isBuffer(t))
            throw new TypeError("argument should be a Buffer");
          if (
            (n || (n = 0),
            r || 0 === r || (r = this.length),
            e >= t.length && (e = t.length),
            e || (e = 0),
            r > 0 && r < n && (r = n),
            r === n)
          )
            return 0;
          if (0 === t.length || 0 === this.length) return 0;
          if (e < 0) throw new RangeError("targetStart out of bounds");
          if (n < 0 || n >= this.length)
            throw new RangeError("Index out of range");
          if (r < 0) throw new RangeError("sourceEnd out of bounds");
          r > this.length && (r = this.length),
            t.length - e < r - n && (r = t.length - e + n);
          const i = r - n;
          return (
            this === t && "function" == typeof Uint8Array.prototype.copyWithin
              ? this.copyWithin(e, n, r)
              : Uint8Array.prototype.set.call(t, this.subarray(n, r), e),
            i
          );
        }),
        (c.prototype.fill = function (t, e, n, r) {
          if ("string" == typeof t) {
            if (
              ("string" == typeof e
                ? ((r = e), (e = 0), (n = this.length))
                : "string" == typeof n && ((r = n), (n = this.length)),
              void 0 !== r && "string" != typeof r)
            )
              throw new TypeError("encoding must be a string");
            if ("string" == typeof r && !c.isEncoding(r))
              throw new TypeError("Unknown encoding: " + r);
            if (1 === t.length) {
              const e = t.charCodeAt(0);
              (("utf8" === r && e < 128) || "latin1" === r) && (t = e);
            }
          } else
            "number" == typeof t
              ? (t &= 255)
              : "boolean" == typeof t && (t = Number(t));
          if (e < 0 || this.length < e || this.length < n)
            throw new RangeError("Out of range index");
          if (n <= e) return this;
          let i;
          if (
            ((e >>>= 0),
            (n = void 0 === n ? this.length : n >>> 0),
            t || (t = 0),
            "number" == typeof t)
          )
            for (i = e; i < n; ++i) this[i] = t;
          else {
            const s = c.isBuffer(t) ? t : c.from(t, r),
              o = s.length;
            if (0 === o)
              throw new TypeError(
                'The value "' + t + '" is invalid for argument "value"',
              );
            for (i = 0; i < n - e; ++i) this[i + e] = s[i % o];
          }
          return this;
        });
      const U = {};
      function B(t, e, n) {
        U[t] = class extends n {
          constructor() {
            super(),
              Object.defineProperty(this, "message", {
                value: e.apply(this, arguments),
                writable: !0,
                configurable: !0,
              }),
              (this.name = `${this.name} [${t}]`),
              this.stack,
              delete this.name;
          }
          get code() {
            return t;
          }
          set code(t) {
            Object.defineProperty(this, "code", {
              configurable: !0,
              enumerable: !0,
              value: t,
              writable: !0,
            });
          }
          toString() {
            return `${this.name} [${t}]: ${this.message}`;
          }
        };
      }
      function j(t) {
        let e = "",
          n = t.length;
        const r = "-" === t[0] ? 1 : 0;
        for (; n >= r + 4; n -= 3) e = `_${t.slice(n - 3, n)}${e}`;
        return `${t.slice(0, n)}${e}`;
      }
      function z(t, e, n, r, i, s) {
        if (t > n || t < e) {
          const r = "bigint" == typeof e ? "n" : "";
          let i;
          throw (
            ((i =
              s > 3
                ? 0 === e || e === BigInt(0)
                  ? `>= 0${r} and < 2${r} ** ${8 * (s + 1)}${r}`
                  : `>= -(2${r} ** ${8 * (s + 1) - 1}${r}) and < 2 ** ${8 * (s + 1) - 1}${r}`
                : `>= ${e}${r} and <= ${n}${r}`),
            new U.ERR_OUT_OF_RANGE("value", i, t))
          );
        }
        !(function (t, e, n) {
          G(e, "offset"),
            (void 0 !== t[e] && void 0 !== t[e + n]) ||
              q(e, t.length - (n + 1));
        })(r, i, s);
      }
      function G(t, e) {
        if ("number" != typeof t)
          throw new U.ERR_INVALID_ARG_TYPE(e, "number", t);
      }
      function q(t, e, n) {
        if (Math.floor(t) !== t)
          throw (
            (G(t, n), new U.ERR_OUT_OF_RANGE(n || "offset", "an integer", t))
          );
        if (e < 0) throw new U.ERR_BUFFER_OUT_OF_BOUNDS();
        throw new U.ERR_OUT_OF_RANGE(
          n || "offset",
          `>= ${n ? 1 : 0} and <= ${e}`,
          t,
        );
      }
      B(
        "ERR_BUFFER_OUT_OF_BOUNDS",
        function (t) {
          return t
            ? `${t} is outside of buffer bounds`
            : "Attempt to access memory outside buffer bounds";
        },
        RangeError,
      ),
        B(
          "ERR_INVALID_ARG_TYPE",
          function (t, e) {
            return `The "${t}" argument must be of type number. Received type ${typeof e}`;
          },
          TypeError,
        ),
        B(
          "ERR_OUT_OF_RANGE",
          function (t, e, n) {
            let r = `The value of "${t}" is out of range.`,
              i = n;
            return (
              Number.isInteger(n) && Math.abs(n) > 2 ** 32
                ? (i = j(String(n)))
                : "bigint" == typeof n &&
                  ((i = String(n)),
                  (n > BigInt(2) ** BigInt(32) ||
                    n < -(BigInt(2) ** BigInt(32))) &&
                    (i = j(i)),
                  (i += "n")),
              (r += ` It must be ${e}. Received ${i}`),
              r
            );
          },
          RangeError,
        );
      const H = /[^+/0-9A-Za-z-_]/g;
      function W(t, e) {
        let n;
        e = e || 1 / 0;
        const r = t.length;
        let i = null;
        const s = [];
        for (let o = 0; o < r; ++o) {
          if (((n = t.charCodeAt(o)), n > 55295 && n < 57344)) {
            if (!i) {
              if (n > 56319) {
                (e -= 3) > -1 && s.push(239, 191, 189);
                continue;
              }
              if (o + 1 === r) {
                (e -= 3) > -1 && s.push(239, 191, 189);
                continue;
              }
              i = n;
              continue;
            }
            if (n < 56320) {
              (e -= 3) > -1 && s.push(239, 191, 189), (i = n);
              continue;
            }
            n = 65536 + (((i - 55296) << 10) | (n - 56320));
          } else i && (e -= 3) > -1 && s.push(239, 191, 189);
          if (((i = null), n < 128)) {
            if ((e -= 1) < 0) break;
            s.push(n);
          } else if (n < 2048) {
            if ((e -= 2) < 0) break;
            s.push((n >> 6) | 192, (63 & n) | 128);
          } else if (n < 65536) {
            if ((e -= 3) < 0) break;
            s.push((n >> 12) | 224, ((n >> 6) & 63) | 128, (63 & n) | 128);
          } else {
            if (!(n < 1114112)) throw new Error("Invalid code point");
            if ((e -= 4) < 0) break;
            s.push(
              (n >> 18) | 240,
              ((n >> 12) & 63) | 128,
              ((n >> 6) & 63) | 128,
              (63 & n) | 128,
            );
          }
        }
        return s;
      }
      function $(t) {
        return r.toByteArray(
          (function (t) {
            if ((t = (t = t.split("=")[0]).trim().replace(H, "")).length < 2)
              return "";
            for (; t.length % 4 != 0; ) t += "=";
            return t;
          })(t),
        );
      }
      function K(t, e, n, r) {
        let i;
        for (i = 0; i < r && !(i + n >= e.length || i >= t.length); ++i)
          e[i + n] = t[i];
        return i;
      }
      function X(t, e) {
        return (
          t instanceof e ||
          (null != t &&
            null != t.constructor &&
            null != t.constructor.name &&
            t.constructor.name === e.name)
        );
      }
      function Y(t) {
        return t != t;
      }
      const Z = (function () {
        const t = "0123456789abcdef",
          e = new Array(256);
        for (let n = 0; n < 16; ++n) {
          const r = 16 * n;
          for (let i = 0; i < 16; ++i) e[r + i] = t[n] + t[i];
        }
        return e;
      })();
      function Q(t) {
        return "undefined" == typeof BigInt ? J : t;
      }
      function J() {
        throw new Error("BigInt not supported");
      }
    },
    526: (t, e) => {
      (e.byteLength = function (t) {
        var e = a(t),
          n = e[0],
          r = e[1];
        return (3 * (n + r)) / 4 - r;
      }),
        (e.toByteArray = function (t) {
          var e,
            n,
            s = a(t),
            o = s[0],
            c = s[1],
            u = new i(
              (function (t, e, n) {
                return (3 * (e + n)) / 4 - n;
              })(0, o, c),
            ),
            l = 0,
            h = c > 0 ? o - 4 : o;
          for (n = 0; n < h; n += 4)
            (e =
              (r[t.charCodeAt(n)] << 18) |
              (r[t.charCodeAt(n + 1)] << 12) |
              (r[t.charCodeAt(n + 2)] << 6) |
              r[t.charCodeAt(n + 3)]),
              (u[l++] = (e >> 16) & 255),
              (u[l++] = (e >> 8) & 255),
              (u[l++] = 255 & e);
          return (
            2 === c &&
              ((e = (r[t.charCodeAt(n)] << 2) | (r[t.charCodeAt(n + 1)] >> 4)),
              (u[l++] = 255 & e)),
            1 === c &&
              ((e =
                (r[t.charCodeAt(n)] << 10) |
                (r[t.charCodeAt(n + 1)] << 4) |
                (r[t.charCodeAt(n + 2)] >> 2)),
              (u[l++] = (e >> 8) & 255),
              (u[l++] = 255 & e)),
            u
          );
        }),
        (e.fromByteArray = function (t) {
          for (
            var e, r = t.length, i = r % 3, s = [], o = 16383, a = 0, u = r - i;
            a < u;
            a += o
          )
            s.push(c(t, a, a + o > u ? u : a + o));
          return (
            1 === i
              ? ((e = t[r - 1]), s.push(n[e >> 2] + n[(e << 4) & 63] + "=="))
              : 2 === i &&
                ((e = (t[r - 2] << 8) + t[r - 1]),
                s.push(n[e >> 10] + n[(e >> 4) & 63] + n[(e << 2) & 63] + "=")),
            s.join("")
          );
        });
      for (
        var n = [],
          r = [],
          i = "undefined" != typeof Uint8Array ? Uint8Array : Array,
          s =
            "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",
          o = 0;
        o < 64;
        ++o
      )
        (n[o] = s[o]), (r[s.charCodeAt(o)] = o);
      function a(t) {
        var e = t.length;
        if (e % 4 > 0)
          throw new Error("Invalid string. Length must be a multiple of 4");
        var n = t.indexOf("=");
        return -1 === n && (n = e), [n, n === e ? 0 : 4 - (n % 4)];
      }
      function c(t, e, r) {
        for (var i, s, o = [], a = e; a < r; a += 3)
          (i =
            ((t[a] << 16) & 16711680) +
            ((t[a + 1] << 8) & 65280) +
            (255 & t[a + 2])),
            o.push(
              n[((s = i) >> 18) & 63] +
                n[(s >> 12) & 63] +
                n[(s >> 6) & 63] +
                n[63 & s],
            );
        return o.join("");
      }
      (r["-".charCodeAt(0)] = 62), (r["_".charCodeAt(0)] = 63);
    },
    606: (t) => {
      var e,
        n,
        r = (t.exports = {});
      function i() {
        throw new Error("setTimeout has not been defined");
      }
      function s() {
        throw new Error("clearTimeout has not been defined");
      }
      function o(t) {
        if (e === setTimeout) return setTimeout(t, 0);
        if ((e === i || !e) && setTimeout)
          return (e = setTimeout), setTimeout(t, 0);
        try {
          return e(t, 0);
        } catch (n) {
          try {
            return e.call(null, t, 0);
          } catch (n) {
            return e.call(this, t, 0);
          }
        }
      }
      !(function () {
        try {
          e = "function" == typeof setTimeout ? setTimeout : i;
        } catch (t) {
          e = i;
        }
        try {
          n = "function" == typeof clearTimeout ? clearTimeout : s;
        } catch (t) {
          n = s;
        }
      })();
      var a,
        c = [],
        u = !1,
        l = -1;
      function h() {
        u &&
          a &&
          ((u = !1), a.length ? (c = a.concat(c)) : (l = -1), c.length && d());
      }
      function d() {
        if (!u) {
          var t = o(h);
          u = !0;
          for (var e = c.length; e; ) {
            for (a = c, c = []; ++l < e; ) a && a[l].run();
            (l = -1), (e = c.length);
          }
          (a = null),
            (u = !1),
            (function (t) {
              if (n === clearTimeout) return clearTimeout(t);
              if ((n === s || !n) && clearTimeout)
                return (n = clearTimeout), clearTimeout(t);
              try {
                return n(t);
              } catch (e) {
                try {
                  return n.call(null, t);
                } catch (e) {
                  return n.call(this, t);
                }
              }
            })(t);
        }
      }
      function f(t, e) {
        (this.fun = t), (this.array = e);
      }
      function p() {}
      (r.nextTick = function (t) {
        var e = new Array(arguments.length - 1);
        if (arguments.length > 1)
          for (var n = 1; n < arguments.length; n++) e[n - 1] = arguments[n];
        c.push(new f(t, e)), 1 !== c.length || u || o(d);
      }),
        (f.prototype.run = function () {
          this.fun.apply(null, this.array);
        }),
        (r.title = "browser"),
        (r.browser = !0),
        (r.env = {}),
        (r.argv = []),
        (r.version = ""),
        (r.versions = {}),
        (r.on = p),
        (r.addListener = p),
        (r.once = p),
        (r.off = p),
        (r.removeListener = p),
        (r.removeAllListeners = p),
        (r.emit = p),
        (r.prependListener = p),
        (r.prependOnceListener = p),
        (r.listeners = function (t) {
          return [];
        }),
        (r.binding = function (t) {
          throw new Error("process.binding is not supported");
        }),
        (r.cwd = function () {
          return "/";
        }),
        (r.chdir = function (t) {
          throw new Error("process.chdir is not supported");
        }),
        (r.umask = function () {
          return 0;
        });
    },
  },
  e = {};
function n(r) {
  var i = e[r];
  if (void 0 !== i) return i.exports;
  var s = (e[r] = { exports: {} });
  return t[r](s, s.exports, n), s.exports;
}
(n.d = (t, e) => {
  for (var r in e)
    n.o(e, r) &&
      !n.o(t, r) &&
      Object.defineProperty(t, r, { enumerable: !0, get: e[r] });
}),
  (n.g = (function () {
    if ("object" == typeof globalThis) return globalThis;
    try {
      return this || new Function("return this")();
    } catch (t) {
      if ("object" == typeof window) return window;
    }
  })()),
  (n.o = (t, e) => Object.prototype.hasOwnProperty.call(t, e)),
  (n.r = (t) => {
    "undefined" != typeof Symbol &&
      Symbol.toStringTag &&
      Object.defineProperty(t, Symbol.toStringTag, { value: "Module" }),
      Object.defineProperty(t, "__esModule", { value: !0 });
  });
var r = {};
n.r(r),
  n.d(r, {
    addDataToEvents: () => vh,
    addTimeData: () => bh,
    customClipboardEvents: () => _h,
    listAllElements: () => Mh,
    trackAllHTMLEvents: () => Sh,
    trackAudio: () => Oh,
    trackBotRiskAnalysis: () => wh,
    trackBrowserLanguages: () => Yh,
    trackBrowserPlugins: () => fd,
    trackCanvas: () => Vh,
    trackCookiesEnabled: () => Fh,
    trackDeviceMemory: () => Uh,
    trackDisplaySettings: () => Bh,
    trackDoNotTrack: () => kh,
    trackDynamicScripts: () => jh,
    trackFonts: () => zh,
    trackFormTime: () => qh,
    trackGraphicCard: () => Hh,
    trackGyroEvents: () => Cd,
    trackIP: () => Wh,
    trackKeyEvents: () => Rh,
    trackLinearAcceleration: () => kd,
    trackLocalStorageChanges: () => Zh,
    trackLocation: () => Jh,
    trackLongPressEvents: () => ed,
    trackMediaDevices: () => nd,
    trackMouseEvents: () => xh,
    trackNetInfo: () => rd,
    trackNumberOfCores: () => id,
    trackOS: () => od,
    trackOTPAttempts: () => ld,
    trackOrientation: () => sd,
    trackPermissionsEnabled: () => hd,
    trackPinchZoom: () => dd,
    trackPrintDialog: () => pd,
    trackPrivateBrowsing: () => gd,
    trackSessionStorageChanges: () => Qh,
    trackSpecialKeyEvents: () => vd,
    trackTabEvents: () => wd,
    trackTimeOnAllPages: () => bd,
    trackTimezone: () => Td,
    trackTouchEvents: () => Id,
    trackUserAgent: () => Sd,
    trackWindowEvents: () => _d,
  });
var i = function () {
  return (
    (i =
      Object.assign ||
      function (t) {
        for (var e, n = 1, r = arguments.length; n < r; n++)
          for (var i in (e = arguments[n]))
            Object.prototype.hasOwnProperty.call(e, i) && (t[i] = e[i]);
        return t;
      }),
    i.apply(this, arguments)
  );
};
function s(t, e, n, r) {
  return new (n || (n = Promise))(function (i, s) {
    function o(t) {
      try {
        c(r.next(t));
      } catch (t) {
        s(t);
      }
    }
    function a(t) {
      try {
        c(r.throw(t));
      } catch (t) {
        s(t);
      }
    }
    function c(t) {
      var e;
      t.done
        ? i(t.value)
        : ((e = t.value),
          e instanceof n
            ? e
            : new n(function (t) {
                t(e);
              })).then(o, a);
    }
    c((r = r.apply(t, e || [])).next());
  });
}
function o(t, e) {
  var n,
    r,
    i,
    s = {
      label: 0,
      sent: function () {
        if (1 & i[0]) throw i[1];
        return i[1];
      },
      trys: [],
      ops: [],
    },
    o = Object.create(
      ("function" == typeof Iterator ? Iterator : Object).prototype,
    );
  return (
    (o.next = a(0)),
    (o.throw = a(1)),
    (o.return = a(2)),
    "function" == typeof Symbol &&
      (o[Symbol.iterator] = function () {
        return this;
      }),
    o
  );
  function a(a) {
    return function (c) {
      return (function (a) {
        if (n) throw new TypeError("Generator is already executing.");
        for (; o && ((o = 0), a[0] && (s = 0)), s; )
          try {
            if (
              ((n = 1),
              r &&
                (i =
                  2 & a[0]
                    ? r.return
                    : a[0]
                      ? r.throw || ((i = r.return) && i.call(r), 0)
                      : r.next) &&
                !(i = i.call(r, a[1])).done)
            )
              return i;
            switch (((r = 0), i && (a = [2 & a[0], i.value]), a[0])) {
              case 0:
              case 1:
                i = a;
                break;
              case 4:
                return s.label++, { value: a[1], done: !1 };
              case 5:
                s.label++, (r = a[1]), (a = [0]);
                continue;
              case 7:
                (a = s.ops.pop()), s.trys.pop();
                continue;
              default:
                if (
                  !(
                    (i = (i = s.trys).length > 0 && i[i.length - 1]) ||
                    (6 !== a[0] && 2 !== a[0])
                  )
                ) {
                  s = 0;
                  continue;
                }
                if (3 === a[0] && (!i || (a[1] > i[0] && a[1] < i[3]))) {
                  s.label = a[1];
                  break;
                }
                if (6 === a[0] && s.label < i[1]) {
                  (s.label = i[1]), (i = a);
                  break;
                }
                if (i && s.label < i[2]) {
                  (s.label = i[2]), s.ops.push(a);
                  break;
                }
                i[2] && s.ops.pop(), s.trys.pop();
                continue;
            }
            a = e.call(t, s);
          } catch (t) {
            (a = [6, t]), (r = 0);
          } finally {
            n = i = 0;
          }
        if (5 & a[0]) throw a[1];
        return { value: a[0] ? a[1] : void 0, done: !0 };
      })([a, c]);
    };
  }
}
function a(t, e, n) {
  if (n || 2 === arguments.length)
    for (var r, i = 0, s = e.length; i < s; i++)
      (!r && i in e) ||
        (r || (r = Array.prototype.slice.call(e, 0, i)), (r[i] = e[i]));
  return t.concat(r || Array.prototype.slice.call(e));
}
Object.create,
  Object.create,
  "function" == typeof SuppressedError && SuppressedError;
var c = "4.6.2";
function u(t, e) {
  return new Promise(function (n) {
    return setTimeout(n, t, e);
  });
}
function l(t) {
  return !!t && "function" == typeof t.then;
}
function h(t, e) {
  try {
    var n = t();
    l(n)
      ? n.then(
          function (t) {
            return e(!0, t);
          },
          function (t) {
            return e(!1, t);
          },
        )
      : e(!0, n);
  } catch (t) {
    e(!1, t);
  }
}
function d(t, e, n) {
  return (
    void 0 === n && (n = 16),
    s(this, void 0, void 0, function () {
      var r, i, s, a;
      return o(this, function (o) {
        switch (o.label) {
          case 0:
            (r = Array(t.length)), (i = Date.now()), (s = 0), (o.label = 1);
          case 1:
            return s < t.length
              ? ((r[s] = e(t[s], s)),
                (a = Date.now()) >= i + n
                  ? ((i = a),
                    [
                      4,
                      new Promise(function (t) {
                        var e = new MessageChannel();
                        (e.port1.onmessage = function () {
                          return t();
                        }),
                          e.port2.postMessage(null);
                      }),
                    ])
                  : [3, 3])
              : [3, 4];
          case 2:
            o.sent(), (o.label = 3);
          case 3:
            return ++s, [3, 1];
          case 4:
            return [2, r];
        }
      });
    })
  );
}
function f(t) {
  return t.then(void 0, function () {}), t;
}
function p(t) {
  return parseInt(t);
}
function m(t) {
  return parseFloat(t);
}
function g(t, e) {
  return "number" == typeof t && isNaN(t) ? e : t;
}
function y(t) {
  return t.reduce(function (t, e) {
    return t + (e ? 1 : 0);
  }, 0);
}
function v(t, e) {
  if ((void 0 === e && (e = 1), Math.abs(e) >= 1)) return Math.round(t / e) * e;
  var n = 1 / e;
  return Math.round(t * n) / n;
}
function w(t, e) {
  var n = t[0] >>> 16,
    r = 65535 & t[0],
    i = t[1] >>> 16,
    s = 65535 & t[1],
    o = e[0] >>> 16,
    a = 65535 & e[0],
    c = e[1] >>> 16,
    u = 0,
    l = 0,
    h = 0,
    d = 0;
  (h += (d += s + (65535 & e[1])) >>> 16),
    (d &= 65535),
    (l += (h += i + c) >>> 16),
    (h &= 65535),
    (u += (l += r + a) >>> 16),
    (l &= 65535),
    (u += n + o),
    (u &= 65535),
    (t[0] = (u << 16) | l),
    (t[1] = (h << 16) | d);
}
function b(t, e) {
  var n = t[0] >>> 16,
    r = 65535 & t[0],
    i = t[1] >>> 16,
    s = 65535 & t[1],
    o = e[0] >>> 16,
    a = 65535 & e[0],
    c = e[1] >>> 16,
    u = 65535 & e[1],
    l = 0,
    h = 0,
    d = 0,
    f = 0;
  (d += (f += s * u) >>> 16),
    (f &= 65535),
    (h += (d += i * u) >>> 16),
    (d &= 65535),
    (h += (d += s * c) >>> 16),
    (d &= 65535),
    (l += (h += r * u) >>> 16),
    (h &= 65535),
    (l += (h += i * c) >>> 16),
    (h &= 65535),
    (l += (h += s * a) >>> 16),
    (h &= 65535),
    (l += n * u + r * c + i * a + s * o),
    (l &= 65535),
    (t[0] = (l << 16) | h),
    (t[1] = (d << 16) | f);
}
function E(t, e) {
  var n = t[0];
  32 == (e %= 64)
    ? ((t[0] = t[1]), (t[1] = n))
    : e < 32
      ? ((t[0] = (n << e) | (t[1] >>> (32 - e))),
        (t[1] = (t[1] << e) | (n >>> (32 - e))))
      : ((e -= 32),
        (t[0] = (t[1] << e) | (n >>> (32 - e))),
        (t[1] = (n << e) | (t[1] >>> (32 - e))));
}
function I(t, e) {
  0 != (e %= 64) &&
    (e < 32
      ? ((t[0] = t[1] >>> (32 - e)), (t[1] = t[1] << e))
      : ((t[0] = t[1] << (e - 32)), (t[1] = 0)));
}
function T(t, e) {
  (t[0] ^= e[0]), (t[1] ^= e[1]);
}
var S = [4283543511, 3981806797],
  _ = [3301882366, 444984403];
function k(t) {
  var e = [0, t[0] >>> 1];
  T(t, e),
    b(t, S),
    (e[1] = t[0] >>> 1),
    T(t, e),
    b(t, _),
    (e[1] = t[0] >>> 1),
    T(t, e);
}
var C = [2277735313, 289559509],
  A = [1291169091, 658871167],
  N = [0, 5],
  D = [0, 1390208809],
  L = [0, 944331445];
function R() {
  var t = window,
    e = navigator;
  return (
    y([
      "MSCSSMatrix" in t,
      "msSetImmediate" in t,
      "msIndexedDB" in t,
      "msMaxTouchPoints" in e,
      "msPointerEnabled" in e,
    ]) >= 4
  );
}
function M() {
  var t = window,
    e = navigator;
  return (
    y([
      "webkitPersistentStorage" in e,
      "webkitTemporaryStorage" in e,
      0 === (e.vendor || "").indexOf("Google"),
      "webkitResolveLocalFileSystemURL" in t,
      "BatteryManager" in t,
      "webkitMediaStream" in t,
      "webkitSpeechGrammar" in t,
    ]) >= 5
  );
}
function x() {
  var t = window;
  return (
    y([
      "ApplePayError" in t,
      "CSSPrimitiveValue" in t,
      "Counter" in t,
      0 === navigator.vendor.indexOf("Apple"),
      "RGBColor" in t,
      "WebKitMediaKeys" in t,
    ]) >= 4
  );
}
function O() {
  var t = window,
    e = t.HTMLElement,
    n = t.Document;
  return (
    y([
      "safari" in t,
      !("ongestureend" in t),
      !("TouchEvent" in t),
      !("orientation" in t),
      e && !("autocapitalize" in e.prototype),
      n && "pointerLockElement" in n.prototype,
    ]) >= 4
  );
}
function P() {
  var t,
    e = window;
  return (
    (t = e.print),
    /^function\s.*?\{\s*\[native code]\s*}$/.test(String(t)) &&
      "[object WebPageNamespace]" === String(e.browser)
  );
}
function V() {
  var t,
    e,
    n = window;
  return (
    y([
      "buildID" in navigator,
      "MozAppearance" in
        (null !==
          (e =
            null === (t = document.documentElement) || void 0 === t
              ? void 0
              : t.style) && void 0 !== e
          ? e
          : {}),
      "onmozfullscreenchange" in n,
      "mozInnerScreenX" in n,
      "CSSMozDocumentRule" in n,
      "CanvasCaptureMediaStream" in n,
    ]) >= 4
  );
}
function F() {
  var t = window,
    e = navigator,
    n = t.CSS,
    r = t.HTMLButtonElement;
  return (
    y([
      !("getStorageUpdates" in e),
      r && "popover" in r.prototype,
      "CSSCounterStyleRule" in t,
      n.supports("font-size-adjust: ex-height 0.5"),
      n.supports("text-transform: full-width"),
    ]) >= 4
  );
}
function U() {
  var t = document;
  return (
    t.exitFullscreen ||
    t.msExitFullscreen ||
    t.mozCancelFullScreen ||
    t.webkitExitFullscreen
  ).call(t);
}
function B() {
  var t = M(),
    e = V(),
    n = window,
    r = navigator,
    i = "connection";
  return t
    ? y([
        !("SharedWorker" in n),
        r[i] && "ontypechange" in r[i],
        !("sinkId" in new Audio()),
      ]) >= 2
    : !!e &&
        y([
          "onorientationchange" in n,
          "orientation" in n,
          /android/i.test(r.appVersion),
        ]) >= 2;
}
function j(t) {
  var e = new Error(t);
  return (e.name = t), e;
}
function z(t, e, n) {
  var r, i, a;
  return (
    void 0 === n && (n = 50),
    s(this, void 0, void 0, function () {
      var s, c;
      return o(this, function (o) {
        switch (o.label) {
          case 0:
            (s = document), (o.label = 1);
          case 1:
            return s.body ? [3, 3] : [4, u(n)];
          case 2:
            return o.sent(), [3, 1];
          case 3:
            (c = s.createElement("iframe")), (o.label = 4);
          case 4:
            return (
              o.trys.push([4, , 10, 11]),
              [
                4,
                new Promise(function (t, n) {
                  var r = !1,
                    i = function () {
                      (r = !0), t();
                    };
                  (c.onload = i),
                    (c.onerror = function (t) {
                      (r = !0), n(t);
                    });
                  var o = c.style;
                  o.setProperty("display", "block", "important"),
                    (o.position = "absolute"),
                    (o.top = "0"),
                    (o.left = "0"),
                    (o.visibility = "hidden"),
                    e && "srcdoc" in c
                      ? (c.srcdoc = e)
                      : (c.src = "about:blank"),
                    s.body.appendChild(c);
                  var a = function () {
                    var t, e;
                    r ||
                      ("complete" ===
                      (null ===
                        (e =
                          null === (t = c.contentWindow) || void 0 === t
                            ? void 0
                            : t.document) || void 0 === e
                        ? void 0
                        : e.readyState)
                        ? i()
                        : setTimeout(a, 10));
                  };
                  a();
                }),
              ]
            );
          case 5:
            o.sent(), (o.label = 6);
          case 6:
            return (
              null ===
                (i =
                  null === (r = c.contentWindow) || void 0 === r
                    ? void 0
                    : r.document) || void 0 === i
                ? void 0
                : i.body
            )
              ? [3, 8]
              : [4, u(n)];
          case 7:
            return o.sent(), [3, 6];
          case 8:
            return [4, t(c, c.contentWindow)];
          case 9:
            return [2, o.sent()];
          case 10:
            return (
              null === (a = c.parentNode) || void 0 === a || a.removeChild(c),
              [7]
            );
          case 11:
            return [2];
        }
      });
    })
  );
}
function G(t) {
  for (
    var e = (function (t) {
        for (
          var e,
            n,
            r = "Unexpected syntax '".concat(t, "'"),
            i = /^\s*([a-z-]*)(.*)$/i.exec(t),
            s = i[1] || void 0,
            o = {},
            a = /([.:#][\w-]+|\[.+?\])/gi,
            c = function (t, e) {
              (o[t] = o[t] || []), o[t].push(e);
            };
          ;

        ) {
          var u = a.exec(i[2]);
          if (!u) break;
          var l = u[0];
          switch (l[0]) {
            case ".":
              c("class", l.slice(1));
              break;
            case "#":
              c("id", l.slice(1));
              break;
            case "[":
              var h =
                /^\[([\w-]+)([~|^$*]?=("(.*?)"|([\w-]+)))?(\s+[is])?\]$/.exec(
                  l,
                );
              if (!h) throw new Error(r);
              c(
                h[1],
                null !== (n = null !== (e = h[4]) && void 0 !== e ? e : h[5]) &&
                  void 0 !== n
                  ? n
                  : "",
              );
              break;
            default:
              throw new Error(r);
          }
        }
        return [s, o];
      })(t),
      n = e[0],
      r = e[1],
      i = document.createElement(null != n ? n : "div"),
      s = 0,
      o = Object.keys(r);
    s < o.length;
    s++
  ) {
    var a = o[s],
      c = r[a].join(" ");
    "style" === a ? q(i.style, c) : i.setAttribute(a, c);
  }
  return i;
}
function q(t, e) {
  for (var n = 0, r = e.split(";"); n < r.length; n++) {
    var i = r[n],
      s = /^\s*([\w-]+)\s*:\s*(.+?)(\s*!([\w-]+))?\s*$/.exec(i);
    if (s) {
      var o = s[1],
        a = s[2],
        c = s[4];
      t.setProperty(o, a, c || "");
    }
  }
}
var H,
  W,
  $ = ["monospace", "sans-serif", "serif"],
  K = [
    "sans-serif-thin",
    "ARNO PRO",
    "Agency FB",
    "Arabic Typesetting",
    "Arial Unicode MS",
    "AvantGarde Bk BT",
    "BankGothic Md BT",
    "Batang",
    "Bitstream Vera Sans Mono",
    "Calibri",
    "Century",
    "Century Gothic",
    "Clarendon",
    "EUROSTILE",
    "Franklin Gothic",
    "Futura Bk BT",
    "Futura Md BT",
    "GOTHAM",
    "Gill Sans",
    "HELV",
    "Haettenschweiler",
    "Helvetica Neue",
    "Humanst521 BT",
    "Leelawadee",
    "Letter Gothic",
    "Levenim MT",
    "Lucida Bright",
    "Lucida Sans",
    "Menlo",
    "MS Mincho",
    "MS Outlook",
    "MS Reference Specialty",
    "MS UI Gothic",
    "MT Extra",
    "MYRIAD PRO",
    "Marlett",
    "Meiryo UI",
    "Microsoft Uighur",
    "Minion Pro",
    "Monotype Corsiva",
    "PMingLiU",
    "Pristina",
    "SCRIPTINA",
    "Segoe UI Light",
    "Serifa",
    "SimHei",
    "Small Fonts",
    "Staccato222 BT",
    "TRAJAN PRO",
    "Univers CE 55 Medium",
    "Vrinda",
    "ZWAdobeF",
  ];
function X(t) {
  return t.toDataURL();
}
function Y() {
  var t = screen;
  return [
    g(m(t.availTop), null),
    g(m(t.width) - m(t.availWidth) - g(m(t.availLeft), 0), null),
    g(m(t.height) - m(t.availHeight) - g(m(t.availTop), 0), null),
    g(m(t.availLeft), null),
  ];
}
function Z(t) {
  for (var e = 0; e < 4; ++e) if (t[e]) return !1;
  return !0;
}
function Q(t) {
  var e;
  return s(this, void 0, void 0, function () {
    var n, r, i, s, a, c, l;
    return o(this, function (o) {
      switch (o.label) {
        case 0:
          for (
            n = document,
              r = n.createElement("div"),
              i = new Array(t.length),
              s = {},
              J(r),
              l = 0;
            l < t.length;
            ++l
          )
            "DIALOG" === (a = G(t[l])).tagName && a.show(),
              J((c = n.createElement("div"))),
              c.appendChild(a),
              r.appendChild(c),
              (i[l] = a);
          o.label = 1;
        case 1:
          return n.body ? [3, 3] : [4, u(50)];
        case 2:
          return o.sent(), [3, 1];
        case 3:
          n.body.appendChild(r);
          try {
            for (l = 0; l < t.length; ++l) i[l].offsetParent || (s[t[l]] = !0);
          } finally {
            null === (e = r.parentNode) || void 0 === e || e.removeChild(r);
          }
          return [2, s];
      }
    });
  });
}
function J(t) {
  t.style.setProperty("visibility", "hidden", "important"),
    t.style.setProperty("display", "block", "important");
}
function tt(t) {
  return matchMedia("(inverted-colors: ".concat(t, ")")).matches;
}
function et(t) {
  return matchMedia("(forced-colors: ".concat(t, ")")).matches;
}
function nt(t) {
  return matchMedia("(prefers-contrast: ".concat(t, ")")).matches;
}
function rt(t) {
  return matchMedia("(prefers-reduced-motion: ".concat(t, ")")).matches;
}
function it(t) {
  return matchMedia("(prefers-reduced-transparency: ".concat(t, ")")).matches;
}
function st(t) {
  return matchMedia("(dynamic-range: ".concat(t, ")")).matches;
}
var ot = Math,
  at = function () {
    return 0;
  },
  ct = {
    default: [],
    apple: [{ font: "-apple-system-body" }],
    serif: [{ fontFamily: "serif" }],
    sans: [{ fontFamily: "sans-serif" }],
    mono: [{ fontFamily: "monospace" }],
    min: [{ fontSize: "1px" }],
    system: [{ fontFamily: "system-ui" }],
  },
  ut = new Set([
    10752, 2849, 2884, 2885, 2886, 2928, 2929, 2930, 2931, 2932, 2960, 2961,
    2962, 2963, 2964, 2965, 2966, 2967, 2968, 2978, 3024, 3042, 3088, 3089,
    3106, 3107, 32773, 32777, 32777, 32823, 32824, 32936, 32937, 32938, 32939,
    32968, 32969, 32970, 32971, 3317, 33170, 3333, 3379, 3386, 33901, 33902,
    34016, 34024, 34076, 3408, 3410, 3411, 3412, 3413, 3414, 3415, 34467, 34816,
    34817, 34818, 34819, 34877, 34921, 34930, 35660, 35661, 35724, 35738, 35739,
    36003, 36004, 36005, 36347, 36348, 36349, 37440, 37441, 37443, 7936, 7937,
    7938,
  ]),
  lt = new Set([
    34047, 35723, 36063, 34852, 34853, 34854, 34229, 36392, 36795, 38449,
  ]),
  ht = ["FRAGMENT_SHADER", "VERTEX_SHADER"],
  dt = [
    "LOW_FLOAT",
    "MEDIUM_FLOAT",
    "HIGH_FLOAT",
    "LOW_INT",
    "MEDIUM_INT",
    "HIGH_INT",
  ],
  ft = "WEBGL_debug_renderer_info";
function pt(t) {
  if (t.webgl) return t.webgl.context;
  var e,
    n = document.createElement("canvas");
  n.addEventListener("webglCreateContextError", function () {
    return (e = void 0);
  });
  for (var r = 0, i = ["webgl", "experimental-webgl"]; r < i.length; r++) {
    var s = i[r];
    try {
      e = n.getContext(s);
    } catch (t) {}
    if (e) break;
  }
  return (t.webgl = { context: e }), e;
}
function mt(t, e, n) {
  var r = t.getShaderPrecisionFormat(t[e], t[n]);
  return r ? [r.rangeMin, r.rangeMax, r.precision] : [];
}
function gt(t) {
  return Object.keys(t.__proto__).filter(yt);
}
function yt(t) {
  return "string" == typeof t && !t.match(/[^A-Z0-9_x]/);
}
function vt() {
  return V();
}
function wt(t) {
  return "function" == typeof t.getParameter;
}
var bt = {
  fonts: function () {
    var t = this;
    return z(function (e, n) {
      var r = n.document;
      return s(t, void 0, void 0, function () {
        var t, e, n, i, s, a, c, u, l, h, d;
        return o(this, function (o) {
          for (
            (t = r.body).style.fontSize = "48px",
              (e = r.createElement("div")).style.setProperty(
                "visibility",
                "hidden",
                "important",
              ),
              n = {},
              i = {},
              s = function (t) {
                var n = r.createElement("span"),
                  i = n.style;
                return (
                  (i.position = "absolute"),
                  (i.top = "0"),
                  (i.left = "0"),
                  (i.fontFamily = t),
                  (n.textContent = "mmMwWLliI0O&1"),
                  e.appendChild(n),
                  n
                );
              },
              a = function (t, e) {
                return s("'".concat(t, "',").concat(e));
              },
              c = function () {
                for (
                  var t = {},
                    e = function (e) {
                      t[e] = $.map(function (t) {
                        return a(e, t);
                      });
                    },
                    n = 0,
                    r = K;
                  n < r.length;
                  n++
                )
                  e(r[n]);
                return t;
              },
              u = function (t) {
                return $.some(function (e, r) {
                  return (
                    t[r].offsetWidth !== n[e] || t[r].offsetHeight !== i[e]
                  );
                });
              },
              l = $.map(s),
              h = c(),
              t.appendChild(e),
              d = 0;
            d < $.length;
            d++
          )
            (n[$[d]] = l[d].offsetWidth), (i[$[d]] = l[d].offsetHeight);
          return [
            2,
            K.filter(function (t) {
              return u(h[t]);
            }),
          ];
        });
      });
    });
  },
  domBlockers: function (t) {
    var e = (void 0 === t ? {} : t).debug;
    return s(this, void 0, void 0, function () {
      var t, n, r, i, s;
      return o(this, function (o) {
        switch (o.label) {
          case 0:
            return x() || B()
              ? ((a = atob),
                (t = {
                  abpIndo: [
                    "#Iklan-Melayang",
                    "#Kolom-Iklan-728",
                    "#SidebarIklan-wrapper",
                    '[title="ALIENBOLA" i]',
                    a("I0JveC1CYW5uZXItYWRz"),
                  ],
                  abpvn: [
                    ".quangcao",
                    "#mobileCatfish",
                    a("LmNsb3NlLWFkcw=="),
                    '[id^="bn_bottom_fixed_"]',
                    "#pmadv",
                  ],
                  adBlockFinland: [
                    ".mainostila",
                    a("LnNwb25zb3JpdA=="),
                    ".ylamainos",
                    a("YVtocmVmKj0iL2NsaWNrdGhyZ2guYXNwPyJd"),
                    a("YVtocmVmXj0iaHR0cHM6Ly9hcHAucmVhZHBlYWsuY29tL2FkcyJd"),
                  ],
                  adBlockPersian: [
                    "#navbar_notice_50",
                    ".kadr",
                    'TABLE[width="140px"]',
                    "#divAgahi",
                    a("YVtocmVmXj0iaHR0cDovL2cxLnYuZndtcm0ubmV0L2FkLyJd"),
                  ],
                  adBlockWarningRemoval: [
                    "#adblock-honeypot",
                    ".adblocker-root",
                    ".wp_adblock_detect",
                    a("LmhlYWRlci1ibG9ja2VkLWFk"),
                    a("I2FkX2Jsb2NrZXI="),
                  ],
                  adGuardAnnoyances: [
                    ".hs-sosyal",
                    "#cookieconsentdiv",
                    'div[class^="app_gdpr"]',
                    ".as-oil",
                    '[data-cypress="soft-push-notification-modal"]',
                  ],
                  adGuardBase: [
                    ".BetterJsPopOverlay",
                    a("I2FkXzMwMFgyNTA="),
                    a("I2Jhbm5lcmZsb2F0MjI="),
                    a("I2NhbXBhaWduLWJhbm5lcg=="),
                    a("I0FkLUNvbnRlbnQ="),
                  ],
                  adGuardChinese: [
                    a("LlppX2FkX2FfSA=="),
                    a("YVtocmVmKj0iLmh0aGJldDM0LmNvbSJd"),
                    "#widget-quan",
                    a("YVtocmVmKj0iLzg0OTkyMDIwLnh5eiJd"),
                    a("YVtocmVmKj0iLjE5NTZobC5jb20vIl0="),
                  ],
                  adGuardFrench: [
                    "#pavePub",
                    a("LmFkLWRlc2t0b3AtcmVjdGFuZ2xl"),
                    ".mobile_adhesion",
                    ".widgetadv",
                    a("LmFkc19iYW4="),
                  ],
                  adGuardGerman: ['aside[data-portal-id="leaderboard"]'],
                  adGuardJapanese: [
                    "#kauli_yad_1",
                    a("YVtocmVmXj0iaHR0cDovL2FkMi50cmFmZmljZ2F0ZS5uZXQvIl0="),
                    a("Ll9wb3BJbl9pbmZpbml0ZV9hZA=="),
                    a("LmFkZ29vZ2xl"),
                    a("Ll9faXNib29zdFJldHVybkFk"),
                  ],
                  adGuardMobile: [
                    a("YW1wLWF1dG8tYWRz"),
                    a("LmFtcF9hZA=="),
                    'amp-embed[type="24smi"]',
                    "#mgid_iframe1",
                    a("I2FkX2ludmlld19hcmVh"),
                  ],
                  adGuardRussian: [
                    a("YVtocmVmXj0iaHR0cHM6Ly9hZC5sZXRtZWFkcy5jb20vIl0="),
                    a("LnJlY2xhbWE="),
                    'div[id^="smi2adblock"]',
                    a("ZGl2W2lkXj0iQWRGb3hfYmFubmVyXyJd"),
                    "#psyduckpockeball",
                  ],
                  adGuardSocial: [
                    a(
                      "YVtocmVmXj0iLy93d3cuc3R1bWJsZXVwb24uY29tL3N1Ym1pdD91cmw9Il0=",
                    ),
                    a("YVtocmVmXj0iLy90ZWxlZ3JhbS5tZS9zaGFyZS91cmw/Il0="),
                    ".etsy-tweet",
                    "#inlineShare",
                    ".popup-social",
                  ],
                  adGuardSpanishPortuguese: [
                    "#barraPublicidade",
                    "#Publicidade",
                    "#publiEspecial",
                    "#queTooltip",
                    ".cnt-publi",
                  ],
                  adGuardTrackingProtection: [
                    "#qoo-counter",
                    a("YVtocmVmXj0iaHR0cDovL2NsaWNrLmhvdGxvZy5ydS8iXQ=="),
                    a(
                      "YVtocmVmXj0iaHR0cDovL2hpdGNvdW50ZXIucnUvdG9wL3N0YXQucGhwIl0=",
                    ),
                    a("YVtocmVmXj0iaHR0cDovL3RvcC5tYWlsLnJ1L2p1bXAiXQ=="),
                    "#top100counter",
                  ],
                  adGuardTurkish: [
                    "#backkapat",
                    a("I3Jla2xhbWk="),
                    a("YVtocmVmXj0iaHR0cDovL2Fkc2Vydi5vbnRlay5jb20udHIvIl0="),
                    a("YVtocmVmXj0iaHR0cDovL2l6bGVuemkuY29tL2NhbXBhaWduLyJd"),
                    a("YVtocmVmXj0iaHR0cDovL3d3dy5pbnN0YWxsYWRzLm5ldC8iXQ=="),
                  ],
                  bulgarian: [
                    a("dGQjZnJlZW5ldF90YWJsZV9hZHM="),
                    "#ea_intext_div",
                    ".lapni-pop-over",
                    "#xenium_hot_offers",
                  ],
                  easyList: [
                    ".yb-floorad",
                    a("LndpZGdldF9wb19hZHNfd2lkZ2V0"),
                    a("LnRyYWZmaWNqdW5reS1hZA=="),
                    ".textad_headline",
                    a("LnNwb25zb3JlZC10ZXh0LWxpbmtz"),
                  ],
                  easyListChina: [
                    a("LmFwcGd1aWRlLXdyYXBbb25jbGljayo9ImJjZWJvcy5jb20iXQ=="),
                    a("LmZyb250cGFnZUFkdk0="),
                    "#taotaole",
                    "#aafoot.top_box",
                    ".cfa_popup",
                  ],
                  easyListCookie: [
                    ".ezmob-footer",
                    ".cc-CookieWarning",
                    "[data-cookie-number]",
                    a("LmF3LWNvb2tpZS1iYW5uZXI="),
                    ".sygnal24-gdpr-modal-wrap",
                  ],
                  easyListCzechSlovak: [
                    "#onlajny-stickers",
                    a("I3Jla2xhbW5pLWJveA=="),
                    a("LnJla2xhbWEtbWVnYWJvYXJk"),
                    ".sklik",
                    a("W2lkXj0ic2tsaWtSZWtsYW1hIl0="),
                  ],
                  easyListDutch: [
                    a("I2FkdmVydGVudGll"),
                    a("I3ZpcEFkbWFya3RCYW5uZXJCbG9jaw=="),
                    ".adstekst",
                    a("YVtocmVmXj0iaHR0cHM6Ly94bHR1YmUubmwvY2xpY2svIl0="),
                    "#semilo-lrectangle",
                  ],
                  easyListGermany: [
                    "#SSpotIMPopSlider",
                    a("LnNwb25zb3JsaW5rZ3J1ZW4="),
                    a("I3dlcmJ1bmdza3k="),
                    a("I3Jla2xhbWUtcmVjaHRzLW1pdHRl"),
                    a("YVtocmVmXj0iaHR0cHM6Ly9iZDc0Mi5jb20vIl0="),
                  ],
                  easyListItaly: [
                    a("LmJveF9hZHZfYW5udW5jaQ=="),
                    ".sb-box-pubbliredazionale",
                    a(
                      "YVtocmVmXj0iaHR0cDovL2FmZmlsaWF6aW9uaWFkcy5zbmFpLml0LyJd",
                    ),
                    a("YVtocmVmXj0iaHR0cHM6Ly9hZHNlcnZlci5odG1sLml0LyJd"),
                    a(
                      "YVtocmVmXj0iaHR0cHM6Ly9hZmZpbGlhemlvbmlhZHMuc25haS5pdC8iXQ==",
                    ),
                  ],
                  easyListLithuania: [
                    a("LnJla2xhbW9zX3RhcnBhcw=="),
                    a("LnJla2xhbW9zX251b3JvZG9z"),
                    a("aW1nW2FsdD0iUmVrbGFtaW5pcyBza3lkZWxpcyJd"),
                    a("aW1nW2FsdD0iRGVkaWt1b3RpLmx0IHNlcnZlcmlhaSJd"),
                    a("aW1nW2FsdD0iSG9zdGluZ2FzIFNlcnZlcmlhaS5sdCJd"),
                  ],
                  estonian: [
                    a("QVtocmVmKj0iaHR0cDovL3BheTRyZXN1bHRzMjQuZXUiXQ=="),
                  ],
                  fanboyAnnoyances: [
                    "#ac-lre-player",
                    ".navigate-to-top",
                    "#subscribe_popup",
                    ".newsletter_holder",
                    "#back-top",
                  ],
                  fanboyAntiFacebook: [".util-bar-module-firefly-visible"],
                  fanboyEnhancedTrackers: [
                    ".open.pushModal",
                    "#issuem-leaky-paywall-articles-zero-remaining-nag",
                    "#sovrn_container",
                    'div[class$="-hide"][zoompage-fontsize][style="display: block;"]',
                    ".BlockNag__Card",
                  ],
                  fanboySocial: [
                    "#FollowUs",
                    "#meteored_share",
                    "#social_follow",
                    ".article-sharer",
                    ".community__social-desc",
                  ],
                  frellwitSwedish: [
                    a(
                      "YVtocmVmKj0iY2FzaW5vcHJvLnNlIl1bdGFyZ2V0PSJfYmxhbmsiXQ==",
                    ),
                    a("YVtocmVmKj0iZG9rdG9yLXNlLm9uZWxpbmsubWUiXQ=="),
                    "article.category-samarbete",
                    a("ZGl2LmhvbGlkQWRz"),
                    "ul.adsmodern",
                  ],
                  greekAdBlock: [
                    a("QVtocmVmKj0iYWRtYW4ub3RlbmV0LmdyL2NsaWNrPyJd"),
                    a(
                      "QVtocmVmKj0iaHR0cDovL2F4aWFiYW5uZXJzLmV4b2R1cy5nci8iXQ==",
                    ),
                    a(
                      "QVtocmVmKj0iaHR0cDovL2ludGVyYWN0aXZlLmZvcnRobmV0LmdyL2NsaWNrPyJd",
                    ),
                    "DIV.agores300",
                    "TABLE.advright",
                  ],
                  hungarian: [
                    "#cemp_doboz",
                    ".optimonk-iframe-container",
                    a("LmFkX19tYWlu"),
                    a("W2NsYXNzKj0iR29vZ2xlQWRzIl0="),
                    "#hirdetesek_box",
                  ],
                  iDontCareAboutCookies: [
                    '.alert-info[data-block-track*="CookieNotice"]',
                    ".ModuleTemplateCookieIndicator",
                    ".o--cookies--container",
                    "#cookies-policy-sticky",
                    "#stickyCookieBar",
                  ],
                  icelandicAbp: [
                    a(
                      "QVtocmVmXj0iL2ZyYW1ld29yay9yZXNvdXJjZXMvZm9ybXMvYWRzLmFzcHgiXQ==",
                    ),
                  ],
                  latvian: [
                    a(
                      "YVtocmVmPSJodHRwOi8vd3d3LnNhbGlkemluaS5sdi8iXVtzdHlsZT0iZGlzcGxheTogYmxvY2s7IHdpZHRoOiAxMjBweDsgaGVpZ2h0OiA0MHB4OyBvdmVyZmxvdzogaGlkZGVuOyBwb3NpdGlvbjogcmVsYXRpdmU7Il0=",
                    ),
                    a(
                      "YVtocmVmPSJodHRwOi8vd3d3LnNhbGlkemluaS5sdi8iXVtzdHlsZT0iZGlzcGxheTogYmxvY2s7IHdpZHRoOiA4OHB4OyBoZWlnaHQ6IDMxcHg7IG92ZXJmbG93OiBoaWRkZW47IHBvc2l0aW9uOiByZWxhdGl2ZTsiXQ==",
                    ),
                  ],
                  listKr: [
                    a("YVtocmVmKj0iLy9hZC5wbGFuYnBsdXMuY28ua3IvIl0="),
                    a("I2xpdmVyZUFkV3JhcHBlcg=="),
                    a("YVtocmVmKj0iLy9hZHYuaW1hZHJlcC5jby5rci8iXQ=="),
                    a("aW5zLmZhc3R2aWV3LWFk"),
                    ".revenue_unit_item.dable",
                  ],
                  listeAr: [
                    a("LmdlbWluaUxCMUFk"),
                    ".right-and-left-sponsers",
                    a("YVtocmVmKj0iLmFmbGFtLmluZm8iXQ=="),
                    a("YVtocmVmKj0iYm9vcmFxLm9yZyJd"),
                    a("YVtocmVmKj0iZHViaXp6bGUuY29tL2FyLz91dG1fc291cmNlPSJd"),
                  ],
                  listeFr: [
                    a("YVtocmVmXj0iaHR0cDovL3Byb21vLnZhZG9yLmNvbS8iXQ=="),
                    a("I2FkY29udGFpbmVyX3JlY2hlcmNoZQ=="),
                    a("YVtocmVmKj0id2Vib3JhbWEuZnIvZmNnaS1iaW4vIl0="),
                    ".site-pub-interstitiel",
                    'div[id^="crt-"][data-criteo-id]',
                  ],
                  officialPolish: [
                    "#ceneo-placeholder-ceneo-12",
                    a("W2hyZWZePSJodHRwczovL2FmZi5zZW5kaHViLnBsLyJd"),
                    a(
                      "YVtocmVmXj0iaHR0cDovL2Fkdm1hbmFnZXIudGVjaGZ1bi5wbC9yZWRpcmVjdC8iXQ==",
                    ),
                    a(
                      "YVtocmVmXj0iaHR0cDovL3d3dy50cml6ZXIucGwvP3V0bV9zb3VyY2UiXQ==",
                    ),
                    a("ZGl2I3NrYXBpZWNfYWQ="),
                  ],
                  ro: [
                    a(
                      "YVtocmVmXj0iLy9hZmZ0cmsuYWx0ZXgucm8vQ291bnRlci9DbGljayJd",
                    ),
                    a(
                      "YVtocmVmXj0iaHR0cHM6Ly9ibGFja2ZyaWRheXNhbGVzLnJvL3Ryay9zaG9wLyJd",
                    ),
                    a(
                      "YVtocmVmXj0iaHR0cHM6Ly9ldmVudC4ycGVyZm9ybWFudC5jb20vZXZlbnRzL2NsaWNrIl0=",
                    ),
                    a("YVtocmVmXj0iaHR0cHM6Ly9sLnByb2ZpdHNoYXJlLnJvLyJd"),
                    'a[href^="/url/"]',
                  ],
                  ruAd: [
                    a("YVtocmVmKj0iLy9mZWJyYXJlLnJ1LyJd"),
                    a("YVtocmVmKj0iLy91dGltZy5ydS8iXQ=="),
                    a("YVtocmVmKj0iOi8vY2hpa2lkaWtpLnJ1Il0="),
                    "#pgeldiz",
                    ".yandex-rtb-block",
                  ],
                  thaiAds: [
                    "a[href*=macau-uta-popup]",
                    a("I2Fkcy1nb29nbGUtbWlkZGxlX3JlY3RhbmdsZS1ncm91cA=="),
                    a("LmFkczMwMHM="),
                    ".bumq",
                    ".img-kosana",
                  ],
                  webAnnoyancesUltralist: [
                    "#mod-social-share-2",
                    "#social-tools",
                    a("LmN0cGwtZnVsbGJhbm5lcg=="),
                    ".zergnet-recommend",
                    ".yt.btn-link.btn-md.btn",
                  ],
                }),
                (n = Object.keys(t)),
                [
                  4,
                  Q(
                    (s = []).concat.apply(
                      s,
                      n.map(function (e) {
                        return t[e];
                      }),
                    ),
                  ),
                ])
              : [2, void 0];
          case 1:
            return (
              (r = o.sent()),
              e &&
                (function (t, e) {
                  for (
                    var n = "DOM blockers debug:\n```",
                      r = 0,
                      i = Object.keys(t);
                    r < i.length;
                    r++
                  ) {
                    var s = i[r];
                    n += "\n".concat(s, ":");
                    for (var o = 0, a = t[s]; o < a.length; o++) {
                      var c = a[o];
                      n += "\n  ".concat(e[c] ? "🚫" : "➡️", " ").concat(c);
                    }
                  }
                  console.log("".concat(n, "\n```"));
                })(t, r),
              (i = n.filter(function (e) {
                var n = t[e];
                return (
                  y(
                    n.map(function (t) {
                      return r[t];
                    }),
                  ) >
                  0.6 * n.length
                );
              })).sort(),
              [2, i]
            );
        }
        var a;
      });
    });
  },
  fontPreferences: function () {
    return (
      void 0 === t && (t = 4e3),
      z(function (e, n) {
        var r = n.document,
          i = r.body,
          s = i.style;
        (s.width = "".concat(t, "px")),
          (s.webkitTextSizeAdjust = s.textSizeAdjust = "none"),
          M()
            ? (i.style.zoom = "".concat(1 / n.devicePixelRatio))
            : x() && (i.style.zoom = "reset");
        var o = r.createElement("div");
        return (
          (o.textContent = a([], Array((t / 20) | 0), !0)
            .map(function () {
              return "word";
            })
            .join(" ")),
          i.appendChild(o),
          (function (t, e) {
            for (
              var n = {}, r = {}, i = 0, s = Object.keys(ct);
              i < s.length;
              i++
            ) {
              var o = s[i],
                a = ct[o],
                c = a[0],
                u = void 0 === c ? {} : c,
                l = a[1],
                h = void 0 === l ? "mmMwWLliI0fiflO&1" : l,
                d = t.createElement("span");
              (d.textContent = h), (d.style.whiteSpace = "nowrap");
              for (var f = 0, p = Object.keys(u); f < p.length; f++) {
                var m = p[f],
                  g = u[m];
                void 0 !== g && (d.style[m] = g);
              }
              (n[o] = d), e.append(t.createElement("br"), d);
            }
            for (var y = 0, v = Object.keys(ct); y < v.length; y++)
              r[(o = v[y])] = n[o].getBoundingClientRect().width;
            return r;
          })(r, i)
        );
      }, '<!doctype html><html><head><meta name="viewport" content="width=device-width, initial-scale=1">')
    );
    var t;
  },
  audio: function () {
    return (x() && F() && P()) ||
      (M() &&
        ((t = navigator),
        (e = window),
        y([
          "srLatency" in (n = Audio.prototype),
          "srChannelCount" in n,
          "devicePosture" in t,
          (r = e.visualViewport) && "segments" in r,
          "getTextInformation" in Image.prototype,
        ]) >= 3) &&
        (function () {
          var t = window,
            e = t.URLPattern;
          return (
            y([
              "union" in Set.prototype,
              "Iterator" in t,
              e && "hasRegExpGroups" in e.prototype,
              "RGB8" in WebGLRenderingContext.prototype,
            ]) >= 3
          );
        })())
      ? -4
      : (function () {
          var t = window,
            e = t.OfflineAudioContext || t.webkitOfflineAudioContext;
          if (!e) return -2;
          if (
            x() &&
            !O() &&
            !(function () {
              var t = window;
              return (
                y([
                  "DOMRectList" in t,
                  "RTCPeerConnectionIceEvent" in t,
                  "SVGGeometryElement" in t,
                  "ontransitioncancel" in t,
                ]) >= 3
              );
            })()
          )
            return -1;
          var n = new e(1, 5e3, 44100),
            r = n.createOscillator();
          (r.type = "triangle"), (r.frequency.value = 1e4);
          var i = n.createDynamicsCompressor();
          (i.threshold.value = -50),
            (i.knee.value = 40),
            (i.ratio.value = 12),
            (i.attack.value = 0),
            (i.release.value = 0.25),
            r.connect(i),
            i.connect(n.destination),
            r.start(0);
          var s = (function (t) {
              var e = function () {};
              return [
                new Promise(function (n, r) {
                  var i = !1,
                    s = 0,
                    o = 0;
                  t.oncomplete = function (t) {
                    return n(t.renderedBuffer);
                  };
                  var a = function () {
                      setTimeout(
                        function () {
                          return r(j("timeout"));
                        },
                        Math.min(500, o + 5e3 - Date.now()),
                      );
                    },
                    c = function () {
                      try {
                        var e = t.startRendering();
                        switch ((l(e) && f(e), t.state)) {
                          case "running":
                            (o = Date.now()), i && a();
                            break;
                          case "suspended":
                            document.hidden || s++,
                              i && s >= 3
                                ? r(j("suspended"))
                                : setTimeout(c, 500);
                        }
                      } catch (t) {
                        r(t);
                      }
                    };
                  c(),
                    (e = function () {
                      i || ((i = !0), o > 0 && a());
                    });
                }),
                e,
              ];
            })(n),
            o = s[0],
            a = s[1],
            c = f(
              o.then(
                function (t) {
                  return (function (t) {
                    for (var e = 0, n = 0; n < t.length; ++n)
                      e += Math.abs(t[n]);
                    return e;
                  })(t.getChannelData(0).subarray(4500));
                },
                function (t) {
                  if ("timeout" === t.name || "suspended" === t.name) return -3;
                  throw t;
                },
              ),
            );
          return function () {
            return a(), c;
          };
        })();
    var t, e, n, r;
  },
  screenFrame: function () {
    var t = this;
    if (x() && F() && P())
      return function () {
        return Promise.resolve(void 0);
      };
    var e = (function () {
      var t = this;
      return (
        (function () {
          if (void 0 === W) {
            var t = function () {
              var e = Y();
              Z(e) ? (W = setTimeout(t, 2500)) : ((H = e), (W = void 0));
            };
            t();
          }
        })(),
        function () {
          return s(t, void 0, void 0, function () {
            var t;
            return o(this, function (e) {
              switch (e.label) {
                case 0:
                  return Z((t = Y()))
                    ? H
                      ? [2, a([], H, !0)]
                      : (n = document).fullscreenElement ||
                          n.msFullscreenElement ||
                          n.mozFullScreenElement ||
                          n.webkitFullscreenElement
                        ? [4, U()]
                        : [3, 2]
                    : [3, 2];
                case 1:
                  e.sent(), (t = Y()), (e.label = 2);
                case 2:
                  return Z(t) || (H = t), [2, t];
              }
              var n;
            });
          });
        }
      );
    })();
    return function () {
      return s(t, void 0, void 0, function () {
        var t, n;
        return o(this, function (r) {
          switch (r.label) {
            case 0:
              return [4, e()];
            case 1:
              return (
                (t = r.sent()),
                [
                  2,
                  [
                    (n = function (t) {
                      return null === t ? null : v(t, 10);
                    })(t[0]),
                    n(t[1]),
                    n(t[2]),
                    n(t[3]),
                  ],
                ]
              );
          }
        });
      });
    };
  },
  canvas: function () {
    return (
      (t = x() && F() && P()),
      (i = !1),
      (s = (function () {
        var t = document.createElement("canvas");
        return (t.width = 1), (t.height = 1), [t, t.getContext("2d")];
      })()),
      (o = s[0]),
      (a = s[1]),
      (function (t, e) {
        return !(!e || !t.toDataURL);
      })(o, a)
        ? ((i = (function (t) {
            return (
              t.rect(0, 0, 10, 10),
              t.rect(2, 2, 6, 6),
              !t.isPointInPath(5, 5, "evenodd")
            );
          })(a)),
          t
            ? (n = r = "skipped")
            : ((e = (function (t, e) {
                !(function (t, e) {
                  (t.width = 240),
                    (t.height = 60),
                    (e.textBaseline = "alphabetic"),
                    (e.fillStyle = "#f60"),
                    e.fillRect(100, 1, 62, 20),
                    (e.fillStyle = "#069"),
                    (e.font = '11pt "Times New Roman"');
                  var n = "Cwm fjordbank gly ".concat(
                    String.fromCharCode(55357, 56835),
                  );
                  e.fillText(n, 2, 15),
                    (e.fillStyle = "rgba(102, 204, 0, 0.2)"),
                    (e.font = "18pt Arial"),
                    e.fillText(n, 4, 45);
                })(t, e);
                var n = X(t);
                return n !== X(t)
                  ? ["unstable", "unstable"]
                  : ((function (t, e) {
                      (t.width = 122),
                        (t.height = 110),
                        (e.globalCompositeOperation = "multiply");
                      for (
                        var n = 0,
                          r = [
                            ["#f2f", 40, 40],
                            ["#2ff", 80, 40],
                            ["#ff2", 60, 80],
                          ];
                        n < r.length;
                        n++
                      ) {
                        var i = r[n],
                          s = i[0],
                          o = i[1],
                          a = i[2];
                        (e.fillStyle = s),
                          e.beginPath(),
                          e.arc(o, a, 40, 0, 2 * Math.PI, !0),
                          e.closePath(),
                          e.fill();
                      }
                      (e.fillStyle = "#f9c"),
                        e.arc(60, 60, 60, 0, 2 * Math.PI, !0),
                        e.arc(60, 60, 20, 0, 2 * Math.PI, !0),
                        e.fill("evenodd");
                    })(t, e),
                    [X(t), n]);
              })(o, a)),
              (n = e[0]),
              (r = e[1])))
        : (n = r = "unsupported"),
      { winding: i, geometry: n, text: r }
    );
    var t, e, n, r, i, s, o, a;
  },
  osCpu: function () {
    return navigator.oscpu;
  },
  languages: function () {
    var t,
      e = navigator,
      n = [],
      r = e.language || e.userLanguage || e.browserLanguage || e.systemLanguage;
    if ((void 0 !== r && n.push([r]), Array.isArray(e.languages)))
      (M() &&
        y([
          !("MediaSettingsRange" in (t = window)),
          "RTCEncodedAudioFrame" in t,
          "" + t.Intl == "[object Intl]",
          "" + t.Reflect == "[object Reflect]",
        ]) >= 3) ||
        n.push(e.languages);
    else if ("string" == typeof e.languages) {
      var i = e.languages;
      i && n.push(i.split(","));
    }
    return n;
  },
  colorDepth: function () {
    return window.screen.colorDepth;
  },
  deviceMemory: function () {
    return g(m(navigator.deviceMemory), void 0);
  },
  screenResolution: function () {
    var t, e, n;
    if (!(x() && F() && P()))
      return (
        (n = [
          (e = function (t) {
            return g(p(t), null);
          })((t = screen).width),
          e(t.height),
        ])
          .sort()
          .reverse(),
        n
      );
  },
  hardwareConcurrency: function () {
    return g(p(navigator.hardwareConcurrency), void 0);
  },
  timezone: function () {
    var t,
      e =
        null === (t = window.Intl) || void 0 === t ? void 0 : t.DateTimeFormat;
    if (e) {
      var n = new e().resolvedOptions().timeZone;
      if (n) return n;
    }
    var r,
      i =
        ((r = new Date().getFullYear()),
        -Math.max(
          m(new Date(r, 0, 1).getTimezoneOffset()),
          m(new Date(r, 6, 1).getTimezoneOffset()),
        ));
    return "UTC".concat(i >= 0 ? "+" : "").concat(i);
  },
  sessionStorage: function () {
    try {
      return !!window.sessionStorage;
    } catch (t) {
      return !0;
    }
  },
  localStorage: function () {
    try {
      return !!window.localStorage;
    } catch (t) {
      return !0;
    }
  },
  indexedDB: function () {
    var t, e;
    if (
      !(
        R() ||
        ((t = window),
        (e = navigator),
        y([
          "msWriteProfilerMark" in t,
          "MSStream" in t,
          "msLaunchUri" in e,
          "msSaveBlob" in e,
        ]) >= 3 && !R())
      )
    )
      try {
        return !!window.indexedDB;
      } catch (t) {
        return !0;
      }
  },
  openDatabase: function () {
    return !!window.openDatabase;
  },
  cpuClass: function () {
    return navigator.cpuClass;
  },
  platform: function () {
    var t = navigator.platform;
    return "MacIntel" === t && x() && !O()
      ? (function () {
          if ("iPad" === navigator.platform) return !0;
          var t = screen,
            e = t.width / t.height;
          return (
            y([
              "MediaSource" in window,
              !!Element.prototype.webkitRequestFullscreen,
              e > 0.65 && e < 1.53,
            ]) >= 2
          );
        })()
        ? "iPad"
        : "iPhone"
      : t;
  },
  plugins: function () {
    var t = navigator.plugins;
    if (t) {
      for (var e = [], n = 0; n < t.length; ++n) {
        var r = t[n];
        if (r) {
          for (var i = [], s = 0; s < r.length; ++s) {
            var o = r[s];
            i.push({ type: o.type, suffixes: o.suffixes });
          }
          e.push({ name: r.name, description: r.description, mimeTypes: i });
        }
      }
      return e;
    }
  },
  touchSupport: function () {
    var t,
      e = navigator,
      n = 0;
    void 0 !== e.maxTouchPoints
      ? (n = p(e.maxTouchPoints))
      : void 0 !== e.msMaxTouchPoints && (n = e.msMaxTouchPoints);
    try {
      document.createEvent("TouchEvent"), (t = !0);
    } catch (e) {
      t = !1;
    }
    return {
      maxTouchPoints: n,
      touchEvent: t,
      touchStart: "ontouchstart" in window,
    };
  },
  vendor: function () {
    return navigator.vendor || "";
  },
  vendorFlavors: function () {
    for (
      var t = [],
        e = 0,
        n = [
          "chrome",
          "safari",
          "__crWeb",
          "__gCrWeb",
          "yandex",
          "__yb",
          "__ybro",
          "__firefox__",
          "__edgeTrackingPreventionStatistics",
          "webkit",
          "oprt",
          "samsungAr",
          "ucweb",
          "UCShellJava",
          "puffinDevice",
        ];
      e < n.length;
      e++
    ) {
      var r = n[e],
        i = window[r];
      i && "object" == typeof i && t.push(r);
    }
    return t.sort();
  },
  cookiesEnabled: function () {
    var t = document;
    try {
      t.cookie = "cookietest=1; SameSite=Strict;";
      var e = -1 !== t.cookie.indexOf("cookietest=");
      return (
        (t.cookie =
          "cookietest=1; SameSite=Strict; expires=Thu, 01-Jan-1970 00:00:01 GMT"),
        e
      );
    } catch (t) {
      return !1;
    }
  },
  colorGamut: function () {
    for (var t = 0, e = ["rec2020", "p3", "srgb"]; t < e.length; t++) {
      var n = e[t];
      if (matchMedia("(color-gamut: ".concat(n, ")")).matches) return n;
    }
  },
  invertedColors: function () {
    return !!tt("inverted") || (!tt("none") && void 0);
  },
  forcedColors: function () {
    return !!et("active") || (!et("none") && void 0);
  },
  monochrome: function () {
    if (matchMedia("(min-monochrome: 0)").matches) {
      for (var t = 0; t <= 100; ++t)
        if (matchMedia("(max-monochrome: ".concat(t, ")")).matches) return t;
      throw new Error("Too high value");
    }
  },
  contrast: function () {
    return nt("no-preference")
      ? 0
      : nt("high") || nt("more")
        ? 1
        : nt("low") || nt("less")
          ? -1
          : nt("forced")
            ? 10
            : void 0;
  },
  reducedMotion: function () {
    return !!rt("reduce") || (!rt("no-preference") && void 0);
  },
  reducedTransparency: function () {
    return !!it("reduce") || (!it("no-preference") && void 0);
  },
  hdr: function () {
    return !!st("high") || (!st("standard") && void 0);
  },
  math: function () {
    var t,
      e = ot.acos || at,
      n = ot.acosh || at,
      r = ot.asin || at,
      i = ot.asinh || at,
      s = ot.atanh || at,
      o = ot.atan || at,
      a = ot.sin || at,
      c = ot.sinh || at,
      u = ot.cos || at,
      l = ot.cosh || at,
      h = ot.tan || at,
      d = ot.tanh || at,
      f = ot.exp || at,
      p = ot.expm1 || at,
      m = ot.log1p || at;
    return {
      acos: e(0.12312423423423424),
      acosh: n(1e308),
      acoshPf: ((t = 1e154), ot.log(t + ot.sqrt(t * t - 1))),
      asin: r(0.12312423423423424),
      asinh: i(1),
      asinhPf: ot.log(1 + ot.sqrt(2)),
      atanh: s(0.5),
      atanhPf: ot.log(3) / 2,
      atan: o(0.5),
      sin: a(-1e300),
      sinh: c(1),
      sinhPf: ot.exp(1) - 1 / ot.exp(1) / 2,
      cos: u(10.000000000123),
      cosh: l(1),
      coshPf: (ot.exp(1) + 1 / ot.exp(1)) / 2,
      tan: h(-1e300),
      tanh: d(1),
      tanhPf: (ot.exp(2) - 1) / (ot.exp(2) + 1),
      exp: f(1),
      expm1: p(1),
      expm1Pf: ot.exp(1) - 1,
      log1p: m(10),
      log1pPf: ot.log(11),
      powPI: ot.pow(ot.PI, -100),
    };
  },
  pdfViewerEnabled: function () {
    return navigator.pdfViewerEnabled;
  },
  architecture: function () {
    var t = new Float32Array(1),
      e = new Uint8Array(t.buffer);
    return (t[0] = 1 / 0), (t[0] = t[0] - t[0]), e[3];
  },
  applePay: function () {
    var t = window.ApplePaySession;
    if ("function" != typeof (null == t ? void 0 : t.canMakePayments))
      return -1;
    if (
      (function () {
        for (var t = window; ; ) {
          var e = t.parent;
          if (!e || e === t) return !1;
          try {
            if (e.location.origin !== t.location.origin) return !0;
          } catch (t) {
            if (t instanceof Error && "SecurityError" === t.name) return !0;
            throw t;
          }
          t = e;
        }
      })()
    )
      return -3;
    try {
      return t.canMakePayments() ? 1 : 0;
    } catch (t) {
      return (function (t) {
        if (
          t instanceof Error &&
          "InvalidAccessError" === t.name &&
          /\bfrom\b.*\binsecure\b/i.test(t.message)
        )
          return -2;
        throw t;
      })(t);
    }
  },
  privateClickMeasurement: function () {
    var t,
      e = document.createElement("a"),
      n =
        null !== (t = e.attributionSourceId) && void 0 !== t
          ? t
          : e.attributionsourceid;
    return void 0 === n ? void 0 : String(n);
  },
  audioBaseLatency: function () {
    if (!B() && !x()) return -2;
    if (!window.AudioContext) return -1;
    var t = new AudioContext().baseLatency;
    return null == t ? -1 : isFinite(t) ? t : -3;
  },
  dateTimeLocale: function () {
    if (!window.Intl) return -1;
    var t = window.Intl.DateTimeFormat;
    if (!t) return -2;
    var e = t().resolvedOptions().locale;
    return e || "" === e ? e : -3;
  },
  webGlBasics: function (t) {
    var e,
      n,
      r,
      i,
      s,
      o,
      a = pt(t.cache);
    if (!a) return -1;
    if (!wt(a)) return -2;
    var c = vt() ? null : a.getExtension(ft);
    return {
      version:
        (null === (e = a.getParameter(a.VERSION)) || void 0 === e
          ? void 0
          : e.toString()) || "",
      vendor:
        (null === (n = a.getParameter(a.VENDOR)) || void 0 === n
          ? void 0
          : n.toString()) || "",
      vendorUnmasked: c
        ? null === (r = a.getParameter(c.UNMASKED_VENDOR_WEBGL)) || void 0 === r
          ? void 0
          : r.toString()
        : "",
      renderer:
        (null === (i = a.getParameter(a.RENDERER)) || void 0 === i
          ? void 0
          : i.toString()) || "",
      rendererUnmasked: c
        ? null === (s = a.getParameter(c.UNMASKED_RENDERER_WEBGL)) ||
          void 0 === s
          ? void 0
          : s.toString()
        : "",
      shadingLanguageVersion:
        (null === (o = a.getParameter(a.SHADING_LANGUAGE_VERSION)) ||
        void 0 === o
          ? void 0
          : o.toString()) || "",
    };
  },
  webGlExtensions: function (t) {
    var e = pt(t.cache);
    if (!e) return -1;
    if (!wt(e)) return -2;
    var n = e.getSupportedExtensions(),
      r = e.getContextAttributes(),
      i = [],
      s = [],
      o = [],
      a = [],
      c = [];
    if (r)
      for (var u = 0, l = Object.keys(r); u < l.length; u++) {
        var h = l[u];
        s.push("".concat(h, "=").concat(r[h]));
      }
    for (var d = 0, f = gt(e); d < f.length; d++) {
      var p = e[(E = f[d])];
      o.push(
        ""
          .concat(E, "=")
          .concat(p)
          .concat(ut.has(p) ? "=".concat(e.getParameter(p)) : ""),
      );
    }
    if (n)
      for (var m = 0, g = n; m < g.length; m++) {
        var y = g[m];
        if (
          !((y === ft && vt()) || ("WEBGL_polygon_mode" === y && (M() || x())))
        ) {
          var v = e.getExtension(y);
          if (v)
            for (var w = 0, b = gt(v); w < b.length; w++) {
              var E;
              (p = v[(E = b[w])]),
                a.push(
                  ""
                    .concat(E, "=")
                    .concat(p)
                    .concat(lt.has(p) ? "=".concat(e.getParameter(p)) : ""),
                );
            }
          else i.push(y);
        }
      }
    for (var I = 0, T = ht; I < T.length; I++)
      for (var S = T[I], _ = 0, k = dt; _ < k.length; _++) {
        var C = k[_],
          A = mt(e, S, C);
        c.push("".concat(S, ".").concat(C, "=").concat(A.join(",")));
      }
    return (
      a.sort(),
      o.sort(),
      {
        contextAttributes: s,
        parameters: o,
        shaderPrecisions: c,
        extensions: n,
        extensionParameters: a,
        unsupportedExtensions: i,
      }
    );
  },
};
function Et(t) {
  return (function (t, e) {
    var n = (function (t) {
      for (var e = new Uint8Array(t.length), n = 0; n < t.length; n++) {
        var r = t.charCodeAt(n);
        if (r > 127) return new TextEncoder().encode(t);
        e[n] = r;
      }
      return e;
    })(t);
    e = e || 0;
    var r,
      i = [0, n.length],
      s = i[1] % 16,
      o = i[1] - s,
      a = [0, e],
      c = [0, e],
      u = [0, 0],
      l = [0, 0];
    for (r = 0; r < o; r += 16)
      (u[0] = n[r + 4] | (n[r + 5] << 8) | (n[r + 6] << 16) | (n[r + 7] << 24)),
        (u[1] = n[r] | (n[r + 1] << 8) | (n[r + 2] << 16) | (n[r + 3] << 24)),
        (l[0] =
          n[r + 12] | (n[r + 13] << 8) | (n[r + 14] << 16) | (n[r + 15] << 24)),
        (l[1] =
          n[r + 8] | (n[r + 9] << 8) | (n[r + 10] << 16) | (n[r + 11] << 24)),
        b(u, C),
        E(u, 31),
        b(u, A),
        T(a, u),
        E(a, 27),
        w(a, c),
        b(a, N),
        w(a, D),
        b(l, A),
        E(l, 33),
        b(l, C),
        T(c, l),
        E(c, 31),
        w(c, a),
        b(c, N),
        w(c, L);
    (u[0] = 0), (u[1] = 0), (l[0] = 0), (l[1] = 0);
    var h = [0, 0];
    switch (s) {
      case 15:
        (h[1] = n[r + 14]), I(h, 48), T(l, h);
      case 14:
        (h[1] = n[r + 13]), I(h, 40), T(l, h);
      case 13:
        (h[1] = n[r + 12]), I(h, 32), T(l, h);
      case 12:
        (h[1] = n[r + 11]), I(h, 24), T(l, h);
      case 11:
        (h[1] = n[r + 10]), I(h, 16), T(l, h);
      case 10:
        (h[1] = n[r + 9]), I(h, 8), T(l, h);
      case 9:
        (h[1] = n[r + 8]), T(l, h), b(l, A), E(l, 33), b(l, C), T(c, l);
      case 8:
        (h[1] = n[r + 7]), I(h, 56), T(u, h);
      case 7:
        (h[1] = n[r + 6]), I(h, 48), T(u, h);
      case 6:
        (h[1] = n[r + 5]), I(h, 40), T(u, h);
      case 5:
        (h[1] = n[r + 4]), I(h, 32), T(u, h);
      case 4:
        (h[1] = n[r + 3]), I(h, 24), T(u, h);
      case 3:
        (h[1] = n[r + 2]), I(h, 16), T(u, h);
      case 2:
        (h[1] = n[r + 1]), I(h, 8), T(u, h);
      case 1:
        (h[1] = n[r]), T(u, h), b(u, C), E(u, 31), b(u, A), T(a, u);
    }
    return (
      T(a, i),
      T(c, i),
      w(a, c),
      w(c, a),
      k(a),
      k(c),
      w(a, c),
      w(c, a),
      ("00000000" + (a[0] >>> 0).toString(16)).slice(-8) +
        ("00000000" + (a[1] >>> 0).toString(16)).slice(-8) +
        ("00000000" + (c[0] >>> 0).toString(16)).slice(-8) +
        ("00000000" + (c[1] >>> 0).toString(16)).slice(-8)
    );
  })(
    (function (t) {
      for (var e = "", n = 0, r = Object.keys(t).sort(); n < r.length; n++) {
        var i = r[n],
          s = t[i],
          o = "error" in s ? "error" : JSON.stringify(s.value);
        e += ""
          .concat(e ? "|" : "")
          .concat(i.replace(/([:|\\])/g, "\\$1"), ":")
          .concat(o);
      }
      return e;
    })(t),
  );
}
function It(t) {
  return (
    void 0 === t && (t = 50),
    (function (t, e) {
      void 0 === e && (e = 1 / 0);
      var n = window.requestIdleCallback;
      return n
        ? new Promise(function (t) {
            return n.call(
              window,
              function () {
                return t();
              },
              { timeout: e },
            );
          })
        : u(Math.min(t, e));
    })(t, 2 * t)
  );
}
function Tt(t, e) {
  var n = Date.now();
  return {
    get: function (r) {
      return s(this, void 0, void 0, function () {
        var s, a, u;
        return o(this, function (o) {
          switch (o.label) {
            case 0:
              return (s = Date.now()), [4, t()];
            case 1:
              return (
                (a = o.sent()),
                (u = (function (t) {
                  var e,
                    n = (function (t) {
                      var e = (function (t) {
                          if (B()) return 0.4;
                          if (x()) return !O() || (F() && P()) ? 0.3 : 0.5;
                          var e = "value" in t.platform ? t.platform.value : "";
                          return /^Win/.test(e)
                            ? 0.6
                            : /^Mac/.test(e)
                              ? 0.5
                              : 0.7;
                        })(t),
                        n = (function (t) {
                          return v(0.99 + 0.01 * t, 1e-4);
                        })(e);
                      return {
                        score: e,
                        comment:
                          "$ if upgrade to Pro: https://fpjs.dev/pro".replace(
                            /\$/g,
                            "".concat(n),
                          ),
                      };
                    })(t);
                  return {
                    get visitorId() {
                      return void 0 === e && (e = Et(this.components)), e;
                    },
                    set visitorId(t) {
                      e = t;
                    },
                    confidence: n,
                    components: t,
                    version: c,
                  };
                })(a)),
                (e || (null == r ? void 0 : r.debug)) &&
                  console.log(
                    "Copy the text below to get the debug data:\n\n```\nversion: "
                      .concat(u.version, "\nuserAgent: ")
                      .concat(navigator.userAgent, "\ntimeBetweenLoadAndGet: ")
                      .concat(s - n, "\nvisitorId: ")
                      .concat(u.visitorId, "\ncomponents: ")
                      .concat(
                        (function (t) {
                          return JSON.stringify(
                            t,
                            function (t, e) {
                              return e instanceof Error
                                ? i(
                                    {
                                      name: (n = e).name,
                                      message: n.message,
                                      stack:
                                        null === (r = n.stack) || void 0 === r
                                          ? void 0
                                          : r.split("\n"),
                                    },
                                    n,
                                  )
                                : e;
                              var n, r;
                            },
                            2,
                          );
                        })(a),
                        "\n```",
                      ),
                  ),
                [2, u]
              );
          }
        });
      });
    },
  };
}
function St(t) {
  var e;
  return (
    void 0 === t && (t = {}),
    s(this, void 0, void 0, function () {
      var n, r, i;
      return o(this, function (a) {
        switch (a.label) {
          case 0:
            return (
              (null === (e = t.monitoring) || void 0 === e || e) &&
                (function () {
                  if (!(window.__fpjs_d_m || Math.random() >= 0.001))
                    try {
                      var t = new XMLHttpRequest();
                      t.open(
                        "get",
                        "https://m1.openfpcdn.io/fingerprintjs/v".concat(
                          c,
                          "/npm-monitoring",
                        ),
                        !0,
                      ),
                        t.send();
                    } catch (t) {
                      console.error(t);
                    }
                })(),
              (n = t.delayFallback),
              (r = t.debug),
              [4, It(n)]
            );
          case 1:
            return (
              a.sent(),
              (i = (function (t) {
                return (function (t, e, n, r) {
                  var i = Object.keys(t).filter(function (t) {
                      return !(function (t, e) {
                        for (var n = 0, r = t.length; n < r; ++n)
                          if (t[n] === e) return !0;
                        return !1;
                      })(n, t);
                    }),
                    a = f(
                      d(
                        i,
                        function (n) {
                          return (function (t, e) {
                            var n = f(
                              new Promise(function (n) {
                                var r = Date.now();
                                h(t.bind(null, e), function () {
                                  for (
                                    var t = [], e = 0;
                                    e < arguments.length;
                                    e++
                                  )
                                    t[e] = arguments[e];
                                  var i = Date.now() - r;
                                  if (!t[0])
                                    return n(function () {
                                      return { error: t[1], duration: i };
                                    });
                                  var s = t[1];
                                  if (
                                    (function (t) {
                                      return "function" != typeof t;
                                    })(s)
                                  )
                                    return n(function () {
                                      return { value: s, duration: i };
                                    });
                                  n(function () {
                                    return new Promise(function (t) {
                                      var e = Date.now();
                                      h(s, function () {
                                        for (
                                          var n = [], r = 0;
                                          r < arguments.length;
                                          r++
                                        )
                                          n[r] = arguments[r];
                                        var s = i + Date.now() - e;
                                        if (!n[0])
                                          return t({
                                            error: n[1],
                                            duration: s,
                                          });
                                        t({ value: n[1], duration: s });
                                      });
                                    });
                                  });
                                });
                              }),
                            );
                            return function () {
                              return n.then(function (t) {
                                return t();
                              });
                            };
                          })(t[n], e);
                        },
                        r,
                      ),
                    );
                  return function () {
                    return s(this, void 0, void 0, function () {
                      var t, e, n, s;
                      return o(this, function (o) {
                        switch (o.label) {
                          case 0:
                            return [4, a];
                          case 1:
                            return [
                              4,
                              d(
                                o.sent(),
                                function (t) {
                                  return f(t());
                                },
                                r,
                              ),
                            ];
                          case 2:
                            return (t = o.sent()), [4, Promise.all(t)];
                          case 3:
                            for (e = o.sent(), n = {}, s = 0; s < i.length; ++s)
                              n[i[s]] = e[s];
                            return [2, n];
                        }
                      });
                    });
                  };
                })(bt, t, []);
              })({ cache: {}, debug: r })),
              [2, Tt(i, r)]
            );
        }
      });
    })
  );
}
var _t = n(606);
const kt = function (t) {
    const e = [];
    let n = 0;
    for (let r = 0; r < t.length; r++) {
      let i = t.charCodeAt(r);
      i < 128
        ? (e[n++] = i)
        : i < 2048
          ? ((e[n++] = (i >> 6) | 192), (e[n++] = (63 & i) | 128))
          : 55296 == (64512 & i) &&
              r + 1 < t.length &&
              56320 == (64512 & t.charCodeAt(r + 1))
            ? ((i = 65536 + ((1023 & i) << 10) + (1023 & t.charCodeAt(++r))),
              (e[n++] = (i >> 18) | 240),
              (e[n++] = ((i >> 12) & 63) | 128),
              (e[n++] = ((i >> 6) & 63) | 128),
              (e[n++] = (63 & i) | 128))
            : ((e[n++] = (i >> 12) | 224),
              (e[n++] = ((i >> 6) & 63) | 128),
              (e[n++] = (63 & i) | 128));
    }
    return e;
  },
  Ct = {
    byteToCharMap_: null,
    charToByteMap_: null,
    byteToCharMapWebSafe_: null,
    charToByteMapWebSafe_: null,
    ENCODED_VALS_BASE:
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
    get ENCODED_VALS() {
      return this.ENCODED_VALS_BASE + "+/=";
    },
    get ENCODED_VALS_WEBSAFE() {
      return this.ENCODED_VALS_BASE + "-_.";
    },
    HAS_NATIVE_SUPPORT: "function" == typeof atob,
    encodeByteArray(t, e) {
      if (!Array.isArray(t))
        throw Error("encodeByteArray takes an array as a parameter");
      this.init_();
      const n = e ? this.byteToCharMapWebSafe_ : this.byteToCharMap_,
        r = [];
      for (let e = 0; e < t.length; e += 3) {
        const i = t[e],
          s = e + 1 < t.length,
          o = s ? t[e + 1] : 0,
          a = e + 2 < t.length,
          c = a ? t[e + 2] : 0,
          u = i >> 2,
          l = ((3 & i) << 4) | (o >> 4);
        let h = ((15 & o) << 2) | (c >> 6),
          d = 63 & c;
        a || ((d = 64), s || (h = 64)), r.push(n[u], n[l], n[h], n[d]);
      }
      return r.join("");
    },
    encodeString(t, e) {
      return this.HAS_NATIVE_SUPPORT && !e
        ? btoa(t)
        : this.encodeByteArray(kt(t), e);
    },
    decodeString(t, e) {
      return this.HAS_NATIVE_SUPPORT && !e
        ? atob(t)
        : (function (t) {
            const e = [];
            let n = 0,
              r = 0;
            for (; n < t.length; ) {
              const i = t[n++];
              if (i < 128) e[r++] = String.fromCharCode(i);
              else if (i > 191 && i < 224) {
                const s = t[n++];
                e[r++] = String.fromCharCode(((31 & i) << 6) | (63 & s));
              } else if (i > 239 && i < 365) {
                const s =
                  (((7 & i) << 18) |
                    ((63 & t[n++]) << 12) |
                    ((63 & t[n++]) << 6) |
                    (63 & t[n++])) -
                  65536;
                (e[r++] = String.fromCharCode(55296 + (s >> 10))),
                  (e[r++] = String.fromCharCode(56320 + (1023 & s)));
              } else {
                const s = t[n++],
                  o = t[n++];
                e[r++] = String.fromCharCode(
                  ((15 & i) << 12) | ((63 & s) << 6) | (63 & o),
                );
              }
            }
            return e.join("");
          })(this.decodeStringToByteArray(t, e));
    },
    decodeStringToByteArray(t, e) {
      this.init_();
      const n = e ? this.charToByteMapWebSafe_ : this.charToByteMap_,
        r = [];
      for (let e = 0; e < t.length; ) {
        const i = n[t.charAt(e++)],
          s = e < t.length ? n[t.charAt(e)] : 0;
        ++e;
        const o = e < t.length ? n[t.charAt(e)] : 64;
        ++e;
        const a = e < t.length ? n[t.charAt(e)] : 64;
        if ((++e, null == i || null == s || null == o || null == a))
          throw new At();
        const c = (i << 2) | (s >> 4);
        if ((r.push(c), 64 !== o)) {
          const t = ((s << 4) & 240) | (o >> 2);
          if ((r.push(t), 64 !== a)) {
            const t = ((o << 6) & 192) | a;
            r.push(t);
          }
        }
      }
      return r;
    },
    init_() {
      if (!this.byteToCharMap_) {
        (this.byteToCharMap_ = {}),
          (this.charToByteMap_ = {}),
          (this.byteToCharMapWebSafe_ = {}),
          (this.charToByteMapWebSafe_ = {});
        for (let t = 0; t < this.ENCODED_VALS.length; t++)
          (this.byteToCharMap_[t] = this.ENCODED_VALS.charAt(t)),
            (this.charToByteMap_[this.byteToCharMap_[t]] = t),
            (this.byteToCharMapWebSafe_[t] =
              this.ENCODED_VALS_WEBSAFE.charAt(t)),
            (this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[t]] = t),
            t >= this.ENCODED_VALS_BASE.length &&
              ((this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(t)] = t),
              (this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(t)] = t));
      }
    },
  };
class At extends Error {
  constructor() {
    super(...arguments), (this.name = "DecodeBase64StringError");
  }
}
const Nt = function (t) {
    return (function (t) {
      const e = kt(t);
      return Ct.encodeByteArray(e, !0);
    })(t).replace(/\./g, "");
  },
  Dt = () => {
    try {
      return (
        (function () {
          if ("undefined" != typeof self) return self;
          if ("undefined" != typeof window) return window;
          if (void 0 !== n.g) return n.g;
          throw new Error("Unable to locate global object.");
        })().__FIREBASE_DEFAULTS__ ||
        (() => {
          if (void 0 === _t || void 0 === _t.env) return;
          const t = _t.env.__FIREBASE_DEFAULTS__;
          return t ? JSON.parse(t) : void 0;
        })() ||
        (() => {
          if ("undefined" == typeof document) return;
          let t;
          try {
            t = document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/);
          } catch (t) {
            return;
          }
          const e =
            t &&
            (function (t) {
              try {
                return Ct.decodeString(t, !0);
              } catch (t) {
                console.error("base64Decode failed: ", t);
              }
              return null;
            })(t[1]);
          return e && JSON.parse(e);
        })()
      );
    } catch (t) {
      return void console.info(
        `Unable to get __FIREBASE_DEFAULTS__ due to: ${t}`,
      );
    }
  },
  Lt = (t) => {
    const e = ((t) => {
      var e, n;
      return null ===
        (n = null === (e = Dt()) || void 0 === e ? void 0 : e.emulatorHosts) ||
        void 0 === n
        ? void 0
        : n[t];
    })(t);
    if (!e) return;
    const n = e.lastIndexOf(":");
    if (n <= 0 || n + 1 === e.length)
      throw new Error(`Invalid host ${e} with no separate hostname and port!`);
    const r = parseInt(e.substring(n + 1), 10);
    return "[" === e[0] ? [e.substring(1, n - 1), r] : [e.substring(0, n), r];
  },
  Rt = () => {
    var t;
    return null === (t = Dt()) || void 0 === t ? void 0 : t.config;
  };
class Mt {
  constructor() {
    (this.reject = () => {}),
      (this.resolve = () => {}),
      (this.promise = new Promise((t, e) => {
        (this.resolve = t), (this.reject = e);
      }));
  }
  wrapCallback(t) {
    return (e, n) => {
      e ? this.reject(e) : this.resolve(n),
        "function" == typeof t &&
          (this.promise.catch(() => {}), 1 === t.length ? t(e) : t(e, n));
    };
  }
}
class xt extends Error {
  constructor(t, e, n) {
    super(e),
      (this.code = t),
      (this.customData = n),
      (this.name = "FirebaseError"),
      Object.setPrototypeOf(this, xt.prototype),
      Error.captureStackTrace &&
        Error.captureStackTrace(this, Ot.prototype.create);
  }
}
class Ot {
  constructor(t, e, n) {
    (this.service = t), (this.serviceName = e), (this.errors = n);
  }
  create(t, ...e) {
    const n = e[0] || {},
      r = `${this.service}/${t}`,
      i = this.errors[t],
      s = i
        ? (function (t, e) {
            return t.replace(Pt, (t, n) => {
              const r = e[n];
              return null != r ? String(r) : `<${n}?>`;
            });
          })(i, n)
        : "Error",
      o = `${this.serviceName}: ${s} (${r}).`;
    return new xt(r, o, n);
  }
}
const Pt = /\{\$([^}]+)}/g;
function Vt(t, e) {
  if (t === e) return !0;
  const n = Object.keys(t),
    r = Object.keys(e);
  for (const i of n) {
    if (!r.includes(i)) return !1;
    const n = t[i],
      s = e[i];
    if (Ft(n) && Ft(s)) {
      if (!Vt(n, s)) return !1;
    } else if (n !== s) return !1;
  }
  for (const t of r) if (!n.includes(t)) return !1;
  return !0;
}
function Ft(t) {
  return null !== t && "object" == typeof t;
}
function Ut(t) {
  return t && t._delegate ? t._delegate : t;
}
class Bt {
  constructor(t, e, n) {
    (this.name = t),
      (this.instanceFactory = e),
      (this.type = n),
      (this.multipleInstances = !1),
      (this.serviceProps = {}),
      (this.instantiationMode = "LAZY"),
      (this.onInstanceCreated = null);
  }
  setInstantiationMode(t) {
    return (this.instantiationMode = t), this;
  }
  setMultipleInstances(t) {
    return (this.multipleInstances = t), this;
  }
  setServiceProps(t) {
    return (this.serviceProps = t), this;
  }
  setInstanceCreatedCallback(t) {
    return (this.onInstanceCreated = t), this;
  }
}
const jt = "[DEFAULT]";
class zt {
  constructor(t, e) {
    (this.name = t),
      (this.container = e),
      (this.component = null),
      (this.instances = new Map()),
      (this.instancesDeferred = new Map()),
      (this.instancesOptions = new Map()),
      (this.onInitCallbacks = new Map());
  }
  get(t) {
    const e = this.normalizeInstanceIdentifier(t);
    if (!this.instancesDeferred.has(e)) {
      const t = new Mt();
      if (
        (this.instancesDeferred.set(e, t),
        this.isInitialized(e) || this.shouldAutoInitialize())
      )
        try {
          const n = this.getOrInitializeService({ instanceIdentifier: e });
          n && t.resolve(n);
        } catch (t) {}
    }
    return this.instancesDeferred.get(e).promise;
  }
  getImmediate(t) {
    var e;
    const n = this.normalizeInstanceIdentifier(
        null == t ? void 0 : t.identifier,
      ),
      r = null !== (e = null == t ? void 0 : t.optional) && void 0 !== e && e;
    if (!this.isInitialized(n) && !this.shouldAutoInitialize()) {
      if (r) return null;
      throw Error(`Service ${this.name} is not available`);
    }
    try {
      return this.getOrInitializeService({ instanceIdentifier: n });
    } catch (t) {
      if (r) return null;
      throw t;
    }
  }
  getComponent() {
    return this.component;
  }
  setComponent(t) {
    if (t.name !== this.name)
      throw Error(`Mismatching Component ${t.name} for Provider ${this.name}.`);
    if (this.component)
      throw Error(`Component for ${this.name} has already been provided`);
    if (((this.component = t), this.shouldAutoInitialize())) {
      if (
        (function (t) {
          return "EAGER" === t.instantiationMode;
        })(t)
      )
        try {
          this.getOrInitializeService({ instanceIdentifier: jt });
        } catch (t) {}
      for (const [t, e] of this.instancesDeferred.entries()) {
        const n = this.normalizeInstanceIdentifier(t);
        try {
          const t = this.getOrInitializeService({ instanceIdentifier: n });
          e.resolve(t);
        } catch (t) {}
      }
    }
  }
  clearInstance(t = jt) {
    this.instancesDeferred.delete(t),
      this.instancesOptions.delete(t),
      this.instances.delete(t);
  }
  async delete() {
    const t = Array.from(this.instances.values());
    await Promise.all([
      ...t.filter((t) => "INTERNAL" in t).map((t) => t.INTERNAL.delete()),
      ...t.filter((t) => "_delete" in t).map((t) => t._delete()),
    ]);
  }
  isComponentSet() {
    return null != this.component;
  }
  isInitialized(t = jt) {
    return this.instances.has(t);
  }
  getOptions(t = jt) {
    return this.instancesOptions.get(t) || {};
  }
  initialize(t = {}) {
    const { options: e = {} } = t,
      n = this.normalizeInstanceIdentifier(t.instanceIdentifier);
    if (this.isInitialized(n))
      throw Error(`${this.name}(${n}) has already been initialized`);
    if (!this.isComponentSet())
      throw Error(`Component ${this.name} has not been registered yet`);
    const r = this.getOrInitializeService({
      instanceIdentifier: n,
      options: e,
    });
    for (const [t, e] of this.instancesDeferred.entries())
      n === this.normalizeInstanceIdentifier(t) && e.resolve(r);
    return r;
  }
  onInit(t, e) {
    var n;
    const r = this.normalizeInstanceIdentifier(e),
      i =
        null !== (n = this.onInitCallbacks.get(r)) && void 0 !== n
          ? n
          : new Set();
    i.add(t), this.onInitCallbacks.set(r, i);
    const s = this.instances.get(r);
    return (
      s && t(s, r),
      () => {
        i.delete(t);
      }
    );
  }
  invokeOnInitCallbacks(t, e) {
    const n = this.onInitCallbacks.get(e);
    if (n)
      for (const r of n)
        try {
          r(t, e);
        } catch (t) {}
  }
  getOrInitializeService({ instanceIdentifier: t, options: e = {} }) {
    let n = this.instances.get(t);
    if (
      !n &&
      this.component &&
      ((n = this.component.instanceFactory(this.container, {
        instanceIdentifier: ((r = t), r === jt ? void 0 : r),
        options: e,
      })),
      this.instances.set(t, n),
      this.instancesOptions.set(t, e),
      this.invokeOnInitCallbacks(n, t),
      this.component.onInstanceCreated)
    )
      try {
        this.component.onInstanceCreated(this.container, t, n);
      } catch (t) {}
    var r;
    return n || null;
  }
  normalizeInstanceIdentifier(t = jt) {
    return this.component ? (this.component.multipleInstances ? t : jt) : t;
  }
  shouldAutoInitialize() {
    return !!this.component && "EXPLICIT" !== this.component.instantiationMode;
  }
}
class Gt {
  constructor(t) {
    (this.name = t), (this.providers = new Map());
  }
  addComponent(t) {
    const e = this.getProvider(t.name);
    if (e.isComponentSet())
      throw new Error(
        `Component ${t.name} has already been registered with ${this.name}`,
      );
    e.setComponent(t);
  }
  addOrOverwriteComponent(t) {
    this.getProvider(t.name).isComponentSet() && this.providers.delete(t.name),
      this.addComponent(t);
  }
  getProvider(t) {
    if (this.providers.has(t)) return this.providers.get(t);
    const e = new zt(t, this);
    return this.providers.set(t, e), e;
  }
  getProviders() {
    return Array.from(this.providers.values());
  }
}
const qt = [];
var Ht;
!(function (t) {
  (t[(t.DEBUG = 0)] = "DEBUG"),
    (t[(t.VERBOSE = 1)] = "VERBOSE"),
    (t[(t.INFO = 2)] = "INFO"),
    (t[(t.WARN = 3)] = "WARN"),
    (t[(t.ERROR = 4)] = "ERROR"),
    (t[(t.SILENT = 5)] = "SILENT");
})(Ht || (Ht = {}));
const Wt = {
    debug: Ht.DEBUG,
    verbose: Ht.VERBOSE,
    info: Ht.INFO,
    warn: Ht.WARN,
    error: Ht.ERROR,
    silent: Ht.SILENT,
  },
  $t = Ht.INFO,
  Kt = {
    [Ht.DEBUG]: "log",
    [Ht.VERBOSE]: "log",
    [Ht.INFO]: "info",
    [Ht.WARN]: "warn",
    [Ht.ERROR]: "error",
  },
  Xt = (t, e, ...n) => {
    if (e < t.logLevel) return;
    const r = new Date().toISOString(),
      i = Kt[e];
    if (!i)
      throw new Error(
        `Attempted to log a message with an invalid logType (value: ${e})`,
      );
    console[i](`[${r}]  ${t.name}:`, ...n);
  };
class Yt {
  constructor(t) {
    (this.name = t),
      (this._logLevel = $t),
      (this._logHandler = Xt),
      (this._userLogHandler = null),
      qt.push(this);
  }
  get logLevel() {
    return this._logLevel;
  }
  set logLevel(t) {
    if (!(t in Ht))
      throw new TypeError(`Invalid value "${t}" assigned to \`logLevel\``);
    this._logLevel = t;
  }
  setLogLevel(t) {
    this._logLevel = "string" == typeof t ? Wt[t] : t;
  }
  get logHandler() {
    return this._logHandler;
  }
  set logHandler(t) {
    if ("function" != typeof t)
      throw new TypeError("Value assigned to `logHandler` must be a function");
    this._logHandler = t;
  }
  get userLogHandler() {
    return this._userLogHandler;
  }
  set userLogHandler(t) {
    this._userLogHandler = t;
  }
  debug(...t) {
    this._userLogHandler && this._userLogHandler(this, Ht.DEBUG, ...t),
      this._logHandler(this, Ht.DEBUG, ...t);
  }
  log(...t) {
    this._userLogHandler && this._userLogHandler(this, Ht.VERBOSE, ...t),
      this._logHandler(this, Ht.VERBOSE, ...t);
  }
  info(...t) {
    this._userLogHandler && this._userLogHandler(this, Ht.INFO, ...t),
      this._logHandler(this, Ht.INFO, ...t);
  }
  warn(...t) {
    this._userLogHandler && this._userLogHandler(this, Ht.WARN, ...t),
      this._logHandler(this, Ht.WARN, ...t);
  }
  error(...t) {
    this._userLogHandler && this._userLogHandler(this, Ht.ERROR, ...t),
      this._logHandler(this, Ht.ERROR, ...t);
  }
}
let Zt, Qt;
const Jt = new WeakMap(),
  te = new WeakMap(),
  ee = new WeakMap(),
  ne = new WeakMap(),
  re = new WeakMap();
let ie = {
  get(t, e, n) {
    if (t instanceof IDBTransaction) {
      if ("done" === e) return te.get(t);
      if ("objectStoreNames" === e) return t.objectStoreNames || ee.get(t);
      if ("store" === e)
        return n.objectStoreNames[1]
          ? void 0
          : n.objectStore(n.objectStoreNames[0]);
    }
    return oe(t[e]);
  },
  set: (t, e, n) => ((t[e] = n), !0),
  has: (t, e) =>
    (t instanceof IDBTransaction && ("done" === e || "store" === e)) || e in t,
};
function se(t) {
  return "function" == typeof t
    ? (e = t) !== IDBDatabase.prototype.transaction ||
      "objectStoreNames" in IDBTransaction.prototype
      ? (
          Qt ||
          (Qt = [
            IDBCursor.prototype.advance,
            IDBCursor.prototype.continue,
            IDBCursor.prototype.continuePrimaryKey,
          ])
        ).includes(e)
        ? function (...t) {
            return e.apply(ae(this), t), oe(Jt.get(this));
          }
        : function (...t) {
            return oe(e.apply(ae(this), t));
          }
      : function (t, ...n) {
          const r = e.call(ae(this), t, ...n);
          return ee.set(r, t.sort ? t.sort() : [t]), oe(r);
        }
    : (t instanceof IDBTransaction &&
        (function (t) {
          if (te.has(t)) return;
          const e = new Promise((e, n) => {
            const r = () => {
                t.removeEventListener("complete", i),
                  t.removeEventListener("error", s),
                  t.removeEventListener("abort", s);
              },
              i = () => {
                e(), r();
              },
              s = () => {
                n(t.error || new DOMException("AbortError", "AbortError")), r();
              };
            t.addEventListener("complete", i),
              t.addEventListener("error", s),
              t.addEventListener("abort", s);
          });
          te.set(t, e);
        })(t),
      (n = t),
      (
        Zt ||
        (Zt = [
          IDBDatabase,
          IDBObjectStore,
          IDBIndex,
          IDBCursor,
          IDBTransaction,
        ])
      ).some((t) => n instanceof t)
        ? new Proxy(t, ie)
        : t);
  var e, n;
}
function oe(t) {
  if (t instanceof IDBRequest)
    return (function (t) {
      const e = new Promise((e, n) => {
        const r = () => {
            t.removeEventListener("success", i),
              t.removeEventListener("error", s);
          },
          i = () => {
            e(oe(t.result)), r();
          },
          s = () => {
            n(t.error), r();
          };
        t.addEventListener("success", i), t.addEventListener("error", s);
      });
      return (
        e
          .then((e) => {
            e instanceof IDBCursor && Jt.set(e, t);
          })
          .catch(() => {}),
        re.set(e, t),
        e
      );
    })(t);
  if (ne.has(t)) return ne.get(t);
  const e = se(t);
  return e !== t && (ne.set(t, e), re.set(e, t)), e;
}
const ae = (t) => re.get(t),
  ce = ["get", "getKey", "getAll", "getAllKeys", "count"],
  ue = ["put", "add", "delete", "clear"],
  le = new Map();
function he(t, e) {
  if (!(t instanceof IDBDatabase) || e in t || "string" != typeof e) return;
  if (le.get(e)) return le.get(e);
  const n = e.replace(/FromIndex$/, ""),
    r = e !== n,
    i = ue.includes(n);
  if (
    !(n in (r ? IDBIndex : IDBObjectStore).prototype) ||
    (!i && !ce.includes(n))
  )
    return;
  const s = async function (t, ...e) {
    const s = this.transaction(t, i ? "readwrite" : "readonly");
    let o = s.store;
    return (
      r && (o = o.index(e.shift())),
      (await Promise.all([o[n](...e), i && s.done]))[0]
    );
  };
  return le.set(e, s), s;
}
var de;
(de = ie),
  (ie = {
    ...de,
    get: (t, e, n) => he(t, e) || de.get(t, e, n),
    has: (t, e) => !!he(t, e) || de.has(t, e),
  });
class fe {
  constructor(t) {
    this.container = t;
  }
  getPlatformInfoString() {
    return this.container
      .getProviders()
      .map((t) => {
        if (
          (function (t) {
            const e = t.getComponent();
            return "VERSION" === (null == e ? void 0 : e.type);
          })(t)
        ) {
          const e = t.getImmediate();
          return `${e.library}/${e.version}`;
        }
        return null;
      })
      .filter((t) => t)
      .join(" ");
  }
}
const pe = "@firebase/app",
  me = "0.11.4",
  ge = new Yt("@firebase/app"),
  ye = "@firebase/app-compat",
  ve = "@firebase/analytics-compat",
  we = "@firebase/analytics",
  be = "@firebase/app-check-compat",
  Ee = "@firebase/app-check",
  Ie = "@firebase/auth",
  Te = "@firebase/auth-compat",
  Se = "@firebase/database",
  _e = "@firebase/data-connect",
  ke = "@firebase/database-compat",
  Ce = "@firebase/functions",
  Ae = "@firebase/functions-compat",
  Ne = "@firebase/installations",
  De = "@firebase/installations-compat",
  Le = "@firebase/messaging",
  Re = "@firebase/messaging-compat",
  Me = "@firebase/performance",
  xe = "@firebase/performance-compat",
  Oe = "@firebase/remote-config",
  Pe = "@firebase/remote-config-compat",
  Ve = "@firebase/storage",
  Fe = "@firebase/storage-compat",
  Ue = "@firebase/firestore",
  Be = "@firebase/vertexai",
  je = "@firebase/firestore-compat",
  ze = "firebase",
  Ge = "[DEFAULT]",
  qe = {
    [pe]: "fire-core",
    [ye]: "fire-core-compat",
    [we]: "fire-analytics",
    [ve]: "fire-analytics-compat",
    [Ee]: "fire-app-check",
    [be]: "fire-app-check-compat",
    [Ie]: "fire-auth",
    [Te]: "fire-auth-compat",
    [Se]: "fire-rtdb",
    [_e]: "fire-data-connect",
    [ke]: "fire-rtdb-compat",
    [Ce]: "fire-fn",
    [Ae]: "fire-fn-compat",
    [Ne]: "fire-iid",
    [De]: "fire-iid-compat",
    [Le]: "fire-fcm",
    [Re]: "fire-fcm-compat",
    [Me]: "fire-perf",
    [xe]: "fire-perf-compat",
    [Oe]: "fire-rc",
    [Pe]: "fire-rc-compat",
    [Ve]: "fire-gcs",
    [Fe]: "fire-gcs-compat",
    [Ue]: "fire-fst",
    [je]: "fire-fst-compat",
    [Be]: "fire-vertex",
    "fire-js": "fire-js",
    [ze]: "fire-js-all",
  },
  He = new Map(),
  We = new Map(),
  $e = new Map();
function Ke(t, e) {
  try {
    t.container.addComponent(e);
  } catch (n) {
    ge.debug(
      `Component ${e.name} failed to register with FirebaseApp ${t.name}`,
      n,
    );
  }
}
function Xe(t) {
  const e = t.name;
  if ($e.has(e))
    return (
      ge.debug(`There were multiple attempts to register component ${e}.`), !1
    );
  $e.set(e, t);
  for (const e of He.values()) Ke(e, t);
  for (const e of We.values()) Ke(e, t);
  return !0;
}
const Ye = new Ot("app", "Firebase", {
  "no-app":
    "No Firebase App '{$appName}' has been created - call initializeApp() first",
  "bad-app-name": "Illegal App name: '{$appName}'",
  "duplicate-app":
    "Firebase App named '{$appName}' already exists with different options or config",
  "app-deleted": "Firebase App named '{$appName}' already deleted",
  "server-app-deleted": "Firebase Server App has been deleted",
  "no-options":
    "Need to provide options, when not being deployed to hosting via source.",
  "invalid-app-argument":
    "firebase.{$appName}() takes either no argument or a Firebase App instance.",
  "invalid-log-argument":
    "First argument to `onLog` must be null or a function.",
  "idb-open":
    "Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.",
  "idb-get":
    "Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.",
  "idb-set":
    "Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.",
  "idb-delete":
    "Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.",
  "finalization-registry-not-supported":
    "FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.",
  "invalid-server-app-environment":
    "FirebaseServerApp is not for use in browser environments.",
});
class Ze {
  constructor(t, e, n) {
    (this._isDeleted = !1),
      (this._options = Object.assign({}, t)),
      (this._config = Object.assign({}, e)),
      (this._name = e.name),
      (this._automaticDataCollectionEnabled = e.automaticDataCollectionEnabled),
      (this._container = n),
      this.container.addComponent(new Bt("app", () => this, "PUBLIC"));
  }
  get automaticDataCollectionEnabled() {
    return this.checkDestroyed(), this._automaticDataCollectionEnabled;
  }
  set automaticDataCollectionEnabled(t) {
    this.checkDestroyed(), (this._automaticDataCollectionEnabled = t);
  }
  get name() {
    return this.checkDestroyed(), this._name;
  }
  get options() {
    return this.checkDestroyed(), this._options;
  }
  get config() {
    return this.checkDestroyed(), this._config;
  }
  get container() {
    return this._container;
  }
  get isDeleted() {
    return this._isDeleted;
  }
  set isDeleted(t) {
    this._isDeleted = t;
  }
  checkDestroyed() {
    if (this.isDeleted) throw Ye.create("app-deleted", { appName: this._name });
  }
}
function Qe(t, e = {}) {
  let n = t;
  "object" != typeof e && (e = { name: e });
  const r = Object.assign({ name: Ge, automaticDataCollectionEnabled: !1 }, e),
    i = r.name;
  if ("string" != typeof i || !i)
    throw Ye.create("bad-app-name", { appName: String(i) });
  if ((n || (n = Rt()), !n)) throw Ye.create("no-options");
  const s = He.get(i);
  if (s) {
    if (Vt(n, s.options) && Vt(r, s.config)) return s;
    throw Ye.create("duplicate-app", { appName: i });
  }
  const o = new Gt(i);
  for (const t of $e.values()) o.addComponent(t);
  const a = new Ze(n, r, o);
  return He.set(i, a), a;
}
function Je(t, e, n) {
  var r;
  let i = null !== (r = qe[t]) && void 0 !== r ? r : t;
  n && (i += `-${n}`);
  const s = i.match(/\s|\//),
    o = e.match(/\s|\//);
  if (s || o) {
    const t = [`Unable to register library "${i}" with version "${e}":`];
    return (
      s &&
        t.push(
          `library name "${i}" contains illegal characters (whitespace or "/")`,
        ),
      s && o && t.push("and"),
      o &&
        t.push(
          `version name "${e}" contains illegal characters (whitespace or "/")`,
        ),
      void ge.warn(t.join(" "))
    );
  }
  Xe(new Bt(`${i}-version`, () => ({ library: i, version: e }), "VERSION"));
}
const tn = "firebase-heartbeat-store";
let en = null;
function nn() {
  return (
    en ||
      (en = (function (
        t,
        e,
        { blocked: n, upgrade: r, blocking: i, terminated: s } = {},
      ) {
        const o = indexedDB.open(t, e),
          a = oe(o);
        return (
          r &&
            o.addEventListener("upgradeneeded", (t) => {
              r(oe(o.result), t.oldVersion, t.newVersion, oe(o.transaction), t);
            }),
          n &&
            o.addEventListener("blocked", (t) =>
              n(t.oldVersion, t.newVersion, t),
            ),
          a
            .then((t) => {
              s && t.addEventListener("close", () => s()),
                i &&
                  t.addEventListener("versionchange", (t) =>
                    i(t.oldVersion, t.newVersion, t),
                  );
            })
            .catch(() => {}),
          a
        );
      })("firebase-heartbeat-database", 1, {
        upgrade: (t, e) => {
          if (0 === e)
            try {
              t.createObjectStore(tn);
            } catch (t) {
              console.warn(t);
            }
        },
      }).catch((t) => {
        throw Ye.create("idb-open", { originalErrorMessage: t.message });
      })),
    en
  );
}
async function rn(t, e) {
  try {
    const n = (await nn()).transaction(tn, "readwrite"),
      r = n.objectStore(tn);
    await r.put(e, sn(t)), await n.done;
  } catch (t) {
    if (t instanceof xt) ge.warn(t.message);
    else {
      const e = Ye.create("idb-set", {
        originalErrorMessage: null == t ? void 0 : t.message,
      });
      ge.warn(e.message);
    }
  }
}
function sn(t) {
  return `${t.name}!${t.options.appId}`;
}
class on {
  constructor(t) {
    (this.container = t), (this._heartbeatsCache = null);
    const e = this.container.getProvider("app").getImmediate();
    (this._storage = new cn(e)),
      (this._heartbeatsCachePromise = this._storage
        .read()
        .then((t) => ((this._heartbeatsCache = t), t)));
  }
  async triggerHeartbeat() {
    var t, e;
    try {
      const n = this.container
          .getProvider("platform-logger")
          .getImmediate()
          .getPlatformInfoString(),
        r = an();
      if (
        null ==
          (null === (t = this._heartbeatsCache) || void 0 === t
            ? void 0
            : t.heartbeats) &&
        ((this._heartbeatsCache = await this._heartbeatsCachePromise),
        null ==
          (null === (e = this._heartbeatsCache) || void 0 === e
            ? void 0
            : e.heartbeats))
      )
        return;
      if (
        this._heartbeatsCache.lastSentHeartbeatDate === r ||
        this._heartbeatsCache.heartbeats.some((t) => t.date === r)
      )
        return;
      if (
        (this._heartbeatsCache.heartbeats.push({ date: r, agent: n }),
        this._heartbeatsCache.heartbeats.length > 30)
      ) {
        const t = (function (t) {
          if (0 === t.length) return -1;
          let e = 0,
            n = t[0].date;
          for (let r = 1; r < t.length; r++)
            t[r].date < n && ((n = t[r].date), (e = r));
          return e;
        })(this._heartbeatsCache.heartbeats);
        this._heartbeatsCache.heartbeats.splice(t, 1);
      }
      return this._storage.overwrite(this._heartbeatsCache);
    } catch (t) {
      ge.warn(t);
    }
  }
  async getHeartbeatsHeader() {
    var t;
    try {
      if (
        (null === this._heartbeatsCache && (await this._heartbeatsCachePromise),
        null ==
          (null === (t = this._heartbeatsCache) || void 0 === t
            ? void 0
            : t.heartbeats) || 0 === this._heartbeatsCache.heartbeats.length)
      )
        return "";
      const e = an(),
        { heartbeatsToSend: n, unsentEntries: r } = (function (t, e = 1024) {
          const n = [];
          let r = t.slice();
          for (const i of t) {
            const t = n.find((t) => t.agent === i.agent);
            if (t) {
              if ((t.dates.push(i.date), un(n) > e)) {
                t.dates.pop();
                break;
              }
            } else if (
              (n.push({ agent: i.agent, dates: [i.date] }), un(n) > e)
            ) {
              n.pop();
              break;
            }
            r = r.slice(1);
          }
          return { heartbeatsToSend: n, unsentEntries: r };
        })(this._heartbeatsCache.heartbeats),
        i = Nt(JSON.stringify({ version: 2, heartbeats: n }));
      return (
        (this._heartbeatsCache.lastSentHeartbeatDate = e),
        r.length > 0
          ? ((this._heartbeatsCache.heartbeats = r),
            await this._storage.overwrite(this._heartbeatsCache))
          : ((this._heartbeatsCache.heartbeats = []),
            this._storage.overwrite(this._heartbeatsCache)),
        i
      );
    } catch (t) {
      return ge.warn(t), "";
    }
  }
}
function an() {
  return new Date().toISOString().substring(0, 10);
}
class cn {
  constructor(t) {
    (this.app = t),
      (this._canUseIndexedDBPromise = this.runIndexedDBEnvironmentCheck());
  }
  async runIndexedDBEnvironmentCheck() {
    return (
      !!(function () {
        try {
          return "object" == typeof indexedDB;
        } catch (t) {
          return !1;
        }
      })() &&
      new Promise((t, e) => {
        try {
          let n = !0;
          const r = "validate-browser-context-for-indexeddb-analytics-module",
            i = self.indexedDB.open(r);
          (i.onsuccess = () => {
            i.result.close(), n || self.indexedDB.deleteDatabase(r), t(!0);
          }),
            (i.onupgradeneeded = () => {
              n = !1;
            }),
            (i.onerror = () => {
              var t;
              e(
                (null === (t = i.error) || void 0 === t ? void 0 : t.message) ||
                  "",
              );
            });
        } catch (t) {
          e(t);
        }
      })
        .then(() => !0)
        .catch(() => !1)
    );
  }
  async read() {
    if (await this._canUseIndexedDBPromise) {
      const t = await (async function (t) {
        try {
          const e = (await nn()).transaction(tn),
            n = await e.objectStore(tn).get(sn(t));
          return await e.done, n;
        } catch (t) {
          if (t instanceof xt) ge.warn(t.message);
          else {
            const e = Ye.create("idb-get", {
              originalErrorMessage: null == t ? void 0 : t.message,
            });
            ge.warn(e.message);
          }
        }
      })(this.app);
      return (null == t ? void 0 : t.heartbeats) ? t : { heartbeats: [] };
    }
    return { heartbeats: [] };
  }
  async overwrite(t) {
    var e;
    if (await this._canUseIndexedDBPromise) {
      const n = await this.read();
      return rn(this.app, {
        lastSentHeartbeatDate:
          null !== (e = t.lastSentHeartbeatDate) && void 0 !== e
            ? e
            : n.lastSentHeartbeatDate,
        heartbeats: t.heartbeats,
      });
    }
  }
  async add(t) {
    var e;
    if (await this._canUseIndexedDBPromise) {
      const n = await this.read();
      return rn(this.app, {
        lastSentHeartbeatDate:
          null !== (e = t.lastSentHeartbeatDate) && void 0 !== e
            ? e
            : n.lastSentHeartbeatDate,
        heartbeats: [...n.heartbeats, ...t.heartbeats],
      });
    }
  }
}
function un(t) {
  return Nt(JSON.stringify({ version: 2, heartbeats: t })).length;
}
Xe(new Bt("platform-logger", (t) => new fe(t), "PRIVATE")),
  Xe(new Bt("heartbeat", (t) => new on(t), "PRIVATE")),
  Je(pe, me, ""),
  Je(pe, me, "esm2017"),
  Je("fire-js", "");
var ln,
  hn,
  dn =
    "undefined" != typeof globalThis
      ? globalThis
      : "undefined" != typeof window
        ? window
        : "undefined" != typeof global
          ? global
          : "undefined" != typeof self
            ? self
            : {},
  fn = {};
(function () {
  var t;
  function e() {
    (this.blockSize = -1),
      (this.blockSize = 64),
      (this.g = Array(4)),
      (this.B = Array(this.blockSize)),
      (this.o = this.h = 0),
      this.s();
  }
  function n(t, e, n) {
    n || (n = 0);
    var r = Array(16);
    if ("string" == typeof e)
      for (var i = 0; 16 > i; ++i)
        r[i] =
          e.charCodeAt(n++) |
          (e.charCodeAt(n++) << 8) |
          (e.charCodeAt(n++) << 16) |
          (e.charCodeAt(n++) << 24);
    else
      for (i = 0; 16 > i; ++i)
        r[i] = e[n++] | (e[n++] << 8) | (e[n++] << 16) | (e[n++] << 24);
    (e = t.g[0]), (n = t.g[1]), (i = t.g[2]);
    var s = t.g[3],
      o = (e + (s ^ (n & (i ^ s))) + r[0] + 3614090360) & 4294967295;
    (o =
      ((n =
        (i =
          (s =
            (e =
              (n =
                (i =
                  (s =
                    (e =
                      (n =
                        (i =
                          (s =
                            (e =
                              (n =
                                (i =
                                  (s =
                                    (e =
                                      (n =
                                        (i =
                                          (s =
                                            (e =
                                              (n =
                                                (i =
                                                  (s =
                                                    (e =
                                                      (n =
                                                        (i =
                                                          (s =
                                                            (e =
                                                              (n =
                                                                (i =
                                                                  (s =
                                                                    (e =
                                                                      (n =
                                                                        (i =
                                                                          (s =
                                                                            (e =
                                                                              (n =
                                                                                (i =
                                                                                  (s =
                                                                                    (e =
                                                                                      (n =
                                                                                        (i =
                                                                                          (s =
                                                                                            (e =
                                                                                              (n =
                                                                                                (i =
                                                                                                  (s =
                                                                                                    (e =
                                                                                                      (n =
                                                                                                        (i =
                                                                                                          (s =
                                                                                                            (e =
                                                                                                              (n =
                                                                                                                (i =
                                                                                                                  (s =
                                                                                                                    (e =
                                                                                                                      (n =
                                                                                                                        (i =
                                                                                                                          (s =
                                                                                                                            (e =
                                                                                                                              n +
                                                                                                                              (((o <<
                                                                                                                                7) &
                                                                                                                                4294967295) |
                                                                                                                                (o >>>
                                                                                                                                  25))) +
                                                                                                                            ((((o =
                                                                                                                              (s +
                                                                                                                                (i ^
                                                                                                                                  (e &
                                                                                                                                    (n ^
                                                                                                                                      i))) +
                                                                                                                                r[1] +
                                                                                                                                3905402710) &
                                                                                                                              4294967295) <<
                                                                                                                              12) &
                                                                                                                              4294967295) |
                                                                                                                              (o >>>
                                                                                                                                20))) +
                                                                                                                          ((((o =
                                                                                                                            (i +
                                                                                                                              (n ^
                                                                                                                                (s &
                                                                                                                                  (e ^
                                                                                                                                    n))) +
                                                                                                                              r[2] +
                                                                                                                              606105819) &
                                                                                                                            4294967295) <<
                                                                                                                            17) &
                                                                                                                            4294967295) |
                                                                                                                            (o >>>
                                                                                                                              15))) +
                                                                                                                        ((((o =
                                                                                                                          (n +
                                                                                                                            (e ^
                                                                                                                              (i &
                                                                                                                                (s ^
                                                                                                                                  e))) +
                                                                                                                            r[3] +
                                                                                                                            3250441966) &
                                                                                                                          4294967295) <<
                                                                                                                          22) &
                                                                                                                          4294967295) |
                                                                                                                          (o >>>
                                                                                                                            10))) +
                                                                                                                      ((((o =
                                                                                                                        (e +
                                                                                                                          (s ^
                                                                                                                            (n &
                                                                                                                              (i ^
                                                                                                                                s))) +
                                                                                                                          r[4] +
                                                                                                                          4118548399) &
                                                                                                                        4294967295) <<
                                                                                                                        7) &
                                                                                                                        4294967295) |
                                                                                                                        (o >>>
                                                                                                                          25))) +
                                                                                                                    ((((o =
                                                                                                                      (s +
                                                                                                                        (i ^
                                                                                                                          (e &
                                                                                                                            (n ^
                                                                                                                              i))) +
                                                                                                                        r[5] +
                                                                                                                        1200080426) &
                                                                                                                      4294967295) <<
                                                                                                                      12) &
                                                                                                                      4294967295) |
                                                                                                                      (o >>>
                                                                                                                        20))) +
                                                                                                                  ((((o =
                                                                                                                    (i +
                                                                                                                      (n ^
                                                                                                                        (s &
                                                                                                                          (e ^
                                                                                                                            n))) +
                                                                                                                      r[6] +
                                                                                                                      2821735955) &
                                                                                                                    4294967295) <<
                                                                                                                    17) &
                                                                                                                    4294967295) |
                                                                                                                    (o >>>
                                                                                                                      15))) +
                                                                                                                ((((o =
                                                                                                                  (n +
                                                                                                                    (e ^
                                                                                                                      (i &
                                                                                                                        (s ^
                                                                                                                          e))) +
                                                                                                                    r[7] +
                                                                                                                    4249261313) &
                                                                                                                  4294967295) <<
                                                                                                                  22) &
                                                                                                                  4294967295) |
                                                                                                                  (o >>>
                                                                                                                    10))) +
                                                                                                              ((((o =
                                                                                                                (e +
                                                                                                                  (s ^
                                                                                                                    (n &
                                                                                                                      (i ^
                                                                                                                        s))) +
                                                                                                                  r[8] +
                                                                                                                  1770035416) &
                                                                                                                4294967295) <<
                                                                                                                7) &
                                                                                                                4294967295) |
                                                                                                                (o >>>
                                                                                                                  25))) +
                                                                                                            ((((o =
                                                                                                              (s +
                                                                                                                (i ^
                                                                                                                  (e &
                                                                                                                    (n ^
                                                                                                                      i))) +
                                                                                                                r[9] +
                                                                                                                2336552879) &
                                                                                                              4294967295) <<
                                                                                                              12) &
                                                                                                              4294967295) |
                                                                                                              (o >>>
                                                                                                                20))) +
                                                                                                          ((((o =
                                                                                                            (i +
                                                                                                              (n ^
                                                                                                                (s &
                                                                                                                  (e ^
                                                                                                                    n))) +
                                                                                                              r[10] +
                                                                                                              4294925233) &
                                                                                                            4294967295) <<
                                                                                                            17) &
                                                                                                            4294967295) |
                                                                                                            (o >>>
                                                                                                              15))) +
                                                                                                        ((((o =
                                                                                                          (n +
                                                                                                            (e ^
                                                                                                              (i &
                                                                                                                (s ^
                                                                                                                  e))) +
                                                                                                            r[11] +
                                                                                                            2304563134) &
                                                                                                          4294967295) <<
                                                                                                          22) &
                                                                                                          4294967295) |
                                                                                                          (o >>>
                                                                                                            10))) +
                                                                                                      ((((o =
                                                                                                        (e +
                                                                                                          (s ^
                                                                                                            (n &
                                                                                                              (i ^
                                                                                                                s))) +
                                                                                                          r[12] +
                                                                                                          1804603682) &
                                                                                                        4294967295) <<
                                                                                                        7) &
                                                                                                        4294967295) |
                                                                                                        (o >>>
                                                                                                          25))) +
                                                                                                    ((((o =
                                                                                                      (s +
                                                                                                        (i ^
                                                                                                          (e &
                                                                                                            (n ^
                                                                                                              i))) +
                                                                                                        r[13] +
                                                                                                        4254626195) &
                                                                                                      4294967295) <<
                                                                                                      12) &
                                                                                                      4294967295) |
                                                                                                      (o >>>
                                                                                                        20))) +
                                                                                                  ((((o =
                                                                                                    (i +
                                                                                                      (n ^
                                                                                                        (s &
                                                                                                          (e ^
                                                                                                            n))) +
                                                                                                      r[14] +
                                                                                                      2792965006) &
                                                                                                    4294967295) <<
                                                                                                    17) &
                                                                                                    4294967295) |
                                                                                                    (o >>>
                                                                                                      15))) +
                                                                                                ((((o =
                                                                                                  (n +
                                                                                                    (e ^
                                                                                                      (i &
                                                                                                        (s ^
                                                                                                          e))) +
                                                                                                    r[15] +
                                                                                                    1236535329) &
                                                                                                  4294967295) <<
                                                                                                  22) &
                                                                                                  4294967295) |
                                                                                                  (o >>>
                                                                                                    10))) +
                                                                                              ((((o =
                                                                                                (e +
                                                                                                  (i ^
                                                                                                    (s &
                                                                                                      (n ^
                                                                                                        i))) +
                                                                                                  r[1] +
                                                                                                  4129170786) &
                                                                                                4294967295) <<
                                                                                                5) &
                                                                                                4294967295) |
                                                                                                (o >>>
                                                                                                  27))) +
                                                                                            ((((o =
                                                                                              (s +
                                                                                                (n ^
                                                                                                  (i &
                                                                                                    (e ^
                                                                                                      n))) +
                                                                                                r[6] +
                                                                                                3225465664) &
                                                                                              4294967295) <<
                                                                                              9) &
                                                                                              4294967295) |
                                                                                              (o >>>
                                                                                                23))) +
                                                                                          ((((o =
                                                                                            (i +
                                                                                              (e ^
                                                                                                (n &
                                                                                                  (s ^
                                                                                                    e))) +
                                                                                              r[11] +
                                                                                              643717713) &
                                                                                            4294967295) <<
                                                                                            14) &
                                                                                            4294967295) |
                                                                                            (o >>>
                                                                                              18))) +
                                                                                        ((((o =
                                                                                          (n +
                                                                                            (s ^
                                                                                              (e &
                                                                                                (i ^
                                                                                                  s))) +
                                                                                            r[0] +
                                                                                            3921069994) &
                                                                                          4294967295) <<
                                                                                          20) &
                                                                                          4294967295) |
                                                                                          (o >>>
                                                                                            12))) +
                                                                                      ((((o =
                                                                                        (e +
                                                                                          (i ^
                                                                                            (s &
                                                                                              (n ^
                                                                                                i))) +
                                                                                          r[5] +
                                                                                          3593408605) &
                                                                                        4294967295) <<
                                                                                        5) &
                                                                                        4294967295) |
                                                                                        (o >>>
                                                                                          27))) +
                                                                                    ((((o =
                                                                                      (s +
                                                                                        (n ^
                                                                                          (i &
                                                                                            (e ^
                                                                                              n))) +
                                                                                        r[10] +
                                                                                        38016083) &
                                                                                      4294967295) <<
                                                                                      9) &
                                                                                      4294967295) |
                                                                                      (o >>>
                                                                                        23))) +
                                                                                  ((((o =
                                                                                    (i +
                                                                                      (e ^
                                                                                        (n &
                                                                                          (s ^
                                                                                            e))) +
                                                                                      r[15] +
                                                                                      3634488961) &
                                                                                    4294967295) <<
                                                                                    14) &
                                                                                    4294967295) |
                                                                                    (o >>>
                                                                                      18))) +
                                                                                ((((o =
                                                                                  (n +
                                                                                    (s ^
                                                                                      (e &
                                                                                        (i ^
                                                                                          s))) +
                                                                                    r[4] +
                                                                                    3889429448) &
                                                                                  4294967295) <<
                                                                                  20) &
                                                                                  4294967295) |
                                                                                  (o >>>
                                                                                    12))) +
                                                                              ((((o =
                                                                                (e +
                                                                                  (i ^
                                                                                    (s &
                                                                                      (n ^
                                                                                        i))) +
                                                                                  r[9] +
                                                                                  568446438) &
                                                                                4294967295) <<
                                                                                5) &
                                                                                4294967295) |
                                                                                (o >>>
                                                                                  27))) +
                                                                            ((((o =
                                                                              (s +
                                                                                (n ^
                                                                                  (i &
                                                                                    (e ^
                                                                                      n))) +
                                                                                r[14] +
                                                                                3275163606) &
                                                                              4294967295) <<
                                                                              9) &
                                                                              4294967295) |
                                                                              (o >>>
                                                                                23))) +
                                                                          ((((o =
                                                                            (i +
                                                                              (e ^
                                                                                (n &
                                                                                  (s ^
                                                                                    e))) +
                                                                              r[3] +
                                                                              4107603335) &
                                                                            4294967295) <<
                                                                            14) &
                                                                            4294967295) |
                                                                            (o >>>
                                                                              18))) +
                                                                        ((((o =
                                                                          (n +
                                                                            (s ^
                                                                              (e &
                                                                                (i ^
                                                                                  s))) +
                                                                            r[8] +
                                                                            1163531501) &
                                                                          4294967295) <<
                                                                          20) &
                                                                          4294967295) |
                                                                          (o >>>
                                                                            12))) +
                                                                      ((((o =
                                                                        (e +
                                                                          (i ^
                                                                            (s &
                                                                              (n ^
                                                                                i))) +
                                                                          r[13] +
                                                                          2850285829) &
                                                                        4294967295) <<
                                                                        5) &
                                                                        4294967295) |
                                                                        (o >>>
                                                                          27))) +
                                                                    ((((o =
                                                                      (s +
                                                                        (n ^
                                                                          (i &
                                                                            (e ^
                                                                              n))) +
                                                                        r[2] +
                                                                        4243563512) &
                                                                      4294967295) <<
                                                                      9) &
                                                                      4294967295) |
                                                                      (o >>>
                                                                        23))) +
                                                                  ((((o =
                                                                    (i +
                                                                      (e ^
                                                                        (n &
                                                                          (s ^
                                                                            e))) +
                                                                      r[7] +
                                                                      1735328473) &
                                                                    4294967295) <<
                                                                    14) &
                                                                    4294967295) |
                                                                    (o >>>
                                                                      18))) +
                                                                ((((o =
                                                                  (n +
                                                                    (s ^
                                                                      (e &
                                                                        (i ^
                                                                          s))) +
                                                                    r[12] +
                                                                    2368359562) &
                                                                  4294967295) <<
                                                                  20) &
                                                                  4294967295) |
                                                                  (o >>> 12))) +
                                                              ((((o =
                                                                (e +
                                                                  (n ^ i ^ s) +
                                                                  r[5] +
                                                                  4294588738) &
                                                                4294967295) <<
                                                                4) &
                                                                4294967295) |
                                                                (o >>> 28))) +
                                                            ((((o =
                                                              (s +
                                                                (e ^ n ^ i) +
                                                                r[8] +
                                                                2272392833) &
                                                              4294967295) <<
                                                              11) &
                                                              4294967295) |
                                                              (o >>> 21))) +
                                                          ((((o =
                                                            (i +
                                                              (s ^ e ^ n) +
                                                              r[11] +
                                                              1839030562) &
                                                            4294967295) <<
                                                            16) &
                                                            4294967295) |
                                                            (o >>> 16))) +
                                                        ((((o =
                                                          (n +
                                                            (i ^ s ^ e) +
                                                            r[14] +
                                                            4259657740) &
                                                          4294967295) <<
                                                          23) &
                                                          4294967295) |
                                                          (o >>> 9))) +
                                                      ((((o =
                                                        (e +
                                                          (n ^ i ^ s) +
                                                          r[1] +
                                                          2763975236) &
                                                        4294967295) <<
                                                        4) &
                                                        4294967295) |
                                                        (o >>> 28))) +
                                                    ((((o =
                                                      (s +
                                                        (e ^ n ^ i) +
                                                        r[4] +
                                                        1272893353) &
                                                      4294967295) <<
                                                      11) &
                                                      4294967295) |
                                                      (o >>> 21))) +
                                                  ((((o =
                                                    (i +
                                                      (s ^ e ^ n) +
                                                      r[7] +
                                                      4139469664) &
                                                    4294967295) <<
                                                    16) &
                                                    4294967295) |
                                                    (o >>> 16))) +
                                                ((((o =
                                                  (n +
                                                    (i ^ s ^ e) +
                                                    r[10] +
                                                    3200236656) &
                                                  4294967295) <<
                                                  23) &
                                                  4294967295) |
                                                  (o >>> 9))) +
                                              ((((o =
                                                (e +
                                                  (n ^ i ^ s) +
                                                  r[13] +
                                                  681279174) &
                                                4294967295) <<
                                                4) &
                                                4294967295) |
                                                (o >>> 28))) +
                                            ((((o =
                                              (s +
                                                (e ^ n ^ i) +
                                                r[0] +
                                                3936430074) &
                                              4294967295) <<
                                              11) &
                                              4294967295) |
                                              (o >>> 21))) +
                                          ((((o =
                                            (i +
                                              (s ^ e ^ n) +
                                              r[3] +
                                              3572445317) &
                                            4294967295) <<
                                            16) &
                                            4294967295) |
                                            (o >>> 16))) +
                                        ((((o =
                                          (n + (i ^ s ^ e) + r[6] + 76029189) &
                                          4294967295) <<
                                          23) &
                                          4294967295) |
                                          (o >>> 9))) +
                                      ((((o =
                                        (e + (n ^ i ^ s) + r[9] + 3654602809) &
                                        4294967295) <<
                                        4) &
                                        4294967295) |
                                        (o >>> 28))) +
                                    ((((o =
                                      (s + (e ^ n ^ i) + r[12] + 3873151461) &
                                      4294967295) <<
                                      11) &
                                      4294967295) |
                                      (o >>> 21))) +
                                  ((((o =
                                    (i + (s ^ e ^ n) + r[15] + 530742520) &
                                    4294967295) <<
                                    16) &
                                    4294967295) |
                                    (o >>> 16))) +
                                ((((o =
                                  (n + (i ^ s ^ e) + r[2] + 3299628645) &
                                  4294967295) <<
                                  23) &
                                  4294967295) |
                                  (o >>> 9))) +
                              ((((o =
                                (e + (i ^ (n | ~s)) + r[0] + 4096336452) &
                                4294967295) <<
                                6) &
                                4294967295) |
                                (o >>> 26))) +
                            ((((o =
                              (s + (n ^ (e | ~i)) + r[7] + 1126891415) &
                              4294967295) <<
                              10) &
                              4294967295) |
                              (o >>> 22))) +
                          ((((o =
                            (i + (e ^ (s | ~n)) + r[14] + 2878612391) &
                            4294967295) <<
                            15) &
                            4294967295) |
                            (o >>> 17))) +
                        ((((o =
                          (n + (s ^ (i | ~e)) + r[5] + 4237533241) &
                          4294967295) <<
                          21) &
                          4294967295) |
                          (o >>> 11))) +
                      ((((o =
                        (e + (i ^ (n | ~s)) + r[12] + 1700485571) &
                        4294967295) <<
                        6) &
                        4294967295) |
                        (o >>> 26))) +
                    ((((o =
                      (s + (n ^ (e | ~i)) + r[3] + 2399980690) & 4294967295) <<
                      10) &
                      4294967295) |
                      (o >>> 22))) +
                  ((((o =
                    (i + (e ^ (s | ~n)) + r[10] + 4293915773) & 4294967295) <<
                    15) &
                    4294967295) |
                    (o >>> 17))) +
                ((((o =
                  (n + (s ^ (i | ~e)) + r[1] + 2240044497) & 4294967295) <<
                  21) &
                  4294967295) |
                  (o >>> 11))) +
              ((((o = (e + (i ^ (n | ~s)) + r[8] + 1873313359) & 4294967295) <<
                6) &
                4294967295) |
                (o >>> 26))) +
            ((((o = (s + (n ^ (e | ~i)) + r[15] + 4264355552) & 4294967295) <<
              10) &
              4294967295) |
              (o >>> 22))) +
          ((((o = (i + (e ^ (s | ~n)) + r[6] + 2734768916) & 4294967295) <<
            15) &
            4294967295) |
            (o >>> 17))) +
        ((((o = (n + (s ^ (i | ~e)) + r[13] + 1309151649) & 4294967295) << 21) &
          4294967295) |
          (o >>> 11))) +
        ((s =
          (e =
            n +
            ((((o = (e + (i ^ (n | ~s)) + r[4] + 4149444226) & 4294967295) <<
              6) &
              4294967295) |
              (o >>> 26))) +
          ((((o = (s + (n ^ (e | ~i)) + r[11] + 3174756917) & 4294967295) <<
            10) &
            4294967295) |
            (o >>> 22))) ^
          ((i =
            s +
            ((((o = (i + (e ^ (s | ~n)) + r[2] + 718787259) & 4294967295) <<
              15) &
              4294967295) |
              (o >>> 17))) |
            ~e)) +
        r[9] +
        3951481745) &
      4294967295),
      (t.g[0] = (t.g[0] + e) & 4294967295),
      (t.g[1] =
        (t.g[1] + (i + (((o << 21) & 4294967295) | (o >>> 11)))) & 4294967295),
      (t.g[2] = (t.g[2] + i) & 4294967295),
      (t.g[3] = (t.g[3] + s) & 4294967295);
  }
  function r(t, e) {
    this.h = e;
    for (var n = [], r = !0, i = t.length - 1; 0 <= i; i--) {
      var s = 0 | t[i];
      (r && s == e) || ((n[i] = s), (r = !1));
    }
    this.g = n;
  }
  !(function (t, e) {
    function n() {}
    (n.prototype = e.prototype),
      (t.D = e.prototype),
      (t.prototype = new n()),
      (t.prototype.constructor = t),
      (t.C = function (t, n, r) {
        for (
          var i = Array(arguments.length - 2), s = 2;
          s < arguments.length;
          s++
        )
          i[s - 2] = arguments[s];
        return e.prototype[n].apply(t, i);
      });
  })(e, function () {
    this.blockSize = -1;
  }),
    (e.prototype.s = function () {
      (this.g[0] = 1732584193),
        (this.g[1] = 4023233417),
        (this.g[2] = 2562383102),
        (this.g[3] = 271733878),
        (this.o = this.h = 0);
    }),
    (e.prototype.u = function (t, e) {
      void 0 === e && (e = t.length);
      for (var r = e - this.blockSize, i = this.B, s = this.h, o = 0; o < e; ) {
        if (0 == s) for (; o <= r; ) n(this, t, o), (o += this.blockSize);
        if ("string" == typeof t) {
          for (; o < e; )
            if (((i[s++] = t.charCodeAt(o++)), s == this.blockSize)) {
              n(this, i), (s = 0);
              break;
            }
        } else
          for (; o < e; )
            if (((i[s++] = t[o++]), s == this.blockSize)) {
              n(this, i), (s = 0);
              break;
            }
      }
      (this.h = s), (this.o += e);
    }),
    (e.prototype.v = function () {
      var t = Array(
        (56 > this.h ? this.blockSize : 2 * this.blockSize) - this.h,
      );
      t[0] = 128;
      for (var e = 1; e < t.length - 8; ++e) t[e] = 0;
      var n = 8 * this.o;
      for (e = t.length - 8; e < t.length; ++e) (t[e] = 255 & n), (n /= 256);
      for (this.u(t), t = Array(16), e = n = 0; 4 > e; ++e)
        for (var r = 0; 32 > r; r += 8) t[n++] = (this.g[e] >>> r) & 255;
      return t;
    });
  var i = {};
  function s(t) {
    return -128 <= t && 128 > t
      ? (function (t) {
          var e = i;
          return Object.prototype.hasOwnProperty.call(e, t)
            ? e[t]
            : (e[t] = (function (t) {
                return new r([0 | t], 0 > t ? -1 : 0);
              })(t));
        })(t)
      : new r([0 | t], 0 > t ? -1 : 0);
  }
  function o(t) {
    if (isNaN(t) || !isFinite(t)) return a;
    if (0 > t) return d(o(-t));
    for (var e = [], n = 1, i = 0; t >= n; i++)
      (e[i] = (t / n) | 0), (n *= 4294967296);
    return new r(e, 0);
  }
  var a = s(0),
    c = s(1),
    u = s(16777216);
  function l(t) {
    if (0 != t.h) return !1;
    for (var e = 0; e < t.g.length; e++) if (0 != t.g[e]) return !1;
    return !0;
  }
  function h(t) {
    return -1 == t.h;
  }
  function d(t) {
    for (var e = t.g.length, n = [], i = 0; i < e; i++) n[i] = ~t.g[i];
    return new r(n, ~t.h).add(c);
  }
  function f(t, e) {
    return t.add(d(e));
  }
  function p(t, e) {
    for (; (65535 & t[e]) != t[e]; )
      (t[e + 1] += t[e] >>> 16), (t[e] &= 65535), e++;
  }
  function m(t, e) {
    (this.g = t), (this.h = e);
  }
  function g(t, e) {
    if (l(e)) throw Error("division by zero");
    if (l(t)) return new m(a, a);
    if (h(t)) return (e = g(d(t), e)), new m(d(e.g), d(e.h));
    if (h(e)) return (e = g(t, d(e))), new m(d(e.g), e.h);
    if (30 < t.g.length) {
      if (h(t) || h(e))
        throw Error("slowDivide_ only works with positive integers.");
      for (var n = c, r = e; 0 >= r.l(t); ) (n = y(n)), (r = y(r));
      var i = v(n, 1),
        s = v(r, 1);
      for (r = v(r, 2), n = v(n, 2); !l(r); ) {
        var u = s.add(r);
        0 >= u.l(t) && ((i = i.add(n)), (s = u)), (r = v(r, 1)), (n = v(n, 1));
      }
      return (e = f(t, i.j(e))), new m(i, e);
    }
    for (i = a; 0 <= t.l(e); ) {
      for (
        n = Math.max(1, Math.floor(t.m() / e.m())),
          r =
            48 >= (r = Math.ceil(Math.log(n) / Math.LN2))
              ? 1
              : Math.pow(2, r - 48),
          u = (s = o(n)).j(e);
        h(u) || 0 < u.l(t);

      )
        u = (s = o((n -= r))).j(e);
      l(s) && (s = c), (i = i.add(s)), (t = f(t, u));
    }
    return new m(i, t);
  }
  function y(t) {
    for (var e = t.g.length + 1, n = [], i = 0; i < e; i++)
      n[i] = (t.i(i) << 1) | (t.i(i - 1) >>> 31);
    return new r(n, t.h);
  }
  function v(t, e) {
    var n = e >> 5;
    e %= 32;
    for (var i = t.g.length - n, s = [], o = 0; o < i; o++)
      s[o] =
        0 < e ? (t.i(o + n) >>> e) | (t.i(o + n + 1) << (32 - e)) : t.i(o + n);
    return new r(s, t.h);
  }
  ((t = r.prototype).m = function () {
    if (h(this)) return -d(this).m();
    for (var t = 0, e = 1, n = 0; n < this.g.length; n++) {
      var r = this.i(n);
      (t += (0 <= r ? r : 4294967296 + r) * e), (e *= 4294967296);
    }
    return t;
  }),
    (t.toString = function (t) {
      if (2 > (t = t || 10) || 36 < t) throw Error("radix out of range: " + t);
      if (l(this)) return "0";
      if (h(this)) return "-" + d(this).toString(t);
      for (var e = o(Math.pow(t, 6)), n = this, r = ""; ; ) {
        var i = g(n, e).g,
          s = ((0 < (n = f(n, i.j(e))).g.length ? n.g[0] : n.h) >>> 0).toString(
            t,
          );
        if (l((n = i))) return s + r;
        for (; 6 > s.length; ) s = "0" + s;
        r = s + r;
      }
    }),
    (t.i = function (t) {
      return 0 > t ? 0 : t < this.g.length ? this.g[t] : this.h;
    }),
    (t.l = function (t) {
      return h((t = f(this, t))) ? -1 : l(t) ? 0 : 1;
    }),
    (t.abs = function () {
      return h(this) ? d(this) : this;
    }),
    (t.add = function (t) {
      for (
        var e = Math.max(this.g.length, t.g.length), n = [], i = 0, s = 0;
        s <= e;
        s++
      ) {
        var o = i + (65535 & this.i(s)) + (65535 & t.i(s)),
          a = (o >>> 16) + (this.i(s) >>> 16) + (t.i(s) >>> 16);
        (i = a >>> 16), (o &= 65535), (a &= 65535), (n[s] = (a << 16) | o);
      }
      return new r(n, -2147483648 & n[n.length - 1] ? -1 : 0);
    }),
    (t.j = function (t) {
      if (l(this) || l(t)) return a;
      if (h(this)) return h(t) ? d(this).j(d(t)) : d(d(this).j(t));
      if (h(t)) return d(this.j(d(t)));
      if (0 > this.l(u) && 0 > t.l(u)) return o(this.m() * t.m());
      for (var e = this.g.length + t.g.length, n = [], i = 0; i < 2 * e; i++)
        n[i] = 0;
      for (i = 0; i < this.g.length; i++)
        for (var s = 0; s < t.g.length; s++) {
          var c = this.i(i) >>> 16,
            f = 65535 & this.i(i),
            m = t.i(s) >>> 16,
            g = 65535 & t.i(s);
          (n[2 * i + 2 * s] += f * g),
            p(n, 2 * i + 2 * s),
            (n[2 * i + 2 * s + 1] += c * g),
            p(n, 2 * i + 2 * s + 1),
            (n[2 * i + 2 * s + 1] += f * m),
            p(n, 2 * i + 2 * s + 1),
            (n[2 * i + 2 * s + 2] += c * m),
            p(n, 2 * i + 2 * s + 2);
        }
      for (i = 0; i < e; i++) n[i] = (n[2 * i + 1] << 16) | n[2 * i];
      for (i = e; i < 2 * e; i++) n[i] = 0;
      return new r(n, 0);
    }),
    (t.A = function (t) {
      return g(this, t).h;
    }),
    (t.and = function (t) {
      for (
        var e = Math.max(this.g.length, t.g.length), n = [], i = 0;
        i < e;
        i++
      )
        n[i] = this.i(i) & t.i(i);
      return new r(n, this.h & t.h);
    }),
    (t.or = function (t) {
      for (
        var e = Math.max(this.g.length, t.g.length), n = [], i = 0;
        i < e;
        i++
      )
        n[i] = this.i(i) | t.i(i);
      return new r(n, this.h | t.h);
    }),
    (t.xor = function (t) {
      for (
        var e = Math.max(this.g.length, t.g.length), n = [], i = 0;
        i < e;
        i++
      )
        n[i] = this.i(i) ^ t.i(i);
      return new r(n, this.h ^ t.h);
    }),
    (e.prototype.digest = e.prototype.v),
    (e.prototype.reset = e.prototype.s),
    (e.prototype.update = e.prototype.u),
    (hn = fn.Md5 = e),
    (r.prototype.add = r.prototype.add),
    (r.prototype.multiply = r.prototype.j),
    (r.prototype.modulo = r.prototype.A),
    (r.prototype.compare = r.prototype.l),
    (r.prototype.toNumber = r.prototype.m),
    (r.prototype.toString = r.prototype.toString),
    (r.prototype.getBits = r.prototype.i),
    (r.fromNumber = o),
    (r.fromString = function t(e, n) {
      if (0 == e.length) throw Error("number format error: empty string");
      if (2 > (n = n || 10) || 36 < n) throw Error("radix out of range: " + n);
      if ("-" == e.charAt(0)) return d(t(e.substring(1), n));
      if (0 <= e.indexOf("-"))
        throw Error('number format error: interior "-" character');
      for (var r = o(Math.pow(n, 8)), i = a, s = 0; s < e.length; s += 8) {
        var c = Math.min(8, e.length - s),
          u = parseInt(e.substring(s, s + c), n);
        8 > c
          ? ((c = o(Math.pow(n, c))), (i = i.j(c).add(o(u))))
          : (i = (i = i.j(r)).add(o(u)));
      }
      return i;
    }),
    (ln = fn.Integer = r);
}).apply(
  void 0 !== dn
    ? dn
    : "undefined" != typeof self
      ? self
      : "undefined" != typeof window
        ? window
        : {},
);
var pn,
  mn,
  gn,
  yn,
  vn,
  wn,
  bn,
  En,
  In =
    "undefined" != typeof globalThis
      ? globalThis
      : "undefined" != typeof window
        ? window
        : "undefined" != typeof global
          ? global
          : "undefined" != typeof self
            ? self
            : {},
  Tn = {};
(function () {
  var t,
    e =
      "function" == typeof Object.defineProperties
        ? Object.defineProperty
        : function (t, e, n) {
            return (
              t == Array.prototype || t == Object.prototype || (t[e] = n.value),
              t
            );
          },
    n = (function (t) {
      t = [
        "object" == typeof globalThis && globalThis,
        t,
        "object" == typeof window && window,
        "object" == typeof self && self,
        "object" == typeof In && In,
      ];
      for (var e = 0; e < t.length; ++e) {
        var n = t[e];
        if (n && n.Math == Math) return n;
      }
      throw Error("Cannot find global object");
    })(this);
  !(function (t, r) {
    if (r)
      t: {
        var i = n;
        t = t.split(".");
        for (var s = 0; s < t.length - 1; s++) {
          var o = t[s];
          if (!(o in i)) break t;
          i = i[o];
        }
        (r = r((s = i[(t = t[t.length - 1])]))) != s &&
          null != r &&
          e(i, t, { configurable: !0, writable: !0, value: r });
      }
  })("Array.prototype.values", function (t) {
    return (
      t ||
      function () {
        return (function (t, e) {
          t instanceof String && (t += "");
          var n = 0,
            r = !1,
            i = {
              next: function () {
                if (!r && n < t.length) {
                  var i = n++;
                  return { value: e(0, t[i]), done: !1 };
                }
                return (r = !0), { done: !0, value: void 0 };
              },
            };
          return (
            (i[Symbol.iterator] = function () {
              return i;
            }),
            i
          );
        })(this, function (t, e) {
          return e;
        });
      }
    );
  });
  var r = r || {},
    i = this || self;
  function s(t) {
    var e = typeof t;
    return (
      "array" ==
        (e =
          "object" != e ? e : t ? (Array.isArray(t) ? "array" : e) : "null") ||
      ("object" == e && "number" == typeof t.length)
    );
  }
  function o(t) {
    var e = typeof t;
    return ("object" == e && null != t) || "function" == e;
  }
  function a(t, e, n) {
    return t.call.apply(t.bind, arguments);
  }
  function c(t, e, n) {
    if (!t) throw Error();
    if (2 < arguments.length) {
      var r = Array.prototype.slice.call(arguments, 2);
      return function () {
        var n = Array.prototype.slice.call(arguments);
        return Array.prototype.unshift.apply(n, r), t.apply(e, n);
      };
    }
    return function () {
      return t.apply(e, arguments);
    };
  }
  function u(t, e, n) {
    return (u =
      Function.prototype.bind &&
      -1 != Function.prototype.bind.toString().indexOf("native code")
        ? a
        : c).apply(null, arguments);
  }
  function l(t, e) {
    var n = Array.prototype.slice.call(arguments, 1);
    return function () {
      var e = n.slice();
      return e.push.apply(e, arguments), t.apply(this, e);
    };
  }
  function h(t, e) {
    function n() {}
    (n.prototype = e.prototype),
      (t.aa = e.prototype),
      (t.prototype = new n()),
      (t.prototype.constructor = t),
      (t.Qb = function (t, n, r) {
        for (
          var i = Array(arguments.length - 2), s = 2;
          s < arguments.length;
          s++
        )
          i[s - 2] = arguments[s];
        return e.prototype[n].apply(t, i);
      });
  }
  function d(t) {
    const e = t.length;
    if (0 < e) {
      const n = Array(e);
      for (let r = 0; r < e; r++) n[r] = t[r];
      return n;
    }
    return [];
  }
  function f(t, e) {
    for (let e = 1; e < arguments.length; e++) {
      const n = arguments[e];
      if (s(n)) {
        const e = t.length || 0,
          r = n.length || 0;
        t.length = e + r;
        for (let i = 0; i < r; i++) t[e + i] = n[i];
      } else t.push(n);
    }
  }
  function p(t) {
    return /^[\s\xa0]*$/.test(t);
  }
  function m() {
    var t = i.navigator;
    return t && (t = t.userAgent) ? t : "";
  }
  function g(t) {
    return g[" "](t), t;
  }
  g[" "] = function () {};
  var y = !(
    -1 == m().indexOf("Gecko") ||
    (-1 != m().toLowerCase().indexOf("webkit") && -1 == m().indexOf("Edge")) ||
    -1 != m().indexOf("Trident") ||
    -1 != m().indexOf("MSIE") ||
    -1 != m().indexOf("Edge")
  );
  function v(t, e, n) {
    for (const r in t) e.call(n, t[r], r, t);
  }
  function w(t) {
    const e = {};
    for (const n in t) e[n] = t[n];
    return e;
  }
  const b =
    "constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(
      " ",
    );
  function E(t, e) {
    let n, r;
    for (let e = 1; e < arguments.length; e++) {
      for (n in ((r = arguments[e]), r)) t[n] = r[n];
      for (let e = 0; e < b.length; e++)
        (n = b[e]), Object.prototype.hasOwnProperty.call(r, n) && (t[n] = r[n]);
    }
  }
  function I(t) {
    var e = 1;
    t = t.split(":");
    const n = [];
    for (; 0 < e && t.length; ) n.push(t.shift()), e--;
    return t.length && n.push(t.join(":")), n;
  }
  function T(t) {
    i.setTimeout(() => {
      throw t;
    }, 0);
  }
  function S() {
    var t = N;
    let e = null;
    return (
      t.g &&
        ((e = t.g), (t.g = t.g.next), t.g || (t.h = null), (e.next = null)),
      e
    );
  }
  var _ = new (class {
    constructor(t, e) {
      (this.i = t), (this.j = e), (this.h = 0), (this.g = null);
    }
    get() {
      let t;
      return (
        0 < this.h
          ? (this.h--, (t = this.g), (this.g = t.next), (t.next = null))
          : (t = this.i()),
        t
      );
    }
  })(
    () => new k(),
    (t) => t.reset(),
  );
  class k {
    constructor() {
      this.next = this.g = this.h = null;
    }
    set(t, e) {
      (this.h = t), (this.g = e), (this.next = null);
    }
    reset() {
      this.next = this.g = this.h = null;
    }
  }
  let C,
    A = !1,
    N = new (class {
      constructor() {
        this.h = this.g = null;
      }
      add(t, e) {
        const n = _.get();
        n.set(t, e), this.h ? (this.h.next = n) : (this.g = n), (this.h = n);
      }
    })(),
    D = () => {
      const t = i.Promise.resolve(void 0);
      C = () => {
        t.then(L);
      };
    };
  var L = () => {
    for (var t; (t = S()); ) {
      try {
        t.h.call(t.g);
      } catch (t) {
        T(t);
      }
      var e = _;
      e.j(t), 100 > e.h && (e.h++, (t.next = e.g), (e.g = t));
    }
    A = !1;
  };
  function R() {
    (this.s = this.s), (this.C = this.C);
  }
  function M(t, e) {
    (this.type = t), (this.g = this.target = e), (this.defaultPrevented = !1);
  }
  (R.prototype.s = !1),
    (R.prototype.ma = function () {
      this.s || ((this.s = !0), this.N());
    }),
    (R.prototype.N = function () {
      if (this.C) for (; this.C.length; ) this.C.shift()();
    }),
    (M.prototype.h = function () {
      this.defaultPrevented = !0;
    });
  var x = (function () {
    if (!i.addEventListener || !Object.defineProperty) return !1;
    var t = !1,
      e = Object.defineProperty({}, "passive", {
        get: function () {
          t = !0;
        },
      });
    try {
      const t = () => {};
      i.addEventListener("test", t, e), i.removeEventListener("test", t, e);
    } catch (t) {}
    return t;
  })();
  function O(t, e) {
    if (
      (M.call(this, t ? t.type : ""),
      (this.relatedTarget = this.g = this.target = null),
      (this.button =
        this.screenY =
        this.screenX =
        this.clientY =
        this.clientX =
          0),
      (this.key = ""),
      (this.metaKey = this.shiftKey = this.altKey = this.ctrlKey = !1),
      (this.state = null),
      (this.pointerId = 0),
      (this.pointerType = ""),
      (this.i = null),
      t)
    ) {
      var n = (this.type = t.type),
        r =
          t.changedTouches && t.changedTouches.length
            ? t.changedTouches[0]
            : null;
      if (
        ((this.target = t.target || t.srcElement),
        (this.g = e),
        (e = t.relatedTarget))
      ) {
        if (y) {
          t: {
            try {
              g(e.nodeName);
              var i = !0;
              break t;
            } catch (t) {}
            i = !1;
          }
          i || (e = null);
        }
      } else
        "mouseover" == n
          ? (e = t.fromElement)
          : "mouseout" == n && (e = t.toElement);
      (this.relatedTarget = e),
        r
          ? ((this.clientX = void 0 !== r.clientX ? r.clientX : r.pageX),
            (this.clientY = void 0 !== r.clientY ? r.clientY : r.pageY),
            (this.screenX = r.screenX || 0),
            (this.screenY = r.screenY || 0))
          : ((this.clientX = void 0 !== t.clientX ? t.clientX : t.pageX),
            (this.clientY = void 0 !== t.clientY ? t.clientY : t.pageY),
            (this.screenX = t.screenX || 0),
            (this.screenY = t.screenY || 0)),
        (this.button = t.button),
        (this.key = t.key || ""),
        (this.ctrlKey = t.ctrlKey),
        (this.altKey = t.altKey),
        (this.shiftKey = t.shiftKey),
        (this.metaKey = t.metaKey),
        (this.pointerId = t.pointerId || 0),
        (this.pointerType =
          "string" == typeof t.pointerType
            ? t.pointerType
            : P[t.pointerType] || ""),
        (this.state = t.state),
        (this.i = t),
        t.defaultPrevented && O.aa.h.call(this);
    }
  }
  h(O, M);
  var P = { 2: "touch", 3: "pen", 4: "mouse" };
  O.prototype.h = function () {
    O.aa.h.call(this);
    var t = this.i;
    t.preventDefault ? t.preventDefault() : (t.returnValue = !1);
  };
  var V = "closure_listenable_" + ((1e6 * Math.random()) | 0),
    F = 0;
  function U(t, e, n, r, i) {
    (this.listener = t),
      (this.proxy = null),
      (this.src = e),
      (this.type = n),
      (this.capture = !!r),
      (this.ha = i),
      (this.key = ++F),
      (this.da = this.fa = !1);
  }
  function B(t) {
    (t.da = !0),
      (t.listener = null),
      (t.proxy = null),
      (t.src = null),
      (t.ha = null);
  }
  function j(t) {
    (this.src = t), (this.g = {}), (this.h = 0);
  }
  function z(t, e) {
    var n = e.type;
    if (n in t.g) {
      var r,
        i = t.g[n],
        s = Array.prototype.indexOf.call(i, e, void 0);
      (r = 0 <= s) && Array.prototype.splice.call(i, s, 1),
        r && (B(e), 0 == t.g[n].length && (delete t.g[n], t.h--));
    }
  }
  function G(t, e, n, r) {
    for (var i = 0; i < t.length; ++i) {
      var s = t[i];
      if (!s.da && s.listener == e && s.capture == !!n && s.ha == r) return i;
    }
    return -1;
  }
  j.prototype.add = function (t, e, n, r, i) {
    var s = t.toString();
    (t = this.g[s]) || ((t = this.g[s] = []), this.h++);
    var o = G(t, e, r, i);
    return (
      -1 < o
        ? ((e = t[o]), n || (e.fa = !1))
        : (((e = new U(e, this.src, s, !!r, i)).fa = n), t.push(e)),
      e
    );
  };
  var q = "closure_lm_" + ((1e6 * Math.random()) | 0),
    H = {};
  function W(t, e, n, r, i) {
    if (r && r.once) return K(t, e, n, r, i);
    if (Array.isArray(e)) {
      for (var s = 0; s < e.length; s++) W(t, e[s], n, r, i);
      return null;
    }
    return (
      (n = et(n)),
      t && t[V] ? t.K(e, n, o(r) ? !!r.capture : !!r, i) : $(t, e, n, !1, r, i)
    );
  }
  function $(t, e, n, r, i, s) {
    if (!e) throw Error("Invalid event type");
    var a = o(i) ? !!i.capture : !!i,
      c = J(t);
    if ((c || (t[q] = c = new j(t)), (n = c.add(e, n, r, a, s)).proxy))
      return n;
    if (
      ((r = (function () {
        const t = Q;
        return function e(n) {
          return t.call(e.src, e.listener, n);
        };
      })()),
      (n.proxy = r),
      (r.src = t),
      (r.listener = n),
      t.addEventListener)
    )
      x || (i = a),
        void 0 === i && (i = !1),
        t.addEventListener(e.toString(), r, i);
    else if (t.attachEvent) t.attachEvent(Z(e.toString()), r);
    else {
      if (!t.addListener || !t.removeListener)
        throw Error("addEventListener and attachEvent are unavailable.");
      t.addListener(r);
    }
    return n;
  }
  function K(t, e, n, r, i) {
    if (Array.isArray(e)) {
      for (var s = 0; s < e.length; s++) K(t, e[s], n, r, i);
      return null;
    }
    return (
      (n = et(n)),
      t && t[V] ? t.L(e, n, o(r) ? !!r.capture : !!r, i) : $(t, e, n, !0, r, i)
    );
  }
  function X(t, e, n, r, i) {
    if (Array.isArray(e))
      for (var s = 0; s < e.length; s++) X(t, e[s], n, r, i);
    else
      (r = o(r) ? !!r.capture : !!r),
        (n = et(n)),
        t && t[V]
          ? ((t = t.i),
            (e = String(e).toString()) in t.g &&
              -1 < (n = G((s = t.g[e]), n, r, i)) &&
              (B(s[n]),
              Array.prototype.splice.call(s, n, 1),
              0 == s.length && (delete t.g[e], t.h--)))
          : t &&
            (t = J(t)) &&
            ((e = t.g[e.toString()]),
            (t = -1),
            e && (t = G(e, n, r, i)),
            (n = -1 < t ? e[t] : null) && Y(n));
  }
  function Y(t) {
    if ("number" != typeof t && t && !t.da) {
      var e = t.src;
      if (e && e[V]) z(e.i, t);
      else {
        var n = t.type,
          r = t.proxy;
        e.removeEventListener
          ? e.removeEventListener(n, r, t.capture)
          : e.detachEvent
            ? e.detachEvent(Z(n), r)
            : e.addListener && e.removeListener && e.removeListener(r),
          (n = J(e))
            ? (z(n, t), 0 == n.h && ((n.src = null), (e[q] = null)))
            : B(t);
      }
    }
  }
  function Z(t) {
    return t in H ? H[t] : (H[t] = "on" + t);
  }
  function Q(t, e) {
    if (t.da) t = !0;
    else {
      e = new O(e, this);
      var n = t.listener,
        r = t.ha || t.src;
      t.fa && Y(t), (t = n.call(r, e));
    }
    return t;
  }
  function J(t) {
    return (t = t[q]) instanceof j ? t : null;
  }
  var tt = "__closure_events_fn_" + ((1e9 * Math.random()) >>> 0);
  function et(t) {
    return "function" == typeof t
      ? t
      : (t[tt] ||
          (t[tt] = function (e) {
            return t.handleEvent(e);
          }),
        t[tt]);
  }
  function nt() {
    R.call(this), (this.i = new j(this)), (this.M = this), (this.F = null);
  }
  function rt(t, e) {
    var n,
      r = t.F;
    if (r) for (n = []; r; r = r.F) n.push(r);
    if (((t = t.M), (r = e.type || e), "string" == typeof e)) e = new M(e, t);
    else if (e instanceof M) e.target = e.target || t;
    else {
      var i = e;
      E((e = new M(r, t)), i);
    }
    if (((i = !0), n))
      for (var s = n.length - 1; 0 <= s; s--) {
        var o = (e.g = n[s]);
        i = it(o, r, !0, e) && i;
      }
    if (((i = it((o = e.g = t), r, !0, e) && i), (i = it(o, r, !1, e) && i), n))
      for (s = 0; s < n.length; s++) i = it((o = e.g = n[s]), r, !1, e) && i;
  }
  function it(t, e, n, r) {
    if (!(e = t.i.g[String(e)])) return !0;
    e = e.concat();
    for (var i = !0, s = 0; s < e.length; ++s) {
      var o = e[s];
      if (o && !o.da && o.capture == n) {
        var a = o.listener,
          c = o.ha || o.src;
        o.fa && z(t.i, o), (i = !1 !== a.call(c, r) && i);
      }
    }
    return i && !r.defaultPrevented;
  }
  function st(t, e, n) {
    if ("function" == typeof t) n && (t = u(t, n));
    else {
      if (!t || "function" != typeof t.handleEvent)
        throw Error("Invalid listener argument");
      t = u(t.handleEvent, t);
    }
    return 2147483647 < Number(e) ? -1 : i.setTimeout(t, e || 0);
  }
  function ot(t) {
    t.g = st(() => {
      (t.g = null), t.i && ((t.i = !1), ot(t));
    }, t.l);
    const e = t.h;
    (t.h = null), t.m.apply(null, e);
  }
  h(nt, R),
    (nt.prototype[V] = !0),
    (nt.prototype.removeEventListener = function (t, e, n, r) {
      X(this, t, e, n, r);
    }),
    (nt.prototype.N = function () {
      if ((nt.aa.N.call(this), this.i)) {
        var t,
          e = this.i;
        for (t in e.g) {
          for (var n = e.g[t], r = 0; r < n.length; r++) B(n[r]);
          delete e.g[t], e.h--;
        }
      }
      this.F = null;
    }),
    (nt.prototype.K = function (t, e, n, r) {
      return this.i.add(String(t), e, !1, n, r);
    }),
    (nt.prototype.L = function (t, e, n, r) {
      return this.i.add(String(t), e, !0, n, r);
    });
  class at extends R {
    constructor(t, e) {
      super(),
        (this.m = t),
        (this.l = e),
        (this.h = null),
        (this.i = !1),
        (this.g = null);
    }
    j(t) {
      (this.h = arguments), this.g ? (this.i = !0) : ot(this);
    }
    N() {
      super.N(),
        this.g &&
          (i.clearTimeout(this.g),
          (this.g = null),
          (this.i = !1),
          (this.h = null));
    }
  }
  function ct(t) {
    R.call(this), (this.h = t), (this.g = {});
  }
  h(ct, R);
  var ut = [];
  function lt(t) {
    v(
      t.g,
      function (t, e) {
        this.g.hasOwnProperty(e) && Y(t);
      },
      t,
    ),
      (t.g = {});
  }
  (ct.prototype.N = function () {
    ct.aa.N.call(this), lt(this);
  }),
    (ct.prototype.handleEvent = function () {
      throw Error("EventHandler.handleEvent not implemented");
    });
  var ht = i.JSON.stringify,
    dt = i.JSON.parse,
    ft = class {
      stringify(t) {
        return i.JSON.stringify(t, void 0);
      }
      parse(t) {
        return i.JSON.parse(t, void 0);
      }
    };
  function pt() {}
  function mt(t) {
    return t.h || (t.h = t.i());
  }
  function gt() {}
  pt.prototype.h = null;
  var yt = { OPEN: "a", kb: "b", Ja: "c", wb: "d" };
  function vt() {
    M.call(this, "d");
  }
  function wt() {
    M.call(this, "c");
  }
  h(vt, M), h(wt, M);
  var bt = {},
    Et = null;
  function It() {
    return (Et = Et || new nt());
  }
  function Tt(t) {
    M.call(this, bt.La, t);
  }
  function St(t) {
    const e = It();
    rt(e, new Tt(e));
  }
  function _t(t, e) {
    M.call(this, bt.STAT_EVENT, t), (this.stat = e);
  }
  function kt(t) {
    const e = It();
    rt(e, new _t(e, t));
  }
  function Ct(t, e) {
    M.call(this, bt.Ma, t), (this.size = e);
  }
  function At(t, e) {
    if ("function" != typeof t)
      throw Error("Fn must not be null and must be a function");
    return i.setTimeout(function () {
      t();
    }, e);
  }
  function Nt() {
    this.g = !0;
  }
  function Dt(t, e, n, r) {
    t.info(function () {
      return (
        "XMLHTTP TEXT (" +
        e +
        "): " +
        (function (t, e) {
          if (!t.g) return e;
          if (!e) return null;
          try {
            var n = JSON.parse(e);
            if (n)
              for (t = 0; t < n.length; t++)
                if (Array.isArray(n[t])) {
                  var r = n[t];
                  if (!(2 > r.length)) {
                    var i = r[1];
                    if (Array.isArray(i) && !(1 > i.length)) {
                      var s = i[0];
                      if ("noop" != s && "stop" != s && "close" != s)
                        for (var o = 1; o < i.length; o++) i[o] = "";
                    }
                  }
                }
            return ht(n);
          } catch (t) {
            return e;
          }
        })(t, n) +
        (r ? " " + r : "")
      );
    });
  }
  (bt.La = "serverreachability"),
    h(Tt, M),
    (bt.STAT_EVENT = "statevent"),
    h(_t, M),
    (bt.Ma = "timingevent"),
    h(Ct, M),
    (Nt.prototype.xa = function () {
      this.g = !1;
    }),
    (Nt.prototype.info = function () {});
  var Lt,
    Rt = {
      NO_ERROR: 0,
      gb: 1,
      tb: 2,
      sb: 3,
      nb: 4,
      rb: 5,
      ub: 6,
      Ia: 7,
      TIMEOUT: 8,
      xb: 9,
    },
    Mt = {
      lb: "complete",
      Hb: "success",
      Ja: "error",
      Ia: "abort",
      zb: "ready",
      Ab: "readystatechange",
      TIMEOUT: "timeout",
      vb: "incrementaldata",
      yb: "progress",
      ob: "downloadprogress",
      Pb: "uploadprogress",
    };
  function xt() {}
  function Ot(t, e, n, r) {
    (this.j = t),
      (this.i = e),
      (this.l = n),
      (this.R = r || 1),
      (this.U = new ct(this)),
      (this.I = 45e3),
      (this.H = null),
      (this.o = !1),
      (this.m = this.A = this.v = this.L = this.F = this.S = this.B = null),
      (this.D = []),
      (this.g = null),
      (this.C = 0),
      (this.s = this.u = null),
      (this.X = -1),
      (this.J = !1),
      (this.O = 0),
      (this.M = null),
      (this.W = this.K = this.T = this.P = !1),
      (this.h = new Pt());
  }
  function Pt() {
    (this.i = null), (this.g = ""), (this.h = !1);
  }
  h(xt, pt),
    (xt.prototype.g = function () {
      return new XMLHttpRequest();
    }),
    (xt.prototype.i = function () {
      return {};
    }),
    (Lt = new xt());
  var Vt = {},
    Ft = {};
  function Ut(t, e, n) {
    (t.L = 1), (t.v = he(oe(e))), (t.m = n), (t.P = !0), Bt(t, null);
  }
  function Bt(t, e) {
    (t.F = Date.now()), Gt(t), (t.A = oe(t.v));
    var n = t.A,
      r = t.R;
    Array.isArray(r) || (r = [String(r)]),
      _e(n.i, "t", r),
      (t.C = 0),
      (n = t.j.J),
      (t.h = new Pt()),
      (t.g = fn(t.j, n ? e : null, !t.m)),
      0 < t.O && (t.M = new at(u(t.Y, t, t.g), t.O)),
      (e = t.U),
      (n = t.g),
      (r = t.ca);
    var i = "readystatechange";
    Array.isArray(i) || (i && (ut[0] = i.toString()), (i = ut));
    for (var s = 0; s < i.length; s++) {
      var o = W(n, i[s], r || e.handleEvent, !1, e.h || e);
      if (!o) break;
      e.g[o.key] = o;
    }
    (e = t.H ? w(t.H) : {}),
      t.m
        ? (t.u || (t.u = "POST"),
          (e["Content-Type"] = "application/x-www-form-urlencoded"),
          t.g.ea(t.A, t.u, t.m, e))
        : ((t.u = "GET"), t.g.ea(t.A, t.u, null, e)),
      St(),
      (function (t, e, n, r, i, s) {
        t.info(function () {
          if (t.g)
            if (s)
              for (var o = "", a = s.split("&"), c = 0; c < a.length; c++) {
                var u = a[c].split("=");
                if (1 < u.length) {
                  var l = u[0];
                  u = u[1];
                  var h = l.split("_");
                  o =
                    2 <= h.length && "type" == h[1]
                      ? o + (l + "=") + u + "&"
                      : o + (l + "=redacted&");
                }
              }
            else o = null;
          else o = s;
          return (
            "XMLHTTP REQ (" +
            r +
            ") [attempt " +
            i +
            "]: " +
            e +
            "\n" +
            n +
            "\n" +
            o
          );
        });
      })(t.i, t.u, t.A, t.l, t.R, t.m);
  }
  function jt(t) {
    return !!t.g && "GET" == t.u && 2 != t.L && t.j.Ca;
  }
  function zt(t, e) {
    var n = t.C,
      r = e.indexOf("\n", n);
    return -1 == r
      ? Ft
      : ((n = Number(e.substring(n, r))),
        isNaN(n)
          ? Vt
          : (r += 1) + n > e.length
            ? Ft
            : ((e = e.slice(r, r + n)), (t.C = r + n), e));
  }
  function Gt(t) {
    (t.S = Date.now() + t.I), qt(t, t.I);
  }
  function qt(t, e) {
    if (null != t.B) throw Error("WatchDog timer not null");
    t.B = At(u(t.ba, t), e);
  }
  function Ht(t) {
    t.B && (i.clearTimeout(t.B), (t.B = null));
  }
  function Wt(t) {
    0 == t.j.G || t.J || cn(t.j, t);
  }
  function $t(t) {
    Ht(t);
    var e = t.M;
    e && "function" == typeof e.ma && e.ma(),
      (t.M = null),
      lt(t.U),
      t.g && ((e = t.g), (t.g = null), e.abort(), e.ma());
  }
  function Kt(t, e) {
    try {
      var n = t.j;
      if (0 != n.G && (n.g == t || Jt(n.h, t)))
        if (!t.K && Jt(n.h, t) && 3 == n.G) {
          try {
            var r = n.Da.g.parse(e);
          } catch (t) {
            r = null;
          }
          if (Array.isArray(r) && 3 == r.length) {
            var i = r;
            if (0 == i[0]) {
              t: if (!n.u) {
                if (n.g) {
                  if (!(n.g.F + 3e3 < t.F)) break t;
                  an(n), Ye(n);
                }
                rn(n), kt(18);
              }
            } else
              (n.za = i[1]),
                0 < n.za - n.T &&
                  37500 > i[2] &&
                  n.F &&
                  0 == n.v &&
                  !n.C &&
                  (n.C = At(u(n.Za, n), 6e3));
            if (1 >= Qt(n.h) && n.ca) {
              try {
                n.ca();
              } catch (t) {}
              n.ca = void 0;
            }
          } else ln(n, 11);
        } else if (((t.K || n.g == t) && an(n), !p(e)))
          for (i = n.Da.g.parse(e), e = 0; e < i.length; e++) {
            let u = i[e];
            if (((n.T = u[0]), (u = u[1]), 2 == n.G))
              if ("c" == u[0]) {
                (n.K = u[1]), (n.ia = u[2]);
                const e = u[3];
                null != e && ((n.la = e), n.j.info("VER=" + n.la));
                const i = u[4];
                null != i && ((n.Aa = i), n.j.info("SVER=" + n.Aa));
                const l = u[5];
                null != l &&
                  "number" == typeof l &&
                  0 < l &&
                  ((r = 1.5 * l),
                  (n.L = r),
                  n.j.info("backChannelRequestTimeoutMs_=" + r)),
                  (r = n);
                const h = t.g;
                if (h) {
                  const t = h.g
                    ? h.g.getResponseHeader("X-Client-Wire-Protocol")
                    : null;
                  if (t) {
                    var s = r.h;
                    s.g ||
                      (-1 == t.indexOf("spdy") &&
                        -1 == t.indexOf("quic") &&
                        -1 == t.indexOf("h2")) ||
                      ((s.j = s.l),
                      (s.g = new Set()),
                      s.h && (te(s, s.h), (s.h = null)));
                  }
                  if (r.D) {
                    const t = h.g
                      ? h.g.getResponseHeader("X-HTTP-Session-Id")
                      : null;
                    t && ((r.ya = t), le(r.I, r.D, t));
                  }
                }
                (n.G = 3),
                  n.l && n.l.ua(),
                  n.ba &&
                    ((n.R = Date.now() - t.F),
                    n.j.info("Handshake RTT: " + n.R + "ms"));
                var o = t;
                if ((((r = n).qa = dn(r, r.J ? r.ia : null, r.W)), o.K)) {
                  ee(r.h, o);
                  var a = o,
                    c = r.L;
                  c && (a.I = c), a.B && (Ht(a), Gt(a)), (r.g = o);
                } else nn(r);
                0 < n.i.length && Qe(n);
              } else ("stop" != u[0] && "close" != u[0]) || ln(n, 7);
            else
              3 == n.G &&
                ("stop" == u[0] || "close" == u[0]
                  ? "stop" == u[0]
                    ? ln(n, 7)
                    : Xe(n)
                  : "noop" != u[0] && n.l && n.l.ta(u),
                (n.v = 0));
          }
      St();
    } catch (t) {}
  }
  (Ot.prototype.ca = function (t) {
    t = t.target;
    const e = this.M;
    e && 3 == He(t) ? e.j() : this.Y(t);
  }),
    (Ot.prototype.Y = function (t) {
      try {
        if (t == this.g)
          t: {
            const d = He(this.g);
            var e = this.g.Ba();
            if (
              (this.g.Z(),
              !(3 > d) &&
                (3 != d || (this.g && (this.h.h || this.g.oa() || We(this.g)))))
            ) {
              this.J || 4 != d || 7 == e || St(), Ht(this);
              var n = this.g.Z();
              this.X = n;
              e: if (jt(this)) {
                var r = We(this.g);
                t = "";
                var s = r.length,
                  o = 4 == He(this.g);
                if (!this.h.i) {
                  if ("undefined" == typeof TextDecoder) {
                    $t(this), Wt(this);
                    var a = "";
                    break e;
                  }
                  this.h.i = new i.TextDecoder();
                }
                for (e = 0; e < s; e++)
                  (this.h.h = !0),
                    (t += this.h.i.decode(r[e], {
                      stream: !(o && e == s - 1),
                    }));
                (r.length = 0), (this.h.g += t), (this.C = 0), (a = this.h.g);
              } else a = this.g.oa();
              if (
                ((this.o = 200 == n),
                (function (t, e, n, r, i, s, o) {
                  t.info(function () {
                    return (
                      "XMLHTTP RESP (" +
                      r +
                      ") [ attempt " +
                      i +
                      "]: " +
                      e +
                      "\n" +
                      n +
                      "\n" +
                      s +
                      " " +
                      o
                    );
                  });
                })(this.i, this.u, this.A, this.l, this.R, d, n),
                this.o)
              ) {
                if (this.T && !this.K) {
                  e: {
                    if (this.g) {
                      var c,
                        u = this.g;
                      if (
                        (c = u.g
                          ? u.g.getResponseHeader("X-HTTP-Initial-Response")
                          : null) &&
                        !p(c)
                      ) {
                        var l = c;
                        break e;
                      }
                    }
                    l = null;
                  }
                  if (!(n = l)) {
                    (this.o = !1), (this.s = 3), kt(12), $t(this), Wt(this);
                    break t;
                  }
                  Dt(
                    this.i,
                    this.l,
                    n,
                    "Initial handshake response via X-HTTP-Initial-Response",
                  ),
                    (this.K = !0),
                    Kt(this, n);
                }
                if (this.P) {
                  let t;
                  for (n = !0; !this.J && this.C < a.length; ) {
                    if (((t = zt(this, a)), t == Ft)) {
                      4 == d && ((this.s = 4), kt(14), (n = !1)),
                        Dt(this.i, this.l, null, "[Incomplete Response]");
                      break;
                    }
                    if (t == Vt) {
                      (this.s = 4),
                        kt(15),
                        Dt(this.i, this.l, a, "[Invalid Chunk]"),
                        (n = !1);
                      break;
                    }
                    Dt(this.i, this.l, t, null), Kt(this, t);
                  }
                  if (
                    (jt(this) &&
                      0 != this.C &&
                      ((this.h.g = this.h.g.slice(this.C)), (this.C = 0)),
                    4 != d ||
                      0 != a.length ||
                      this.h.h ||
                      ((this.s = 1), kt(16), (n = !1)),
                    (this.o = this.o && n),
                    n)
                  ) {
                    if (0 < a.length && !this.W) {
                      this.W = !0;
                      var h = this.j;
                      h.g == this &&
                        h.ba &&
                        !h.M &&
                        (h.j.info(
                          "Great, no buffering proxy detected. Bytes received: " +
                            a.length,
                        ),
                        sn(h),
                        (h.M = !0),
                        kt(11));
                    }
                  } else
                    Dt(this.i, this.l, a, "[Invalid Chunked Response]"),
                      $t(this),
                      Wt(this);
                } else Dt(this.i, this.l, a, null), Kt(this, a);
                4 == d && $t(this),
                  this.o &&
                    !this.J &&
                    (4 == d ? cn(this.j, this) : ((this.o = !1), Gt(this)));
              } else
                (function (t) {
                  const e = {};
                  t = (
                    (t.g && 2 <= He(t) && t.g.getAllResponseHeaders()) ||
                    ""
                  ).split("\r\n");
                  for (let r = 0; r < t.length; r++) {
                    if (p(t[r])) continue;
                    var n = I(t[r]);
                    const i = n[0];
                    if ("string" != typeof (n = n[1])) continue;
                    n = n.trim();
                    const s = e[i] || [];
                    (e[i] = s), s.push(n);
                  }
                  !(function (t, e) {
                    for (const n in t) e.call(void 0, t[n], n, t);
                  })(e, function (t) {
                    return t.join(", ");
                  });
                })(this.g),
                  400 == n && 0 < a.indexOf("Unknown SID")
                    ? ((this.s = 3), kt(12))
                    : ((this.s = 0), kt(13)),
                  $t(this),
                  Wt(this);
            }
          }
      } catch (t) {}
    }),
    (Ot.prototype.cancel = function () {
      (this.J = !0), $t(this);
    }),
    (Ot.prototype.ba = function () {
      this.B = null;
      const t = Date.now();
      0 <= t - this.S
        ? ((function (t, e) {
            t.info(function () {
              return "TIMEOUT: " + e;
            });
          })(this.i, this.A),
          2 != this.L && (St(), kt(17)),
          $t(this),
          (this.s = 2),
          Wt(this))
        : qt(this, this.S - t);
    });
  var Xt = class {
    constructor(t, e) {
      (this.g = t), (this.map = e);
    }
  };
  function Yt(t) {
    (this.l = t || 10),
      (t = i.PerformanceNavigationTiming
        ? 0 < (t = i.performance.getEntriesByType("navigation")).length &&
          ("hq" == t[0].nextHopProtocol || "h2" == t[0].nextHopProtocol)
        : !!(
            i.chrome &&
            i.chrome.loadTimes &&
            i.chrome.loadTimes() &&
            i.chrome.loadTimes().wasFetchedViaSpdy
          )),
      (this.j = t ? this.l : 1),
      (this.g = null),
      1 < this.j && (this.g = new Set()),
      (this.h = null),
      (this.i = []);
  }
  function Zt(t) {
    return !!t.h || (!!t.g && t.g.size >= t.j);
  }
  function Qt(t) {
    return t.h ? 1 : t.g ? t.g.size : 0;
  }
  function Jt(t, e) {
    return t.h ? t.h == e : !!t.g && t.g.has(e);
  }
  function te(t, e) {
    t.g ? t.g.add(e) : (t.h = e);
  }
  function ee(t, e) {
    t.h && t.h == e ? (t.h = null) : t.g && t.g.has(e) && t.g.delete(e);
  }
  function ne(t) {
    if (null != t.h) return t.i.concat(t.h.D);
    if (null != t.g && 0 !== t.g.size) {
      let e = t.i;
      for (const n of t.g.values()) e = e.concat(n.D);
      return e;
    }
    return d(t.i);
  }
  function re(t, e) {
    if (t.forEach && "function" == typeof t.forEach) t.forEach(e, void 0);
    else if (s(t) || "string" == typeof t)
      Array.prototype.forEach.call(t, e, void 0);
    else
      for (
        var n = (function (t) {
            if (t.na && "function" == typeof t.na) return t.na();
            if (!t.V || "function" != typeof t.V) {
              if ("undefined" != typeof Map && t instanceof Map)
                return Array.from(t.keys());
              if (!("undefined" != typeof Set && t instanceof Set)) {
                if (s(t) || "string" == typeof t) {
                  var e = [];
                  t = t.length;
                  for (var n = 0; n < t; n++) e.push(n);
                  return e;
                }
                (e = []), (n = 0);
                for (const r in t) e[n++] = r;
                return e;
              }
            }
          })(t),
          r = (function (t) {
            if (t.V && "function" == typeof t.V) return t.V();
            if (
              ("undefined" != typeof Map && t instanceof Map) ||
              ("undefined" != typeof Set && t instanceof Set)
            )
              return Array.from(t.values());
            if ("string" == typeof t) return t.split("");
            if (s(t)) {
              for (var e = [], n = t.length, r = 0; r < n; r++) e.push(t[r]);
              return e;
            }
            for (r in ((e = []), (n = 0), t)) e[n++] = t[r];
            return e;
          })(t),
          i = r.length,
          o = 0;
        o < i;
        o++
      )
        e.call(void 0, r[o], n && n[o], t);
  }
  Yt.prototype.cancel = function () {
    if (((this.i = ne(this)), this.h)) this.h.cancel(), (this.h = null);
    else if (this.g && 0 !== this.g.size) {
      for (const t of this.g.values()) t.cancel();
      this.g.clear();
    }
  };
  var ie = RegExp(
    "^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$",
  );
  function se(t) {
    if (
      ((this.g = this.o = this.j = ""),
      (this.s = null),
      (this.m = this.l = ""),
      (this.h = !1),
      t instanceof se)
    ) {
      (this.h = t.h),
        ae(this, t.j),
        (this.o = t.o),
        (this.g = t.g),
        ce(this, t.s),
        (this.l = t.l);
      var e = t.i,
        n = new Ee();
      (n.i = e.i),
        e.g && ((n.g = new Map(e.g)), (n.h = e.h)),
        ue(this, n),
        (this.m = t.m);
    } else
      t && (e = String(t).match(ie))
        ? ((this.h = !1),
          ae(this, e[1] || "", !0),
          (this.o = de(e[2] || "")),
          (this.g = de(e[3] || "", !0)),
          ce(this, e[4]),
          (this.l = de(e[5] || "", !0)),
          ue(this, e[6] || "", !0),
          (this.m = de(e[7] || "")))
        : ((this.h = !1), (this.i = new Ee(null, this.h)));
  }
  function oe(t) {
    return new se(t);
  }
  function ae(t, e, n) {
    (t.j = n ? de(e, !0) : e), t.j && (t.j = t.j.replace(/:$/, ""));
  }
  function ce(t, e) {
    if (e) {
      if (((e = Number(e)), isNaN(e) || 0 > e))
        throw Error("Bad port number " + e);
      t.s = e;
    } else t.s = null;
  }
  function ue(t, e, n) {
    e instanceof Ee
      ? ((t.i = e),
        (function (t, e) {
          e &&
            !t.j &&
            (Ie(t),
            (t.i = null),
            t.g.forEach(function (t, e) {
              var n = e.toLowerCase();
              e != n && (Te(this, e), _e(this, n, t));
            }, t)),
            (t.j = e);
        })(t.i, t.h))
      : (n || (e = fe(e, we)), (t.i = new Ee(e, t.h)));
  }
  function le(t, e, n) {
    t.i.set(e, n);
  }
  function he(t) {
    return (
      le(
        t,
        "zx",
        Math.floor(2147483648 * Math.random()).toString(36) +
          Math.abs(
            Math.floor(2147483648 * Math.random()) ^ Date.now(),
          ).toString(36),
      ),
      t
    );
  }
  function de(t, e) {
    return t
      ? e
        ? decodeURI(t.replace(/%25/g, "%2525"))
        : decodeURIComponent(t)
      : "";
  }
  function fe(t, e, n) {
    return "string" == typeof t
      ? ((t = encodeURI(t).replace(e, pe)),
        n && (t = t.replace(/%25([0-9a-fA-F]{2})/g, "%$1")),
        t)
      : null;
  }
  function pe(t) {
    return (
      "%" +
      (((t = t.charCodeAt(0)) >> 4) & 15).toString(16) +
      (15 & t).toString(16)
    );
  }
  se.prototype.toString = function () {
    var t = [],
      e = this.j;
    e && t.push(fe(e, ge, !0), ":");
    var n = this.g;
    return (
      (n || "file" == e) &&
        (t.push("//"),
        (e = this.o) && t.push(fe(e, ge, !0), "@"),
        t.push(
          encodeURIComponent(String(n)).replace(/%25([0-9a-fA-F]{2})/g, "%$1"),
        ),
        null != (n = this.s) && t.push(":", String(n))),
      (n = this.l) &&
        (this.g && "/" != n.charAt(0) && t.push("/"),
        t.push(fe(n, "/" == n.charAt(0) ? ve : ye, !0))),
      (n = this.i.toString()) && t.push("?", n),
      (n = this.m) && t.push("#", fe(n, be)),
      t.join("")
    );
  };
  var me,
    ge = /[#\/\?@]/g,
    ye = /[#\?:]/g,
    ve = /[#\?]/g,
    we = /[#\?@]/g,
    be = /#/g;
  function Ee(t, e) {
    (this.h = this.g = null), (this.i = t || null), (this.j = !!e);
  }
  function Ie(t) {
    t.g ||
      ((t.g = new Map()),
      (t.h = 0),
      t.i &&
        (function (t, e) {
          if (t) {
            t = t.split("&");
            for (var n = 0; n < t.length; n++) {
              var r = t[n].indexOf("="),
                i = null;
              if (0 <= r) {
                var s = t[n].substring(0, r);
                i = t[n].substring(r + 1);
              } else s = t[n];
              e(s, i ? decodeURIComponent(i.replace(/\+/g, " ")) : "");
            }
          }
        })(t.i, function (e, n) {
          t.add(decodeURIComponent(e.replace(/\+/g, " ")), n);
        }));
  }
  function Te(t, e) {
    Ie(t),
      (e = ke(t, e)),
      t.g.has(e) && ((t.i = null), (t.h -= t.g.get(e).length), t.g.delete(e));
  }
  function Se(t, e) {
    return Ie(t), (e = ke(t, e)), t.g.has(e);
  }
  function _e(t, e, n) {
    Te(t, e),
      0 < n.length &&
        ((t.i = null), t.g.set(ke(t, e), d(n)), (t.h += n.length));
  }
  function ke(t, e) {
    return (e = String(e)), t.j && (e = e.toLowerCase()), e;
  }
  function Ce(t, e, n, r, i) {
    try {
      i &&
        ((i.onload = null),
        (i.onerror = null),
        (i.onabort = null),
        (i.ontimeout = null)),
        r(n);
    } catch (t) {}
  }
  function Ae() {
    this.g = new ft();
  }
  function Ne(t, e, n) {
    const r = n || "";
    try {
      re(t, function (t, n) {
        let i = t;
        o(t) && (i = ht(t)), e.push(r + n + "=" + encodeURIComponent(i));
      });
    } catch (t) {
      throw (e.push(r + "type=" + encodeURIComponent("_badmap")), t);
    }
  }
  function De(t) {
    (this.l = t.Ub || null), (this.j = t.eb || !1);
  }
  function Le(t, e) {
    nt.call(this),
      (this.D = t),
      (this.o = e),
      (this.m = void 0),
      (this.status = this.readyState = 0),
      (this.responseType =
        this.responseText =
        this.response =
        this.statusText =
          ""),
      (this.onreadystatechange = null),
      (this.u = new Headers()),
      (this.h = null),
      (this.B = "GET"),
      (this.A = ""),
      (this.g = !1),
      (this.v = this.j = this.l = null);
  }
  function Re(t) {
    t.j.read().then(t.Pa.bind(t)).catch(t.ga.bind(t));
  }
  function Me(t) {
    (t.readyState = 4), (t.l = null), (t.j = null), (t.v = null), xe(t);
  }
  function xe(t) {
    t.onreadystatechange && t.onreadystatechange.call(t);
  }
  function Oe(t) {
    let e = "";
    return (
      v(t, function (t, n) {
        (e += n), (e += ":"), (e += t), (e += "\r\n");
      }),
      e
    );
  }
  function Pe(t, e, n) {
    t: {
      for (r in n) {
        var r = !1;
        break t;
      }
      r = !0;
    }
    r ||
      ((n = Oe(n)),
      "string" == typeof t
        ? null != n && encodeURIComponent(String(n))
        : le(t, e, n));
  }
  function Ve(t) {
    nt.call(this),
      (this.headers = new Map()),
      (this.o = t || null),
      (this.h = !1),
      (this.v = this.g = null),
      (this.D = ""),
      (this.m = 0),
      (this.l = ""),
      (this.j = this.B = this.u = this.A = !1),
      (this.I = null),
      (this.H = ""),
      (this.J = !1);
  }
  ((t = Ee.prototype).add = function (t, e) {
    Ie(this), (this.i = null), (t = ke(this, t));
    var n = this.g.get(t);
    return n || this.g.set(t, (n = [])), n.push(e), (this.h += 1), this;
  }),
    (t.forEach = function (t, e) {
      Ie(this),
        this.g.forEach(function (n, r) {
          n.forEach(function (n) {
            t.call(e, n, r, this);
          }, this);
        }, this);
    }),
    (t.na = function () {
      Ie(this);
      const t = Array.from(this.g.values()),
        e = Array.from(this.g.keys()),
        n = [];
      for (let r = 0; r < e.length; r++) {
        const i = t[r];
        for (let t = 0; t < i.length; t++) n.push(e[r]);
      }
      return n;
    }),
    (t.V = function (t) {
      Ie(this);
      let e = [];
      if ("string" == typeof t)
        Se(this, t) && (e = e.concat(this.g.get(ke(this, t))));
      else {
        t = Array.from(this.g.values());
        for (let n = 0; n < t.length; n++) e = e.concat(t[n]);
      }
      return e;
    }),
    (t.set = function (t, e) {
      return (
        Ie(this),
        (this.i = null),
        Se(this, (t = ke(this, t))) && (this.h -= this.g.get(t).length),
        this.g.set(t, [e]),
        (this.h += 1),
        this
      );
    }),
    (t.get = function (t, e) {
      return t && 0 < (t = this.V(t)).length ? String(t[0]) : e;
    }),
    (t.toString = function () {
      if (this.i) return this.i;
      if (!this.g) return "";
      const t = [],
        e = Array.from(this.g.keys());
      for (var n = 0; n < e.length; n++) {
        var r = e[n];
        const s = encodeURIComponent(String(r)),
          o = this.V(r);
        for (r = 0; r < o.length; r++) {
          var i = s;
          "" !== o[r] && (i += "=" + encodeURIComponent(String(o[r]))),
            t.push(i);
        }
      }
      return (this.i = t.join("&"));
    }),
    h(De, pt),
    (De.prototype.g = function () {
      return new Le(this.l, this.j);
    }),
    (De.prototype.i =
      ((me = {}),
      function () {
        return me;
      })),
    h(Le, nt),
    ((t = Le.prototype).open = function (t, e) {
      if (0 != this.readyState)
        throw (this.abort(), Error("Error reopening a connection"));
      (this.B = t), (this.A = e), (this.readyState = 1), xe(this);
    }),
    (t.send = function (t) {
      if (1 != this.readyState)
        throw (this.abort(), Error("need to call open() first. "));
      this.g = !0;
      const e = {
        headers: this.u,
        method: this.B,
        credentials: this.m,
        cache: void 0,
      };
      t && (e.body = t),
        (this.D || i)
          .fetch(new Request(this.A, e))
          .then(this.Sa.bind(this), this.ga.bind(this));
    }),
    (t.abort = function () {
      (this.response = this.responseText = ""),
        (this.u = new Headers()),
        (this.status = 0),
        this.j && this.j.cancel("Request was aborted.").catch(() => {}),
        1 <= this.readyState &&
          this.g &&
          4 != this.readyState &&
          ((this.g = !1), Me(this)),
        (this.readyState = 0);
    }),
    (t.Sa = function (t) {
      if (
        this.g &&
        ((this.l = t),
        this.h ||
          ((this.status = this.l.status),
          (this.statusText = this.l.statusText),
          (this.h = t.headers),
          (this.readyState = 2),
          xe(this)),
        this.g && ((this.readyState = 3), xe(this), this.g))
      )
        if ("arraybuffer" === this.responseType)
          t.arrayBuffer().then(this.Qa.bind(this), this.ga.bind(this));
        else if (void 0 !== i.ReadableStream && "body" in t) {
          if (((this.j = t.body.getReader()), this.o)) {
            if (this.responseType)
              throw Error(
                'responseType must be empty for "streamBinaryChunks" mode responses.',
              );
            this.response = [];
          } else
            (this.response = this.responseText = ""),
              (this.v = new TextDecoder());
          Re(this);
        } else t.text().then(this.Ra.bind(this), this.ga.bind(this));
    }),
    (t.Pa = function (t) {
      if (this.g) {
        if (this.o && t.value) this.response.push(t.value);
        else if (!this.o) {
          var e = t.value ? t.value : new Uint8Array(0);
          (e = this.v.decode(e, { stream: !t.done })) &&
            (this.response = this.responseText += e);
        }
        t.done ? Me(this) : xe(this), 3 == this.readyState && Re(this);
      }
    }),
    (t.Ra = function (t) {
      this.g && ((this.response = this.responseText = t), Me(this));
    }),
    (t.Qa = function (t) {
      this.g && ((this.response = t), Me(this));
    }),
    (t.ga = function () {
      this.g && Me(this);
    }),
    (t.setRequestHeader = function (t, e) {
      this.u.append(t, e);
    }),
    (t.getResponseHeader = function (t) {
      return (this.h && this.h.get(t.toLowerCase())) || "";
    }),
    (t.getAllResponseHeaders = function () {
      if (!this.h) return "";
      const t = [],
        e = this.h.entries();
      for (var n = e.next(); !n.done; )
        (n = n.value), t.push(n[0] + ": " + n[1]), (n = e.next());
      return t.join("\r\n");
    }),
    Object.defineProperty(Le.prototype, "withCredentials", {
      get: function () {
        return "include" === this.m;
      },
      set: function (t) {
        this.m = t ? "include" : "same-origin";
      },
    }),
    h(Ve, nt);
  var Fe = /^https?$/i,
    Ue = ["POST", "PUT"];
  function Be(t, e) {
    (t.h = !1),
      t.g && ((t.j = !0), t.g.abort(), (t.j = !1)),
      (t.l = e),
      (t.m = 5),
      je(t),
      Ge(t);
  }
  function je(t) {
    t.A || ((t.A = !0), rt(t, "complete"), rt(t, "error"));
  }
  function ze(t) {
    if (t.h && void 0 !== r && (!t.v[1] || 4 != He(t) || 2 != t.Z()))
      if (t.u && 4 == He(t)) st(t.Ea, 0, t);
      else if ((rt(t, "readystatechange"), 4 == He(t))) {
        t.h = !1;
        try {
          const r = t.Z();
          t: switch (r) {
            case 200:
            case 201:
            case 202:
            case 204:
            case 206:
            case 304:
            case 1223:
              var e = !0;
              break t;
            default:
              e = !1;
          }
          var n;
          if (!(n = e)) {
            var s;
            if ((s = 0 === r)) {
              var o = String(t.D).match(ie)[1] || null;
              !o &&
                i.self &&
                i.self.location &&
                (o = i.self.location.protocol.slice(0, -1)),
                (s = !Fe.test(o ? o.toLowerCase() : ""));
            }
            n = s;
          }
          if (n) rt(t, "complete"), rt(t, "success");
          else {
            t.m = 6;
            try {
              var a = 2 < He(t) ? t.g.statusText : "";
            } catch (t) {
              a = "";
            }
            (t.l = a + " [" + t.Z() + "]"), je(t);
          }
        } finally {
          Ge(t);
        }
      }
  }
  function Ge(t, e) {
    if (t.g) {
      qe(t);
      const n = t.g,
        r = t.v[0] ? () => {} : null;
      (t.g = null), (t.v = null), e || rt(t, "ready");
      try {
        n.onreadystatechange = r;
      } catch (t) {}
    }
  }
  function qe(t) {
    t.I && (i.clearTimeout(t.I), (t.I = null));
  }
  function He(t) {
    return t.g ? t.g.readyState : 0;
  }
  function We(t) {
    try {
      if (!t.g) return null;
      if ("response" in t.g) return t.g.response;
      switch (t.H) {
        case "":
        case "text":
          return t.g.responseText;
        case "arraybuffer":
          if ("mozResponseArrayBuffer" in t.g)
            return t.g.mozResponseArrayBuffer;
      }
      return null;
    } catch (t) {
      return null;
    }
  }
  function $e(t, e, n) {
    return (n && n.internalChannelParams && n.internalChannelParams[t]) || e;
  }
  function Ke(t) {
    (this.Aa = 0),
      (this.i = []),
      (this.j = new Nt()),
      (this.ia =
        this.qa =
        this.I =
        this.W =
        this.g =
        this.ya =
        this.D =
        this.H =
        this.m =
        this.S =
        this.o =
          null),
      (this.Ya = this.U = 0),
      (this.Va = $e("failFast", !1, t)),
      (this.F = this.C = this.u = this.s = this.l = null),
      (this.X = !0),
      (this.za = this.T = -1),
      (this.Y = this.v = this.B = 0),
      (this.Ta = $e("baseRetryDelayMs", 5e3, t)),
      (this.cb = $e("retryDelaySeedMs", 1e4, t)),
      (this.Wa = $e("forwardChannelMaxRetries", 2, t)),
      (this.wa = $e("forwardChannelRequestTimeoutMs", 2e4, t)),
      (this.pa = (t && t.xmlHttpFactory) || void 0),
      (this.Xa = (t && t.Tb) || void 0),
      (this.Ca = (t && t.useFetchStreams) || !1),
      (this.L = void 0),
      (this.J = (t && t.supportsCrossDomainXhr) || !1),
      (this.K = ""),
      (this.h = new Yt(t && t.concurrentRequestLimit)),
      (this.Da = new Ae()),
      (this.P = (t && t.fastHandshake) || !1),
      (this.O = (t && t.encodeInitMessageHeaders) || !1),
      this.P && this.O && (this.O = !1),
      (this.Ua = (t && t.Rb) || !1),
      t && t.xa && this.j.xa(),
      t && t.forceLongPolling && (this.X = !1),
      (this.ba = (!this.P && this.X && t && t.detectBufferingProxy) || !1),
      (this.ja = void 0),
      t &&
        t.longPollingTimeout &&
        0 < t.longPollingTimeout &&
        (this.ja = t.longPollingTimeout),
      (this.ca = void 0),
      (this.R = 0),
      (this.M = !1),
      (this.ka = this.A = null);
  }
  function Xe(t) {
    if ((Ze(t), 3 == t.G)) {
      var e = t.U++,
        n = oe(t.I);
      if (
        (le(n, "SID", t.K),
        le(n, "RID", e),
        le(n, "TYPE", "terminate"),
        tn(t, n),
        ((e = new Ot(t, t.j, e)).L = 2),
        (e.v = he(oe(n))),
        (n = !1),
        i.navigator && i.navigator.sendBeacon)
      )
        try {
          n = i.navigator.sendBeacon(e.v.toString(), "");
        } catch (t) {}
      !n && i.Image && ((new Image().src = e.v), (n = !0)),
        n || ((e.g = fn(e.j, null)), e.g.ea(e.v)),
        (e.F = Date.now()),
        Gt(e);
    }
    hn(t);
  }
  function Ye(t) {
    t.g && (sn(t), t.g.cancel(), (t.g = null));
  }
  function Ze(t) {
    Ye(t),
      t.u && (i.clearTimeout(t.u), (t.u = null)),
      an(t),
      t.h.cancel(),
      t.s && ("number" == typeof t.s && i.clearTimeout(t.s), (t.s = null));
  }
  function Qe(t) {
    if (!Zt(t.h) && !t.s) {
      t.s = !0;
      var e = t.Ga;
      C || D(), A || (C(), (A = !0)), N.add(e, t), (t.B = 0);
    }
  }
  function Je(t, e) {
    var n;
    n = e ? e.l : t.U++;
    const r = oe(t.I);
    le(r, "SID", t.K),
      le(r, "RID", n),
      le(r, "AID", t.T),
      tn(t, r),
      t.m && t.o && Pe(r, t.m, t.o),
      (n = new Ot(t, t.j, n, t.B + 1)),
      null === t.m && (n.H = t.o),
      e && (t.i = e.D.concat(t.i)),
      (e = en(t, n, 1e3)),
      (n.I = Math.round(0.5 * t.wa) + Math.round(0.5 * t.wa * Math.random())),
      te(t.h, n),
      Ut(n, r, e);
  }
  function tn(t, e) {
    t.H &&
      v(t.H, function (t, n) {
        le(e, n, t);
      }),
      t.l &&
        re({}, function (t, n) {
          le(e, n, t);
        });
  }
  function en(t, e, n) {
    n = Math.min(t.i.length, n);
    var r = t.l ? u(t.l.Na, t.l, t) : null;
    t: {
      var i = t.i;
      let e = -1;
      for (;;) {
        const t = ["count=" + n];
        -1 == e
          ? 0 < n
            ? ((e = i[0].g), t.push("ofs=" + e))
            : (e = 0)
          : t.push("ofs=" + e);
        let s = !0;
        for (let o = 0; o < n; o++) {
          let n = i[o].g;
          const a = i[o].map;
          if (((n -= e), 0 > n)) (e = Math.max(0, i[o].g - 100)), (s = !1);
          else
            try {
              Ne(a, t, "req" + n + "_");
            } catch (t) {
              r && r(a);
            }
        }
        if (s) {
          r = t.join("&");
          break t;
        }
      }
    }
    return (t = t.i.splice(0, n)), (e.D = t), r;
  }
  function nn(t) {
    if (!t.g && !t.u) {
      t.Y = 1;
      var e = t.Fa;
      C || D(), A || (C(), (A = !0)), N.add(e, t), (t.v = 0);
    }
  }
  function rn(t) {
    return !(
      t.g ||
      t.u ||
      3 <= t.v ||
      (t.Y++, (t.u = At(u(t.Fa, t), un(t, t.v))), t.v++, 0)
    );
  }
  function sn(t) {
    null != t.A && (i.clearTimeout(t.A), (t.A = null));
  }
  function on(t) {
    (t.g = new Ot(t, t.j, "rpc", t.Y)),
      null === t.m && (t.g.H = t.o),
      (t.g.O = 0);
    var e = oe(t.qa);
    le(e, "RID", "rpc"),
      le(e, "SID", t.K),
      le(e, "AID", t.T),
      le(e, "CI", t.F ? "0" : "1"),
      !t.F && t.ja && le(e, "TO", t.ja),
      le(e, "TYPE", "xmlhttp"),
      tn(t, e),
      t.m && t.o && Pe(e, t.m, t.o),
      t.L && (t.g.I = t.L);
    var n = t.g;
    (t = t.ia),
      (n.L = 1),
      (n.v = he(oe(e))),
      (n.m = null),
      (n.P = !0),
      Bt(n, t);
  }
  function an(t) {
    null != t.C && (i.clearTimeout(t.C), (t.C = null));
  }
  function cn(t, e) {
    var n = null;
    if (t.g == e) {
      an(t), sn(t), (t.g = null);
      var r = 2;
    } else {
      if (!Jt(t.h, e)) return;
      (n = e.D), ee(t.h, e), (r = 1);
    }
    if (0 != t.G)
      if (e.o)
        if (1 == r) {
          (n = e.m ? e.m.length : 0), (e = Date.now() - e.F);
          var i = t.B;
          rt((r = It()), new Ct(r, n)), Qe(t);
        } else nn(t);
      else if (
        3 == (i = e.s) ||
        (0 == i && 0 < e.X) ||
        !(
          (1 == r &&
            (function (t, e) {
              return !(
                Qt(t.h) >= t.h.j - (t.s ? 1 : 0) ||
                (t.s
                  ? ((t.i = e.D.concat(t.i)), 0)
                  : 1 == t.G ||
                    2 == t.G ||
                    t.B >= (t.Va ? 0 : t.Wa) ||
                    ((t.s = At(u(t.Ga, t, e), un(t, t.B))), t.B++, 0))
              );
            })(t, e)) ||
          (2 == r && rn(t))
        )
      )
        switch ((n && 0 < n.length && ((e = t.h), (e.i = e.i.concat(n))), i)) {
          case 1:
            ln(t, 5);
            break;
          case 4:
            ln(t, 10);
            break;
          case 3:
            ln(t, 6);
            break;
          default:
            ln(t, 2);
        }
  }
  function un(t, e) {
    let n = t.Ta + Math.floor(Math.random() * t.cb);
    return t.isActive() || (n *= 2), n * e;
  }
  function ln(t, e) {
    if ((t.j.info("Error code " + e), 2 == e)) {
      var n = u(t.fb, t),
        r = t.Xa;
      const e = !r;
      (r = new se(r || "//www.google.com/images/cleardot.gif")),
        (i.location && "http" == i.location.protocol) || ae(r, "https"),
        he(r),
        e
          ? (function (t, e) {
              const n = new Nt();
              if (i.Image) {
                const r = new Image();
                (r.onload = l(Ce, n, "TestLoadImage: loaded", !0, e, r)),
                  (r.onerror = l(Ce, n, "TestLoadImage: error", !1, e, r)),
                  (r.onabort = l(Ce, n, "TestLoadImage: abort", !1, e, r)),
                  (r.ontimeout = l(Ce, n, "TestLoadImage: timeout", !1, e, r)),
                  i.setTimeout(function () {
                    r.ontimeout && r.ontimeout();
                  }, 1e4),
                  (r.src = t);
              } else e(!1);
            })(r.toString(), n)
          : (function (t, e) {
              new Nt();
              const n = new AbortController(),
                r = setTimeout(() => {
                  n.abort(), Ce(0, 0, !1, e);
                }, 1e4);
              fetch(t, { signal: n.signal })
                .then((t) => {
                  clearTimeout(r), t.ok ? Ce(0, 0, !0, e) : Ce(0, 0, !1, e);
                })
                .catch(() => {
                  clearTimeout(r), Ce(0, 0, !1, e);
                });
            })(r.toString(), n);
    } else kt(2);
    (t.G = 0), t.l && t.l.sa(e), hn(t), Ze(t);
  }
  function hn(t) {
    if (((t.G = 0), (t.ka = []), t.l)) {
      const e = ne(t.h);
      (0 == e.length && 0 == t.i.length) ||
        (f(t.ka, e),
        f(t.ka, t.i),
        (t.h.i.length = 0),
        d(t.i),
        (t.i.length = 0)),
        t.l.ra();
    }
  }
  function dn(t, e, n) {
    var r = n instanceof se ? oe(n) : new se(n);
    if ("" != r.g) e && (r.g = e + "." + r.g), ce(r, r.s);
    else {
      var s = i.location;
      (r = s.protocol),
        (e = e ? e + "." + s.hostname : s.hostname),
        (s = +s.port);
      var o = new se(null);
      r && ae(o, r), e && (o.g = e), s && ce(o, s), n && (o.l = n), (r = o);
    }
    return (
      (n = t.D),
      (e = t.ya),
      n && e && le(r, n, e),
      le(r, "VER", t.la),
      tn(t, r),
      r
    );
  }
  function fn(t, e, n) {
    if (e && !t.J)
      throw Error("Can't create secondary domain capable XhrIo object.");
    return (
      (e = t.Ca && !t.pa ? new Ve(new De({ eb: n })) : new Ve(t.pa)).Ha(t.J), e
    );
  }
  function Sn() {}
  function _n() {}
  function kn(t, e) {
    nt.call(this),
      (this.g = new Ke(e)),
      (this.l = t),
      (this.h = (e && e.messageUrlParams) || null),
      (t = (e && e.messageHeaders) || null),
      e &&
        e.clientProtocolHeaderRequired &&
        (t
          ? (t["X-Client-Protocol"] = "webchannel")
          : (t = { "X-Client-Protocol": "webchannel" })),
      (this.g.o = t),
      (t = (e && e.initMessageHeaders) || null),
      e &&
        e.messageContentType &&
        (t
          ? (t["X-WebChannel-Content-Type"] = e.messageContentType)
          : (t = { "X-WebChannel-Content-Type": e.messageContentType })),
      e &&
        e.va &&
        (t
          ? (t["X-WebChannel-Client-Profile"] = e.va)
          : (t = { "X-WebChannel-Client-Profile": e.va })),
      (this.g.S = t),
      (t = e && e.Sb) && !p(t) && (this.g.m = t),
      (this.v = (e && e.supportsCrossDomainXhr) || !1),
      (this.u = (e && e.sendRawJson) || !1),
      (e = e && e.httpSessionIdParam) &&
        !p(e) &&
        ((this.g.D = e),
        null !== (t = this.h) && e in t && e in (t = this.h) && delete t[e]),
      (this.j = new Nn(this));
  }
  function Cn(t) {
    vt.call(this),
      t.__headers__ &&
        ((this.headers = t.__headers__),
        (this.statusCode = t.__status__),
        delete t.__headers__,
        delete t.__status__);
    var e = t.__sm__;
    if (e) {
      t: {
        for (const n in e) {
          t = n;
          break t;
        }
        t = void 0;
      }
      (this.i = t) &&
        ((t = this.i), (e = null !== e && t in e ? e[t] : void 0)),
        (this.data = e);
    } else this.data = t;
  }
  function An() {
    wt.call(this), (this.status = 1);
  }
  function Nn(t) {
    this.g = t;
  }
  ((t = Ve.prototype).Ha = function (t) {
    this.J = t;
  }),
    (t.ea = function (t, e, n, r) {
      if (this.g)
        throw Error(
          "[goog.net.XhrIo] Object is active with another request=" +
            this.D +
            "; newUri=" +
            t,
        );
      (e = e ? e.toUpperCase() : "GET"),
        (this.D = t),
        (this.l = ""),
        (this.m = 0),
        (this.A = !1),
        (this.h = !0),
        (this.g = this.o ? this.o.g() : Lt.g()),
        (this.v = this.o ? mt(this.o) : mt(Lt)),
        (this.g.onreadystatechange = u(this.Ea, this));
      try {
        (this.B = !0), this.g.open(e, String(t), !0), (this.B = !1);
      } catch (t) {
        return void Be(this, t);
      }
      if (((t = n || ""), (n = new Map(this.headers)), r))
        if (Object.getPrototypeOf(r) === Object.prototype)
          for (var s in r) n.set(s, r[s]);
        else {
          if ("function" != typeof r.keys || "function" != typeof r.get)
            throw Error("Unknown input type for opt_headers: " + String(r));
          for (const t of r.keys()) n.set(t, r.get(t));
        }
      (r = Array.from(n.keys()).find((t) => "content-type" == t.toLowerCase())),
        (s = i.FormData && t instanceof i.FormData),
        !(0 <= Array.prototype.indexOf.call(Ue, e, void 0)) ||
          r ||
          s ||
          n.set(
            "Content-Type",
            "application/x-www-form-urlencoded;charset=utf-8",
          );
      for (const [t, e] of n) this.g.setRequestHeader(t, e);
      this.H && (this.g.responseType = this.H),
        "withCredentials" in this.g &&
          this.g.withCredentials !== this.J &&
          (this.g.withCredentials = this.J);
      try {
        qe(this), (this.u = !0), this.g.send(t), (this.u = !1);
      } catch (t) {
        Be(this, t);
      }
    }),
    (t.abort = function (t) {
      this.g &&
        this.h &&
        ((this.h = !1),
        (this.j = !0),
        this.g.abort(),
        (this.j = !1),
        (this.m = t || 7),
        rt(this, "complete"),
        rt(this, "abort"),
        Ge(this));
    }),
    (t.N = function () {
      this.g &&
        (this.h &&
          ((this.h = !1), (this.j = !0), this.g.abort(), (this.j = !1)),
        Ge(this, !0)),
        Ve.aa.N.call(this);
    }),
    (t.Ea = function () {
      this.s || (this.B || this.u || this.j ? ze(this) : this.bb());
    }),
    (t.bb = function () {
      ze(this);
    }),
    (t.isActive = function () {
      return !!this.g;
    }),
    (t.Z = function () {
      try {
        return 2 < He(this) ? this.g.status : -1;
      } catch (t) {
        return -1;
      }
    }),
    (t.oa = function () {
      try {
        return this.g ? this.g.responseText : "";
      } catch (t) {
        return "";
      }
    }),
    (t.Oa = function (t) {
      if (this.g) {
        var e = this.g.responseText;
        return t && 0 == e.indexOf(t) && (e = e.substring(t.length)), dt(e);
      }
    }),
    (t.Ba = function () {
      return this.m;
    }),
    (t.Ka = function () {
      return "string" == typeof this.l ? this.l : String(this.l);
    }),
    ((t = Ke.prototype).la = 8),
    (t.G = 1),
    (t.connect = function (t, e, n, r) {
      kt(0),
        (this.W = t),
        (this.H = e || {}),
        n && void 0 !== r && ((this.H.OSID = n), (this.H.OAID = r)),
        (this.F = this.X),
        (this.I = dn(this, null, this.W)),
        Qe(this);
    }),
    (t.Ga = function (t) {
      if (this.s)
        if (((this.s = null), 1 == this.G)) {
          if (!t) {
            (this.U = Math.floor(1e5 * Math.random())), (t = this.U++);
            const i = new Ot(this, this.j, t);
            let s = this.o;
            if (
              (this.S && (s ? ((s = w(s)), E(s, this.S)) : (s = this.S)),
              null !== this.m || this.O || ((i.H = s), (s = null)),
              this.P)
            )
              t: {
                for (var e = 0, n = 0; n < this.i.length; n++) {
                  var r = this.i[n];
                  if (
                    void 0 ===
                    (r =
                      "__data__" in r.map &&
                      "string" == typeof (r = r.map.__data__)
                        ? r.length
                        : void 0)
                  )
                    break;
                  if (4096 < (e += r)) {
                    e = n;
                    break t;
                  }
                  if (4096 === e || n === this.i.length - 1) {
                    e = n + 1;
                    break t;
                  }
                }
                e = 1e3;
              }
            else e = 1e3;
            (e = en(this, i, e)),
              le((n = oe(this.I)), "RID", t),
              le(n, "CVER", 22),
              this.D && le(n, "X-HTTP-Session-Id", this.D),
              tn(this, n),
              s &&
                (this.O
                  ? (e =
                      "headers=" + encodeURIComponent(String(Oe(s))) + "&" + e)
                  : this.m && Pe(n, this.m, s)),
              te(this.h, i),
              this.Ua && le(n, "TYPE", "init"),
              this.P
                ? (le(n, "$req", e),
                  le(n, "SID", "null"),
                  (i.T = !0),
                  Ut(i, n, null))
                : Ut(i, n, e),
              (this.G = 2);
          }
        } else
          3 == this.G &&
            (t ? Je(this, t) : 0 == this.i.length || Zt(this.h) || Je(this));
    }),
    (t.Fa = function () {
      if (
        ((this.u = null),
        on(this),
        this.ba && !(this.M || null == this.g || 0 >= this.R))
      ) {
        var t = 2 * this.R;
        this.j.info("BP detection timer enabled: " + t),
          (this.A = At(u(this.ab, this), t));
      }
    }),
    (t.ab = function () {
      this.A &&
        ((this.A = null),
        this.j.info("BP detection timeout reached."),
        this.j.info("Buffering proxy detected and switch to long-polling!"),
        (this.F = !1),
        (this.M = !0),
        kt(10),
        Ye(this),
        on(this));
    }),
    (t.Za = function () {
      null != this.C && ((this.C = null), Ye(this), rn(this), kt(19));
    }),
    (t.fb = function (t) {
      t
        ? (this.j.info("Successfully pinged google.com"), kt(2))
        : (this.j.info("Failed to ping google.com"), kt(1));
    }),
    (t.isActive = function () {
      return !!this.l && this.l.isActive(this);
    }),
    ((t = Sn.prototype).ua = function () {}),
    (t.ta = function () {}),
    (t.sa = function () {}),
    (t.ra = function () {}),
    (t.isActive = function () {
      return !0;
    }),
    (t.Na = function () {}),
    (_n.prototype.g = function (t, e) {
      return new kn(t, e);
    }),
    h(kn, nt),
    (kn.prototype.m = function () {
      (this.g.l = this.j),
        this.v && (this.g.J = !0),
        this.g.connect(this.l, this.h || void 0);
    }),
    (kn.prototype.close = function () {
      Xe(this.g);
    }),
    (kn.prototype.o = function (t) {
      var e = this.g;
      if ("string" == typeof t) {
        var n = {};
        (n.__data__ = t), (t = n);
      } else this.u && (((n = {}).__data__ = ht(t)), (t = n));
      e.i.push(new Xt(e.Ya++, t)), 3 == e.G && Qe(e);
    }),
    (kn.prototype.N = function () {
      (this.g.l = null),
        delete this.j,
        Xe(this.g),
        delete this.g,
        kn.aa.N.call(this);
    }),
    h(Cn, vt),
    h(An, wt),
    h(Nn, Sn),
    (Nn.prototype.ua = function () {
      rt(this.g, "a");
    }),
    (Nn.prototype.ta = function (t) {
      rt(this.g, new Cn(t));
    }),
    (Nn.prototype.sa = function (t) {
      rt(this.g, new An());
    }),
    (Nn.prototype.ra = function () {
      rt(this.g, "b");
    }),
    (_n.prototype.createWebChannel = _n.prototype.g),
    (kn.prototype.send = kn.prototype.o),
    (kn.prototype.open = kn.prototype.m),
    (kn.prototype.close = kn.prototype.close),
    (En = Tn.createWebChannelTransport =
      function () {
        return new _n();
      }),
    (bn = Tn.getStatEventTarget =
      function () {
        return It();
      }),
    (wn = Tn.Event = bt),
    (vn = Tn.Stat =
      {
        mb: 0,
        pb: 1,
        qb: 2,
        Jb: 3,
        Ob: 4,
        Lb: 5,
        Mb: 6,
        Kb: 7,
        Ib: 8,
        Nb: 9,
        PROXY: 10,
        NOPROXY: 11,
        Gb: 12,
        Cb: 13,
        Db: 14,
        Bb: 15,
        Eb: 16,
        Fb: 17,
        ib: 18,
        hb: 19,
        jb: 20,
      }),
    (Rt.NO_ERROR = 0),
    (Rt.TIMEOUT = 8),
    (Rt.HTTP_ERROR = 6),
    (yn = Tn.ErrorCode = Rt),
    (Mt.COMPLETE = "complete"),
    (gn = Tn.EventType = Mt),
    (gt.EventType = yt),
    (yt.OPEN = "a"),
    (yt.CLOSE = "b"),
    (yt.ERROR = "c"),
    (yt.MESSAGE = "d"),
    (nt.prototype.listen = nt.prototype.K),
    (mn = Tn.WebChannel = gt),
    (Tn.FetchXmlHttpFactory = De),
    (Ve.prototype.listenOnce = Ve.prototype.L),
    (Ve.prototype.getLastError = Ve.prototype.Ka),
    (Ve.prototype.getLastErrorCode = Ve.prototype.Ba),
    (Ve.prototype.getStatus = Ve.prototype.Z),
    (Ve.prototype.getResponseJson = Ve.prototype.Oa),
    (Ve.prototype.getResponseText = Ve.prototype.oa),
    (Ve.prototype.send = Ve.prototype.ea),
    (Ve.prototype.setWithCredentials = Ve.prototype.Ha),
    (pn = Tn.XhrIo = Ve);
}).apply(
  void 0 !== In
    ? In
    : "undefined" != typeof self
      ? self
      : "undefined" != typeof window
        ? window
        : {},
),
  n(606);
var Sn = n(287).hp;
const _n = "@firebase/firestore",
  kn = "4.7.10";
class Cn {
  constructor(t) {
    this.uid = t;
  }
  isAuthenticated() {
    return null != this.uid;
  }
  toKey() {
    return this.isAuthenticated() ? "uid:" + this.uid : "anonymous-user";
  }
  isEqual(t) {
    return t.uid === this.uid;
  }
}
(Cn.UNAUTHENTICATED = new Cn(null)),
  (Cn.GOOGLE_CREDENTIALS = new Cn("google-credentials-uid")),
  (Cn.FIRST_PARTY = new Cn("first-party-uid")),
  (Cn.MOCK_USER = new Cn("mock-user"));
let An = "11.5.0";
const Nn = new Yt("@firebase/firestore");
function Dn() {
  return Nn.logLevel;
}
function Ln(t, ...e) {
  if (Nn.logLevel <= Ht.DEBUG) {
    const n = e.map(xn);
    Nn.debug(`Firestore (${An}): ${t}`, ...n);
  }
}
function Rn(t, ...e) {
  if (Nn.logLevel <= Ht.ERROR) {
    const n = e.map(xn);
    Nn.error(`Firestore (${An}): ${t}`, ...n);
  }
}
function Mn(t, ...e) {
  if (Nn.logLevel <= Ht.WARN) {
    const n = e.map(xn);
    Nn.warn(`Firestore (${An}): ${t}`, ...n);
  }
}
function xn(t) {
  if ("string" == typeof t) return t;
  try {
    return (function (t) {
      return JSON.stringify(t);
    })(t);
  } catch (e) {
    return t;
  }
}
function On(t = "Unexpected state") {
  const e = `FIRESTORE (${An}) INTERNAL ASSERTION FAILED: ` + t;
  throw (Rn(e), new Error(e));
}
function Pn(t, e) {
  t || On();
}
function Vn(t, e) {
  return t;
}
const Fn = {
  OK: "ok",
  CANCELLED: "cancelled",
  UNKNOWN: "unknown",
  INVALID_ARGUMENT: "invalid-argument",
  DEADLINE_EXCEEDED: "deadline-exceeded",
  NOT_FOUND: "not-found",
  ALREADY_EXISTS: "already-exists",
  PERMISSION_DENIED: "permission-denied",
  UNAUTHENTICATED: "unauthenticated",
  RESOURCE_EXHAUSTED: "resource-exhausted",
  FAILED_PRECONDITION: "failed-precondition",
  ABORTED: "aborted",
  OUT_OF_RANGE: "out-of-range",
  UNIMPLEMENTED: "unimplemented",
  INTERNAL: "internal",
  UNAVAILABLE: "unavailable",
  DATA_LOSS: "data-loss",
};
class Un extends xt {
  constructor(t, e) {
    super(t, e),
      (this.code = t),
      (this.message = e),
      (this.toString = () =>
        `${this.name}: [code=${this.code}]: ${this.message}`);
  }
}
class Bn {
  constructor() {
    this.promise = new Promise((t, e) => {
      (this.resolve = t), (this.reject = e);
    });
  }
}
class jn {
  constructor(t, e) {
    (this.user = e),
      (this.type = "OAuth"),
      (this.headers = new Map()),
      this.headers.set("Authorization", `Bearer ${t}`);
  }
}
class zn {
  getToken() {
    return Promise.resolve(null);
  }
  invalidateToken() {}
  start(t, e) {
    t.enqueueRetryable(() => e(Cn.UNAUTHENTICATED));
  }
  shutdown() {}
}
class Gn {
  constructor(t) {
    (this.token = t), (this.changeListener = null);
  }
  getToken() {
    return Promise.resolve(this.token);
  }
  invalidateToken() {}
  start(t, e) {
    (this.changeListener = e), t.enqueueRetryable(() => e(this.token.user));
  }
  shutdown() {
    this.changeListener = null;
  }
}
class qn {
  constructor(t) {
    (this.t = t),
      (this.currentUser = Cn.UNAUTHENTICATED),
      (this.i = 0),
      (this.forceRefresh = !1),
      (this.auth = null);
  }
  start(t, e) {
    Pn(void 0 === this.o);
    let n = this.i;
    const r = (t) => (this.i !== n ? ((n = this.i), e(t)) : Promise.resolve());
    let i = new Bn();
    this.o = () => {
      this.i++,
        (this.currentUser = this.u()),
        i.resolve(),
        (i = new Bn()),
        t.enqueueRetryable(() => r(this.currentUser));
    };
    const s = () => {
        const e = i;
        t.enqueueRetryable(async () => {
          await e.promise, await r(this.currentUser);
        });
      },
      o = (t) => {
        Ln("FirebaseAuthCredentialsProvider", "Auth detected"),
          (this.auth = t),
          this.o && (this.auth.addAuthTokenListener(this.o), s());
      };
    this.t.onInit((t) => o(t)),
      setTimeout(() => {
        if (!this.auth) {
          const t = this.t.getImmediate({ optional: !0 });
          t
            ? o(t)
            : (Ln("FirebaseAuthCredentialsProvider", "Auth not yet detected"),
              i.resolve(),
              (i = new Bn()));
        }
      }, 0),
      s();
  }
  getToken() {
    const t = this.i,
      e = this.forceRefresh;
    return (
      (this.forceRefresh = !1),
      this.auth
        ? this.auth
            .getToken(e)
            .then((e) =>
              this.i !== t
                ? (Ln(
                    "FirebaseAuthCredentialsProvider",
                    "getToken aborted due to token change.",
                  ),
                  this.getToken())
                : e
                  ? (Pn("string" == typeof e.accessToken),
                    new jn(e.accessToken, this.currentUser))
                  : null,
            )
        : Promise.resolve(null)
    );
  }
  invalidateToken() {
    this.forceRefresh = !0;
  }
  shutdown() {
    this.auth && this.o && this.auth.removeAuthTokenListener(this.o),
      (this.o = void 0);
  }
  u() {
    const t = this.auth && this.auth.getUid();
    return Pn(null === t || "string" == typeof t), new Cn(t);
  }
}
class Hn {
  constructor(t, e, n) {
    (this.l = t),
      (this.h = e),
      (this.P = n),
      (this.type = "FirstParty"),
      (this.user = Cn.FIRST_PARTY),
      (this.T = new Map());
  }
  I() {
    return this.P ? this.P() : null;
  }
  get headers() {
    this.T.set("X-Goog-AuthUser", this.l);
    const t = this.I();
    return (
      t && this.T.set("Authorization", t),
      this.h && this.T.set("X-Goog-Iam-Authorization-Token", this.h),
      this.T
    );
  }
}
class Wn {
  constructor(t, e, n) {
    (this.l = t), (this.h = e), (this.P = n);
  }
  getToken() {
    return Promise.resolve(new Hn(this.l, this.h, this.P));
  }
  start(t, e) {
    t.enqueueRetryable(() => e(Cn.FIRST_PARTY));
  }
  shutdown() {}
  invalidateToken() {}
}
class $n {
  constructor(t) {
    (this.value = t),
      (this.type = "AppCheck"),
      (this.headers = new Map()),
      t && t.length > 0 && this.headers.set("x-firebase-appcheck", this.value);
  }
}
class Kn {
  constructor(t, e) {
    var n;
    (this.A = e),
      (this.forceRefresh = !1),
      (this.appCheck = null),
      (this.R = null),
      (this.V = null),
      null != (n = t) &&
        void 0 !== n.settings &&
        t.settings.appCheckToken &&
        (this.V = t.settings.appCheckToken);
  }
  start(t, e) {
    Pn(void 0 === this.o);
    const n = (t) => {
      null != t.error &&
        Ln(
          "FirebaseAppCheckTokenProvider",
          `Error getting App Check token; using placeholder token instead. Error: ${t.error.message}`,
        );
      const n = t.token !== this.R;
      return (
        (this.R = t.token),
        Ln(
          "FirebaseAppCheckTokenProvider",
          `Received ${n ? "new" : "existing"} token.`,
        ),
        n ? e(t.token) : Promise.resolve()
      );
    };
    this.o = (e) => {
      t.enqueueRetryable(() => n(e));
    };
    const r = (t) => {
      Ln("FirebaseAppCheckTokenProvider", "AppCheck detected"),
        (this.appCheck = t),
        this.o && this.appCheck.addTokenListener(this.o);
    };
    this.A.onInit((t) => r(t)),
      setTimeout(() => {
        if (!this.appCheck) {
          const t = this.A.getImmediate({ optional: !0 });
          t
            ? r(t)
            : Ln("FirebaseAppCheckTokenProvider", "AppCheck not yet detected");
        }
      }, 0);
  }
  getToken() {
    if (this.V) return Promise.resolve(new $n(this.V));
    const t = this.forceRefresh;
    return (
      (this.forceRefresh = !1),
      this.appCheck
        ? this.appCheck
            .getToken(t)
            .then((t) =>
              t
                ? (Pn("string" == typeof t.token),
                  (this.R = t.token),
                  new $n(t.token))
                : null,
            )
        : Promise.resolve(null)
    );
  }
  invalidateToken() {
    this.forceRefresh = !0;
  }
  shutdown() {
    this.appCheck && this.o && this.appCheck.removeTokenListener(this.o),
      (this.o = void 0);
  }
}
function Xn(t) {
  const e = "undefined" != typeof self && (self.crypto || self.msCrypto),
    n = new Uint8Array(t);
  if (e && "function" == typeof e.getRandomValues) e.getRandomValues(n);
  else for (let e = 0; e < t; e++) n[e] = Math.floor(256 * Math.random());
  return n;
}
function Yn() {
  return new TextEncoder();
}
class Zn {
  static newId() {
    const t = 62 * Math.floor(256 / 62);
    let e = "";
    for (; e.length < 20; ) {
      const n = Xn(40);
      for (let r = 0; r < n.length; ++r)
        e.length < 20 &&
          n[r] < t &&
          (e +=
            "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".charAt(
              n[r] % 62,
            ));
    }
    return e;
  }
}
function Qn(t, e) {
  return t < e ? -1 : t > e ? 1 : 0;
}
function Jn(t, e) {
  let n = 0;
  for (; n < t.length && n < e.length; ) {
    const r = t.codePointAt(n),
      i = e.codePointAt(n);
    if (r !== i) {
      if (r < 128 && i < 128) return Qn(r, i);
      {
        const s = Yn(),
          o = er(s.encode(tr(t, n)), s.encode(tr(e, n)));
        return 0 !== o ? o : Qn(r, i);
      }
    }
    n += r > 65535 ? 2 : 1;
  }
  return Qn(t.length, e.length);
}
function tr(t, e) {
  return t.codePointAt(e) > 65535
    ? t.substring(e, e + 2)
    : t.substring(e, e + 1);
}
function er(t, e) {
  for (let n = 0; n < t.length && n < e.length; ++n)
    if (t[n] !== e[n]) return Qn(t[n], e[n]);
  return Qn(t.length, e.length);
}
function nr(t, e, n) {
  return t.length === e.length && t.every((t, r) => n(t, e[r]));
}
const rr = -62135596800,
  ir = 1e6;
class sr {
  static now() {
    return sr.fromMillis(Date.now());
  }
  static fromDate(t) {
    return sr.fromMillis(t.getTime());
  }
  static fromMillis(t) {
    const e = Math.floor(t / 1e3),
      n = Math.floor((t - 1e3 * e) * ir);
    return new sr(e, n);
  }
  constructor(t, e) {
    if (((this.seconds = t), (this.nanoseconds = e), e < 0))
      throw new Un(
        Fn.INVALID_ARGUMENT,
        "Timestamp nanoseconds out of range: " + e,
      );
    if (e >= 1e9)
      throw new Un(
        Fn.INVALID_ARGUMENT,
        "Timestamp nanoseconds out of range: " + e,
      );
    if (t < rr)
      throw new Un(Fn.INVALID_ARGUMENT, "Timestamp seconds out of range: " + t);
    if (t >= 253402300800)
      throw new Un(Fn.INVALID_ARGUMENT, "Timestamp seconds out of range: " + t);
  }
  toDate() {
    return new Date(this.toMillis());
  }
  toMillis() {
    return 1e3 * this.seconds + this.nanoseconds / ir;
  }
  _compareTo(t) {
    return this.seconds === t.seconds
      ? Qn(this.nanoseconds, t.nanoseconds)
      : Qn(this.seconds, t.seconds);
  }
  isEqual(t) {
    return t.seconds === this.seconds && t.nanoseconds === this.nanoseconds;
  }
  toString() {
    return (
      "Timestamp(seconds=" +
      this.seconds +
      ", nanoseconds=" +
      this.nanoseconds +
      ")"
    );
  }
  toJSON() {
    return { seconds: this.seconds, nanoseconds: this.nanoseconds };
  }
  valueOf() {
    const t = this.seconds - rr;
    return (
      String(t).padStart(12, "0") +
      "." +
      String(this.nanoseconds).padStart(9, "0")
    );
  }
}
class or {
  static fromTimestamp(t) {
    return new or(t);
  }
  static min() {
    return new or(new sr(0, 0));
  }
  static max() {
    return new or(new sr(253402300799, 999999999));
  }
  constructor(t) {
    this.timestamp = t;
  }
  compareTo(t) {
    return this.timestamp._compareTo(t.timestamp);
  }
  isEqual(t) {
    return this.timestamp.isEqual(t.timestamp);
  }
  toMicroseconds() {
    return 1e6 * this.timestamp.seconds + this.timestamp.nanoseconds / 1e3;
  }
  toString() {
    return "SnapshotVersion(" + this.timestamp.toString() + ")";
  }
  toTimestamp() {
    return this.timestamp;
  }
}
const ar = "__name__";
class cr {
  constructor(t, e, n) {
    void 0 === e ? (e = 0) : e > t.length && On(),
      void 0 === n ? (n = t.length - e) : n > t.length - e && On(),
      (this.segments = t),
      (this.offset = e),
      (this.len = n);
  }
  get length() {
    return this.len;
  }
  isEqual(t) {
    return 0 === cr.comparator(this, t);
  }
  child(t) {
    const e = this.segments.slice(this.offset, this.limit());
    return (
      t instanceof cr
        ? t.forEach((t) => {
            e.push(t);
          })
        : e.push(t),
      this.construct(e)
    );
  }
  limit() {
    return this.offset + this.length;
  }
  popFirst(t) {
    return (
      (t = void 0 === t ? 1 : t),
      this.construct(this.segments, this.offset + t, this.length - t)
    );
  }
  popLast() {
    return this.construct(this.segments, this.offset, this.length - 1);
  }
  firstSegment() {
    return this.segments[this.offset];
  }
  lastSegment() {
    return this.get(this.length - 1);
  }
  get(t) {
    return this.segments[this.offset + t];
  }
  isEmpty() {
    return 0 === this.length;
  }
  isPrefixOf(t) {
    if (t.length < this.length) return !1;
    for (let e = 0; e < this.length; e++)
      if (this.get(e) !== t.get(e)) return !1;
    return !0;
  }
  isImmediateParentOf(t) {
    if (this.length + 1 !== t.length) return !1;
    for (let e = 0; e < this.length; e++)
      if (this.get(e) !== t.get(e)) return !1;
    return !0;
  }
  forEach(t) {
    for (let e = this.offset, n = this.limit(); e < n; e++) t(this.segments[e]);
  }
  toArray() {
    return this.segments.slice(this.offset, this.limit());
  }
  static comparator(t, e) {
    const n = Math.min(t.length, e.length);
    for (let r = 0; r < n; r++) {
      const n = cr.compareSegments(t.get(r), e.get(r));
      if (0 !== n) return n;
    }
    return Qn(t.length, e.length);
  }
  static compareSegments(t, e) {
    const n = cr.isNumericId(t),
      r = cr.isNumericId(e);
    return n && !r
      ? -1
      : !n && r
        ? 1
        : n && r
          ? cr.extractNumericId(t).compare(cr.extractNumericId(e))
          : Jn(t, e);
  }
  static isNumericId(t) {
    return t.startsWith("__id") && t.endsWith("__");
  }
  static extractNumericId(t) {
    return ln.fromString(t.substring(4, t.length - 2));
  }
}
class ur extends cr {
  construct(t, e, n) {
    return new ur(t, e, n);
  }
  canonicalString() {
    return this.toArray().join("/");
  }
  toString() {
    return this.canonicalString();
  }
  toUriEncodedString() {
    return this.toArray().map(encodeURIComponent).join("/");
  }
  static fromString(...t) {
    const e = [];
    for (const n of t) {
      if (n.indexOf("//") >= 0)
        throw new Un(
          Fn.INVALID_ARGUMENT,
          `Invalid segment (${n}). Paths must not contain // in them.`,
        );
      e.push(...n.split("/").filter((t) => t.length > 0));
    }
    return new ur(e);
  }
  static emptyPath() {
    return new ur([]);
  }
}
const lr = /^[_a-zA-Z][_a-zA-Z0-9]*$/;
class hr extends cr {
  construct(t, e, n) {
    return new hr(t, e, n);
  }
  static isValidIdentifier(t) {
    return lr.test(t);
  }
  canonicalString() {
    return this.toArray()
      .map(
        (t) => (
          (t = t.replace(/\\/g, "\\\\").replace(/`/g, "\\`")),
          hr.isValidIdentifier(t) || (t = "`" + t + "`"),
          t
        ),
      )
      .join(".");
  }
  toString() {
    return this.canonicalString();
  }
  isKeyField() {
    return 1 === this.length && this.get(0) === ar;
  }
  static keyField() {
    return new hr([ar]);
  }
  static fromServerFormat(t) {
    const e = [];
    let n = "",
      r = 0;
    const i = () => {
      if (0 === n.length)
        throw new Un(
          Fn.INVALID_ARGUMENT,
          `Invalid field path (${t}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,
        );
      e.push(n), (n = "");
    };
    let s = !1;
    for (; r < t.length; ) {
      const e = t[r];
      if ("\\" === e) {
        if (r + 1 === t.length)
          throw new Un(
            Fn.INVALID_ARGUMENT,
            "Path has trailing escape character: " + t,
          );
        const e = t[r + 1];
        if ("\\" !== e && "." !== e && "`" !== e)
          throw new Un(
            Fn.INVALID_ARGUMENT,
            "Path has invalid escape sequence: " + t,
          );
        (n += e), (r += 2);
      } else
        "`" === e
          ? ((s = !s), r++)
          : "." !== e || s
            ? ((n += e), r++)
            : (i(), r++);
    }
    if ((i(), s))
      throw new Un(Fn.INVALID_ARGUMENT, "Unterminated ` in path: " + t);
    return new hr(e);
  }
  static emptyPath() {
    return new hr([]);
  }
}
class dr {
  constructor(t) {
    this.path = t;
  }
  static fromPath(t) {
    return new dr(ur.fromString(t));
  }
  static fromName(t) {
    return new dr(ur.fromString(t).popFirst(5));
  }
  static empty() {
    return new dr(ur.emptyPath());
  }
  get collectionGroup() {
    return this.path.popLast().lastSegment();
  }
  hasCollectionId(t) {
    return this.path.length >= 2 && this.path.get(this.path.length - 2) === t;
  }
  getCollectionGroup() {
    return this.path.get(this.path.length - 2);
  }
  getCollectionPath() {
    return this.path.popLast();
  }
  isEqual(t) {
    return null !== t && 0 === ur.comparator(this.path, t.path);
  }
  toString() {
    return this.path.toString();
  }
  static comparator(t, e) {
    return ur.comparator(t.path, e.path);
  }
  static isDocumentKey(t) {
    return t.length % 2 == 0;
  }
  static fromSegments(t) {
    return new dr(new ur(t.slice()));
  }
}
function fr(t) {
  return new pr(t.readTime, t.key, -1);
}
class pr {
  constructor(t, e, n) {
    (this.readTime = t), (this.documentKey = e), (this.largestBatchId = n);
  }
  static min() {
    return new pr(or.min(), dr.empty(), -1);
  }
  static max() {
    return new pr(or.max(), dr.empty(), -1);
  }
}
function mr(t, e) {
  let n = t.readTime.compareTo(e.readTime);
  return 0 !== n
    ? n
    : ((n = dr.comparator(t.documentKey, e.documentKey)),
      0 !== n ? n : Qn(t.largestBatchId, e.largestBatchId));
}
const gr =
  "The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.";
class yr {
  constructor() {
    this.onCommittedListeners = [];
  }
  addOnCommittedListener(t) {
    this.onCommittedListeners.push(t);
  }
  raiseOnCommittedEvent() {
    this.onCommittedListeners.forEach((t) => t());
  }
}
async function vr(t) {
  if (t.code !== Fn.FAILED_PRECONDITION || t.message !== gr) throw t;
  Ln("LocalStore", "Unexpectedly lost primary lease");
}
class wr {
  constructor(t) {
    (this.nextCallback = null),
      (this.catchCallback = null),
      (this.result = void 0),
      (this.error = void 0),
      (this.isDone = !1),
      (this.callbackAttached = !1),
      t(
        (t) => {
          (this.isDone = !0),
            (this.result = t),
            this.nextCallback && this.nextCallback(t);
        },
        (t) => {
          (this.isDone = !0),
            (this.error = t),
            this.catchCallback && this.catchCallback(t);
        },
      );
  }
  catch(t) {
    return this.next(void 0, t);
  }
  next(t, e) {
    return (
      this.callbackAttached && On(),
      (this.callbackAttached = !0),
      this.isDone
        ? this.error
          ? this.wrapFailure(e, this.error)
          : this.wrapSuccess(t, this.result)
        : new wr((n, r) => {
            (this.nextCallback = (e) => {
              this.wrapSuccess(t, e).next(n, r);
            }),
              (this.catchCallback = (t) => {
                this.wrapFailure(e, t).next(n, r);
              });
          })
    );
  }
  toPromise() {
    return new Promise((t, e) => {
      this.next(t, e);
    });
  }
  wrapUserFunction(t) {
    try {
      const e = t();
      return e instanceof wr ? e : wr.resolve(e);
    } catch (t) {
      return wr.reject(t);
    }
  }
  wrapSuccess(t, e) {
    return t ? this.wrapUserFunction(() => t(e)) : wr.resolve(e);
  }
  wrapFailure(t, e) {
    return t ? this.wrapUserFunction(() => t(e)) : wr.reject(e);
  }
  static resolve(t) {
    return new wr((e, n) => {
      e(t);
    });
  }
  static reject(t) {
    return new wr((e, n) => {
      n(t);
    });
  }
  static waitFor(t) {
    return new wr((e, n) => {
      let r = 0,
        i = 0,
        s = !1;
      t.forEach((t) => {
        ++r,
          t.next(
            () => {
              ++i, s && i === r && e();
            },
            (t) => n(t),
          );
      }),
        (s = !0),
        i === r && e();
    });
  }
  static or(t) {
    let e = wr.resolve(!1);
    for (const n of t) e = e.next((t) => (t ? wr.resolve(t) : n()));
    return e;
  }
  static forEach(t, e) {
    const n = [];
    return (
      t.forEach((t, r) => {
        n.push(e.call(this, t, r));
      }),
      this.waitFor(n)
    );
  }
  static mapArray(t, e) {
    return new wr((n, r) => {
      const i = t.length,
        s = new Array(i);
      let o = 0;
      for (let a = 0; a < i; a++) {
        const c = a;
        e(t[c]).next(
          (t) => {
            (s[c] = t), ++o, o === i && n(s);
          },
          (t) => r(t),
        );
      }
    });
  }
  static doWhile(t, e) {
    return new wr((n, r) => {
      const i = () => {
        !0 === t()
          ? e().next(() => {
              i();
            }, r)
          : n();
      };
      i();
    });
  }
}
function br(t) {
  return "IndexedDbTransactionError" === t.name;
}
class Er {
  constructor(t, e) {
    (this.previousValue = t),
      e &&
        ((e.sequenceNumberHandler = (t) => this.oe(t)),
        (this._e = (t) => e.writeSequenceNumber(t)));
  }
  oe(t) {
    return (
      (this.previousValue = Math.max(t, this.previousValue)), this.previousValue
    );
  }
  next() {
    const t = ++this.previousValue;
    return this._e && this._e(t), t;
  }
}
Er.ae = -1;
const Ir = -1;
function Tr(t) {
  return null == t;
}
function Sr(t) {
  return 0 === t && 1 / t == -1 / 0;
}
function _r(t, e) {
  let n = e;
  const r = t.length;
  for (let e = 0; e < r; e++) {
    const r = t.charAt(e);
    switch (r) {
      case "\0":
        n += "";
        break;
      case "":
        n += "";
        break;
      default:
        n += r;
    }
  }
  return n;
}
function kr(t) {
  return t + "";
}
const Cr = "owner",
  Ar = "mutationQueues",
  Nr = "mutations",
  Dr = "documentMutations",
  Lr = "remoteDocumentGlobal",
  Rr = "targets",
  Mr = "targetDocuments",
  xr = "targetGlobal",
  Or = "collectionParents",
  Pr = "clientMetadata",
  Vr = "bundles",
  Fr = "namedQueries";
function Ur(t) {
  let e = 0;
  for (const n in t) Object.prototype.hasOwnProperty.call(t, n) && e++;
  return e;
}
function Br(t, e) {
  for (const n in t) Object.prototype.hasOwnProperty.call(t, n) && e(n, t[n]);
}
function jr(t) {
  for (const e in t) if (Object.prototype.hasOwnProperty.call(t, e)) return !1;
  return !0;
}
class zr {
  constructor(t, e) {
    (this.comparator = t), (this.root = e || qr.EMPTY);
  }
  insert(t, e) {
    return new zr(
      this.comparator,
      this.root
        .insert(t, e, this.comparator)
        .copy(null, null, qr.BLACK, null, null),
    );
  }
  remove(t) {
    return new zr(
      this.comparator,
      this.root
        .remove(t, this.comparator)
        .copy(null, null, qr.BLACK, null, null),
    );
  }
  get(t) {
    let e = this.root;
    for (; !e.isEmpty(); ) {
      const n = this.comparator(t, e.key);
      if (0 === n) return e.value;
      n < 0 ? (e = e.left) : n > 0 && (e = e.right);
    }
    return null;
  }
  indexOf(t) {
    let e = 0,
      n = this.root;
    for (; !n.isEmpty(); ) {
      const r = this.comparator(t, n.key);
      if (0 === r) return e + n.left.size;
      r < 0 ? (n = n.left) : ((e += n.left.size + 1), (n = n.right));
    }
    return -1;
  }
  isEmpty() {
    return this.root.isEmpty();
  }
  get size() {
    return this.root.size;
  }
  minKey() {
    return this.root.minKey();
  }
  maxKey() {
    return this.root.maxKey();
  }
  inorderTraversal(t) {
    return this.root.inorderTraversal(t);
  }
  forEach(t) {
    this.inorderTraversal((e, n) => (t(e, n), !1));
  }
  toString() {
    const t = [];
    return (
      this.inorderTraversal((e, n) => (t.push(`${e}:${n}`), !1)),
      `{${t.join(", ")}}`
    );
  }
  reverseTraversal(t) {
    return this.root.reverseTraversal(t);
  }
  getIterator() {
    return new Gr(this.root, null, this.comparator, !1);
  }
  getIteratorFrom(t) {
    return new Gr(this.root, t, this.comparator, !1);
  }
  getReverseIterator() {
    return new Gr(this.root, null, this.comparator, !0);
  }
  getReverseIteratorFrom(t) {
    return new Gr(this.root, t, this.comparator, !0);
  }
}
class Gr {
  constructor(t, e, n, r) {
    (this.isReverse = r), (this.nodeStack = []);
    let i = 1;
    for (; !t.isEmpty(); )
      if (((i = e ? n(t.key, e) : 1), e && r && (i *= -1), i < 0))
        t = this.isReverse ? t.left : t.right;
      else {
        if (0 === i) {
          this.nodeStack.push(t);
          break;
        }
        this.nodeStack.push(t), (t = this.isReverse ? t.right : t.left);
      }
  }
  getNext() {
    let t = this.nodeStack.pop();
    const e = { key: t.key, value: t.value };
    if (this.isReverse)
      for (t = t.left; !t.isEmpty(); ) this.nodeStack.push(t), (t = t.right);
    else for (t = t.right; !t.isEmpty(); ) this.nodeStack.push(t), (t = t.left);
    return e;
  }
  hasNext() {
    return this.nodeStack.length > 0;
  }
  peek() {
    if (0 === this.nodeStack.length) return null;
    const t = this.nodeStack[this.nodeStack.length - 1];
    return { key: t.key, value: t.value };
  }
}
class qr {
  constructor(t, e, n, r, i) {
    (this.key = t),
      (this.value = e),
      (this.color = null != n ? n : qr.RED),
      (this.left = null != r ? r : qr.EMPTY),
      (this.right = null != i ? i : qr.EMPTY),
      (this.size = this.left.size + 1 + this.right.size);
  }
  copy(t, e, n, r, i) {
    return new qr(
      null != t ? t : this.key,
      null != e ? e : this.value,
      null != n ? n : this.color,
      null != r ? r : this.left,
      null != i ? i : this.right,
    );
  }
  isEmpty() {
    return !1;
  }
  inorderTraversal(t) {
    return (
      this.left.inorderTraversal(t) ||
      t(this.key, this.value) ||
      this.right.inorderTraversal(t)
    );
  }
  reverseTraversal(t) {
    return (
      this.right.reverseTraversal(t) ||
      t(this.key, this.value) ||
      this.left.reverseTraversal(t)
    );
  }
  min() {
    return this.left.isEmpty() ? this : this.left.min();
  }
  minKey() {
    return this.min().key;
  }
  maxKey() {
    return this.right.isEmpty() ? this.key : this.right.maxKey();
  }
  insert(t, e, n) {
    let r = this;
    const i = n(t, r.key);
    return (
      (r =
        i < 0
          ? r.copy(null, null, null, r.left.insert(t, e, n), null)
          : 0 === i
            ? r.copy(null, e, null, null, null)
            : r.copy(null, null, null, null, r.right.insert(t, e, n))),
      r.fixUp()
    );
  }
  removeMin() {
    if (this.left.isEmpty()) return qr.EMPTY;
    let t = this;
    return (
      t.left.isRed() || t.left.left.isRed() || (t = t.moveRedLeft()),
      (t = t.copy(null, null, null, t.left.removeMin(), null)),
      t.fixUp()
    );
  }
  remove(t, e) {
    let n,
      r = this;
    if (e(t, r.key) < 0)
      r.left.isEmpty() ||
        r.left.isRed() ||
        r.left.left.isRed() ||
        (r = r.moveRedLeft()),
        (r = r.copy(null, null, null, r.left.remove(t, e), null));
    else {
      if (
        (r.left.isRed() && (r = r.rotateRight()),
        r.right.isEmpty() ||
          r.right.isRed() ||
          r.right.left.isRed() ||
          (r = r.moveRedRight()),
        0 === e(t, r.key))
      ) {
        if (r.right.isEmpty()) return qr.EMPTY;
        (n = r.right.min()),
          (r = r.copy(n.key, n.value, null, null, r.right.removeMin()));
      }
      r = r.copy(null, null, null, null, r.right.remove(t, e));
    }
    return r.fixUp();
  }
  isRed() {
    return this.color;
  }
  fixUp() {
    let t = this;
    return (
      t.right.isRed() && !t.left.isRed() && (t = t.rotateLeft()),
      t.left.isRed() && t.left.left.isRed() && (t = t.rotateRight()),
      t.left.isRed() && t.right.isRed() && (t = t.colorFlip()),
      t
    );
  }
  moveRedLeft() {
    let t = this.colorFlip();
    return (
      t.right.left.isRed() &&
        ((t = t.copy(null, null, null, null, t.right.rotateRight())),
        (t = t.rotateLeft()),
        (t = t.colorFlip())),
      t
    );
  }
  moveRedRight() {
    let t = this.colorFlip();
    return (
      t.left.left.isRed() && ((t = t.rotateRight()), (t = t.colorFlip())), t
    );
  }
  rotateLeft() {
    const t = this.copy(null, null, qr.RED, null, this.right.left);
    return this.right.copy(null, null, this.color, t, null);
  }
  rotateRight() {
    const t = this.copy(null, null, qr.RED, this.left.right, null);
    return this.left.copy(null, null, this.color, null, t);
  }
  colorFlip() {
    const t = this.left.copy(null, null, !this.left.color, null, null),
      e = this.right.copy(null, null, !this.right.color, null, null);
    return this.copy(null, null, !this.color, t, e);
  }
  checkMaxDepth() {
    const t = this.check();
    return Math.pow(2, t) <= this.size + 1;
  }
  check() {
    if (this.isRed() && this.left.isRed()) throw On();
    if (this.right.isRed()) throw On();
    const t = this.left.check();
    if (t !== this.right.check()) throw On();
    return t + (this.isRed() ? 0 : 1);
  }
}
(qr.EMPTY = null),
  (qr.RED = !0),
  (qr.BLACK = !1),
  (qr.EMPTY = new (class {
    constructor() {
      this.size = 0;
    }
    get key() {
      throw On();
    }
    get value() {
      throw On();
    }
    get color() {
      throw On();
    }
    get left() {
      throw On();
    }
    get right() {
      throw On();
    }
    copy(t, e, n, r, i) {
      return this;
    }
    insert(t, e, n) {
      return new qr(t, e);
    }
    remove(t, e) {
      return this;
    }
    isEmpty() {
      return !0;
    }
    inorderTraversal(t) {
      return !1;
    }
    reverseTraversal(t) {
      return !1;
    }
    minKey() {
      return null;
    }
    maxKey() {
      return null;
    }
    isRed() {
      return !1;
    }
    checkMaxDepth() {
      return !0;
    }
    check() {
      return 0;
    }
  })());
class Hr {
  constructor(t) {
    (this.comparator = t), (this.data = new zr(this.comparator));
  }
  has(t) {
    return null !== this.data.get(t);
  }
  first() {
    return this.data.minKey();
  }
  last() {
    return this.data.maxKey();
  }
  get size() {
    return this.data.size;
  }
  indexOf(t) {
    return this.data.indexOf(t);
  }
  forEach(t) {
    this.data.inorderTraversal((e, n) => (t(e), !1));
  }
  forEachInRange(t, e) {
    const n = this.data.getIteratorFrom(t[0]);
    for (; n.hasNext(); ) {
      const r = n.getNext();
      if (this.comparator(r.key, t[1]) >= 0) return;
      e(r.key);
    }
  }
  forEachWhile(t, e) {
    let n;
    for (
      n = void 0 !== e ? this.data.getIteratorFrom(e) : this.data.getIterator();
      n.hasNext();

    )
      if (!t(n.getNext().key)) return;
  }
  firstAfterOrEqual(t) {
    const e = this.data.getIteratorFrom(t);
    return e.hasNext() ? e.getNext().key : null;
  }
  getIterator() {
    return new Wr(this.data.getIterator());
  }
  getIteratorFrom(t) {
    return new Wr(this.data.getIteratorFrom(t));
  }
  add(t) {
    return this.copy(this.data.remove(t).insert(t, !0));
  }
  delete(t) {
    return this.has(t) ? this.copy(this.data.remove(t)) : this;
  }
  isEmpty() {
    return this.data.isEmpty();
  }
  unionWith(t) {
    let e = this;
    return (
      e.size < t.size && ((e = t), (t = this)),
      t.forEach((t) => {
        e = e.add(t);
      }),
      e
    );
  }
  isEqual(t) {
    if (!(t instanceof Hr)) return !1;
    if (this.size !== t.size) return !1;
    const e = this.data.getIterator(),
      n = t.data.getIterator();
    for (; e.hasNext(); ) {
      const t = e.getNext().key,
        r = n.getNext().key;
      if (0 !== this.comparator(t, r)) return !1;
    }
    return !0;
  }
  toArray() {
    const t = [];
    return (
      this.forEach((e) => {
        t.push(e);
      }),
      t
    );
  }
  toString() {
    const t = [];
    return this.forEach((e) => t.push(e)), "SortedSet(" + t.toString() + ")";
  }
  copy(t) {
    const e = new Hr(this.comparator);
    return (e.data = t), e;
  }
}
class Wr {
  constructor(t) {
    this.iter = t;
  }
  getNext() {
    return this.iter.getNext().key;
  }
  hasNext() {
    return this.iter.hasNext();
  }
}
class $r {
  constructor(t) {
    (this.fields = t), t.sort(hr.comparator);
  }
  static empty() {
    return new $r([]);
  }
  unionWith(t) {
    let e = new Hr(hr.comparator);
    for (const t of this.fields) e = e.add(t);
    for (const n of t) e = e.add(n);
    return new $r(e.toArray());
  }
  covers(t) {
    for (const e of this.fields) if (e.isPrefixOf(t)) return !0;
    return !1;
  }
  isEqual(t) {
    return nr(this.fields, t.fields, (t, e) => t.isEqual(e));
  }
}
class Kr extends Error {
  constructor() {
    super(...arguments), (this.name = "Base64DecodeError");
  }
}
class Xr {
  constructor(t) {
    this.binaryString = t;
  }
  static fromBase64String(t) {
    const e = (function (t) {
      try {
        return atob(t);
      } catch (t) {
        throw "undefined" != typeof DOMException && t instanceof DOMException
          ? new Kr("Invalid base64 string: " + t)
          : t;
      }
    })(t);
    return new Xr(e);
  }
  static fromUint8Array(t) {
    const e = (function (t) {
      let e = "";
      for (let n = 0; n < t.length; ++n) e += String.fromCharCode(t[n]);
      return e;
    })(t);
    return new Xr(e);
  }
  [Symbol.iterator]() {
    let t = 0;
    return {
      next: () =>
        t < this.binaryString.length
          ? { value: this.binaryString.charCodeAt(t++), done: !1 }
          : { value: void 0, done: !0 },
    };
  }
  toBase64() {
    return (t = this.binaryString), btoa(t);
    var t;
  }
  toUint8Array() {
    return (function (t) {
      const e = new Uint8Array(t.length);
      for (let n = 0; n < t.length; n++) e[n] = t.charCodeAt(n);
      return e;
    })(this.binaryString);
  }
  approximateByteSize() {
    return 2 * this.binaryString.length;
  }
  compareTo(t) {
    return Qn(this.binaryString, t.binaryString);
  }
  isEqual(t) {
    return this.binaryString === t.binaryString;
  }
}
Xr.EMPTY_BYTE_STRING = new Xr("");
const Yr = new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);
function Zr(t) {
  if ((Pn(!!t), "string" == typeof t)) {
    let e = 0;
    const n = Yr.exec(t);
    if ((Pn(!!n), n[1])) {
      let t = n[1];
      (t = (t + "000000000").substr(0, 9)), (e = Number(t));
    }
    const r = new Date(t);
    return { seconds: Math.floor(r.getTime() / 1e3), nanos: e };
  }
  return { seconds: Qr(t.seconds), nanos: Qr(t.nanos) };
}
function Qr(t) {
  return "number" == typeof t ? t : "string" == typeof t ? Number(t) : 0;
}
function Jr(t) {
  return "string" == typeof t ? Xr.fromBase64String(t) : Xr.fromUint8Array(t);
}
const ti = "server_timestamp",
  ei = "__type__",
  ni = "__previous_value__",
  ri = "__local_write_time__";
function ii(t) {
  var e, n;
  return (
    (null ===
      (n = ((null === (e = null == t ? void 0 : t.mapValue) || void 0 === e
        ? void 0
        : e.fields) || {})[ei]) || void 0 === n
      ? void 0
      : n.stringValue) === ti
  );
}
function si(t) {
  const e = t.mapValue.fields[ni];
  return ii(e) ? si(e) : e;
}
function oi(t) {
  const e = Zr(t.mapValue.fields[ri].timestampValue);
  return new sr(e.seconds, e.nanos);
}
class ai {
  constructor(t, e, n, r, i, s, o, a, c) {
    (this.databaseId = t),
      (this.appId = e),
      (this.persistenceKey = n),
      (this.host = r),
      (this.ssl = i),
      (this.forceLongPolling = s),
      (this.autoDetectLongPolling = o),
      (this.longPollingOptions = a),
      (this.useFetchStreams = c);
  }
}
const ci = "(default)";
class ui {
  constructor(t, e) {
    (this.projectId = t), (this.database = e || ci);
  }
  static empty() {
    return new ui("", "");
  }
  get isDefaultDatabase() {
    return this.database === ci;
  }
  isEqual(t) {
    return (
      t instanceof ui &&
      t.projectId === this.projectId &&
      t.database === this.database
    );
  }
}
const li = "__type__",
  hi = "__max__",
  di = { fields: { __type__: { stringValue: hi } } },
  fi = "__vector__",
  pi = "value";
function mi(t) {
  return "nullValue" in t
    ? 0
    : "booleanValue" in t
      ? 1
      : "integerValue" in t || "doubleValue" in t
        ? 2
        : "timestampValue" in t
          ? 3
          : "stringValue" in t
            ? 5
            : "bytesValue" in t
              ? 6
              : "referenceValue" in t
                ? 7
                : "geoPointValue" in t
                  ? 8
                  : "arrayValue" in t
                    ? 9
                    : "mapValue" in t
                      ? ii(t)
                        ? 4
                        : Ri(t)
                          ? 9007199254740991
                          : Di(t)
                            ? 10
                            : 11
                      : On();
}
function gi(t, e) {
  if (t === e) return !0;
  const n = mi(t);
  if (n !== mi(e)) return !1;
  switch (n) {
    case 0:
    case 9007199254740991:
      return !0;
    case 1:
      return t.booleanValue === e.booleanValue;
    case 4:
      return oi(t).isEqual(oi(e));
    case 3:
      return (function (t, e) {
        if (
          "string" == typeof t.timestampValue &&
          "string" == typeof e.timestampValue &&
          t.timestampValue.length === e.timestampValue.length
        )
          return t.timestampValue === e.timestampValue;
        const n = Zr(t.timestampValue),
          r = Zr(e.timestampValue);
        return n.seconds === r.seconds && n.nanos === r.nanos;
      })(t, e);
    case 5:
      return t.stringValue === e.stringValue;
    case 6:
      return (function (t, e) {
        return Jr(t.bytesValue).isEqual(Jr(e.bytesValue));
      })(t, e);
    case 7:
      return t.referenceValue === e.referenceValue;
    case 8:
      return (function (t, e) {
        return (
          Qr(t.geoPointValue.latitude) === Qr(e.geoPointValue.latitude) &&
          Qr(t.geoPointValue.longitude) === Qr(e.geoPointValue.longitude)
        );
      })(t, e);
    case 2:
      return (function (t, e) {
        if ("integerValue" in t && "integerValue" in e)
          return Qr(t.integerValue) === Qr(e.integerValue);
        if ("doubleValue" in t && "doubleValue" in e) {
          const n = Qr(t.doubleValue),
            r = Qr(e.doubleValue);
          return n === r ? Sr(n) === Sr(r) : isNaN(n) && isNaN(r);
        }
        return !1;
      })(t, e);
    case 9:
      return nr(t.arrayValue.values || [], e.arrayValue.values || [], gi);
    case 10:
    case 11:
      return (function (t, e) {
        const n = t.mapValue.fields || {},
          r = e.mapValue.fields || {};
        if (Ur(n) !== Ur(r)) return !1;
        for (const t in n)
          if (n.hasOwnProperty(t) && (void 0 === r[t] || !gi(n[t], r[t])))
            return !1;
        return !0;
      })(t, e);
    default:
      return On();
  }
}
function yi(t, e) {
  return void 0 !== (t.values || []).find((t) => gi(t, e));
}
function vi(t, e) {
  if (t === e) return 0;
  const n = mi(t),
    r = mi(e);
  if (n !== r) return Qn(n, r);
  switch (n) {
    case 0:
    case 9007199254740991:
      return 0;
    case 1:
      return Qn(t.booleanValue, e.booleanValue);
    case 2:
      return (function (t, e) {
        const n = Qr(t.integerValue || t.doubleValue),
          r = Qr(e.integerValue || e.doubleValue);
        return n < r
          ? -1
          : n > r
            ? 1
            : n === r
              ? 0
              : isNaN(n)
                ? isNaN(r)
                  ? 0
                  : -1
                : 1;
      })(t, e);
    case 3:
      return wi(t.timestampValue, e.timestampValue);
    case 4:
      return wi(oi(t), oi(e));
    case 5:
      return Jn(t.stringValue, e.stringValue);
    case 6:
      return (function (t, e) {
        const n = Jr(t),
          r = Jr(e);
        return n.compareTo(r);
      })(t.bytesValue, e.bytesValue);
    case 7:
      return (function (t, e) {
        const n = t.split("/"),
          r = e.split("/");
        for (let t = 0; t < n.length && t < r.length; t++) {
          const e = Qn(n[t], r[t]);
          if (0 !== e) return e;
        }
        return Qn(n.length, r.length);
      })(t.referenceValue, e.referenceValue);
    case 8:
      return (function (t, e) {
        const n = Qn(Qr(t.latitude), Qr(e.latitude));
        return 0 !== n ? n : Qn(Qr(t.longitude), Qr(e.longitude));
      })(t.geoPointValue, e.geoPointValue);
    case 9:
      return bi(t.arrayValue, e.arrayValue);
    case 10:
      return (function (t, e) {
        var n, r, i, s;
        const o = t.fields || {},
          a = e.fields || {},
          c = null === (n = o[pi]) || void 0 === n ? void 0 : n.arrayValue,
          u = null === (r = a[pi]) || void 0 === r ? void 0 : r.arrayValue,
          l = Qn(
            (null === (i = null == c ? void 0 : c.values) || void 0 === i
              ? void 0
              : i.length) || 0,
            (null === (s = null == u ? void 0 : u.values) || void 0 === s
              ? void 0
              : s.length) || 0,
          );
        return 0 !== l ? l : bi(c, u);
      })(t.mapValue, e.mapValue);
    case 11:
      return (function (t, e) {
        if (t === di && e === di) return 0;
        if (t === di) return 1;
        if (e === di) return -1;
        const n = t.fields || {},
          r = Object.keys(n),
          i = e.fields || {},
          s = Object.keys(i);
        r.sort(), s.sort();
        for (let t = 0; t < r.length && t < s.length; ++t) {
          const e = Jn(r[t], s[t]);
          if (0 !== e) return e;
          const o = vi(n[r[t]], i[s[t]]);
          if (0 !== o) return o;
        }
        return Qn(r.length, s.length);
      })(t.mapValue, e.mapValue);
    default:
      throw On();
  }
}
function wi(t, e) {
  if ("string" == typeof t && "string" == typeof e && t.length === e.length)
    return Qn(t, e);
  const n = Zr(t),
    r = Zr(e),
    i = Qn(n.seconds, r.seconds);
  return 0 !== i ? i : Qn(n.nanos, r.nanos);
}
function bi(t, e) {
  const n = t.values || [],
    r = e.values || [];
  for (let t = 0; t < n.length && t < r.length; ++t) {
    const e = vi(n[t], r[t]);
    if (e) return e;
  }
  return Qn(n.length, r.length);
}
function Ei(t) {
  return Ii(t);
}
function Ii(t) {
  return "nullValue" in t
    ? "null"
    : "booleanValue" in t
      ? "" + t.booleanValue
      : "integerValue" in t
        ? "" + t.integerValue
        : "doubleValue" in t
          ? "" + t.doubleValue
          : "timestampValue" in t
            ? (function (t) {
                const e = Zr(t);
                return `time(${e.seconds},${e.nanos})`;
              })(t.timestampValue)
            : "stringValue" in t
              ? t.stringValue
              : "bytesValue" in t
                ? (function (t) {
                    return Jr(t).toBase64();
                  })(t.bytesValue)
                : "referenceValue" in t
                  ? (function (t) {
                      return dr.fromName(t).toString();
                    })(t.referenceValue)
                  : "geoPointValue" in t
                    ? (function (t) {
                        return `geo(${t.latitude},${t.longitude})`;
                      })(t.geoPointValue)
                    : "arrayValue" in t
                      ? (function (t) {
                          let e = "[",
                            n = !0;
                          for (const r of t.values || [])
                            n ? (n = !1) : (e += ","), (e += Ii(r));
                          return e + "]";
                        })(t.arrayValue)
                      : "mapValue" in t
                        ? (function (t) {
                            const e = Object.keys(t.fields || {}).sort();
                            let n = "{",
                              r = !0;
                            for (const i of e)
                              r ? (r = !1) : (n += ","),
                                (n += `${i}:${Ii(t.fields[i])}`);
                            return n + "}";
                          })(t.mapValue)
                        : On();
}
function Ti(t) {
  switch (mi(t)) {
    case 0:
    case 1:
      return 4;
    case 2:
      return 8;
    case 3:
    case 8:
      return 16;
    case 4:
      const e = si(t);
      return e ? 16 + Ti(e) : 16;
    case 5:
      return 2 * t.stringValue.length;
    case 6:
      return Jr(t.bytesValue).approximateByteSize();
    case 7:
      return t.referenceValue.length;
    case 9:
      return (function (t) {
        return (t.values || []).reduce((t, e) => t + Ti(e), 0);
      })(t.arrayValue);
    case 10:
    case 11:
      return (function (t) {
        let e = 0;
        return (
          Br(t.fields, (t, n) => {
            e += t.length + Ti(n);
          }),
          e
        );
      })(t.mapValue);
    default:
      throw On();
  }
}
function Si(t, e) {
  return {
    referenceValue: `projects/${t.projectId}/databases/${t.database}/documents/${e.path.canonicalString()}`,
  };
}
function _i(t) {
  return !!t && "integerValue" in t;
}
function ki(t) {
  return !!t && "arrayValue" in t;
}
function Ci(t) {
  return !!t && "nullValue" in t;
}
function Ai(t) {
  return !!t && "doubleValue" in t && isNaN(Number(t.doubleValue));
}
function Ni(t) {
  return !!t && "mapValue" in t;
}
function Di(t) {
  var e, n;
  return (
    (null ===
      (n = ((null === (e = null == t ? void 0 : t.mapValue) || void 0 === e
        ? void 0
        : e.fields) || {})[li]) || void 0 === n
      ? void 0
      : n.stringValue) === fi
  );
}
function Li(t) {
  if (t.geoPointValue)
    return { geoPointValue: Object.assign({}, t.geoPointValue) };
  if (t.timestampValue && "object" == typeof t.timestampValue)
    return { timestampValue: Object.assign({}, t.timestampValue) };
  if (t.mapValue) {
    const e = { mapValue: { fields: {} } };
    return Br(t.mapValue.fields, (t, n) => (e.mapValue.fields[t] = Li(n))), e;
  }
  if (t.arrayValue) {
    const e = { arrayValue: { values: [] } };
    for (let n = 0; n < (t.arrayValue.values || []).length; ++n)
      e.arrayValue.values[n] = Li(t.arrayValue.values[n]);
    return e;
  }
  return Object.assign({}, t);
}
function Ri(t) {
  return (((t.mapValue || {}).fields || {}).__type__ || {}).stringValue === hi;
}
class Mi {
  constructor(t) {
    this.value = t;
  }
  static empty() {
    return new Mi({ mapValue: {} });
  }
  field(t) {
    if (t.isEmpty()) return this.value;
    {
      let e = this.value;
      for (let n = 0; n < t.length - 1; ++n)
        if (((e = (e.mapValue.fields || {})[t.get(n)]), !Ni(e))) return null;
      return (e = (e.mapValue.fields || {})[t.lastSegment()]), e || null;
    }
  }
  set(t, e) {
    this.getFieldsMap(t.popLast())[t.lastSegment()] = Li(e);
  }
  setAll(t) {
    let e = hr.emptyPath(),
      n = {},
      r = [];
    t.forEach((t, i) => {
      if (!e.isImmediateParentOf(i)) {
        const t = this.getFieldsMap(e);
        this.applyChanges(t, n, r), (n = {}), (r = []), (e = i.popLast());
      }
      t ? (n[i.lastSegment()] = Li(t)) : r.push(i.lastSegment());
    });
    const i = this.getFieldsMap(e);
    this.applyChanges(i, n, r);
  }
  delete(t) {
    const e = this.field(t.popLast());
    Ni(e) && e.mapValue.fields && delete e.mapValue.fields[t.lastSegment()];
  }
  isEqual(t) {
    return gi(this.value, t.value);
  }
  getFieldsMap(t) {
    let e = this.value;
    e.mapValue.fields || (e.mapValue = { fields: {} });
    for (let n = 0; n < t.length; ++n) {
      let r = e.mapValue.fields[t.get(n)];
      (Ni(r) && r.mapValue.fields) ||
        ((r = { mapValue: { fields: {} } }), (e.mapValue.fields[t.get(n)] = r)),
        (e = r);
    }
    return e.mapValue.fields;
  }
  applyChanges(t, e, n) {
    Br(e, (e, n) => (t[e] = n));
    for (const e of n) delete t[e];
  }
  clone() {
    return new Mi(Li(this.value));
  }
}
function xi(t) {
  const e = [];
  return (
    Br(t.fields, (t, n) => {
      const r = new hr([t]);
      if (Ni(n)) {
        const t = xi(n.mapValue).fields;
        if (0 === t.length) e.push(r);
        else for (const n of t) e.push(r.child(n));
      } else e.push(r);
    }),
    new $r(e)
  );
}
class Oi {
  constructor(t, e, n, r, i, s, o) {
    (this.key = t),
      (this.documentType = e),
      (this.version = n),
      (this.readTime = r),
      (this.createTime = i),
      (this.data = s),
      (this.documentState = o);
  }
  static newInvalidDocument(t) {
    return new Oi(t, 0, or.min(), or.min(), or.min(), Mi.empty(), 0);
  }
  static newFoundDocument(t, e, n, r) {
    return new Oi(t, 1, e, or.min(), n, r, 0);
  }
  static newNoDocument(t, e) {
    return new Oi(t, 2, e, or.min(), or.min(), Mi.empty(), 0);
  }
  static newUnknownDocument(t, e) {
    return new Oi(t, 3, e, or.min(), or.min(), Mi.empty(), 2);
  }
  convertToFoundDocument(t, e) {
    return (
      !this.createTime.isEqual(or.min()) ||
        (2 !== this.documentType && 0 !== this.documentType) ||
        (this.createTime = t),
      (this.version = t),
      (this.documentType = 1),
      (this.data = e),
      (this.documentState = 0),
      this
    );
  }
  convertToNoDocument(t) {
    return (
      (this.version = t),
      (this.documentType = 2),
      (this.data = Mi.empty()),
      (this.documentState = 0),
      this
    );
  }
  convertToUnknownDocument(t) {
    return (
      (this.version = t),
      (this.documentType = 3),
      (this.data = Mi.empty()),
      (this.documentState = 2),
      this
    );
  }
  setHasCommittedMutations() {
    return (this.documentState = 2), this;
  }
  setHasLocalMutations() {
    return (this.documentState = 1), (this.version = or.min()), this;
  }
  setReadTime(t) {
    return (this.readTime = t), this;
  }
  get hasLocalMutations() {
    return 1 === this.documentState;
  }
  get hasCommittedMutations() {
    return 2 === this.documentState;
  }
  get hasPendingWrites() {
    return this.hasLocalMutations || this.hasCommittedMutations;
  }
  isValidDocument() {
    return 0 !== this.documentType;
  }
  isFoundDocument() {
    return 1 === this.documentType;
  }
  isNoDocument() {
    return 2 === this.documentType;
  }
  isUnknownDocument() {
    return 3 === this.documentType;
  }
  isEqual(t) {
    return (
      t instanceof Oi &&
      this.key.isEqual(t.key) &&
      this.version.isEqual(t.version) &&
      this.documentType === t.documentType &&
      this.documentState === t.documentState &&
      this.data.isEqual(t.data)
    );
  }
  mutableCopy() {
    return new Oi(
      this.key,
      this.documentType,
      this.version,
      this.readTime,
      this.createTime,
      this.data.clone(),
      this.documentState,
    );
  }
  toString() {
    return `Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`;
  }
}
class Pi {
  constructor(t, e) {
    (this.position = t), (this.inclusive = e);
  }
}
function Vi(t, e, n) {
  let r = 0;
  for (let i = 0; i < t.position.length; i++) {
    const s = e[i],
      o = t.position[i];
    if (
      ((r = s.field.isKeyField()
        ? dr.comparator(dr.fromName(o.referenceValue), n.key)
        : vi(o, n.data.field(s.field))),
      "desc" === s.dir && (r *= -1),
      0 !== r)
    )
      break;
  }
  return r;
}
function Fi(t, e) {
  if (null === t) return null === e;
  if (null === e) return !1;
  if (t.inclusive !== e.inclusive || t.position.length !== e.position.length)
    return !1;
  for (let n = 0; n < t.position.length; n++)
    if (!gi(t.position[n], e.position[n])) return !1;
  return !0;
}
class Ui {
  constructor(t, e = "asc") {
    (this.field = t), (this.dir = e);
  }
}
function Bi(t, e) {
  return t.dir === e.dir && t.field.isEqual(e.field);
}
class ji {}
class zi extends ji {
  constructor(t, e, n) {
    super(), (this.field = t), (this.op = e), (this.value = n);
  }
  static create(t, e, n) {
    return t.isKeyField()
      ? "in" === e || "not-in" === e
        ? this.createKeyFieldInFilter(t, e, n)
        : new Xi(t, e, n)
      : "array-contains" === e
        ? new Ji(t, n)
        : "in" === e
          ? new ts(t, n)
          : "not-in" === e
            ? new es(t, n)
            : "array-contains-any" === e
              ? new ns(t, n)
              : new zi(t, e, n);
  }
  static createKeyFieldInFilter(t, e, n) {
    return "in" === e ? new Yi(t, n) : new Zi(t, n);
  }
  matches(t) {
    const e = t.data.field(this.field);
    return "!=" === this.op
      ? null !== e && this.matchesComparison(vi(e, this.value))
      : null !== e &&
          mi(this.value) === mi(e) &&
          this.matchesComparison(vi(e, this.value));
  }
  matchesComparison(t) {
    switch (this.op) {
      case "<":
        return t < 0;
      case "<=":
        return t <= 0;
      case "==":
        return 0 === t;
      case "!=":
        return 0 !== t;
      case ">":
        return t > 0;
      case ">=":
        return t >= 0;
      default:
        return On();
    }
  }
  isInequality() {
    return ["<", "<=", ">", ">=", "!=", "not-in"].indexOf(this.op) >= 0;
  }
  getFlattenedFilters() {
    return [this];
  }
  getFilters() {
    return [this];
  }
}
class Gi extends ji {
  constructor(t, e) {
    super(), (this.filters = t), (this.op = e), (this.ce = null);
  }
  static create(t, e) {
    return new Gi(t, e);
  }
  matches(t) {
    return qi(this)
      ? void 0 === this.filters.find((e) => !e.matches(t))
      : void 0 !== this.filters.find((e) => e.matches(t));
  }
  getFlattenedFilters() {
    return (
      null !== this.ce ||
        (this.ce = this.filters.reduce(
          (t, e) => t.concat(e.getFlattenedFilters()),
          [],
        )),
      this.ce
    );
  }
  getFilters() {
    return Object.assign([], this.filters);
  }
}
function qi(t) {
  return "and" === t.op;
}
function Hi(t) {
  return (
    (function (t) {
      for (const e of t.filters) if (e instanceof Gi) return !1;
      return !0;
    })(t) && qi(t)
  );
}
function Wi(t) {
  if (t instanceof zi)
    return t.field.canonicalString() + t.op.toString() + Ei(t.value);
  if (Hi(t)) return t.filters.map((t) => Wi(t)).join(",");
  {
    const e = t.filters.map((t) => Wi(t)).join(",");
    return `${t.op}(${e})`;
  }
}
function $i(t, e) {
  return t instanceof zi
    ? (function (t, e) {
        return (
          e instanceof zi &&
          t.op === e.op &&
          t.field.isEqual(e.field) &&
          gi(t.value, e.value)
        );
      })(t, e)
    : t instanceof Gi
      ? (function (t, e) {
          return (
            e instanceof Gi &&
            t.op === e.op &&
            t.filters.length === e.filters.length &&
            t.filters.reduce((t, n, r) => t && $i(n, e.filters[r]), !0)
          );
        })(t, e)
      : void On();
}
function Ki(t) {
  return t instanceof zi
    ? (function (t) {
        return `${t.field.canonicalString()} ${t.op} ${Ei(t.value)}`;
      })(t)
    : t instanceof Gi
      ? (function (t) {
          return (
            t.op.toString() + " {" + t.getFilters().map(Ki).join(" ,") + "}"
          );
        })(t)
      : "Filter";
}
class Xi extends zi {
  constructor(t, e, n) {
    super(t, e, n), (this.key = dr.fromName(n.referenceValue));
  }
  matches(t) {
    const e = dr.comparator(t.key, this.key);
    return this.matchesComparison(e);
  }
}
class Yi extends zi {
  constructor(t, e) {
    super(t, "in", e), (this.keys = Qi(0, e));
  }
  matches(t) {
    return this.keys.some((e) => e.isEqual(t.key));
  }
}
class Zi extends zi {
  constructor(t, e) {
    super(t, "not-in", e), (this.keys = Qi(0, e));
  }
  matches(t) {
    return !this.keys.some((e) => e.isEqual(t.key));
  }
}
function Qi(t, e) {
  var n;
  return (
    (null === (n = e.arrayValue) || void 0 === n ? void 0 : n.values) || []
  ).map((t) => dr.fromName(t.referenceValue));
}
class Ji extends zi {
  constructor(t, e) {
    super(t, "array-contains", e);
  }
  matches(t) {
    const e = t.data.field(this.field);
    return ki(e) && yi(e.arrayValue, this.value);
  }
}
class ts extends zi {
  constructor(t, e) {
    super(t, "in", e);
  }
  matches(t) {
    const e = t.data.field(this.field);
    return null !== e && yi(this.value.arrayValue, e);
  }
}
class es extends zi {
  constructor(t, e) {
    super(t, "not-in", e);
  }
  matches(t) {
    if (yi(this.value.arrayValue, { nullValue: "NULL_VALUE" })) return !1;
    const e = t.data.field(this.field);
    return null !== e && !yi(this.value.arrayValue, e);
  }
}
class ns extends zi {
  constructor(t, e) {
    super(t, "array-contains-any", e);
  }
  matches(t) {
    const e = t.data.field(this.field);
    return (
      !(!ki(e) || !e.arrayValue.values) &&
      e.arrayValue.values.some((t) => yi(this.value.arrayValue, t))
    );
  }
}
class rs {
  constructor(t, e = null, n = [], r = [], i = null, s = null, o = null) {
    (this.path = t),
      (this.collectionGroup = e),
      (this.orderBy = n),
      (this.filters = r),
      (this.limit = i),
      (this.startAt = s),
      (this.endAt = o),
      (this.le = null);
  }
}
function is(t, e = null, n = [], r = [], i = null, s = null, o = null) {
  return new rs(t, e, n, r, i, s, o);
}
function ss(t) {
  const e = Vn(t);
  if (null === e.le) {
    let t = e.path.canonicalString();
    null !== e.collectionGroup && (t += "|cg:" + e.collectionGroup),
      (t += "|f:"),
      (t += e.filters.map((t) => Wi(t)).join(",")),
      (t += "|ob:"),
      (t += e.orderBy
        .map((t) =>
          (function (t) {
            return t.field.canonicalString() + t.dir;
          })(t),
        )
        .join(",")),
      Tr(e.limit) || ((t += "|l:"), (t += e.limit)),
      e.startAt &&
        ((t += "|lb:"),
        (t += e.startAt.inclusive ? "b:" : "a:"),
        (t += e.startAt.position.map((t) => Ei(t)).join(","))),
      e.endAt &&
        ((t += "|ub:"),
        (t += e.endAt.inclusive ? "a:" : "b:"),
        (t += e.endAt.position.map((t) => Ei(t)).join(","))),
      (e.le = t);
  }
  return e.le;
}
function os(t, e) {
  if (t.limit !== e.limit) return !1;
  if (t.orderBy.length !== e.orderBy.length) return !1;
  for (let n = 0; n < t.orderBy.length; n++)
    if (!Bi(t.orderBy[n], e.orderBy[n])) return !1;
  if (t.filters.length !== e.filters.length) return !1;
  for (let n = 0; n < t.filters.length; n++)
    if (!$i(t.filters[n], e.filters[n])) return !1;
  return (
    t.collectionGroup === e.collectionGroup &&
    !!t.path.isEqual(e.path) &&
    !!Fi(t.startAt, e.startAt) &&
    Fi(t.endAt, e.endAt)
  );
}
function as(t) {
  return (
    dr.isDocumentKey(t.path) &&
    null === t.collectionGroup &&
    0 === t.filters.length
  );
}
class cs {
  constructor(
    t,
    e = null,
    n = [],
    r = [],
    i = null,
    s = "F",
    o = null,
    a = null,
  ) {
    (this.path = t),
      (this.collectionGroup = e),
      (this.explicitOrderBy = n),
      (this.filters = r),
      (this.limit = i),
      (this.limitType = s),
      (this.startAt = o),
      (this.endAt = a),
      (this.he = null),
      (this.Pe = null),
      (this.Te = null),
      this.startAt,
      this.endAt;
  }
}
function us(t) {
  return new cs(t);
}
function ls(t) {
  return (
    0 === t.filters.length &&
    null === t.limit &&
    null == t.startAt &&
    null == t.endAt &&
    (0 === t.explicitOrderBy.length ||
      (1 === t.explicitOrderBy.length &&
        t.explicitOrderBy[0].field.isKeyField()))
  );
}
function hs(t) {
  return null !== t.collectionGroup;
}
function ds(t) {
  const e = Vn(t);
  if (null === e.he) {
    e.he = [];
    const t = new Set();
    for (const n of e.explicitOrderBy)
      e.he.push(n), t.add(n.field.canonicalString());
    const n =
        e.explicitOrderBy.length > 0
          ? e.explicitOrderBy[e.explicitOrderBy.length - 1].dir
          : "asc",
      r = (function (t) {
        let e = new Hr(hr.comparator);
        return (
          t.filters.forEach((t) => {
            t.getFlattenedFilters().forEach((t) => {
              t.isInequality() && (e = e.add(t.field));
            });
          }),
          e
        );
      })(e);
    r.forEach((r) => {
      t.has(r.canonicalString()) || r.isKeyField() || e.he.push(new Ui(r, n));
    }),
      t.has(hr.keyField().canonicalString()) ||
        e.he.push(new Ui(hr.keyField(), n));
  }
  return e.he;
}
function fs(t) {
  const e = Vn(t);
  return (
    e.Pe ||
      (e.Pe = (function (t, e) {
        if ("F" === t.limitType)
          return is(
            t.path,
            t.collectionGroup,
            e,
            t.filters,
            t.limit,
            t.startAt,
            t.endAt,
          );
        {
          e = e.map((t) => {
            const e = "desc" === t.dir ? "asc" : "desc";
            return new Ui(t.field, e);
          });
          const n = t.endAt
              ? new Pi(t.endAt.position, t.endAt.inclusive)
              : null,
            r = t.startAt
              ? new Pi(t.startAt.position, t.startAt.inclusive)
              : null;
          return is(t.path, t.collectionGroup, e, t.filters, t.limit, n, r);
        }
      })(e, ds(t))),
    e.Pe
  );
}
function ps(t, e) {
  const n = t.filters.concat([e]);
  return new cs(
    t.path,
    t.collectionGroup,
    t.explicitOrderBy.slice(),
    n,
    t.limit,
    t.limitType,
    t.startAt,
    t.endAt,
  );
}
function ms(t, e, n) {
  return new cs(
    t.path,
    t.collectionGroup,
    t.explicitOrderBy.slice(),
    t.filters.slice(),
    e,
    n,
    t.startAt,
    t.endAt,
  );
}
function gs(t, e) {
  return os(fs(t), fs(e)) && t.limitType === e.limitType;
}
function ys(t) {
  return `${ss(fs(t))}|lt:${t.limitType}`;
}
function vs(t) {
  return `Query(target=${(function (t) {
    let e = t.path.canonicalString();
    return (
      null !== t.collectionGroup &&
        (e += " collectionGroup=" + t.collectionGroup),
      t.filters.length > 0 &&
        (e += `, filters: [${t.filters.map((t) => Ki(t)).join(", ")}]`),
      Tr(t.limit) || (e += ", limit: " + t.limit),
      t.orderBy.length > 0 &&
        (e += `, orderBy: [${t.orderBy
          .map((t) =>
            (function (t) {
              return `${t.field.canonicalString()} (${t.dir})`;
            })(t),
          )
          .join(", ")}]`),
      t.startAt &&
        ((e += ", startAt: "),
        (e += t.startAt.inclusive ? "b:" : "a:"),
        (e += t.startAt.position.map((t) => Ei(t)).join(","))),
      t.endAt &&
        ((e += ", endAt: "),
        (e += t.endAt.inclusive ? "a:" : "b:"),
        (e += t.endAt.position.map((t) => Ei(t)).join(","))),
      `Target(${e})`
    );
  })(fs(t))}; limitType=${t.limitType})`;
}
function ws(t, e) {
  return (
    e.isFoundDocument() &&
    (function (t, e) {
      const n = e.key.path;
      return null !== t.collectionGroup
        ? e.key.hasCollectionId(t.collectionGroup) && t.path.isPrefixOf(n)
        : dr.isDocumentKey(t.path)
          ? t.path.isEqual(n)
          : t.path.isImmediateParentOf(n);
    })(t, e) &&
    (function (t, e) {
      for (const n of ds(t))
        if (!n.field.isKeyField() && null === e.data.field(n.field)) return !1;
      return !0;
    })(t, e) &&
    (function (t, e) {
      for (const n of t.filters) if (!n.matches(e)) return !1;
      return !0;
    })(t, e) &&
    (function (t, e) {
      return !(
        (t.startAt &&
          !(function (t, e, n) {
            const r = Vi(t, e, n);
            return t.inclusive ? r <= 0 : r < 0;
          })(t.startAt, ds(t), e)) ||
        (t.endAt &&
          !(function (t, e, n) {
            const r = Vi(t, e, n);
            return t.inclusive ? r >= 0 : r > 0;
          })(t.endAt, ds(t), e))
      );
    })(t, e)
  );
}
function bs(t) {
  return (e, n) => {
    let r = !1;
    for (const i of ds(t)) {
      const t = Es(i, e, n);
      if (0 !== t) return t;
      r = r || i.field.isKeyField();
    }
    return 0;
  };
}
function Es(t, e, n) {
  const r = t.field.isKeyField()
    ? dr.comparator(e.key, n.key)
    : (function (t, e, n) {
        const r = e.data.field(t),
          i = n.data.field(t);
        return null !== r && null !== i ? vi(r, i) : On();
      })(t.field, e, n);
  switch (t.dir) {
    case "asc":
      return r;
    case "desc":
      return -1 * r;
    default:
      return On();
  }
}
class Is {
  constructor(t, e) {
    (this.mapKeyFn = t),
      (this.equalsFn = e),
      (this.inner = {}),
      (this.innerSize = 0);
  }
  get(t) {
    const e = this.mapKeyFn(t),
      n = this.inner[e];
    if (void 0 !== n) for (const [e, r] of n) if (this.equalsFn(e, t)) return r;
  }
  has(t) {
    return void 0 !== this.get(t);
  }
  set(t, e) {
    const n = this.mapKeyFn(t),
      r = this.inner[n];
    if (void 0 === r) return (this.inner[n] = [[t, e]]), void this.innerSize++;
    for (let n = 0; n < r.length; n++)
      if (this.equalsFn(r[n][0], t)) return void (r[n] = [t, e]);
    r.push([t, e]), this.innerSize++;
  }
  delete(t) {
    const e = this.mapKeyFn(t),
      n = this.inner[e];
    if (void 0 === n) return !1;
    for (let r = 0; r < n.length; r++)
      if (this.equalsFn(n[r][0], t))
        return (
          1 === n.length ? delete this.inner[e] : n.splice(r, 1),
          this.innerSize--,
          !0
        );
    return !1;
  }
  forEach(t) {
    Br(this.inner, (e, n) => {
      for (const [e, r] of n) t(e, r);
    });
  }
  isEmpty() {
    return jr(this.inner);
  }
  size() {
    return this.innerSize;
  }
}
const Ts = new zr(dr.comparator);
function Ss() {
  return Ts;
}
const _s = new zr(dr.comparator);
function ks(...t) {
  let e = _s;
  for (const n of t) e = e.insert(n.key, n);
  return e;
}
function Cs(t) {
  let e = _s;
  return t.forEach((t, n) => (e = e.insert(t, n.overlayedDocument))), e;
}
function As() {
  return Ds();
}
function Ns() {
  return Ds();
}
function Ds() {
  return new Is(
    (t) => t.toString(),
    (t, e) => t.isEqual(e),
  );
}
const Ls = new zr(dr.comparator),
  Rs = new Hr(dr.comparator);
function Ms(...t) {
  let e = Rs;
  for (const n of t) e = e.add(n);
  return e;
}
const xs = new Hr(Qn);
function Os(t, e) {
  if (t.useProto3Json) {
    if (isNaN(e)) return { doubleValue: "NaN" };
    if (e === 1 / 0) return { doubleValue: "Infinity" };
    if (e === -1 / 0) return { doubleValue: "-Infinity" };
  }
  return { doubleValue: Sr(e) ? "-0" : e };
}
function Ps(t) {
  return { integerValue: "" + t };
}
function Vs(t, e) {
  return (function (t) {
    return (
      "number" == typeof t &&
      Number.isInteger(t) &&
      !Sr(t) &&
      t <= Number.MAX_SAFE_INTEGER &&
      t >= Number.MIN_SAFE_INTEGER
    );
  })(e)
    ? Ps(e)
    : Os(t, e);
}
class Fs {
  constructor() {
    this._ = void 0;
  }
}
function Us(t, e, n) {
  return t instanceof zs
    ? (function (t, e) {
        const n = {
          fields: {
            [ei]: { stringValue: ti },
            [ri]: {
              timestampValue: { seconds: t.seconds, nanos: t.nanoseconds },
            },
          },
        };
        return (
          e && ii(e) && (e = si(e)), e && (n.fields[ni] = e), { mapValue: n }
        );
      })(n, e)
    : t instanceof Gs
      ? qs(t, e)
      : t instanceof Hs
        ? Ws(t, e)
        : (function (t, e) {
            const n = js(t, e),
              r = Ks(n) + Ks(t.Ie);
            return _i(n) && _i(t.Ie) ? Ps(r) : Os(t.serializer, r);
          })(t, e);
}
function Bs(t, e, n) {
  return t instanceof Gs ? qs(t, e) : t instanceof Hs ? Ws(t, e) : n;
}
function js(t, e) {
  return t instanceof $s
    ? (function (t) {
        return (
          _i(t) ||
          (function (t) {
            return !!t && "doubleValue" in t;
          })(t)
        );
      })(e)
      ? e
      : { integerValue: 0 }
    : null;
}
class zs extends Fs {}
class Gs extends Fs {
  constructor(t) {
    super(), (this.elements = t);
  }
}
function qs(t, e) {
  const n = Xs(e);
  for (const e of t.elements) n.some((t) => gi(t, e)) || n.push(e);
  return { arrayValue: { values: n } };
}
class Hs extends Fs {
  constructor(t) {
    super(), (this.elements = t);
  }
}
function Ws(t, e) {
  let n = Xs(e);
  for (const e of t.elements) n = n.filter((t) => !gi(t, e));
  return { arrayValue: { values: n } };
}
class $s extends Fs {
  constructor(t, e) {
    super(), (this.serializer = t), (this.Ie = e);
  }
}
function Ks(t) {
  return Qr(t.integerValue || t.doubleValue);
}
function Xs(t) {
  return ki(t) && t.arrayValue.values ? t.arrayValue.values.slice() : [];
}
class Ys {
  constructor(t, e) {
    (this.version = t), (this.transformResults = e);
  }
}
class Zs {
  constructor(t, e) {
    (this.updateTime = t), (this.exists = e);
  }
  static none() {
    return new Zs();
  }
  static exists(t) {
    return new Zs(void 0, t);
  }
  static updateTime(t) {
    return new Zs(t);
  }
  get isNone() {
    return void 0 === this.updateTime && void 0 === this.exists;
  }
  isEqual(t) {
    return (
      this.exists === t.exists &&
      (this.updateTime
        ? !!t.updateTime && this.updateTime.isEqual(t.updateTime)
        : !t.updateTime)
    );
  }
}
function Qs(t, e) {
  return void 0 !== t.updateTime
    ? e.isFoundDocument() && e.version.isEqual(t.updateTime)
    : void 0 === t.exists || t.exists === e.isFoundDocument();
}
class Js {}
function to(t, e) {
  if (!t.hasLocalMutations || (e && 0 === e.fields.length)) return null;
  if (null === e)
    return t.isNoDocument()
      ? new lo(t.key, Zs.none())
      : new so(t.key, t.data, Zs.none());
  {
    const n = t.data,
      r = Mi.empty();
    let i = new Hr(hr.comparator);
    for (let t of e.fields)
      if (!i.has(t)) {
        let e = n.field(t);
        null === e && t.length > 1 && ((t = t.popLast()), (e = n.field(t))),
          null === e ? r.delete(t) : r.set(t, e),
          (i = i.add(t));
      }
    return new oo(t.key, r, new $r(i.toArray()), Zs.none());
  }
}
function eo(t, e, n) {
  t instanceof so
    ? (function (t, e, n) {
        const r = t.value.clone(),
          i = co(t.fieldTransforms, e, n.transformResults);
        r.setAll(i),
          e.convertToFoundDocument(n.version, r).setHasCommittedMutations();
      })(t, e, n)
    : t instanceof oo
      ? (function (t, e, n) {
          if (!Qs(t.precondition, e))
            return void e.convertToUnknownDocument(n.version);
          const r = co(t.fieldTransforms, e, n.transformResults),
            i = e.data;
          i.setAll(ao(t)),
            i.setAll(r),
            e.convertToFoundDocument(n.version, i).setHasCommittedMutations();
        })(t, e, n)
      : (function (t, e, n) {
          e.convertToNoDocument(n.version).setHasCommittedMutations();
        })(0, e, n);
}
function no(t, e, n, r) {
  return t instanceof so
    ? (function (t, e, n, r) {
        if (!Qs(t.precondition, e)) return n;
        const i = t.value.clone(),
          s = uo(t.fieldTransforms, r, e);
        return (
          i.setAll(s),
          e.convertToFoundDocument(e.version, i).setHasLocalMutations(),
          null
        );
      })(t, e, n, r)
    : t instanceof oo
      ? (function (t, e, n, r) {
          if (!Qs(t.precondition, e)) return n;
          const i = uo(t.fieldTransforms, r, e),
            s = e.data;
          return (
            s.setAll(ao(t)),
            s.setAll(i),
            e.convertToFoundDocument(e.version, s).setHasLocalMutations(),
            null === n
              ? null
              : n
                  .unionWith(t.fieldMask.fields)
                  .unionWith(t.fieldTransforms.map((t) => t.field))
          );
        })(t, e, n, r)
      : (function (t, e, n) {
          return Qs(t.precondition, e)
            ? (e.convertToNoDocument(e.version).setHasLocalMutations(), null)
            : n;
        })(t, e, n);
}
function ro(t, e) {
  let n = null;
  for (const r of t.fieldTransforms) {
    const t = e.data.field(r.field),
      i = js(r.transform, t || null);
    null != i && (null === n && (n = Mi.empty()), n.set(r.field, i));
  }
  return n || null;
}
function io(t, e) {
  return (
    t.type === e.type &&
    !!t.key.isEqual(e.key) &&
    !!t.precondition.isEqual(e.precondition) &&
    !!(function (t, e) {
      return (
        (void 0 === t && void 0 === e) ||
        (!(!t || !e) &&
          nr(t, e, (t, e) =>
            (function (t, e) {
              return (
                t.field.isEqual(e.field) &&
                (function (t, e) {
                  return (t instanceof Gs && e instanceof Gs) ||
                    (t instanceof Hs && e instanceof Hs)
                    ? nr(t.elements, e.elements, gi)
                    : t instanceof $s && e instanceof $s
                      ? gi(t.Ie, e.Ie)
                      : t instanceof zs && e instanceof zs;
                })(t.transform, e.transform)
              );
            })(t, e),
          ))
      );
    })(t.fieldTransforms, e.fieldTransforms) &&
    (0 === t.type
      ? t.value.isEqual(e.value)
      : 1 !== t.type ||
        (t.data.isEqual(e.data) && t.fieldMask.isEqual(e.fieldMask)))
  );
}
class so extends Js {
  constructor(t, e, n, r = []) {
    super(),
      (this.key = t),
      (this.value = e),
      (this.precondition = n),
      (this.fieldTransforms = r),
      (this.type = 0);
  }
  getFieldMask() {
    return null;
  }
}
class oo extends Js {
  constructor(t, e, n, r, i = []) {
    super(),
      (this.key = t),
      (this.data = e),
      (this.fieldMask = n),
      (this.precondition = r),
      (this.fieldTransforms = i),
      (this.type = 1);
  }
  getFieldMask() {
    return this.fieldMask;
  }
}
function ao(t) {
  const e = new Map();
  return (
    t.fieldMask.fields.forEach((n) => {
      if (!n.isEmpty()) {
        const r = t.data.field(n);
        e.set(n, r);
      }
    }),
    e
  );
}
function co(t, e, n) {
  const r = new Map();
  Pn(t.length === n.length);
  for (let i = 0; i < n.length; i++) {
    const s = t[i],
      o = s.transform,
      a = e.data.field(s.field);
    r.set(s.field, Bs(o, a, n[i]));
  }
  return r;
}
function uo(t, e, n) {
  const r = new Map();
  for (const i of t) {
    const t = i.transform,
      s = n.data.field(i.field);
    r.set(i.field, Us(t, s, e));
  }
  return r;
}
class lo extends Js {
  constructor(t, e) {
    super(),
      (this.key = t),
      (this.precondition = e),
      (this.type = 2),
      (this.fieldTransforms = []);
  }
  getFieldMask() {
    return null;
  }
}
class ho extends Js {
  constructor(t, e) {
    super(),
      (this.key = t),
      (this.precondition = e),
      (this.type = 3),
      (this.fieldTransforms = []);
  }
  getFieldMask() {
    return null;
  }
}
class fo {
  constructor(t, e, n, r) {
    (this.batchId = t),
      (this.localWriteTime = e),
      (this.baseMutations = n),
      (this.mutations = r);
  }
  applyToRemoteDocument(t, e) {
    const n = e.mutationResults;
    for (let e = 0; e < this.mutations.length; e++) {
      const r = this.mutations[e];
      r.key.isEqual(t.key) && eo(r, t, n[e]);
    }
  }
  applyToLocalView(t, e) {
    for (const n of this.baseMutations)
      n.key.isEqual(t.key) && (e = no(n, t, e, this.localWriteTime));
    for (const n of this.mutations)
      n.key.isEqual(t.key) && (e = no(n, t, e, this.localWriteTime));
    return e;
  }
  applyToLocalDocumentSet(t, e) {
    const n = Ns();
    return (
      this.mutations.forEach((r) => {
        const i = t.get(r.key),
          s = i.overlayedDocument;
        let o = this.applyToLocalView(s, i.mutatedFields);
        o = e.has(r.key) ? null : o;
        const a = to(s, o);
        null !== a && n.set(r.key, a),
          s.isValidDocument() || s.convertToNoDocument(or.min());
      }),
      n
    );
  }
  keys() {
    return this.mutations.reduce((t, e) => t.add(e.key), Ms());
  }
  isEqual(t) {
    return (
      this.batchId === t.batchId &&
      nr(this.mutations, t.mutations, (t, e) => io(t, e)) &&
      nr(this.baseMutations, t.baseMutations, (t, e) => io(t, e))
    );
  }
}
class po {
  constructor(t, e, n, r) {
    (this.batch = t),
      (this.commitVersion = e),
      (this.mutationResults = n),
      (this.docVersions = r);
  }
  static from(t, e, n) {
    Pn(t.mutations.length === n.length);
    let r = Ls;
    const i = t.mutations;
    for (let t = 0; t < i.length; t++) r = r.insert(i[t].key, n[t].version);
    return new po(t, e, n, r);
  }
}
class mo {
  constructor(t, e) {
    (this.largestBatchId = t), (this.mutation = e);
  }
  getKey() {
    return this.mutation.key;
  }
  isEqual(t) {
    return null !== t && this.mutation === t.mutation;
  }
  toString() {
    return `Overlay{\n      largestBatchId: ${this.largestBatchId},\n      mutation: ${this.mutation.toString()}\n    }`;
  }
}
class go {
  constructor(t, e) {
    (this.count = t), (this.unchangedNames = e);
  }
}
var yo, vo;
function wo(t) {
  if (void 0 === t) return Rn("GRPC error has no .code"), Fn.UNKNOWN;
  switch (t) {
    case yo.OK:
      return Fn.OK;
    case yo.CANCELLED:
      return Fn.CANCELLED;
    case yo.UNKNOWN:
      return Fn.UNKNOWN;
    case yo.DEADLINE_EXCEEDED:
      return Fn.DEADLINE_EXCEEDED;
    case yo.RESOURCE_EXHAUSTED:
      return Fn.RESOURCE_EXHAUSTED;
    case yo.INTERNAL:
      return Fn.INTERNAL;
    case yo.UNAVAILABLE:
      return Fn.UNAVAILABLE;
    case yo.UNAUTHENTICATED:
      return Fn.UNAUTHENTICATED;
    case yo.INVALID_ARGUMENT:
      return Fn.INVALID_ARGUMENT;
    case yo.NOT_FOUND:
      return Fn.NOT_FOUND;
    case yo.ALREADY_EXISTS:
      return Fn.ALREADY_EXISTS;
    case yo.PERMISSION_DENIED:
      return Fn.PERMISSION_DENIED;
    case yo.FAILED_PRECONDITION:
      return Fn.FAILED_PRECONDITION;
    case yo.ABORTED:
      return Fn.ABORTED;
    case yo.OUT_OF_RANGE:
      return Fn.OUT_OF_RANGE;
    case yo.UNIMPLEMENTED:
      return Fn.UNIMPLEMENTED;
    case yo.DATA_LOSS:
      return Fn.DATA_LOSS;
    default:
      return On();
  }
}
((vo = yo || (yo = {}))[(vo.OK = 0)] = "OK"),
  (vo[(vo.CANCELLED = 1)] = "CANCELLED"),
  (vo[(vo.UNKNOWN = 2)] = "UNKNOWN"),
  (vo[(vo.INVALID_ARGUMENT = 3)] = "INVALID_ARGUMENT"),
  (vo[(vo.DEADLINE_EXCEEDED = 4)] = "DEADLINE_EXCEEDED"),
  (vo[(vo.NOT_FOUND = 5)] = "NOT_FOUND"),
  (vo[(vo.ALREADY_EXISTS = 6)] = "ALREADY_EXISTS"),
  (vo[(vo.PERMISSION_DENIED = 7)] = "PERMISSION_DENIED"),
  (vo[(vo.UNAUTHENTICATED = 16)] = "UNAUTHENTICATED"),
  (vo[(vo.RESOURCE_EXHAUSTED = 8)] = "RESOURCE_EXHAUSTED"),
  (vo[(vo.FAILED_PRECONDITION = 9)] = "FAILED_PRECONDITION"),
  (vo[(vo.ABORTED = 10)] = "ABORTED"),
  (vo[(vo.OUT_OF_RANGE = 11)] = "OUT_OF_RANGE"),
  (vo[(vo.UNIMPLEMENTED = 12)] = "UNIMPLEMENTED"),
  (vo[(vo.INTERNAL = 13)] = "INTERNAL"),
  (vo[(vo.UNAVAILABLE = 14)] = "UNAVAILABLE"),
  (vo[(vo.DATA_LOSS = 15)] = "DATA_LOSS");
const bo = new ln([4294967295, 4294967295], 0);
function Eo(t) {
  const e = Yn().encode(t),
    n = new hn();
  return n.update(e), new Uint8Array(n.digest());
}
function Io(t) {
  const e = new DataView(t.buffer),
    n = e.getUint32(0, !0),
    r = e.getUint32(4, !0),
    i = e.getUint32(8, !0),
    s = e.getUint32(12, !0);
  return [new ln([n, r], 0), new ln([i, s], 0)];
}
class To {
  constructor(t, e, n) {
    if (
      ((this.bitmap = t),
      (this.padding = e),
      (this.hashCount = n),
      e < 0 || e >= 8)
    )
      throw new So(`Invalid padding: ${e}`);
    if (n < 0) throw new So(`Invalid hash count: ${n}`);
    if (t.length > 0 && 0 === this.hashCount)
      throw new So(`Invalid hash count: ${n}`);
    if (0 === t.length && 0 !== e)
      throw new So(`Invalid padding when bitmap length is 0: ${e}`);
    (this.Ee = 8 * t.length - e), (this.de = ln.fromNumber(this.Ee));
  }
  Ae(t, e, n) {
    let r = t.add(e.multiply(ln.fromNumber(n)));
    return (
      1 === r.compare(bo) && (r = new ln([r.getBits(0), r.getBits(1)], 0)),
      r.modulo(this.de).toNumber()
    );
  }
  Re(t) {
    return !!(this.bitmap[Math.floor(t / 8)] & (1 << t % 8));
  }
  mightContain(t) {
    if (0 === this.Ee) return !1;
    const e = Eo(t),
      [n, r] = Io(e);
    for (let t = 0; t < this.hashCount; t++) {
      const e = this.Ae(n, r, t);
      if (!this.Re(e)) return !1;
    }
    return !0;
  }
  static create(t, e, n) {
    const r = t % 8 == 0 ? 0 : 8 - (t % 8),
      i = new Uint8Array(Math.ceil(t / 8)),
      s = new To(i, r, e);
    return n.forEach((t) => s.insert(t)), s;
  }
  insert(t) {
    if (0 === this.Ee) return;
    const e = Eo(t),
      [n, r] = Io(e);
    for (let t = 0; t < this.hashCount; t++) {
      const e = this.Ae(n, r, t);
      this.Ve(e);
    }
  }
  Ve(t) {
    const e = Math.floor(t / 8),
      n = t % 8;
    this.bitmap[e] |= 1 << n;
  }
}
class So extends Error {
  constructor() {
    super(...arguments), (this.name = "BloomFilterError");
  }
}
class _o {
  constructor(t, e, n, r, i) {
    (this.snapshotVersion = t),
      (this.targetChanges = e),
      (this.targetMismatches = n),
      (this.documentUpdates = r),
      (this.resolvedLimboDocuments = i);
  }
  static createSynthesizedRemoteEventForCurrentChange(t, e, n) {
    const r = new Map();
    return (
      r.set(t, ko.createSynthesizedTargetChangeForCurrentChange(t, e, n)),
      new _o(or.min(), r, new zr(Qn), Ss(), Ms())
    );
  }
}
class ko {
  constructor(t, e, n, r, i) {
    (this.resumeToken = t),
      (this.current = e),
      (this.addedDocuments = n),
      (this.modifiedDocuments = r),
      (this.removedDocuments = i);
  }
  static createSynthesizedTargetChangeForCurrentChange(t, e, n) {
    return new ko(n, e, Ms(), Ms(), Ms());
  }
}
class Co {
  constructor(t, e, n, r) {
    (this.me = t), (this.removedTargetIds = e), (this.key = n), (this.fe = r);
  }
}
class Ao {
  constructor(t, e) {
    (this.targetId = t), (this.ge = e);
  }
}
class No {
  constructor(t, e, n = Xr.EMPTY_BYTE_STRING, r = null) {
    (this.state = t),
      (this.targetIds = e),
      (this.resumeToken = n),
      (this.cause = r);
  }
}
class Do {
  constructor() {
    (this.pe = 0),
      (this.ye = Mo()),
      (this.we = Xr.EMPTY_BYTE_STRING),
      (this.Se = !1),
      (this.be = !0);
  }
  get current() {
    return this.Se;
  }
  get resumeToken() {
    return this.we;
  }
  get De() {
    return 0 !== this.pe;
  }
  get ve() {
    return this.be;
  }
  Ce(t) {
    t.approximateByteSize() > 0 && ((this.be = !0), (this.we = t));
  }
  Fe() {
    let t = Ms(),
      e = Ms(),
      n = Ms();
    return (
      this.ye.forEach((r, i) => {
        switch (i) {
          case 0:
            t = t.add(r);
            break;
          case 2:
            e = e.add(r);
            break;
          case 1:
            n = n.add(r);
            break;
          default:
            On();
        }
      }),
      new ko(this.we, this.Se, t, e, n)
    );
  }
  Me() {
    (this.be = !1), (this.ye = Mo());
  }
  xe(t, e) {
    (this.be = !0), (this.ye = this.ye.insert(t, e));
  }
  Oe(t) {
    (this.be = !0), (this.ye = this.ye.remove(t));
  }
  Ne() {
    this.pe += 1;
  }
  Be() {
    (this.pe -= 1), Pn(this.pe >= 0);
  }
  Le() {
    (this.be = !0), (this.Se = !0);
  }
}
class Lo {
  constructor(t) {
    (this.ke = t),
      (this.qe = new Map()),
      (this.Qe = Ss()),
      (this.$e = Ro()),
      (this.Ue = Ro()),
      (this.Ke = new zr(Qn));
  }
  We(t) {
    for (const e of t.me)
      t.fe && t.fe.isFoundDocument()
        ? this.Ge(e, t.fe)
        : this.ze(e, t.key, t.fe);
    for (const e of t.removedTargetIds) this.ze(e, t.key, t.fe);
  }
  je(t) {
    this.forEachTarget(t, (e) => {
      const n = this.He(e);
      switch (t.state) {
        case 0:
          this.Je(e) && n.Ce(t.resumeToken);
          break;
        case 1:
          n.Be(), n.De || n.Me(), n.Ce(t.resumeToken);
          break;
        case 2:
          n.Be(), n.De || this.removeTarget(e);
          break;
        case 3:
          this.Je(e) && (n.Le(), n.Ce(t.resumeToken));
          break;
        case 4:
          this.Je(e) && (this.Ye(e), n.Ce(t.resumeToken));
          break;
        default:
          On();
      }
    });
  }
  forEachTarget(t, e) {
    t.targetIds.length > 0
      ? t.targetIds.forEach(e)
      : this.qe.forEach((t, n) => {
          this.Je(n) && e(n);
        });
  }
  Ze(t) {
    const e = t.targetId,
      n = t.ge.count,
      r = this.Xe(e);
    if (r) {
      const i = r.target;
      if (as(i))
        if (0 === n) {
          const t = new dr(i.path);
          this.ze(e, t, Oi.newNoDocument(t, or.min()));
        } else Pn(1 === n);
      else {
        const r = this.et(e);
        if (r !== n) {
          const n = this.tt(t),
            i = n ? this.nt(n, t, r) : 1;
          if (0 !== i) {
            this.Ye(e);
            const t =
              2 === i
                ? "TargetPurposeExistenceFilterMismatchBloom"
                : "TargetPurposeExistenceFilterMismatch";
            this.Ke = this.Ke.insert(e, t);
          }
        }
      }
    }
  }
  tt(t) {
    const e = t.ge.unchangedNames;
    if (!e || !e.bits) return null;
    const {
      bits: { bitmap: n = "", padding: r = 0 },
      hashCount: i = 0,
    } = e;
    let s, o;
    try {
      s = Jr(n).toUint8Array();
    } catch (t) {
      if (t instanceof Kr)
        return (
          Mn(
            "Decoding the base64 bloom filter in existence filter failed (" +
              t.message +
              "); ignoring the bloom filter and falling back to full re-query.",
          ),
          null
        );
      throw t;
    }
    try {
      o = new To(s, r, i);
    } catch (t) {
      return (
        Mn(
          t instanceof So
            ? "BloomFilter error: "
            : "Applying bloom filter failed: ",
          t,
        ),
        null
      );
    }
    return 0 === o.Ee ? null : o;
  }
  nt(t, e, n) {
    return e.ge.count === n - this.st(t, e.targetId) ? 0 : 2;
  }
  st(t, e) {
    const n = this.ke.getRemoteKeysForTarget(e);
    let r = 0;
    return (
      n.forEach((n) => {
        const i = this.ke.it(),
          s = `projects/${i.projectId}/databases/${i.database}/documents/${n.path.canonicalString()}`;
        t.mightContain(s) || (this.ze(e, n, null), r++);
      }),
      r
    );
  }
  ot(t) {
    const e = new Map();
    this.qe.forEach((n, r) => {
      const i = this.Xe(r);
      if (i) {
        if (n.current && as(i.target)) {
          const e = new dr(i.target.path);
          this._t(e).has(r) ||
            this.ut(r, e) ||
            this.ze(r, e, Oi.newNoDocument(e, t));
        }
        n.ve && (e.set(r, n.Fe()), n.Me());
      }
    });
    let n = Ms();
    this.Ue.forEach((t, e) => {
      let r = !0;
      e.forEachWhile((t) => {
        const e = this.Xe(t);
        return (
          !e || "TargetPurposeLimboResolution" === e.purpose || ((r = !1), !1)
        );
      }),
        r && (n = n.add(t));
    }),
      this.Qe.forEach((e, n) => n.setReadTime(t));
    const r = new _o(t, e, this.Ke, this.Qe, n);
    return (
      (this.Qe = Ss()),
      (this.$e = Ro()),
      (this.Ue = Ro()),
      (this.Ke = new zr(Qn)),
      r
    );
  }
  Ge(t, e) {
    if (!this.Je(t)) return;
    const n = this.ut(t, e.key) ? 2 : 0;
    this.He(t).xe(e.key, n),
      (this.Qe = this.Qe.insert(e.key, e)),
      (this.$e = this.$e.insert(e.key, this._t(e.key).add(t))),
      (this.Ue = this.Ue.insert(e.key, this.ct(e.key).add(t)));
  }
  ze(t, e, n) {
    if (!this.Je(t)) return;
    const r = this.He(t);
    this.ut(t, e) ? r.xe(e, 1) : r.Oe(e),
      (this.Ue = this.Ue.insert(e, this.ct(e).delete(t))),
      (this.Ue = this.Ue.insert(e, this.ct(e).add(t))),
      n && (this.Qe = this.Qe.insert(e, n));
  }
  removeTarget(t) {
    this.qe.delete(t);
  }
  et(t) {
    const e = this.He(t).Fe();
    return (
      this.ke.getRemoteKeysForTarget(t).size +
      e.addedDocuments.size -
      e.removedDocuments.size
    );
  }
  Ne(t) {
    this.He(t).Ne();
  }
  He(t) {
    let e = this.qe.get(t);
    return e || ((e = new Do()), this.qe.set(t, e)), e;
  }
  ct(t) {
    let e = this.Ue.get(t);
    return e || ((e = new Hr(Qn)), (this.Ue = this.Ue.insert(t, e))), e;
  }
  _t(t) {
    let e = this.$e.get(t);
    return e || ((e = new Hr(Qn)), (this.$e = this.$e.insert(t, e))), e;
  }
  Je(t) {
    const e = null !== this.Xe(t);
    return e || Ln("WatchChangeAggregator", "Detected inactive target", t), e;
  }
  Xe(t) {
    const e = this.qe.get(t);
    return e && e.De ? null : this.ke.lt(t);
  }
  Ye(t) {
    this.qe.set(t, new Do()),
      this.ke.getRemoteKeysForTarget(t).forEach((e) => {
        this.ze(t, e, null);
      });
  }
  ut(t, e) {
    return this.ke.getRemoteKeysForTarget(t).has(e);
  }
}
function Ro() {
  return new zr(dr.comparator);
}
function Mo() {
  return new zr(dr.comparator);
}
const xo = { asc: "ASCENDING", desc: "DESCENDING" },
  Oo = {
    "<": "LESS_THAN",
    "<=": "LESS_THAN_OR_EQUAL",
    ">": "GREATER_THAN",
    ">=": "GREATER_THAN_OR_EQUAL",
    "==": "EQUAL",
    "!=": "NOT_EQUAL",
    "array-contains": "ARRAY_CONTAINS",
    in: "IN",
    "not-in": "NOT_IN",
    "array-contains-any": "ARRAY_CONTAINS_ANY",
  },
  Po = { and: "AND", or: "OR" };
class Vo {
  constructor(t, e) {
    (this.databaseId = t), (this.useProto3Json = e);
  }
}
function Fo(t, e) {
  return t.useProto3Json || Tr(e) ? e : { value: e };
}
function Uo(t, e) {
  return t.useProto3Json
    ? `${new Date(1e3 * e.seconds).toISOString().replace(/\.\d*/, "").replace("Z", "")}.${("000000000" + e.nanoseconds).slice(-9)}Z`
    : { seconds: "" + e.seconds, nanos: e.nanoseconds };
}
function Bo(t, e) {
  return t.useProto3Json ? e.toBase64() : e.toUint8Array();
}
function jo(t, e) {
  return Uo(t, e.toTimestamp());
}
function zo(t) {
  return (
    Pn(!!t),
    or.fromTimestamp(
      (function (t) {
        const e = Zr(t);
        return new sr(e.seconds, e.nanos);
      })(t),
    )
  );
}
function Go(t, e) {
  return qo(t, e).canonicalString();
}
function qo(t, e) {
  const n = (function (t) {
    return new ur(["projects", t.projectId, "databases", t.database]);
  })(t).child("documents");
  return void 0 === e ? n : n.child(e);
}
function Ho(t) {
  const e = ur.fromString(t);
  return Pn(ua(e)), e;
}
function Wo(t, e) {
  return Go(t.databaseId, e.path);
}
function $o(t, e) {
  const n = Ho(e);
  if (n.get(1) !== t.databaseId.projectId)
    throw new Un(
      Fn.INVALID_ARGUMENT,
      "Tried to deserialize key from different project: " +
        n.get(1) +
        " vs " +
        t.databaseId.projectId,
    );
  if (n.get(3) !== t.databaseId.database)
    throw new Un(
      Fn.INVALID_ARGUMENT,
      "Tried to deserialize key from different database: " +
        n.get(3) +
        " vs " +
        t.databaseId.database,
    );
  return new dr(Yo(n));
}
function Ko(t, e) {
  return Go(t.databaseId, e);
}
function Xo(t) {
  return new ur([
    "projects",
    t.databaseId.projectId,
    "databases",
    t.databaseId.database,
  ]).canonicalString();
}
function Yo(t) {
  return Pn(t.length > 4 && "documents" === t.get(4)), t.popFirst(5);
}
function Zo(t, e, n) {
  return { name: Wo(t, e), fields: n.value.mapValue.fields };
}
function Qo(t, e) {
  return { documents: [Ko(t, e.path)] };
}
function Jo(t, e) {
  const n = { structuredQuery: {} },
    r = e.path;
  let i;
  null !== e.collectionGroup
    ? ((i = r),
      (n.structuredQuery.from = [
        { collectionId: e.collectionGroup, allDescendants: !0 },
      ]))
    : ((i = r.popLast()),
      (n.structuredQuery.from = [{ collectionId: r.lastSegment() }])),
    (n.parent = Ko(t, i));
  const s = (function (t) {
    if (0 !== t.length) return aa(Gi.create(t, "and"));
  })(e.filters);
  s && (n.structuredQuery.where = s);
  const o = (function (t) {
    if (0 !== t.length)
      return t.map((t) =>
        (function (t) {
          return { field: sa(t.field), direction: na(t.dir) };
        })(t),
      );
  })(e.orderBy);
  o && (n.structuredQuery.orderBy = o);
  const a = Fo(t, e.limit);
  return (
    null !== a && (n.structuredQuery.limit = a),
    e.startAt &&
      (n.structuredQuery.startAt = (function (t) {
        return { before: t.inclusive, values: t.position };
      })(e.startAt)),
    e.endAt &&
      (n.structuredQuery.endAt = (function (t) {
        return { before: !t.inclusive, values: t.position };
      })(e.endAt)),
    { ht: n, parent: i }
  );
}
function ta(t) {
  let e = (function (t) {
    const e = Ho(t);
    return 4 === e.length ? ur.emptyPath() : Yo(e);
  })(t.parent);
  const n = t.structuredQuery,
    r = n.from ? n.from.length : 0;
  let i = null;
  if (r > 0) {
    Pn(1 === r);
    const t = n.from[0];
    t.allDescendants ? (i = t.collectionId) : (e = e.child(t.collectionId));
  }
  let s = [];
  n.where &&
    (s = (function (t) {
      const e = ea(t);
      return e instanceof Gi && Hi(e) ? e.getFilters() : [e];
    })(n.where));
  let o = [];
  n.orderBy &&
    (o = (function (t) {
      return t.map((t) =>
        (function (t) {
          return new Ui(
            oa(t.field),
            (function (t) {
              switch (t) {
                case "ASCENDING":
                  return "asc";
                case "DESCENDING":
                  return "desc";
                default:
                  return;
              }
            })(t.direction),
          );
        })(t),
      );
    })(n.orderBy));
  let a = null;
  n.limit &&
    (a = (function (t) {
      let e;
      return (e = "object" == typeof t ? t.value : t), Tr(e) ? null : e;
    })(n.limit));
  let c = null;
  n.startAt &&
    (c = (function (t) {
      const e = !!t.before,
        n = t.values || [];
      return new Pi(n, e);
    })(n.startAt));
  let u = null;
  return (
    n.endAt &&
      (u = (function (t) {
        const e = !t.before,
          n = t.values || [];
        return new Pi(n, e);
      })(n.endAt)),
    (function (t, e, n, r, i, s, o, a) {
      return new cs(t, e, n, r, i, s, o, a);
    })(e, i, o, s, a, "F", c, u)
  );
}
function ea(t) {
  return void 0 !== t.unaryFilter
    ? (function (t) {
        switch (t.unaryFilter.op) {
          case "IS_NAN":
            const e = oa(t.unaryFilter.field);
            return zi.create(e, "==", { doubleValue: NaN });
          case "IS_NULL":
            const n = oa(t.unaryFilter.field);
            return zi.create(n, "==", { nullValue: "NULL_VALUE" });
          case "IS_NOT_NAN":
            const r = oa(t.unaryFilter.field);
            return zi.create(r, "!=", { doubleValue: NaN });
          case "IS_NOT_NULL":
            const i = oa(t.unaryFilter.field);
            return zi.create(i, "!=", { nullValue: "NULL_VALUE" });
          default:
            return On();
        }
      })(t)
    : void 0 !== t.fieldFilter
      ? (function (t) {
          return zi.create(
            oa(t.fieldFilter.field),
            (function (t) {
              switch (t) {
                case "EQUAL":
                  return "==";
                case "NOT_EQUAL":
                  return "!=";
                case "GREATER_THAN":
                  return ">";
                case "GREATER_THAN_OR_EQUAL":
                  return ">=";
                case "LESS_THAN":
                  return "<";
                case "LESS_THAN_OR_EQUAL":
                  return "<=";
                case "ARRAY_CONTAINS":
                  return "array-contains";
                case "IN":
                  return "in";
                case "NOT_IN":
                  return "not-in";
                case "ARRAY_CONTAINS_ANY":
                  return "array-contains-any";
                default:
                  return On();
              }
            })(t.fieldFilter.op),
            t.fieldFilter.value,
          );
        })(t)
      : void 0 !== t.compositeFilter
        ? (function (t) {
            return Gi.create(
              t.compositeFilter.filters.map((t) => ea(t)),
              (function (t) {
                switch (t) {
                  case "AND":
                    return "and";
                  case "OR":
                    return "or";
                  default:
                    return On();
                }
              })(t.compositeFilter.op),
            );
          })(t)
        : On();
}
function na(t) {
  return xo[t];
}
function ra(t) {
  return Oo[t];
}
function ia(t) {
  return Po[t];
}
function sa(t) {
  return { fieldPath: t.canonicalString() };
}
function oa(t) {
  return hr.fromServerFormat(t.fieldPath);
}
function aa(t) {
  return t instanceof zi
    ? (function (t) {
        if ("==" === t.op) {
          if (Ai(t.value))
            return { unaryFilter: { field: sa(t.field), op: "IS_NAN" } };
          if (Ci(t.value))
            return { unaryFilter: { field: sa(t.field), op: "IS_NULL" } };
        } else if ("!=" === t.op) {
          if (Ai(t.value))
            return { unaryFilter: { field: sa(t.field), op: "IS_NOT_NAN" } };
          if (Ci(t.value))
            return { unaryFilter: { field: sa(t.field), op: "IS_NOT_NULL" } };
        }
        return {
          fieldFilter: { field: sa(t.field), op: ra(t.op), value: t.value },
        };
      })(t)
    : t instanceof Gi
      ? (function (t) {
          const e = t.getFilters().map((t) => aa(t));
          return 1 === e.length
            ? e[0]
            : { compositeFilter: { op: ia(t.op), filters: e } };
        })(t)
      : On();
}
function ca(t) {
  const e = [];
  return (
    t.fields.forEach((t) => e.push(t.canonicalString())), { fieldPaths: e }
  );
}
function ua(t) {
  return t.length >= 4 && "projects" === t.get(0) && "databases" === t.get(2);
}
class la {
  constructor(
    t,
    e,
    n,
    r,
    i = or.min(),
    s = or.min(),
    o = Xr.EMPTY_BYTE_STRING,
    a = null,
  ) {
    (this.target = t),
      (this.targetId = e),
      (this.purpose = n),
      (this.sequenceNumber = r),
      (this.snapshotVersion = i),
      (this.lastLimboFreeSnapshotVersion = s),
      (this.resumeToken = o),
      (this.expectedCount = a);
  }
  withSequenceNumber(t) {
    return new la(
      this.target,
      this.targetId,
      this.purpose,
      t,
      this.snapshotVersion,
      this.lastLimboFreeSnapshotVersion,
      this.resumeToken,
      this.expectedCount,
    );
  }
  withResumeToken(t, e) {
    return new la(
      this.target,
      this.targetId,
      this.purpose,
      this.sequenceNumber,
      e,
      this.lastLimboFreeSnapshotVersion,
      t,
      null,
    );
  }
  withExpectedCount(t) {
    return new la(
      this.target,
      this.targetId,
      this.purpose,
      this.sequenceNumber,
      this.snapshotVersion,
      this.lastLimboFreeSnapshotVersion,
      this.resumeToken,
      t,
    );
  }
  withLastLimboFreeSnapshotVersion(t) {
    return new la(
      this.target,
      this.targetId,
      this.purpose,
      this.sequenceNumber,
      this.snapshotVersion,
      t,
      this.resumeToken,
      this.expectedCount,
    );
  }
}
class ha {
  constructor(t) {
    this.Tt = t;
  }
}
function da(t) {
  const e = ta({ parent: t.parent, structuredQuery: t.structuredQuery });
  return "LAST" === t.limitType ? ms(e, e.limit, "L") : e;
}
class fa {
  constructor() {}
  At(t, e) {
    this.Rt(t, e), e.Vt();
  }
  Rt(t, e) {
    if ("nullValue" in t) this.ft(e, 5);
    else if ("booleanValue" in t) this.ft(e, 10), e.gt(t.booleanValue ? 1 : 0);
    else if ("integerValue" in t) this.ft(e, 15), e.gt(Qr(t.integerValue));
    else if ("doubleValue" in t) {
      const n = Qr(t.doubleValue);
      isNaN(n) ? this.ft(e, 13) : (this.ft(e, 15), Sr(n) ? e.gt(0) : e.gt(n));
    } else if ("timestampValue" in t) {
      let n = t.timestampValue;
      this.ft(e, 20),
        "string" == typeof n && (n = Zr(n)),
        e.yt(`${n.seconds || ""}`),
        e.gt(n.nanos || 0);
    } else if ("stringValue" in t) this.wt(t.stringValue, e), this.St(e);
    else if ("bytesValue" in t)
      this.ft(e, 30), e.bt(Jr(t.bytesValue)), this.St(e);
    else if ("referenceValue" in t) this.Dt(t.referenceValue, e);
    else if ("geoPointValue" in t) {
      const n = t.geoPointValue;
      this.ft(e, 45), e.gt(n.latitude || 0), e.gt(n.longitude || 0);
    } else
      "mapValue" in t
        ? Ri(t)
          ? this.ft(e, Number.MAX_SAFE_INTEGER)
          : Di(t)
            ? this.vt(t.mapValue, e)
            : (this.Ct(t.mapValue, e), this.St(e))
        : "arrayValue" in t
          ? (this.Ft(t.arrayValue, e), this.St(e))
          : On();
  }
  wt(t, e) {
    this.ft(e, 25), this.Mt(t, e);
  }
  Mt(t, e) {
    e.yt(t);
  }
  Ct(t, e) {
    const n = t.fields || {};
    this.ft(e, 55);
    for (const t of Object.keys(n)) this.wt(t, e), this.Rt(n[t], e);
  }
  vt(t, e) {
    var n, r;
    const i = t.fields || {};
    this.ft(e, 53);
    const s = pi,
      o =
        (null ===
          (r =
            null === (n = i[s].arrayValue) || void 0 === n
              ? void 0
              : n.values) || void 0 === r
          ? void 0
          : r.length) || 0;
    this.ft(e, 15), e.gt(Qr(o)), this.wt(s, e), this.Rt(i[s], e);
  }
  Ft(t, e) {
    const n = t.values || [];
    this.ft(e, 50);
    for (const t of n) this.Rt(t, e);
  }
  Dt(t, e) {
    this.ft(e, 37),
      dr.fromName(t).path.forEach((t) => {
        this.ft(e, 60), this.Mt(t, e);
      });
  }
  ft(t, e) {
    t.gt(e);
  }
  St(t) {
    t.gt(2);
  }
}
fa.xt = new fa();
class pa {
  constructor() {
    this.Tn = new ma();
  }
  addToCollectionParentIndex(t, e) {
    return this.Tn.add(e), wr.resolve();
  }
  getCollectionParents(t, e) {
    return wr.resolve(this.Tn.getEntries(e));
  }
  addFieldIndex(t, e) {
    return wr.resolve();
  }
  deleteFieldIndex(t, e) {
    return wr.resolve();
  }
  deleteAllFieldIndexes(t) {
    return wr.resolve();
  }
  createTargetIndexes(t, e) {
    return wr.resolve();
  }
  getDocumentsMatchingTarget(t, e) {
    return wr.resolve(null);
  }
  getIndexType(t, e) {
    return wr.resolve(0);
  }
  getFieldIndexes(t, e) {
    return wr.resolve([]);
  }
  getNextCollectionGroupToUpdate(t) {
    return wr.resolve(null);
  }
  getMinOffset(t, e) {
    return wr.resolve(pr.min());
  }
  getMinOffsetFromCollectionGroup(t, e) {
    return wr.resolve(pr.min());
  }
  updateCollectionGroup(t, e, n) {
    return wr.resolve();
  }
  updateIndexEntries(t, e) {
    return wr.resolve();
  }
}
class ma {
  constructor() {
    this.index = {};
  }
  add(t) {
    const e = t.lastSegment(),
      n = t.popLast(),
      r = this.index[e] || new Hr(ur.comparator),
      i = !r.has(n);
    return (this.index[e] = r.add(n)), i;
  }
  has(t) {
    const e = t.lastSegment(),
      n = t.popLast(),
      r = this.index[e];
    return r && r.has(n);
  }
  getEntries(t) {
    return (this.index[t] || new Hr(ur.comparator)).toArray();
  }
}
new Uint8Array(0);
const ga = {
    didRun: !1,
    sequenceNumbersCollected: 0,
    targetsRemoved: 0,
    documentsRemoved: 0,
  },
  ya = 41943040;
class va {
  static withCacheSize(t) {
    return new va(
      t,
      va.DEFAULT_COLLECTION_PERCENTILE,
      va.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT,
    );
  }
  constructor(t, e, n) {
    (this.cacheSizeCollectionThreshold = t),
      (this.percentileToCollect = e),
      (this.maximumSequenceNumbersToCollect = n);
  }
}
(va.DEFAULT_COLLECTION_PERCENTILE = 10),
  (va.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT = 1e3),
  (va.DEFAULT = new va(
    ya,
    va.DEFAULT_COLLECTION_PERCENTILE,
    va.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT,
  )),
  (va.DISABLED = new va(-1, 0, 0));
class wa {
  constructor(t) {
    this.$n = t;
  }
  next() {
    return (this.$n += 2), this.$n;
  }
  static Un() {
    return new wa(0);
  }
  static Kn() {
    return new wa(-1);
  }
}
const ba = "LruGarbageCollector";
function Ea([t, e], [n, r]) {
  const i = Qn(t, n);
  return 0 === i ? Qn(e, r) : i;
}
class Ia {
  constructor(t) {
    (this.Hn = t), (this.buffer = new Hr(Ea)), (this.Jn = 0);
  }
  Yn() {
    return ++this.Jn;
  }
  Zn(t) {
    const e = [t, this.Yn()];
    if (this.buffer.size < this.Hn) this.buffer = this.buffer.add(e);
    else {
      const t = this.buffer.last();
      Ea(e, t) < 0 && (this.buffer = this.buffer.delete(t).add(e));
    }
  }
  get maxValue() {
    return this.buffer.last()[0];
  }
}
class Ta {
  constructor(t, e, n) {
    (this.garbageCollector = t),
      (this.asyncQueue = e),
      (this.localStore = n),
      (this.Xn = null);
  }
  start() {
    -1 !== this.garbageCollector.params.cacheSizeCollectionThreshold &&
      this.er(6e4);
  }
  stop() {
    this.Xn && (this.Xn.cancel(), (this.Xn = null));
  }
  get started() {
    return null !== this.Xn;
  }
  er(t) {
    Ln(ba, `Garbage collection scheduled in ${t}ms`),
      (this.Xn = this.asyncQueue.enqueueAfterDelay(
        "lru_garbage_collection",
        t,
        async () => {
          this.Xn = null;
          try {
            await this.localStore.collectGarbage(this.garbageCollector);
          } catch (t) {
            br(t)
              ? Ln(
                  ba,
                  "Ignoring IndexedDB error during garbage collection: ",
                  t,
                )
              : await vr(t);
          }
          await this.er(3e5);
        },
      ));
  }
}
class Sa {
  constructor(t, e) {
    (this.tr = t), (this.params = e);
  }
  calculateTargetCount(t, e) {
    return this.tr.nr(t).next((t) => Math.floor((e / 100) * t));
  }
  nthSequenceNumber(t, e) {
    if (0 === e) return wr.resolve(Er.ae);
    const n = new Ia(e);
    return this.tr
      .forEachTarget(t, (t) => n.Zn(t.sequenceNumber))
      .next(() => this.tr.rr(t, (t) => n.Zn(t)))
      .next(() => n.maxValue);
  }
  removeTargets(t, e, n) {
    return this.tr.removeTargets(t, e, n);
  }
  removeOrphanedDocuments(t, e) {
    return this.tr.removeOrphanedDocuments(t, e);
  }
  collect(t, e) {
    return -1 === this.params.cacheSizeCollectionThreshold
      ? (Ln("LruGarbageCollector", "Garbage collection skipped; disabled"),
        wr.resolve(ga))
      : this.getCacheSize(t).next((n) =>
          n < this.params.cacheSizeCollectionThreshold
            ? (Ln(
                "LruGarbageCollector",
                `Garbage collection skipped; Cache size ${n} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`,
              ),
              ga)
            : this.ir(t, e),
        );
  }
  getCacheSize(t) {
    return this.tr.getCacheSize(t);
  }
  ir(t, e) {
    let n, r, i, s, o, a, c;
    const u = Date.now();
    return this.calculateTargetCount(t, this.params.percentileToCollect)
      .next(
        (e) => (
          e > this.params.maximumSequenceNumbersToCollect
            ? (Ln(
                "LruGarbageCollector",
                `Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${e}`,
              ),
              (r = this.params.maximumSequenceNumbersToCollect))
            : (r = e),
          (s = Date.now()),
          this.nthSequenceNumber(t, r)
        ),
      )
      .next((r) => ((n = r), (o = Date.now()), this.removeTargets(t, n, e)))
      .next(
        (e) => ((i = e), (a = Date.now()), this.removeOrphanedDocuments(t, n)),
      )
      .next(
        (t) => (
          (c = Date.now()),
          Dn() <= Ht.DEBUG &&
            Ln(
              "LruGarbageCollector",
              `LRU Garbage Collection\n\tCounted targets in ${s - u}ms\n\tDetermined least recently used ${r} in ` +
                (o - s) +
                "ms\n" +
                `\tRemoved ${i} targets in ` +
                (a - o) +
                "ms\n" +
                `\tRemoved ${t} documents in ` +
                (c - a) +
                "ms\n" +
                `Total Duration: ${c - u}ms`,
            ),
          wr.resolve({
            didRun: !0,
            sequenceNumbersCollected: r,
            targetsRemoved: i,
            documentsRemoved: t,
          })
        ),
      );
  }
}
class _a {
  constructor() {
    (this.changes = new Is(
      (t) => t.toString(),
      (t, e) => t.isEqual(e),
    )),
      (this.changesApplied = !1);
  }
  addEntry(t) {
    this.assertNotApplied(), this.changes.set(t.key, t);
  }
  removeEntry(t, e) {
    this.assertNotApplied(),
      this.changes.set(t, Oi.newInvalidDocument(t).setReadTime(e));
  }
  getEntry(t, e) {
    this.assertNotApplied();
    const n = this.changes.get(e);
    return void 0 !== n ? wr.resolve(n) : this.getFromCache(t, e);
  }
  getEntries(t, e) {
    return this.getAllFromCache(t, e);
  }
  apply(t) {
    return (
      this.assertNotApplied(), (this.changesApplied = !0), this.applyChanges(t)
    );
  }
  assertNotApplied() {}
}
class ka {
  constructor(t, e) {
    (this.overlayedDocument = t), (this.mutatedFields = e);
  }
}
class Ca {
  constructor(t, e, n, r) {
    (this.remoteDocumentCache = t),
      (this.mutationQueue = e),
      (this.documentOverlayCache = n),
      (this.indexManager = r);
  }
  getDocument(t, e) {
    let n = null;
    return this.documentOverlayCache
      .getOverlay(t, e)
      .next((r) => ((n = r), this.remoteDocumentCache.getEntry(t, e)))
      .next((t) => (null !== n && no(n.mutation, t, $r.empty(), sr.now()), t));
  }
  getDocuments(t, e) {
    return this.remoteDocumentCache
      .getEntries(t, e)
      .next((e) => this.getLocalViewOfDocuments(t, e, Ms()).next(() => e));
  }
  getLocalViewOfDocuments(t, e, n = Ms()) {
    const r = As();
    return this.populateOverlays(t, r, e).next(() =>
      this.computeViews(t, e, r, n).next((t) => {
        let e = ks();
        return (
          t.forEach((t, n) => {
            e = e.insert(t, n.overlayedDocument);
          }),
          e
        );
      }),
    );
  }
  getOverlayedDocuments(t, e) {
    const n = As();
    return this.populateOverlays(t, n, e).next(() =>
      this.computeViews(t, e, n, Ms()),
    );
  }
  populateOverlays(t, e, n) {
    const r = [];
    return (
      n.forEach((t) => {
        e.has(t) || r.push(t);
      }),
      this.documentOverlayCache.getOverlays(t, r).next((t) => {
        t.forEach((t, n) => {
          e.set(t, n);
        });
      })
    );
  }
  computeViews(t, e, n, r) {
    let i = Ss();
    const s = Ds(),
      o = Ds();
    return (
      e.forEach((t, e) => {
        const o = n.get(e.key);
        r.has(e.key) && (void 0 === o || o.mutation instanceof oo)
          ? (i = i.insert(e.key, e))
          : void 0 !== o
            ? (s.set(e.key, o.mutation.getFieldMask()),
              no(o.mutation, e, o.mutation.getFieldMask(), sr.now()))
            : s.set(e.key, $r.empty());
      }),
      this.recalculateAndSaveOverlays(t, i).next(
        (t) => (
          t.forEach((t, e) => s.set(t, e)),
          e.forEach((t, e) => {
            var n;
            return o.set(
              t,
              new ka(e, null !== (n = s.get(t)) && void 0 !== n ? n : null),
            );
          }),
          o
        ),
      )
    );
  }
  recalculateAndSaveOverlays(t, e) {
    const n = Ds();
    let r = new zr((t, e) => t - e),
      i = Ms();
    return this.mutationQueue
      .getAllMutationBatchesAffectingDocumentKeys(t, e)
      .next((t) => {
        for (const i of t)
          i.keys().forEach((t) => {
            const s = e.get(t);
            if (null === s) return;
            let o = n.get(t) || $r.empty();
            (o = i.applyToLocalView(s, o)), n.set(t, o);
            const a = (r.get(i.batchId) || Ms()).add(t);
            r = r.insert(i.batchId, a);
          });
      })
      .next(() => {
        const s = [],
          o = r.getReverseIterator();
        for (; o.hasNext(); ) {
          const r = o.getNext(),
            a = r.key,
            c = r.value,
            u = Ns();
          c.forEach((t) => {
            if (!i.has(t)) {
              const r = to(e.get(t), n.get(t));
              null !== r && u.set(t, r), (i = i.add(t));
            }
          }),
            s.push(this.documentOverlayCache.saveOverlays(t, a, u));
        }
        return wr.waitFor(s);
      })
      .next(() => n);
  }
  recalculateAndSaveOverlaysForDocumentKeys(t, e) {
    return this.remoteDocumentCache
      .getEntries(t, e)
      .next((e) => this.recalculateAndSaveOverlays(t, e));
  }
  getDocumentsMatchingQuery(t, e, n, r) {
    return (function (t) {
      return (
        dr.isDocumentKey(t.path) &&
        null === t.collectionGroup &&
        0 === t.filters.length
      );
    })(e)
      ? this.getDocumentsMatchingDocumentQuery(t, e.path)
      : hs(e)
        ? this.getDocumentsMatchingCollectionGroupQuery(t, e, n, r)
        : this.getDocumentsMatchingCollectionQuery(t, e, n, r);
  }
  getNextDocuments(t, e, n, r) {
    return this.remoteDocumentCache
      .getAllFromCollectionGroup(t, e, n, r)
      .next((i) => {
        const s =
          r - i.size > 0
            ? this.documentOverlayCache.getOverlaysForCollectionGroup(
                t,
                e,
                n.largestBatchId,
                r - i.size,
              )
            : wr.resolve(As());
        let o = -1,
          a = i;
        return s.next((e) =>
          wr
            .forEach(
              e,
              (e, n) => (
                o < n.largestBatchId && (o = n.largestBatchId),
                i.get(e)
                  ? wr.resolve()
                  : this.remoteDocumentCache.getEntry(t, e).next((t) => {
                      a = a.insert(e, t);
                    })
              ),
            )
            .next(() => this.populateOverlays(t, e, i))
            .next(() => this.computeViews(t, a, e, Ms()))
            .next((t) => ({ batchId: o, changes: Cs(t) })),
        );
      });
  }
  getDocumentsMatchingDocumentQuery(t, e) {
    return this.getDocument(t, new dr(e)).next((t) => {
      let e = ks();
      return t.isFoundDocument() && (e = e.insert(t.key, t)), e;
    });
  }
  getDocumentsMatchingCollectionGroupQuery(t, e, n, r) {
    const i = e.collectionGroup;
    let s = ks();
    return this.indexManager.getCollectionParents(t, i).next((o) =>
      wr
        .forEach(o, (o) => {
          const a = (function (t, e) {
            return new cs(
              e,
              null,
              t.explicitOrderBy.slice(),
              t.filters.slice(),
              t.limit,
              t.limitType,
              t.startAt,
              t.endAt,
            );
          })(e, o.child(i));
          return this.getDocumentsMatchingCollectionQuery(t, a, n, r).next(
            (t) => {
              t.forEach((t, e) => {
                s = s.insert(t, e);
              });
            },
          );
        })
        .next(() => s),
    );
  }
  getDocumentsMatchingCollectionQuery(t, e, n, r) {
    let i;
    return this.documentOverlayCache
      .getOverlaysForCollection(t, e.path, n.largestBatchId)
      .next(
        (s) => (
          (i = s),
          this.remoteDocumentCache.getDocumentsMatchingQuery(t, e, n, i, r)
        ),
      )
      .next((t) => {
        i.forEach((e, n) => {
          const r = n.getKey();
          null === t.get(r) && (t = t.insert(r, Oi.newInvalidDocument(r)));
        });
        let n = ks();
        return (
          t.forEach((t, r) => {
            const s = i.get(t);
            void 0 !== s && no(s.mutation, r, $r.empty(), sr.now()),
              ws(e, r) && (n = n.insert(t, r));
          }),
          n
        );
      });
  }
}
class Aa {
  constructor(t) {
    (this.serializer = t), (this.dr = new Map()), (this.Ar = new Map());
  }
  getBundleMetadata(t, e) {
    return wr.resolve(this.dr.get(e));
  }
  saveBundleMetadata(t, e) {
    return (
      this.dr.set(
        e.id,
        (function (t) {
          return { id: t.id, version: t.version, createTime: zo(t.createTime) };
        })(e),
      ),
      wr.resolve()
    );
  }
  getNamedQuery(t, e) {
    return wr.resolve(this.Ar.get(e));
  }
  saveNamedQuery(t, e) {
    return (
      this.Ar.set(
        e.name,
        (function (t) {
          return {
            name: t.name,
            query: da(t.bundledQuery),
            readTime: zo(t.readTime),
          };
        })(e),
      ),
      wr.resolve()
    );
  }
}
class Na {
  constructor() {
    (this.overlays = new zr(dr.comparator)), (this.Rr = new Map());
  }
  getOverlay(t, e) {
    return wr.resolve(this.overlays.get(e));
  }
  getOverlays(t, e) {
    const n = As();
    return wr
      .forEach(e, (e) =>
        this.getOverlay(t, e).next((t) => {
          null !== t && n.set(e, t);
        }),
      )
      .next(() => n);
  }
  saveOverlays(t, e, n) {
    return (
      n.forEach((n, r) => {
        this.Et(t, e, r);
      }),
      wr.resolve()
    );
  }
  removeOverlaysForBatchId(t, e, n) {
    const r = this.Rr.get(n);
    return (
      void 0 !== r &&
        (r.forEach((t) => (this.overlays = this.overlays.remove(t))),
        this.Rr.delete(n)),
      wr.resolve()
    );
  }
  getOverlaysForCollection(t, e, n) {
    const r = As(),
      i = e.length + 1,
      s = new dr(e.child("")),
      o = this.overlays.getIteratorFrom(s);
    for (; o.hasNext(); ) {
      const t = o.getNext().value,
        s = t.getKey();
      if (!e.isPrefixOf(s.path)) break;
      s.path.length === i && t.largestBatchId > n && r.set(t.getKey(), t);
    }
    return wr.resolve(r);
  }
  getOverlaysForCollectionGroup(t, e, n, r) {
    let i = new zr((t, e) => t - e);
    const s = this.overlays.getIterator();
    for (; s.hasNext(); ) {
      const t = s.getNext().value;
      if (t.getKey().getCollectionGroup() === e && t.largestBatchId > n) {
        let e = i.get(t.largestBatchId);
        null === e && ((e = As()), (i = i.insert(t.largestBatchId, e))),
          e.set(t.getKey(), t);
      }
    }
    const o = As(),
      a = i.getIterator();
    for (
      ;
      a.hasNext() &&
      (a.getNext().value.forEach((t, e) => o.set(t, e)), !(o.size() >= r));

    );
    return wr.resolve(o);
  }
  Et(t, e, n) {
    const r = this.overlays.get(n.key);
    if (null !== r) {
      const t = this.Rr.get(r.largestBatchId).delete(n.key);
      this.Rr.set(r.largestBatchId, t);
    }
    this.overlays = this.overlays.insert(n.key, new mo(e, n));
    let i = this.Rr.get(e);
    void 0 === i && ((i = Ms()), this.Rr.set(e, i)),
      this.Rr.set(e, i.add(n.key));
  }
}
class Da {
  constructor() {
    this.sessionToken = Xr.EMPTY_BYTE_STRING;
  }
  getSessionToken(t) {
    return wr.resolve(this.sessionToken);
  }
  setSessionToken(t, e) {
    return (this.sessionToken = e), wr.resolve();
  }
}
class La {
  constructor() {
    (this.Vr = new Hr(Ra.mr)), (this.gr = new Hr(Ra.pr));
  }
  isEmpty() {
    return this.Vr.isEmpty();
  }
  addReference(t, e) {
    const n = new Ra(t, e);
    (this.Vr = this.Vr.add(n)), (this.gr = this.gr.add(n));
  }
  yr(t, e) {
    t.forEach((t) => this.addReference(t, e));
  }
  removeReference(t, e) {
    this.wr(new Ra(t, e));
  }
  Sr(t, e) {
    t.forEach((t) => this.removeReference(t, e));
  }
  br(t) {
    const e = new dr(new ur([])),
      n = new Ra(e, t),
      r = new Ra(e, t + 1),
      i = [];
    return (
      this.gr.forEachInRange([n, r], (t) => {
        this.wr(t), i.push(t.key);
      }),
      i
    );
  }
  Dr() {
    this.Vr.forEach((t) => this.wr(t));
  }
  wr(t) {
    (this.Vr = this.Vr.delete(t)), (this.gr = this.gr.delete(t));
  }
  vr(t) {
    const e = new dr(new ur([])),
      n = new Ra(e, t),
      r = new Ra(e, t + 1);
    let i = Ms();
    return (
      this.gr.forEachInRange([n, r], (t) => {
        i = i.add(t.key);
      }),
      i
    );
  }
  containsKey(t) {
    const e = new Ra(t, 0),
      n = this.Vr.firstAfterOrEqual(e);
    return null !== n && t.isEqual(n.key);
  }
}
class Ra {
  constructor(t, e) {
    (this.key = t), (this.Cr = e);
  }
  static mr(t, e) {
    return dr.comparator(t.key, e.key) || Qn(t.Cr, e.Cr);
  }
  static pr(t, e) {
    return Qn(t.Cr, e.Cr) || dr.comparator(t.key, e.key);
  }
}
class Ma {
  constructor(t, e) {
    (this.indexManager = t),
      (this.referenceDelegate = e),
      (this.mutationQueue = []),
      (this.Fr = 1),
      (this.Mr = new Hr(Ra.mr));
  }
  checkEmpty(t) {
    return wr.resolve(0 === this.mutationQueue.length);
  }
  addMutationBatch(t, e, n, r) {
    const i = this.Fr;
    this.Fr++,
      this.mutationQueue.length > 0 &&
        this.mutationQueue[this.mutationQueue.length - 1];
    const s = new fo(i, e, n, r);
    this.mutationQueue.push(s);
    for (const e of r)
      (this.Mr = this.Mr.add(new Ra(e.key, i))),
        this.indexManager.addToCollectionParentIndex(t, e.key.path.popLast());
    return wr.resolve(s);
  }
  lookupMutationBatch(t, e) {
    return wr.resolve(this.Or(e));
  }
  getNextMutationBatchAfterBatchId(t, e) {
    const n = e + 1,
      r = this.Nr(n),
      i = r < 0 ? 0 : r;
    return wr.resolve(
      this.mutationQueue.length > i ? this.mutationQueue[i] : null,
    );
  }
  getHighestUnacknowledgedBatchId() {
    return wr.resolve(0 === this.mutationQueue.length ? Ir : this.Fr - 1);
  }
  getAllMutationBatches(t) {
    return wr.resolve(this.mutationQueue.slice());
  }
  getAllMutationBatchesAffectingDocumentKey(t, e) {
    const n = new Ra(e, 0),
      r = new Ra(e, Number.POSITIVE_INFINITY),
      i = [];
    return (
      this.Mr.forEachInRange([n, r], (t) => {
        const e = this.Or(t.Cr);
        i.push(e);
      }),
      wr.resolve(i)
    );
  }
  getAllMutationBatchesAffectingDocumentKeys(t, e) {
    let n = new Hr(Qn);
    return (
      e.forEach((t) => {
        const e = new Ra(t, 0),
          r = new Ra(t, Number.POSITIVE_INFINITY);
        this.Mr.forEachInRange([e, r], (t) => {
          n = n.add(t.Cr);
        });
      }),
      wr.resolve(this.Br(n))
    );
  }
  getAllMutationBatchesAffectingQuery(t, e) {
    const n = e.path,
      r = n.length + 1;
    let i = n;
    dr.isDocumentKey(i) || (i = i.child(""));
    const s = new Ra(new dr(i), 0);
    let o = new Hr(Qn);
    return (
      this.Mr.forEachWhile((t) => {
        const e = t.key.path;
        return !!n.isPrefixOf(e) && (e.length === r && (o = o.add(t.Cr)), !0);
      }, s),
      wr.resolve(this.Br(o))
    );
  }
  Br(t) {
    const e = [];
    return (
      t.forEach((t) => {
        const n = this.Or(t);
        null !== n && e.push(n);
      }),
      e
    );
  }
  removeMutationBatch(t, e) {
    Pn(0 === this.Lr(e.batchId, "removed")), this.mutationQueue.shift();
    let n = this.Mr;
    return wr
      .forEach(e.mutations, (r) => {
        const i = new Ra(r.key, e.batchId);
        return (
          (n = n.delete(i)),
          this.referenceDelegate.markPotentiallyOrphaned(t, r.key)
        );
      })
      .next(() => {
        this.Mr = n;
      });
  }
  qn(t) {}
  containsKey(t, e) {
    const n = new Ra(e, 0),
      r = this.Mr.firstAfterOrEqual(n);
    return wr.resolve(e.isEqual(r && r.key));
  }
  performConsistencyCheck(t) {
    return this.mutationQueue.length, wr.resolve();
  }
  Lr(t, e) {
    return this.Nr(t);
  }
  Nr(t) {
    return 0 === this.mutationQueue.length
      ? 0
      : t - this.mutationQueue[0].batchId;
  }
  Or(t) {
    const e = this.Nr(t);
    return e < 0 || e >= this.mutationQueue.length
      ? null
      : this.mutationQueue[e];
  }
}
class xa {
  constructor(t) {
    (this.kr = t), (this.docs = new zr(dr.comparator)), (this.size = 0);
  }
  setIndexManager(t) {
    this.indexManager = t;
  }
  addEntry(t, e) {
    const n = e.key,
      r = this.docs.get(n),
      i = r ? r.size : 0,
      s = this.kr(e);
    return (
      (this.docs = this.docs.insert(n, { document: e.mutableCopy(), size: s })),
      (this.size += s - i),
      this.indexManager.addToCollectionParentIndex(t, n.path.popLast())
    );
  }
  removeEntry(t) {
    const e = this.docs.get(t);
    e && ((this.docs = this.docs.remove(t)), (this.size -= e.size));
  }
  getEntry(t, e) {
    const n = this.docs.get(e);
    return wr.resolve(n ? n.document.mutableCopy() : Oi.newInvalidDocument(e));
  }
  getEntries(t, e) {
    let n = Ss();
    return (
      e.forEach((t) => {
        const e = this.docs.get(t);
        n = n.insert(
          t,
          e ? e.document.mutableCopy() : Oi.newInvalidDocument(t),
        );
      }),
      wr.resolve(n)
    );
  }
  getDocumentsMatchingQuery(t, e, n, r) {
    let i = Ss();
    const s = e.path,
      o = new dr(s.child("__id-9223372036854775808__")),
      a = this.docs.getIteratorFrom(o);
    for (; a.hasNext(); ) {
      const {
        key: t,
        value: { document: o },
      } = a.getNext();
      if (!s.isPrefixOf(t.path)) break;
      t.path.length > s.length + 1 ||
        mr(fr(o), n) <= 0 ||
        ((r.has(o.key) || ws(e, o)) && (i = i.insert(o.key, o.mutableCopy())));
    }
    return wr.resolve(i);
  }
  getAllFromCollectionGroup(t, e, n, r) {
    On();
  }
  qr(t, e) {
    return wr.forEach(this.docs, (t) => e(t));
  }
  newChangeBuffer(t) {
    return new Oa(this);
  }
  getSize(t) {
    return wr.resolve(this.size);
  }
}
class Oa extends _a {
  constructor(t) {
    super(), (this.Ir = t);
  }
  applyChanges(t) {
    const e = [];
    return (
      this.changes.forEach((n, r) => {
        r.isValidDocument()
          ? e.push(this.Ir.addEntry(t, r))
          : this.Ir.removeEntry(n);
      }),
      wr.waitFor(e)
    );
  }
  getFromCache(t, e) {
    return this.Ir.getEntry(t, e);
  }
  getAllFromCache(t, e) {
    return this.Ir.getEntries(t, e);
  }
}
class Pa {
  constructor(t) {
    (this.persistence = t),
      (this.Qr = new Is((t) => ss(t), os)),
      (this.lastRemoteSnapshotVersion = or.min()),
      (this.highestTargetId = 0),
      (this.$r = 0),
      (this.Ur = new La()),
      (this.targetCount = 0),
      (this.Kr = wa.Un());
  }
  forEachTarget(t, e) {
    return this.Qr.forEach((t, n) => e(n)), wr.resolve();
  }
  getLastRemoteSnapshotVersion(t) {
    return wr.resolve(this.lastRemoteSnapshotVersion);
  }
  getHighestSequenceNumber(t) {
    return wr.resolve(this.$r);
  }
  allocateTargetId(t) {
    return (
      (this.highestTargetId = this.Kr.next()), wr.resolve(this.highestTargetId)
    );
  }
  setTargetsMetadata(t, e, n) {
    return (
      n && (this.lastRemoteSnapshotVersion = n),
      e > this.$r && (this.$r = e),
      wr.resolve()
    );
  }
  zn(t) {
    this.Qr.set(t.target, t);
    const e = t.targetId;
    e > this.highestTargetId &&
      ((this.Kr = new wa(e)), (this.highestTargetId = e)),
      t.sequenceNumber > this.$r && (this.$r = t.sequenceNumber);
  }
  addTargetData(t, e) {
    return this.zn(e), (this.targetCount += 1), wr.resolve();
  }
  updateTargetData(t, e) {
    return this.zn(e), wr.resolve();
  }
  removeTargetData(t, e) {
    return (
      this.Qr.delete(e.target),
      this.Ur.br(e.targetId),
      (this.targetCount -= 1),
      wr.resolve()
    );
  }
  removeTargets(t, e, n) {
    let r = 0;
    const i = [];
    return (
      this.Qr.forEach((s, o) => {
        o.sequenceNumber <= e &&
          null === n.get(o.targetId) &&
          (this.Qr.delete(s),
          i.push(this.removeMatchingKeysForTargetId(t, o.targetId)),
          r++);
      }),
      wr.waitFor(i).next(() => r)
    );
  }
  getTargetCount(t) {
    return wr.resolve(this.targetCount);
  }
  getTargetData(t, e) {
    const n = this.Qr.get(e) || null;
    return wr.resolve(n);
  }
  addMatchingKeys(t, e, n) {
    return this.Ur.yr(e, n), wr.resolve();
  }
  removeMatchingKeys(t, e, n) {
    this.Ur.Sr(e, n);
    const r = this.persistence.referenceDelegate,
      i = [];
    return (
      r &&
        e.forEach((e) => {
          i.push(r.markPotentiallyOrphaned(t, e));
        }),
      wr.waitFor(i)
    );
  }
  removeMatchingKeysForTargetId(t, e) {
    return this.Ur.br(e), wr.resolve();
  }
  getMatchingKeysForTargetId(t, e) {
    const n = this.Ur.vr(e);
    return wr.resolve(n);
  }
  containsKey(t, e) {
    return wr.resolve(this.Ur.containsKey(e));
  }
}
class Va {
  constructor(t, e) {
    (this.Wr = {}),
      (this.overlays = {}),
      (this.Gr = new Er(0)),
      (this.zr = !1),
      (this.zr = !0),
      (this.jr = new Da()),
      (this.referenceDelegate = t(this)),
      (this.Hr = new Pa(this)),
      (this.indexManager = new pa()),
      (this.remoteDocumentCache = (function (t) {
        return new xa(t);
      })((t) => this.referenceDelegate.Jr(t))),
      (this.serializer = new ha(e)),
      (this.Yr = new Aa(this.serializer));
  }
  start() {
    return Promise.resolve();
  }
  shutdown() {
    return (this.zr = !1), Promise.resolve();
  }
  get started() {
    return this.zr;
  }
  setDatabaseDeletedListener() {}
  setNetworkEnabled() {}
  getIndexManager(t) {
    return this.indexManager;
  }
  getDocumentOverlayCache(t) {
    let e = this.overlays[t.toKey()];
    return e || ((e = new Na()), (this.overlays[t.toKey()] = e)), e;
  }
  getMutationQueue(t, e) {
    let n = this.Wr[t.toKey()];
    return (
      n || ((n = new Ma(e, this.referenceDelegate)), (this.Wr[t.toKey()] = n)),
      n
    );
  }
  getGlobalsCache() {
    return this.jr;
  }
  getTargetCache() {
    return this.Hr;
  }
  getRemoteDocumentCache() {
    return this.remoteDocumentCache;
  }
  getBundleCache() {
    return this.Yr;
  }
  runTransaction(t, e, n) {
    Ln("MemoryPersistence", "Starting transaction:", t);
    const r = new Fa(this.Gr.next());
    return (
      this.referenceDelegate.Zr(),
      n(r)
        .next((t) => this.referenceDelegate.Xr(r).next(() => t))
        .toPromise()
        .then((t) => (r.raiseOnCommittedEvent(), t))
    );
  }
  ei(t, e) {
    return wr.or(Object.values(this.Wr).map((n) => () => n.containsKey(t, e)));
  }
}
class Fa extends yr {
  constructor(t) {
    super(), (this.currentSequenceNumber = t);
  }
}
class Ua {
  constructor(t) {
    (this.persistence = t), (this.ti = new La()), (this.ni = null);
  }
  static ri(t) {
    return new Ua(t);
  }
  get ii() {
    if (this.ni) return this.ni;
    throw On();
  }
  addReference(t, e, n) {
    return (
      this.ti.addReference(n, e), this.ii.delete(n.toString()), wr.resolve()
    );
  }
  removeReference(t, e, n) {
    return (
      this.ti.removeReference(n, e), this.ii.add(n.toString()), wr.resolve()
    );
  }
  markPotentiallyOrphaned(t, e) {
    return this.ii.add(e.toString()), wr.resolve();
  }
  removeTarget(t, e) {
    this.ti.br(e.targetId).forEach((t) => this.ii.add(t.toString()));
    const n = this.persistence.getTargetCache();
    return n
      .getMatchingKeysForTargetId(t, e.targetId)
      .next((t) => {
        t.forEach((t) => this.ii.add(t.toString()));
      })
      .next(() => n.removeTargetData(t, e));
  }
  Zr() {
    this.ni = new Set();
  }
  Xr(t) {
    const e = this.persistence.getRemoteDocumentCache().newChangeBuffer();
    return wr
      .forEach(this.ii, (n) => {
        const r = dr.fromPath(n);
        return this.si(t, r).next((t) => {
          t || e.removeEntry(r, or.min());
        });
      })
      .next(() => ((this.ni = null), e.apply(t)));
  }
  updateLimboDocument(t, e) {
    return this.si(t, e).next((t) => {
      t ? this.ii.delete(e.toString()) : this.ii.add(e.toString());
    });
  }
  Jr(t) {
    return 0;
  }
  si(t, e) {
    return wr.or([
      () => wr.resolve(this.ti.containsKey(e)),
      () => this.persistence.getTargetCache().containsKey(t, e),
      () => this.persistence.ei(t, e),
    ]);
  }
}
class Ba {
  constructor(t, e) {
    (this.persistence = t),
      (this.oi = new Is(
        (t) =>
          (function (t) {
            let e = "";
            for (let n = 0; n < t.length; n++)
              e.length > 0 && (e = kr(e)), (e = _r(t.get(n), e));
            return kr(e);
          })(t.path),
        (t, e) => t.isEqual(e),
      )),
      (this.garbageCollector = (function (t, e) {
        return new Sa(t, e);
      })(this, e));
  }
  static ri(t, e) {
    return new Ba(t, e);
  }
  Zr() {}
  Xr(t) {
    return wr.resolve();
  }
  forEachTarget(t, e) {
    return this.persistence.getTargetCache().forEachTarget(t, e);
  }
  nr(t) {
    const e = this.sr(t);
    return this.persistence
      .getTargetCache()
      .getTargetCount(t)
      .next((t) => e.next((e) => t + e));
  }
  sr(t) {
    let e = 0;
    return this.rr(t, (t) => {
      e++;
    }).next(() => e);
  }
  rr(t, e) {
    return wr.forEach(this.oi, (n, r) =>
      this.ar(t, n, r).next((t) => (t ? wr.resolve() : e(r))),
    );
  }
  removeTargets(t, e, n) {
    return this.persistence.getTargetCache().removeTargets(t, e, n);
  }
  removeOrphanedDocuments(t, e) {
    let n = 0;
    const r = this.persistence.getRemoteDocumentCache(),
      i = r.newChangeBuffer();
    return r
      .qr(t, (r) =>
        this.ar(t, r, e).next((t) => {
          t || (n++, i.removeEntry(r, or.min()));
        }),
      )
      .next(() => i.apply(t))
      .next(() => n);
  }
  markPotentiallyOrphaned(t, e) {
    return this.oi.set(e, t.currentSequenceNumber), wr.resolve();
  }
  removeTarget(t, e) {
    const n = e.withSequenceNumber(t.currentSequenceNumber);
    return this.persistence.getTargetCache().updateTargetData(t, n);
  }
  addReference(t, e, n) {
    return this.oi.set(n, t.currentSequenceNumber), wr.resolve();
  }
  removeReference(t, e, n) {
    return this.oi.set(n, t.currentSequenceNumber), wr.resolve();
  }
  updateLimboDocument(t, e) {
    return this.oi.set(e, t.currentSequenceNumber), wr.resolve();
  }
  Jr(t) {
    let e = t.key.toString().length;
    return t.isFoundDocument() && (e += Ti(t.data.value)), e;
  }
  ar(t, e, n) {
    return wr.or([
      () => this.persistence.ei(t, e),
      () => this.persistence.getTargetCache().containsKey(t, e),
      () => {
        const t = this.oi.get(e);
        return wr.resolve(void 0 !== t && t > n);
      },
    ]);
  }
  getCacheSize(t) {
    return this.persistence.getRemoteDocumentCache().getSize(t);
  }
}
class ja {
  constructor(t, e, n, r) {
    (this.targetId = t), (this.fromCache = e), (this.Hi = n), (this.Ji = r);
  }
  static Yi(t, e) {
    let n = Ms(),
      r = Ms();
    for (const t of e.docChanges)
      switch (t.type) {
        case 0:
          n = n.add(t.doc.key);
          break;
        case 1:
          r = r.add(t.doc.key);
      }
    return new ja(t, e.fromCache, n, r);
  }
}
class za {
  constructor() {
    this._documentReadCount = 0;
  }
  get documentReadCount() {
    return this._documentReadCount;
  }
  incrementDocumentReadCount(t) {
    this._documentReadCount += t;
  }
}
class Ga {
  constructor() {
    (this.Zi = !1),
      (this.Xi = !1),
      (this.es = 100),
      (this.ts =
        !(function () {
          var t;
          const e =
            null === (t = Dt()) || void 0 === t ? void 0 : t.forceEnvironment;
          if ("node" === e) return !0;
          if ("browser" === e) return !1;
          try {
            return (
              "[object process]" === Object.prototype.toString.call(n.g.process)
            );
          } catch (t) {
            return !1;
          }
        })() &&
        navigator.userAgent &&
        navigator.userAgent.includes("Safari") &&
        !navigator.userAgent.includes("Chrome")
          ? 8
          : (function (t) {
                const e = t.match(/Android ([\d.]+)/i),
                  n = e ? e[1].split(".").slice(0, 2).join(".") : "-1";
                return Number(n);
              })(
                "undefined" != typeof navigator &&
                  "string" == typeof navigator.userAgent
                  ? navigator.userAgent
                  : "",
              ) > 0
            ? 6
            : 4);
  }
  initialize(t, e) {
    (this.ns = t), (this.indexManager = e), (this.Zi = !0);
  }
  getDocumentsMatchingQuery(t, e, n, r) {
    const i = { result: null };
    return this.rs(t, e)
      .next((t) => {
        i.result = t;
      })
      .next(() => {
        if (!i.result)
          return this.ss(t, e, r, n).next((t) => {
            i.result = t;
          });
      })
      .next(() => {
        if (i.result) return;
        const n = new za();
        return this._s(t, e, n).next((r) => {
          if (((i.result = r), this.Xi)) return this.us(t, e, n, r.size);
        });
      })
      .next(() => i.result);
  }
  us(t, e, n, r) {
    return n.documentReadCount < this.es
      ? (Dn() <= Ht.DEBUG &&
          Ln(
            "QueryEngine",
            "SDK will not create cache indexes for query:",
            vs(e),
            "since it only creates cache indexes for collection contains",
            "more than or equal to",
            this.es,
            "documents",
          ),
        wr.resolve())
      : (Dn() <= Ht.DEBUG &&
          Ln(
            "QueryEngine",
            "Query:",
            vs(e),
            "scans",
            n.documentReadCount,
            "local documents and returns",
            r,
            "documents as results.",
          ),
        n.documentReadCount > this.ts * r
          ? (Dn() <= Ht.DEBUG &&
              Ln(
                "QueryEngine",
                "The SDK decides to create cache indexes for query:",
                vs(e),
                "as using cache indexes may help improve performance.",
              ),
            this.indexManager.createTargetIndexes(t, fs(e)))
          : wr.resolve());
  }
  rs(t, e) {
    if (ls(e)) return wr.resolve(null);
    let n = fs(e);
    return this.indexManager.getIndexType(t, n).next((r) =>
      0 === r
        ? null
        : (null !== e.limit && 1 === r && ((e = ms(e, null, "F")), (n = fs(e))),
          this.indexManager.getDocumentsMatchingTarget(t, n).next((r) => {
            const i = Ms(...r);
            return this.ns.getDocuments(t, i).next((r) =>
              this.indexManager.getMinOffset(t, n).next((n) => {
                const s = this.cs(e, r);
                return this.ls(e, s, i, n.readTime)
                  ? this.rs(t, ms(e, null, "F"))
                  : this.hs(t, s, e, n);
              }),
            );
          })),
    );
  }
  ss(t, e, n, r) {
    return ls(e) || r.isEqual(or.min())
      ? wr.resolve(null)
      : this.ns.getDocuments(t, n).next((i) => {
          const s = this.cs(e, i);
          return this.ls(e, s, n, r)
            ? wr.resolve(null)
            : (Dn() <= Ht.DEBUG &&
                Ln(
                  "QueryEngine",
                  "Re-using previous result from %s to execute query: %s",
                  r.toString(),
                  vs(e),
                ),
              this.hs(
                t,
                s,
                e,
                (function (t, e) {
                  const n = t.toTimestamp().seconds,
                    r = t.toTimestamp().nanoseconds + 1,
                    i = or.fromTimestamp(
                      1e9 === r ? new sr(n + 1, 0) : new sr(n, r),
                    );
                  return new pr(i, dr.empty(), e);
                })(r, -1),
              ).next((t) => t));
        });
  }
  cs(t, e) {
    let n = new Hr(bs(t));
    return (
      e.forEach((e, r) => {
        ws(t, r) && (n = n.add(r));
      }),
      n
    );
  }
  ls(t, e, n, r) {
    if (null === t.limit) return !1;
    if (n.size !== e.size) return !0;
    const i = "F" === t.limitType ? e.last() : e.first();
    return !!i && (i.hasPendingWrites || i.version.compareTo(r) > 0);
  }
  _s(t, e, n) {
    return (
      Dn() <= Ht.DEBUG &&
        Ln(
          "QueryEngine",
          "Using full collection scan to execute query:",
          vs(e),
        ),
      this.ns.getDocumentsMatchingQuery(t, e, pr.min(), n)
    );
  }
  hs(t, e, n, r) {
    return this.ns.getDocumentsMatchingQuery(t, n, r).next(
      (t) => (
        e.forEach((e) => {
          t = t.insert(e.key, e);
        }),
        t
      ),
    );
  }
}
const qa = "LocalStore",
  Ha = 3e8;
class Wa {
  constructor(t, e, n, r) {
    (this.persistence = t),
      (this.Ps = e),
      (this.serializer = r),
      (this.Ts = new zr(Qn)),
      (this.Is = new Is((t) => ss(t), os)),
      (this.Es = new Map()),
      (this.ds = t.getRemoteDocumentCache()),
      (this.Hr = t.getTargetCache()),
      (this.Yr = t.getBundleCache()),
      this.As(n);
  }
  As(t) {
    (this.documentOverlayCache = this.persistence.getDocumentOverlayCache(t)),
      (this.indexManager = this.persistence.getIndexManager(t)),
      (this.mutationQueue = this.persistence.getMutationQueue(
        t,
        this.indexManager,
      )),
      (this.localDocuments = new Ca(
        this.ds,
        this.mutationQueue,
        this.documentOverlayCache,
        this.indexManager,
      )),
      this.ds.setIndexManager(this.indexManager),
      this.Ps.initialize(this.localDocuments, this.indexManager);
  }
  collectGarbage(t) {
    return this.persistence.runTransaction(
      "Collect garbage",
      "readwrite-primary",
      (e) => t.collect(e, this.Ts),
    );
  }
}
async function $a(t, e) {
  const n = Vn(t);
  return await n.persistence.runTransaction(
    "Handle user change",
    "readonly",
    (t) => {
      let r;
      return n.mutationQueue
        .getAllMutationBatches(t)
        .next(
          (i) => ((r = i), n.As(e), n.mutationQueue.getAllMutationBatches(t)),
        )
        .next((e) => {
          const i = [],
            s = [];
          let o = Ms();
          for (const t of r) {
            i.push(t.batchId);
            for (const e of t.mutations) o = o.add(e.key);
          }
          for (const t of e) {
            s.push(t.batchId);
            for (const e of t.mutations) o = o.add(e.key);
          }
          return n.localDocuments
            .getDocuments(t, o)
            .next((t) => ({ Rs: t, removedBatchIds: i, addedBatchIds: s }));
        });
    },
  );
}
function Ka(t) {
  const e = Vn(t);
  return e.persistence.runTransaction(
    "Get last remote snapshot version",
    "readonly",
    (t) => e.Hr.getLastRemoteSnapshotVersion(t),
  );
}
function Xa(t, e) {
  const n = Vn(t);
  return n.persistence.runTransaction(
    "Get next mutation batch",
    "readonly",
    (t) => (
      void 0 === e && (e = Ir),
      n.mutationQueue.getNextMutationBatchAfterBatchId(t, e)
    ),
  );
}
async function Ya(t, e, n) {
  const r = Vn(t),
    i = r.Ts.get(e),
    s = n ? "readwrite" : "readwrite-primary";
  try {
    n ||
      (await r.persistence.runTransaction("Release target", s, (t) =>
        r.persistence.referenceDelegate.removeTarget(t, i),
      ));
  } catch (t) {
    if (!br(t)) throw t;
    Ln(qa, `Failed to update sequence numbers for target ${e}: ${t}`);
  }
  (r.Ts = r.Ts.remove(e)), r.Is.delete(i.target);
}
function Za(t, e, n) {
  const r = Vn(t);
  let i = or.min(),
    s = Ms();
  return r.persistence.runTransaction("Execute query", "readwrite", (t) =>
    (function (t, e, n) {
      const r = Vn(t),
        i = r.Is.get(n);
      return void 0 !== i ? wr.resolve(r.Ts.get(i)) : r.Hr.getTargetData(e, n);
    })(r, t, fs(e))
      .next((e) => {
        if (e)
          return (
            (i = e.lastLimboFreeSnapshotVersion),
            r.Hr.getMatchingKeysForTargetId(t, e.targetId).next((t) => {
              s = t;
            })
          );
      })
      .next(() =>
        r.Ps.getDocumentsMatchingQuery(t, e, n ? i : or.min(), n ? s : Ms()),
      )
      .next(
        (t) => (
          (function (t, e, n) {
            let r = t.Es.get(e) || or.min();
            n.forEach((t, e) => {
              e.readTime.compareTo(r) > 0 && (r = e.readTime);
            }),
              t.Es.set(e, r);
          })(
            r,
            (function (t) {
              return (
                t.collectionGroup ||
                (t.path.length % 2 == 1
                  ? t.path.lastSegment()
                  : t.path.get(t.path.length - 2))
              );
            })(e),
            t,
          ),
          { documents: t, gs: s }
        ),
      ),
  );
}
class Qa {
  constructor() {
    this.activeTargetIds = xs;
  }
  Ds(t) {
    this.activeTargetIds = this.activeTargetIds.add(t);
  }
  vs(t) {
    this.activeTargetIds = this.activeTargetIds.delete(t);
  }
  bs() {
    const t = {
      activeTargetIds: this.activeTargetIds.toArray(),
      updateTimeMs: Date.now(),
    };
    return JSON.stringify(t);
  }
}
class Ja {
  constructor() {
    (this.ho = new Qa()),
      (this.Po = {}),
      (this.onlineStateHandler = null),
      (this.sequenceNumberHandler = null);
  }
  addPendingMutation(t) {}
  updateMutationState(t, e, n) {}
  addLocalQueryTarget(t, e = !0) {
    return e && this.ho.Ds(t), this.Po[t] || "not-current";
  }
  updateQueryState(t, e, n) {
    this.Po[t] = e;
  }
  removeLocalQueryTarget(t) {
    this.ho.vs(t);
  }
  isLocalQueryTarget(t) {
    return this.ho.activeTargetIds.has(t);
  }
  clearQueryState(t) {
    delete this.Po[t];
  }
  getAllActiveQueryTargets() {
    return this.ho.activeTargetIds;
  }
  isActiveQueryTarget(t) {
    return this.ho.activeTargetIds.has(t);
  }
  start() {
    return (this.ho = new Qa()), Promise.resolve();
  }
  handleUserChange(t, e, n) {}
  setOnlineState(t) {}
  shutdown() {}
  writeSequenceNumber(t) {}
  notifyBundleLoaded(t) {}
}
class tc {
  To(t) {}
  shutdown() {}
}
const ec = "ConnectivityMonitor";
class nc {
  constructor() {
    (this.Io = () => this.Eo()),
      (this.Ao = () => this.Ro()),
      (this.Vo = []),
      this.mo();
  }
  To(t) {
    this.Vo.push(t);
  }
  shutdown() {
    window.removeEventListener("online", this.Io),
      window.removeEventListener("offline", this.Ao);
  }
  mo() {
    window.addEventListener("online", this.Io),
      window.addEventListener("offline", this.Ao);
  }
  Eo() {
    Ln(ec, "Network connectivity changed: AVAILABLE");
    for (const t of this.Vo) t(0);
  }
  Ro() {
    Ln(ec, "Network connectivity changed: UNAVAILABLE");
    for (const t of this.Vo) t(1);
  }
  static D() {
    return (
      "undefined" != typeof window &&
      void 0 !== window.addEventListener &&
      void 0 !== window.removeEventListener
    );
  }
}
let rc = null;
function ic() {
  return (
    null === rc
      ? (rc = 268435456 + Math.round(2147483648 * Math.random()))
      : rc++,
    "0x" + rc.toString(16)
  );
}
const sc = "RestConnection",
  oc = {
    BatchGetDocuments: "batchGet",
    Commit: "commit",
    RunQuery: "runQuery",
    RunAggregationQuery: "runAggregationQuery",
  };
class ac {
  get fo() {
    return !1;
  }
  constructor(t) {
    (this.databaseInfo = t), (this.databaseId = t.databaseId);
    const e = t.ssl ? "https" : "http",
      n = encodeURIComponent(this.databaseId.projectId),
      r = encodeURIComponent(this.databaseId.database);
    (this.po = e + "://" + t.host),
      (this.yo = `projects/${n}/databases/${r}`),
      (this.wo =
        this.databaseId.database === ci
          ? `project_id=${n}`
          : `project_id=${n}&database_id=${r}`);
  }
  So(t, e, n, r, i) {
    const s = ic(),
      o = this.bo(t, e.toUriEncodedString());
    Ln(sc, `Sending RPC '${t}' ${s}:`, o, n);
    const a = {
      "google-cloud-resource-prefix": this.yo,
      "x-goog-request-params": this.wo,
    };
    return (
      this.Do(a, r, i),
      this.vo(t, o, a, n).then(
        (e) => (Ln(sc, `Received RPC '${t}' ${s}: `, e), e),
        (e) => {
          throw (
            (Mn(
              sc,
              `RPC '${t}' ${s} failed with error: `,
              e,
              "url: ",
              o,
              "request:",
              n,
            ),
            e)
          );
        },
      )
    );
  }
  Co(t, e, n, r, i, s) {
    return this.So(t, e, n, r, i);
  }
  Do(t, e, n) {
    (t["X-Goog-Api-Client"] = "gl-js/ fire/" + An),
      (t["Content-Type"] = "text/plain"),
      this.databaseInfo.appId &&
        (t["X-Firebase-GMPID"] = this.databaseInfo.appId),
      e && e.headers.forEach((e, n) => (t[n] = e)),
      n && n.headers.forEach((e, n) => (t[n] = e));
  }
  bo(t, e) {
    const n = oc[t];
    return `${this.po}/v1/${e}:${n}`;
  }
  terminate() {}
}
class cc {
  constructor(t) {
    (this.Fo = t.Fo), (this.Mo = t.Mo);
  }
  xo(t) {
    this.Oo = t;
  }
  No(t) {
    this.Bo = t;
  }
  Lo(t) {
    this.ko = t;
  }
  onMessage(t) {
    this.qo = t;
  }
  close() {
    this.Mo();
  }
  send(t) {
    this.Fo(t);
  }
  Qo() {
    this.Oo();
  }
  $o() {
    this.Bo();
  }
  Uo(t) {
    this.ko(t);
  }
  Ko(t) {
    this.qo(t);
  }
}
const uc = "WebChannelConnection";
class lc extends ac {
  constructor(t) {
    super(t),
      (this.forceLongPolling = t.forceLongPolling),
      (this.autoDetectLongPolling = t.autoDetectLongPolling),
      (this.useFetchStreams = t.useFetchStreams),
      (this.longPollingOptions = t.longPollingOptions);
  }
  vo(t, e, n, r) {
    const i = ic();
    return new Promise((s, o) => {
      const a = new pn();
      a.setWithCredentials(!0),
        a.listenOnce(gn.COMPLETE, () => {
          try {
            switch (a.getLastErrorCode()) {
              case yn.NO_ERROR:
                const e = a.getResponseJson();
                Ln(uc, `XHR for RPC '${t}' ${i} received:`, JSON.stringify(e)),
                  s(e);
                break;
              case yn.TIMEOUT:
                Ln(uc, `RPC '${t}' ${i} timed out`),
                  o(new Un(Fn.DEADLINE_EXCEEDED, "Request time out"));
                break;
              case yn.HTTP_ERROR:
                const n = a.getStatus();
                if (
                  (Ln(
                    uc,
                    `RPC '${t}' ${i} failed with status:`,
                    n,
                    "response text:",
                    a.getResponseText(),
                  ),
                  n > 0)
                ) {
                  let t = a.getResponseJson();
                  Array.isArray(t) && (t = t[0]);
                  const e = null == t ? void 0 : t.error;
                  if (e && e.status && e.message) {
                    const t = (function (t) {
                      const e = t.toLowerCase().replace(/_/g, "-");
                      return Object.values(Fn).indexOf(e) >= 0 ? e : Fn.UNKNOWN;
                    })(e.status);
                    o(new Un(t, e.message));
                  } else
                    o(
                      new Un(
                        Fn.UNKNOWN,
                        "Server responded with status " + a.getStatus(),
                      ),
                    );
                } else o(new Un(Fn.UNAVAILABLE, "Connection failed."));
                break;
              default:
                On();
            }
          } finally {
            Ln(uc, `RPC '${t}' ${i} completed.`);
          }
        });
      const c = JSON.stringify(r);
      Ln(uc, `RPC '${t}' ${i} sending request:`, r),
        a.send(e, "POST", c, n, 15);
    });
  }
  Wo(t, e, n) {
    const r = ic(),
      i = [this.po, "/", "google.firestore.v1.Firestore", "/", t, "/channel"],
      s = En(),
      o = bn(),
      a = {
        httpSessionIdParam: "gsessionid",
        initMessageHeaders: {},
        messageUrlParams: {
          database: `projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`,
        },
        sendRawJson: !0,
        supportsCrossDomainXhr: !0,
        internalChannelParams: { forwardChannelRequestTimeoutMs: 6e5 },
        forceLongPolling: this.forceLongPolling,
        detectBufferingProxy: this.autoDetectLongPolling,
      },
      c = this.longPollingOptions.timeoutSeconds;
    void 0 !== c && (a.longPollingTimeout = Math.round(1e3 * c)),
      this.useFetchStreams && (a.useFetchStreams = !0),
      this.Do(a.initMessageHeaders, e, n),
      (a.encodeInitMessageHeaders = !0);
    const u = i.join("");
    Ln(uc, `Creating RPC '${t}' stream ${r}: ${u}`, a);
    const l = s.createWebChannel(u, a);
    let h = !1,
      d = !1;
    const f = new cc({
        Fo: (e) => {
          d
            ? Ln(uc, `Not sending because RPC '${t}' stream ${r} is closed:`, e)
            : (h ||
                (Ln(uc, `Opening RPC '${t}' stream ${r} transport.`),
                l.open(),
                (h = !0)),
              Ln(uc, `RPC '${t}' stream ${r} sending:`, e),
              l.send(e));
        },
        Mo: () => l.close(),
      }),
      p = (t, e, n) => {
        t.listen(e, (t) => {
          try {
            n(t);
          } catch (t) {
            setTimeout(() => {
              throw t;
            }, 0);
          }
        });
      };
    return (
      p(l, mn.EventType.OPEN, () => {
        d || (Ln(uc, `RPC '${t}' stream ${r} transport opened.`), f.Qo());
      }),
      p(l, mn.EventType.CLOSE, () => {
        d ||
          ((d = !0), Ln(uc, `RPC '${t}' stream ${r} transport closed`), f.Uo());
      }),
      p(l, mn.EventType.ERROR, (e) => {
        d ||
          ((d = !0),
          Mn(uc, `RPC '${t}' stream ${r} transport errored:`, e),
          f.Uo(new Un(Fn.UNAVAILABLE, "The operation could not be completed")));
      }),
      p(l, mn.EventType.MESSAGE, (e) => {
        var n;
        if (!d) {
          const i = e.data[0];
          Pn(!!i);
          const s = i,
            o =
              (null == s ? void 0 : s.error) ||
              (null === (n = s[0]) || void 0 === n ? void 0 : n.error);
          if (o) {
            Ln(uc, `RPC '${t}' stream ${r} received error:`, o);
            const e = o.status;
            let n = (function (t) {
                const e = yo[t];
                if (void 0 !== e) return wo(e);
              })(e),
              i = o.message;
            void 0 === n &&
              ((n = Fn.INTERNAL),
              (i =
                "Unknown error status: " + e + " with message " + o.message)),
              (d = !0),
              f.Uo(new Un(n, i)),
              l.close();
          } else Ln(uc, `RPC '${t}' stream ${r} received:`, i), f.Ko(i);
        }
      }),
      p(o, wn.STAT_EVENT, (e) => {
        e.stat === vn.PROXY
          ? Ln(uc, `RPC '${t}' stream ${r} detected buffering proxy`)
          : e.stat === vn.NOPROXY &&
            Ln(uc, `RPC '${t}' stream ${r} detected no buffering proxy`);
      }),
      setTimeout(() => {
        f.$o();
      }, 0),
      f
    );
  }
}
function hc() {
  return "undefined" != typeof document ? document : null;
}
function dc(t) {
  return new Vo(t, !0);
}
class fc {
  constructor(t, e, n = 1e3, r = 1.5, i = 6e4) {
    (this.Ti = t),
      (this.timerId = e),
      (this.Go = n),
      (this.zo = r),
      (this.jo = i),
      (this.Ho = 0),
      (this.Jo = null),
      (this.Yo = Date.now()),
      this.reset();
  }
  reset() {
    this.Ho = 0;
  }
  Zo() {
    this.Ho = this.jo;
  }
  Xo(t) {
    this.cancel();
    const e = Math.floor(this.Ho + this.e_()),
      n = Math.max(0, Date.now() - this.Yo),
      r = Math.max(0, e - n);
    r > 0 &&
      Ln(
        "ExponentialBackoff",
        `Backing off for ${r} ms (base delay: ${this.Ho} ms, delay with jitter: ${e} ms, last attempt: ${n} ms ago)`,
      ),
      (this.Jo = this.Ti.enqueueAfterDelay(
        this.timerId,
        r,
        () => ((this.Yo = Date.now()), t()),
      )),
      (this.Ho *= this.zo),
      this.Ho < this.Go && (this.Ho = this.Go),
      this.Ho > this.jo && (this.Ho = this.jo);
  }
  t_() {
    null !== this.Jo && (this.Jo.skipDelay(), (this.Jo = null));
  }
  cancel() {
    null !== this.Jo && (this.Jo.cancel(), (this.Jo = null));
  }
  e_() {
    return (Math.random() - 0.5) * this.Ho;
  }
}
const pc = "PersistentStream";
class mc {
  constructor(t, e, n, r, i, s, o, a) {
    (this.Ti = t),
      (this.n_ = n),
      (this.r_ = r),
      (this.connection = i),
      (this.authCredentialsProvider = s),
      (this.appCheckCredentialsProvider = o),
      (this.listener = a),
      (this.state = 0),
      (this.i_ = 0),
      (this.s_ = null),
      (this.o_ = null),
      (this.stream = null),
      (this.__ = 0),
      (this.a_ = new fc(t, e));
  }
  u_() {
    return 1 === this.state || 5 === this.state || this.c_();
  }
  c_() {
    return 2 === this.state || 3 === this.state;
  }
  start() {
    (this.__ = 0), 4 !== this.state ? this.auth() : this.l_();
  }
  async stop() {
    this.u_() && (await this.close(0));
  }
  h_() {
    (this.state = 0), this.a_.reset();
  }
  P_() {
    this.c_() &&
      null === this.s_ &&
      (this.s_ = this.Ti.enqueueAfterDelay(this.n_, 6e4, () => this.T_()));
  }
  I_(t) {
    this.E_(), this.stream.send(t);
  }
  async T_() {
    if (this.c_()) return this.close(0);
  }
  E_() {
    this.s_ && (this.s_.cancel(), (this.s_ = null));
  }
  d_() {
    this.o_ && (this.o_.cancel(), (this.o_ = null));
  }
  async close(t, e) {
    this.E_(),
      this.d_(),
      this.a_.cancel(),
      this.i_++,
      4 !== t
        ? this.a_.reset()
        : e && e.code === Fn.RESOURCE_EXHAUSTED
          ? (Rn(e.toString()),
            Rn(
              "Using maximum backoff delay to prevent overloading the backend.",
            ),
            this.a_.Zo())
          : e &&
            e.code === Fn.UNAUTHENTICATED &&
            3 !== this.state &&
            (this.authCredentialsProvider.invalidateToken(),
            this.appCheckCredentialsProvider.invalidateToken()),
      null !== this.stream &&
        (this.A_(), this.stream.close(), (this.stream = null)),
      (this.state = t),
      await this.listener.Lo(e);
  }
  A_() {}
  auth() {
    this.state = 1;
    const t = this.R_(this.i_),
      e = this.i_;
    Promise.all([
      this.authCredentialsProvider.getToken(),
      this.appCheckCredentialsProvider.getToken(),
    ]).then(
      ([t, n]) => {
        this.i_ === e && this.V_(t, n);
      },
      (e) => {
        t(() => {
          const t = new Un(
            Fn.UNKNOWN,
            "Fetching auth token failed: " + e.message,
          );
          return this.m_(t);
        });
      },
    );
  }
  V_(t, e) {
    const n = this.R_(this.i_);
    (this.stream = this.f_(t, e)),
      this.stream.xo(() => {
        n(() => this.listener.xo());
      }),
      this.stream.No(() => {
        n(
          () => (
            (this.state = 2),
            (this.o_ = this.Ti.enqueueAfterDelay(
              this.r_,
              1e4,
              () => (this.c_() && (this.state = 3), Promise.resolve()),
            )),
            this.listener.No()
          ),
        );
      }),
      this.stream.Lo((t) => {
        n(() => this.m_(t));
      }),
      this.stream.onMessage((t) => {
        n(() => (1 == ++this.__ ? this.g_(t) : this.onNext(t)));
      });
  }
  l_() {
    (this.state = 5),
      this.a_.Xo(async () => {
        (this.state = 0), this.start();
      });
  }
  m_(t) {
    return (
      Ln(pc, `close with error: ${t}`), (this.stream = null), this.close(4, t)
    );
  }
  R_(t) {
    return (e) => {
      this.Ti.enqueueAndForget(() =>
        this.i_ === t
          ? e()
          : (Ln(pc, "stream callback skipped by getCloseGuardedDispatcher."),
            Promise.resolve()),
      );
    };
  }
}
class gc extends mc {
  constructor(t, e, n, r, i, s) {
    super(
      t,
      "listen_stream_connection_backoff",
      "listen_stream_idle",
      "health_check_timeout",
      e,
      n,
      r,
      s,
    ),
      (this.serializer = i);
  }
  f_(t, e) {
    return this.connection.Wo("Listen", t, e);
  }
  g_(t) {
    return this.onNext(t);
  }
  onNext(t) {
    this.a_.reset();
    const e = (function (t, e) {
        let n;
        if ("targetChange" in e) {
          e.targetChange;
          const r = (function (t) {
              return "NO_CHANGE" === t
                ? 0
                : "ADD" === t
                  ? 1
                  : "REMOVE" === t
                    ? 2
                    : "CURRENT" === t
                      ? 3
                      : "RESET" === t
                        ? 4
                        : On();
            })(e.targetChange.targetChangeType || "NO_CHANGE"),
            i = e.targetChange.targetIds || [],
            s = (function (t, e) {
              return t.useProto3Json
                ? (Pn(void 0 === e || "string" == typeof e),
                  Xr.fromBase64String(e || ""))
                : (Pn(
                    void 0 === e || e instanceof Sn || e instanceof Uint8Array,
                  ),
                  Xr.fromUint8Array(e || new Uint8Array()));
            })(t, e.targetChange.resumeToken),
            o = e.targetChange.cause,
            a =
              o &&
              (function (t) {
                const e = void 0 === t.code ? Fn.UNKNOWN : wo(t.code);
                return new Un(e, t.message || "");
              })(o);
          n = new No(r, i, s, a || null);
        } else if ("documentChange" in e) {
          e.documentChange;
          const r = e.documentChange;
          r.document, r.document.name, r.document.updateTime;
          const i = $o(t, r.document.name),
            s = zo(r.document.updateTime),
            o = r.document.createTime ? zo(r.document.createTime) : or.min(),
            a = new Mi({ mapValue: { fields: r.document.fields } }),
            c = Oi.newFoundDocument(i, s, o, a),
            u = r.targetIds || [],
            l = r.removedTargetIds || [];
          n = new Co(u, l, c.key, c);
        } else if ("documentDelete" in e) {
          e.documentDelete;
          const r = e.documentDelete;
          r.document;
          const i = $o(t, r.document),
            s = r.readTime ? zo(r.readTime) : or.min(),
            o = Oi.newNoDocument(i, s),
            a = r.removedTargetIds || [];
          n = new Co([], a, o.key, o);
        } else if ("documentRemove" in e) {
          e.documentRemove;
          const r = e.documentRemove;
          r.document;
          const i = $o(t, r.document),
            s = r.removedTargetIds || [];
          n = new Co([], s, i, null);
        } else {
          if (!("filter" in e)) return On();
          {
            e.filter;
            const t = e.filter;
            t.targetId;
            const { count: r = 0, unchangedNames: i } = t,
              s = new go(r, i),
              o = t.targetId;
            n = new Ao(o, s);
          }
        }
        return n;
      })(this.serializer, t),
      n = (function (t) {
        if (!("targetChange" in t)) return or.min();
        const e = t.targetChange;
        return e.targetIds && e.targetIds.length
          ? or.min()
          : e.readTime
            ? zo(e.readTime)
            : or.min();
      })(t);
    return this.listener.p_(e, n);
  }
  y_(t) {
    const e = {};
    (e.database = Xo(this.serializer)),
      (e.addTarget = (function (t, e) {
        let n;
        const r = e.target;
        if (
          ((n = as(r) ? { documents: Qo(t, r) } : { query: Jo(t, r).ht }),
          (n.targetId = e.targetId),
          e.resumeToken.approximateByteSize() > 0)
        ) {
          n.resumeToken = Bo(t, e.resumeToken);
          const r = Fo(t, e.expectedCount);
          null !== r && (n.expectedCount = r);
        } else if (e.snapshotVersion.compareTo(or.min()) > 0) {
          n.readTime = Uo(t, e.snapshotVersion.toTimestamp());
          const r = Fo(t, e.expectedCount);
          null !== r && (n.expectedCount = r);
        }
        return n;
      })(this.serializer, t));
    const n = (function (t, e) {
      const n = (function (t) {
        switch (t) {
          case "TargetPurposeListen":
            return null;
          case "TargetPurposeExistenceFilterMismatch":
            return "existence-filter-mismatch";
          case "TargetPurposeExistenceFilterMismatchBloom":
            return "existence-filter-mismatch-bloom";
          case "TargetPurposeLimboResolution":
            return "limbo-document";
          default:
            return On();
        }
      })(e.purpose);
      return null == n ? null : { "goog-listen-tags": n };
    })(this.serializer, t);
    n && (e.labels = n), this.I_(e);
  }
  w_(t) {
    const e = {};
    (e.database = Xo(this.serializer)), (e.removeTarget = t), this.I_(e);
  }
}
class yc extends mc {
  constructor(t, e, n, r, i, s) {
    super(
      t,
      "write_stream_connection_backoff",
      "write_stream_idle",
      "health_check_timeout",
      e,
      n,
      r,
      s,
    ),
      (this.serializer = i);
  }
  get S_() {
    return this.__ > 0;
  }
  start() {
    (this.lastStreamToken = void 0), super.start();
  }
  A_() {
    this.S_ && this.b_([]);
  }
  f_(t, e) {
    return this.connection.Wo("Write", t, e);
  }
  g_(t) {
    return (
      Pn(!!t.streamToken),
      (this.lastStreamToken = t.streamToken),
      Pn(!t.writeResults || 0 === t.writeResults.length),
      this.listener.D_()
    );
  }
  onNext(t) {
    Pn(!!t.streamToken),
      (this.lastStreamToken = t.streamToken),
      this.a_.reset();
    const e = (function (t, e) {
        return t && t.length > 0
          ? (Pn(void 0 !== e),
            t.map((t) =>
              (function (t, e) {
                let n = t.updateTime ? zo(t.updateTime) : zo(e);
                return (
                  n.isEqual(or.min()) && (n = zo(e)),
                  new Ys(n, t.transformResults || [])
                );
              })(t, e),
            ))
          : [];
      })(t.writeResults, t.commitTime),
      n = zo(t.commitTime);
    return this.listener.v_(n, e);
  }
  C_() {
    const t = {};
    (t.database = Xo(this.serializer)), this.I_(t);
  }
  b_(t) {
    const e = {
      streamToken: this.lastStreamToken,
      writes: t.map((t) =>
        (function (t, e) {
          let n;
          if (e instanceof so) n = { update: Zo(t, e.key, e.value) };
          else if (e instanceof lo) n = { delete: Wo(t, e.key) };
          else if (e instanceof oo)
            n = { update: Zo(t, e.key, e.data), updateMask: ca(e.fieldMask) };
          else {
            if (!(e instanceof ho)) return On();
            n = { verify: Wo(t, e.key) };
          }
          return (
            e.fieldTransforms.length > 0 &&
              (n.updateTransforms = e.fieldTransforms.map((t) =>
                (function (t, e) {
                  const n = e.transform;
                  if (n instanceof zs)
                    return {
                      fieldPath: e.field.canonicalString(),
                      setToServerValue: "REQUEST_TIME",
                    };
                  if (n instanceof Gs)
                    return {
                      fieldPath: e.field.canonicalString(),
                      appendMissingElements: { values: n.elements },
                    };
                  if (n instanceof Hs)
                    return {
                      fieldPath: e.field.canonicalString(),
                      removeAllFromArray: { values: n.elements },
                    };
                  if (n instanceof $s)
                    return {
                      fieldPath: e.field.canonicalString(),
                      increment: n.Ie,
                    };
                  throw On();
                })(0, t),
              )),
            e.precondition.isNone ||
              (n.currentDocument = (function (t, e) {
                return void 0 !== e.updateTime
                  ? { updateTime: jo(t, e.updateTime) }
                  : void 0 !== e.exists
                    ? { exists: e.exists }
                    : On();
              })(t, e.precondition)),
            n
          );
        })(this.serializer, t),
      ),
    };
    this.I_(e);
  }
}
class vc {}
class wc extends vc {
  constructor(t, e, n, r) {
    super(),
      (this.authCredentials = t),
      (this.appCheckCredentials = e),
      (this.connection = n),
      (this.serializer = r),
      (this.F_ = !1);
  }
  M_() {
    if (this.F_)
      throw new Un(
        Fn.FAILED_PRECONDITION,
        "The client has already been terminated.",
      );
  }
  So(t, e, n, r) {
    return (
      this.M_(),
      Promise.all([
        this.authCredentials.getToken(),
        this.appCheckCredentials.getToken(),
      ])
        .then(([i, s]) => this.connection.So(t, qo(e, n), r, i, s))
        .catch((t) => {
          throw "FirebaseError" === t.name
            ? (t.code === Fn.UNAUTHENTICATED &&
                (this.authCredentials.invalidateToken(),
                this.appCheckCredentials.invalidateToken()),
              t)
            : new Un(Fn.UNKNOWN, t.toString());
        })
    );
  }
  Co(t, e, n, r, i) {
    return (
      this.M_(),
      Promise.all([
        this.authCredentials.getToken(),
        this.appCheckCredentials.getToken(),
      ])
        .then(([s, o]) => this.connection.Co(t, qo(e, n), r, s, o, i))
        .catch((t) => {
          throw "FirebaseError" === t.name
            ? (t.code === Fn.UNAUTHENTICATED &&
                (this.authCredentials.invalidateToken(),
                this.appCheckCredentials.invalidateToken()),
              t)
            : new Un(Fn.UNKNOWN, t.toString());
        })
    );
  }
  terminate() {
    (this.F_ = !0), this.connection.terminate();
  }
}
class bc {
  constructor(t, e) {
    (this.asyncQueue = t),
      (this.onlineStateHandler = e),
      (this.state = "Unknown"),
      (this.x_ = 0),
      (this.O_ = null),
      (this.N_ = !0);
  }
  B_() {
    0 === this.x_ &&
      (this.L_("Unknown"),
      (this.O_ = this.asyncQueue.enqueueAfterDelay(
        "online_state_timeout",
        1e4,
        () => (
          (this.O_ = null),
          this.k_("Backend didn't respond within 10 seconds."),
          this.L_("Offline"),
          Promise.resolve()
        ),
      )));
  }
  q_(t) {
    "Online" === this.state
      ? this.L_("Unknown")
      : (this.x_++,
        this.x_ >= 1 &&
          (this.Q_(),
          this.k_(
            `Connection failed 1 times. Most recent error: ${t.toString()}`,
          ),
          this.L_("Offline")));
  }
  set(t) {
    this.Q_(), (this.x_ = 0), "Online" === t && (this.N_ = !1), this.L_(t);
  }
  L_(t) {
    t !== this.state && ((this.state = t), this.onlineStateHandler(t));
  }
  k_(t) {
    const e = `Could not reach Cloud Firestore backend. ${t}\nThis typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;
    this.N_ ? (Rn(e), (this.N_ = !1)) : Ln("OnlineStateTracker", e);
  }
  Q_() {
    null !== this.O_ && (this.O_.cancel(), (this.O_ = null));
  }
}
const Ec = "RemoteStore";
class Ic {
  constructor(t, e, n, r, i) {
    (this.localStore = t),
      (this.datastore = e),
      (this.asyncQueue = n),
      (this.remoteSyncer = {}),
      (this.U_ = []),
      (this.K_ = new Map()),
      (this.W_ = new Set()),
      (this.G_ = []),
      (this.z_ = i),
      this.z_.To((t) => {
        n.enqueueAndForget(async () => {
          Lc(this) &&
            (Ln(Ec, "Restarting streams for network reachability change."),
            await (async function (t) {
              const e = Vn(t);
              e.W_.add(4),
                await Sc(e),
                e.j_.set("Unknown"),
                e.W_.delete(4),
                await Tc(e);
            })(this));
        });
      }),
      (this.j_ = new bc(n, r));
  }
}
async function Tc(t) {
  if (Lc(t)) for (const e of t.G_) await e(!0);
}
async function Sc(t) {
  for (const e of t.G_) await e(!1);
}
function _c(t, e) {
  const n = Vn(t);
  n.K_.has(e.targetId) ||
    (n.K_.set(e.targetId, e), Dc(n) ? Nc(n) : Xc(n).c_() && Cc(n, e));
}
function kc(t, e) {
  const n = Vn(t),
    r = Xc(n);
  n.K_.delete(e),
    r.c_() && Ac(n, e),
    0 === n.K_.size && (r.c_() ? r.P_() : Lc(n) && n.j_.set("Unknown"));
}
function Cc(t, e) {
  if (
    (t.H_.Ne(e.targetId),
    e.resumeToken.approximateByteSize() > 0 ||
      e.snapshotVersion.compareTo(or.min()) > 0)
  ) {
    const n = t.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;
    e = e.withExpectedCount(n);
  }
  Xc(t).y_(e);
}
function Ac(t, e) {
  t.H_.Ne(e), Xc(t).w_(e);
}
function Nc(t) {
  (t.H_ = new Lo({
    getRemoteKeysForTarget: (e) => t.remoteSyncer.getRemoteKeysForTarget(e),
    lt: (e) => t.K_.get(e) || null,
    it: () => t.datastore.serializer.databaseId,
  })),
    Xc(t).start(),
    t.j_.B_();
}
function Dc(t) {
  return Lc(t) && !Xc(t).u_() && t.K_.size > 0;
}
function Lc(t) {
  return 0 === Vn(t).W_.size;
}
function Rc(t) {
  t.H_ = void 0;
}
async function Mc(t) {
  t.j_.set("Online");
}
async function xc(t) {
  t.K_.forEach((e, n) => {
    Cc(t, e);
  });
}
async function Oc(t, e) {
  Rc(t), Dc(t) ? (t.j_.q_(e), Nc(t)) : t.j_.set("Unknown");
}
async function Pc(t, e, n) {
  if ((t.j_.set("Online"), e instanceof No && 2 === e.state && e.cause))
    try {
      await (async function (t, e) {
        const n = e.cause;
        for (const r of e.targetIds)
          t.K_.has(r) &&
            (await t.remoteSyncer.rejectListen(r, n),
            t.K_.delete(r),
            t.H_.removeTarget(r));
      })(t, e);
    } catch (n) {
      Ln(Ec, "Failed to remove targets %s: %s ", e.targetIds.join(","), n),
        await Vc(t, n);
    }
  else if (
    (e instanceof Co ? t.H_.We(e) : e instanceof Ao ? t.H_.Ze(e) : t.H_.je(e),
    !n.isEqual(or.min()))
  )
    try {
      const e = await Ka(t.localStore);
      n.compareTo(e) >= 0 &&
        (await (function (t, e) {
          const n = t.H_.ot(e);
          return (
            n.targetChanges.forEach((n, r) => {
              if (n.resumeToken.approximateByteSize() > 0) {
                const i = t.K_.get(r);
                i && t.K_.set(r, i.withResumeToken(n.resumeToken, e));
              }
            }),
            n.targetMismatches.forEach((e, n) => {
              const r = t.K_.get(e);
              if (!r) return;
              t.K_.set(
                e,
                r.withResumeToken(Xr.EMPTY_BYTE_STRING, r.snapshotVersion),
              ),
                Ac(t, e);
              const i = new la(r.target, e, n, r.sequenceNumber);
              Cc(t, i);
            }),
            t.remoteSyncer.applyRemoteEvent(n)
          );
        })(t, n));
    } catch (e) {
      Ln(Ec, "Failed to raise snapshot:", e), await Vc(t, e);
    }
}
async function Vc(t, e, n) {
  if (!br(e)) throw e;
  t.W_.add(1),
    await Sc(t),
    t.j_.set("Offline"),
    n || (n = () => Ka(t.localStore)),
    t.asyncQueue.enqueueRetryable(async () => {
      Ln(Ec, "Retrying IndexedDB access"),
        await n(),
        t.W_.delete(1),
        await Tc(t);
    });
}
function Fc(t, e) {
  return e().catch((n) => Vc(t, n, e));
}
async function Uc(t) {
  const e = Vn(t),
    n = Yc(e);
  let r = e.U_.length > 0 ? e.U_[e.U_.length - 1].batchId : Ir;
  for (; Bc(e); )
    try {
      const t = await Xa(e.localStore, r);
      if (null === t) {
        0 === e.U_.length && n.P_();
        break;
      }
      (r = t.batchId), jc(e, t);
    } catch (t) {
      await Vc(e, t);
    }
  zc(e) && Gc(e);
}
function Bc(t) {
  return Lc(t) && t.U_.length < 10;
}
function jc(t, e) {
  t.U_.push(e);
  const n = Yc(t);
  n.c_() && n.S_ && n.b_(e.mutations);
}
function zc(t) {
  return Lc(t) && !Yc(t).u_() && t.U_.length > 0;
}
function Gc(t) {
  Yc(t).start();
}
async function qc(t) {
  Yc(t).C_();
}
async function Hc(t) {
  const e = Yc(t);
  for (const n of t.U_) e.b_(n.mutations);
}
async function Wc(t, e, n) {
  const r = t.U_.shift(),
    i = po.from(r, e, n);
  await Fc(t, () => t.remoteSyncer.applySuccessfulWrite(i)), await Uc(t);
}
async function $c(t, e) {
  e &&
    Yc(t).S_ &&
    (await (async function (t, e) {
      if (
        (function (t) {
          return (
            (function (t) {
              switch (t) {
                case Fn.OK:
                  return On();
                case Fn.CANCELLED:
                case Fn.UNKNOWN:
                case Fn.DEADLINE_EXCEEDED:
                case Fn.RESOURCE_EXHAUSTED:
                case Fn.INTERNAL:
                case Fn.UNAVAILABLE:
                case Fn.UNAUTHENTICATED:
                  return !1;
                case Fn.INVALID_ARGUMENT:
                case Fn.NOT_FOUND:
                case Fn.ALREADY_EXISTS:
                case Fn.PERMISSION_DENIED:
                case Fn.FAILED_PRECONDITION:
                case Fn.ABORTED:
                case Fn.OUT_OF_RANGE:
                case Fn.UNIMPLEMENTED:
                case Fn.DATA_LOSS:
                  return !0;
                default:
                  return On();
              }
            })(t) && t !== Fn.ABORTED
          );
        })(e.code)
      ) {
        const n = t.U_.shift();
        Yc(t).h_(),
          await Fc(t, () => t.remoteSyncer.rejectFailedWrite(n.batchId, e)),
          await Uc(t);
      }
    })(t, e)),
    zc(t) && Gc(t);
}
async function Kc(t, e) {
  const n = Vn(t);
  n.asyncQueue.verifyOperationInProgress(),
    Ln(Ec, "RemoteStore received new credentials");
  const r = Lc(n);
  n.W_.add(3),
    await Sc(n),
    r && n.j_.set("Unknown"),
    await n.remoteSyncer.handleCredentialChange(e),
    n.W_.delete(3),
    await Tc(n);
}
function Xc(t) {
  return (
    t.J_ ||
      ((t.J_ = (function (t, e, n) {
        const r = Vn(t);
        return (
          r.M_(),
          new gc(
            e,
            r.connection,
            r.authCredentials,
            r.appCheckCredentials,
            r.serializer,
            n,
          )
        );
      })(t.datastore, t.asyncQueue, {
        xo: Mc.bind(null, t),
        No: xc.bind(null, t),
        Lo: Oc.bind(null, t),
        p_: Pc.bind(null, t),
      })),
      t.G_.push(async (e) => {
        e
          ? (t.J_.h_(), Dc(t) ? Nc(t) : t.j_.set("Unknown"))
          : (await t.J_.stop(), Rc(t));
      })),
    t.J_
  );
}
function Yc(t) {
  return (
    t.Y_ ||
      ((t.Y_ = (function (t, e, n) {
        const r = Vn(t);
        return (
          r.M_(),
          new yc(
            e,
            r.connection,
            r.authCredentials,
            r.appCheckCredentials,
            r.serializer,
            n,
          )
        );
      })(t.datastore, t.asyncQueue, {
        xo: () => Promise.resolve(),
        No: qc.bind(null, t),
        Lo: $c.bind(null, t),
        D_: Hc.bind(null, t),
        v_: Wc.bind(null, t),
      })),
      t.G_.push(async (e) => {
        e
          ? (t.Y_.h_(), await Uc(t))
          : (await t.Y_.stop(),
            t.U_.length > 0 &&
              (Ln(
                Ec,
                `Stopping write stream with ${t.U_.length} pending writes`,
              ),
              (t.U_ = [])));
      })),
    t.Y_
  );
}
class Zc {
  constructor(t, e, n, r, i) {
    (this.asyncQueue = t),
      (this.timerId = e),
      (this.targetTimeMs = n),
      (this.op = r),
      (this.removalCallback = i),
      (this.deferred = new Bn()),
      (this.then = this.deferred.promise.then.bind(this.deferred.promise)),
      this.deferred.promise.catch((t) => {});
  }
  get promise() {
    return this.deferred.promise;
  }
  static createAndSchedule(t, e, n, r, i) {
    const s = Date.now() + n,
      o = new Zc(t, e, s, r, i);
    return o.start(n), o;
  }
  start(t) {
    this.timerHandle = setTimeout(() => this.handleDelayElapsed(), t);
  }
  skipDelay() {
    return this.handleDelayElapsed();
  }
  cancel(t) {
    null !== this.timerHandle &&
      (this.clearTimeout(),
      this.deferred.reject(
        new Un(Fn.CANCELLED, "Operation cancelled" + (t ? ": " + t : "")),
      ));
  }
  handleDelayElapsed() {
    this.asyncQueue.enqueueAndForget(() =>
      null !== this.timerHandle
        ? (this.clearTimeout(), this.op().then((t) => this.deferred.resolve(t)))
        : Promise.resolve(),
    );
  }
  clearTimeout() {
    null !== this.timerHandle &&
      (this.removalCallback(this),
      clearTimeout(this.timerHandle),
      (this.timerHandle = null));
  }
}
function Qc(t, e) {
  if ((Rn("AsyncQueue", `${e}: ${t}`), br(t)))
    return new Un(Fn.UNAVAILABLE, `${e}: ${t}`);
  throw t;
}
class Jc {
  static emptySet(t) {
    return new Jc(t.comparator);
  }
  constructor(t) {
    (this.comparator = t
      ? (e, n) => t(e, n) || dr.comparator(e.key, n.key)
      : (t, e) => dr.comparator(t.key, e.key)),
      (this.keyedMap = ks()),
      (this.sortedSet = new zr(this.comparator));
  }
  has(t) {
    return null != this.keyedMap.get(t);
  }
  get(t) {
    return this.keyedMap.get(t);
  }
  first() {
    return this.sortedSet.minKey();
  }
  last() {
    return this.sortedSet.maxKey();
  }
  isEmpty() {
    return this.sortedSet.isEmpty();
  }
  indexOf(t) {
    const e = this.keyedMap.get(t);
    return e ? this.sortedSet.indexOf(e) : -1;
  }
  get size() {
    return this.sortedSet.size;
  }
  forEach(t) {
    this.sortedSet.inorderTraversal((e, n) => (t(e), !1));
  }
  add(t) {
    const e = this.delete(t.key);
    return e.copy(e.keyedMap.insert(t.key, t), e.sortedSet.insert(t, null));
  }
  delete(t) {
    const e = this.get(t);
    return e
      ? this.copy(this.keyedMap.remove(t), this.sortedSet.remove(e))
      : this;
  }
  isEqual(t) {
    if (!(t instanceof Jc)) return !1;
    if (this.size !== t.size) return !1;
    const e = this.sortedSet.getIterator(),
      n = t.sortedSet.getIterator();
    for (; e.hasNext(); ) {
      const t = e.getNext().key,
        r = n.getNext().key;
      if (!t.isEqual(r)) return !1;
    }
    return !0;
  }
  toString() {
    const t = [];
    return (
      this.forEach((e) => {
        t.push(e.toString());
      }),
      0 === t.length
        ? "DocumentSet ()"
        : "DocumentSet (\n  " + t.join("  \n") + "\n)"
    );
  }
  copy(t, e) {
    const n = new Jc();
    return (
      (n.comparator = this.comparator), (n.keyedMap = t), (n.sortedSet = e), n
    );
  }
}
class tu {
  constructor() {
    this.Z_ = new zr(dr.comparator);
  }
  track(t) {
    const e = t.doc.key,
      n = this.Z_.get(e);
    n
      ? 0 !== t.type && 3 === n.type
        ? (this.Z_ = this.Z_.insert(e, t))
        : 3 === t.type && 1 !== n.type
          ? (this.Z_ = this.Z_.insert(e, { type: n.type, doc: t.doc }))
          : 2 === t.type && 2 === n.type
            ? (this.Z_ = this.Z_.insert(e, { type: 2, doc: t.doc }))
            : 2 === t.type && 0 === n.type
              ? (this.Z_ = this.Z_.insert(e, { type: 0, doc: t.doc }))
              : 1 === t.type && 0 === n.type
                ? (this.Z_ = this.Z_.remove(e))
                : 1 === t.type && 2 === n.type
                  ? (this.Z_ = this.Z_.insert(e, { type: 1, doc: n.doc }))
                  : 0 === t.type && 1 === n.type
                    ? (this.Z_ = this.Z_.insert(e, { type: 2, doc: t.doc }))
                    : On()
      : (this.Z_ = this.Z_.insert(e, t));
  }
  X_() {
    const t = [];
    return (
      this.Z_.inorderTraversal((e, n) => {
        t.push(n);
      }),
      t
    );
  }
}
class eu {
  constructor(t, e, n, r, i, s, o, a, c) {
    (this.query = t),
      (this.docs = e),
      (this.oldDocs = n),
      (this.docChanges = r),
      (this.mutatedKeys = i),
      (this.fromCache = s),
      (this.syncStateChanged = o),
      (this.excludesMetadataChanges = a),
      (this.hasCachedResults = c);
  }
  static fromInitialDocuments(t, e, n, r, i) {
    const s = [];
    return (
      e.forEach((t) => {
        s.push({ type: 0, doc: t });
      }),
      new eu(t, e, Jc.emptySet(e), s, n, r, !0, !1, i)
    );
  }
  get hasPendingWrites() {
    return !this.mutatedKeys.isEmpty();
  }
  isEqual(t) {
    if (
      !(
        this.fromCache === t.fromCache &&
        this.hasCachedResults === t.hasCachedResults &&
        this.syncStateChanged === t.syncStateChanged &&
        this.mutatedKeys.isEqual(t.mutatedKeys) &&
        gs(this.query, t.query) &&
        this.docs.isEqual(t.docs) &&
        this.oldDocs.isEqual(t.oldDocs)
      )
    )
      return !1;
    const e = this.docChanges,
      n = t.docChanges;
    if (e.length !== n.length) return !1;
    for (let t = 0; t < e.length; t++)
      if (e[t].type !== n[t].type || !e[t].doc.isEqual(n[t].doc)) return !1;
    return !0;
  }
}
class nu {
  constructor() {
    (this.ea = void 0), (this.ta = []);
  }
  na() {
    return this.ta.some((t) => t.ra());
  }
}
class ru {
  constructor() {
    (this.queries = iu()),
      (this.onlineState = "Unknown"),
      (this.ia = new Set());
  }
  terminate() {
    !(function (t, e) {
      const n = Vn(t),
        r = n.queries;
      (n.queries = iu()),
        r.forEach((t, n) => {
          for (const t of n.ta) t.onError(e);
        });
    })(this, new Un(Fn.ABORTED, "Firestore shutting down"));
  }
}
function iu() {
  return new Is((t) => ys(t), gs);
}
function su(t, e) {
  const n = Vn(t);
  let r = !1;
  for (const t of e) {
    const e = t.query,
      i = n.queries.get(e);
    if (i) {
      for (const e of i.ta) e.oa(t) && (r = !0);
      i.ea = t;
    }
  }
  r && au(n);
}
function ou(t, e, n) {
  const r = Vn(t),
    i = r.queries.get(e);
  if (i) for (const t of i.ta) t.onError(n);
  r.queries.delete(e);
}
function au(t) {
  t.ia.forEach((t) => {
    t.next();
  });
}
var cu, uu;
((uu = cu || (cu = {}))._a = "default"), (uu.Cache = "cache");
class lu {
  constructor(t, e, n) {
    (this.query = t),
      (this.aa = e),
      (this.ua = !1),
      (this.ca = null),
      (this.onlineState = "Unknown"),
      (this.options = n || {});
  }
  oa(t) {
    if (!this.options.includeMetadataChanges) {
      const e = [];
      for (const n of t.docChanges) 3 !== n.type && e.push(n);
      t = new eu(
        t.query,
        t.docs,
        t.oldDocs,
        e,
        t.mutatedKeys,
        t.fromCache,
        t.syncStateChanged,
        !0,
        t.hasCachedResults,
      );
    }
    let e = !1;
    return (
      this.ua
        ? this.la(t) && (this.aa.next(t), (e = !0))
        : this.ha(t, this.onlineState) && (this.Pa(t), (e = !0)),
      (this.ca = t),
      e
    );
  }
  onError(t) {
    this.aa.error(t);
  }
  sa(t) {
    this.onlineState = t;
    let e = !1;
    return (
      this.ca &&
        !this.ua &&
        this.ha(this.ca, t) &&
        (this.Pa(this.ca), (e = !0)),
      e
    );
  }
  ha(t, e) {
    if (!t.fromCache) return !0;
    if (!this.ra()) return !0;
    const n = "Offline" !== e;
    return (
      (!this.options.Ta || !n) &&
      (!t.docs.isEmpty() || t.hasCachedResults || "Offline" === e)
    );
  }
  la(t) {
    if (t.docChanges.length > 0) return !0;
    const e = this.ca && this.ca.hasPendingWrites !== t.hasPendingWrites;
    return (
      !(!t.syncStateChanged && !e) && !0 === this.options.includeMetadataChanges
    );
  }
  Pa(t) {
    (t = eu.fromInitialDocuments(
      t.query,
      t.docs,
      t.mutatedKeys,
      t.fromCache,
      t.hasCachedResults,
    )),
      (this.ua = !0),
      this.aa.next(t);
  }
  ra() {
    return this.options.source !== cu.Cache;
  }
}
class hu {
  constructor(t) {
    this.key = t;
  }
}
class du {
  constructor(t) {
    this.key = t;
  }
}
class fu {
  constructor(t, e) {
    (this.query = t),
      (this.fa = e),
      (this.ga = null),
      (this.hasCachedResults = !1),
      (this.current = !1),
      (this.pa = Ms()),
      (this.mutatedKeys = Ms()),
      (this.ya = bs(t)),
      (this.wa = new Jc(this.ya));
  }
  get Sa() {
    return this.fa;
  }
  ba(t, e) {
    const n = e ? e.Da : new tu(),
      r = e ? e.wa : this.wa;
    let i = e ? e.mutatedKeys : this.mutatedKeys,
      s = r,
      o = !1;
    const a =
        "F" === this.query.limitType && r.size === this.query.limit
          ? r.last()
          : null,
      c =
        "L" === this.query.limitType && r.size === this.query.limit
          ? r.first()
          : null;
    if (
      (t.inorderTraversal((t, e) => {
        const u = r.get(t),
          l = ws(this.query, e) ? e : null,
          h = !!u && this.mutatedKeys.has(u.key),
          d =
            !!l &&
            (l.hasLocalMutations ||
              (this.mutatedKeys.has(l.key) && l.hasCommittedMutations));
        let f = !1;
        u && l
          ? u.data.isEqual(l.data)
            ? h !== d && (n.track({ type: 3, doc: l }), (f = !0))
            : this.va(u, l) ||
              (n.track({ type: 2, doc: l }),
              (f = !0),
              ((a && this.ya(l, a) > 0) || (c && this.ya(l, c) < 0)) &&
                (o = !0))
          : !u && l
            ? (n.track({ type: 0, doc: l }), (f = !0))
            : u &&
              !l &&
              (n.track({ type: 1, doc: u }), (f = !0), (a || c) && (o = !0)),
          f &&
            (l
              ? ((s = s.add(l)), (i = d ? i.add(t) : i.delete(t)))
              : ((s = s.delete(t)), (i = i.delete(t))));
      }),
      null !== this.query.limit)
    )
      for (; s.size > this.query.limit; ) {
        const t = "F" === this.query.limitType ? s.last() : s.first();
        (s = s.delete(t.key)),
          (i = i.delete(t.key)),
          n.track({ type: 1, doc: t });
      }
    return { wa: s, Da: n, ls: o, mutatedKeys: i };
  }
  va(t, e) {
    return (
      t.hasLocalMutations && e.hasCommittedMutations && !e.hasLocalMutations
    );
  }
  applyChanges(t, e, n, r) {
    const i = this.wa;
    (this.wa = t.wa), (this.mutatedKeys = t.mutatedKeys);
    const s = t.Da.X_();
    s.sort(
      (t, e) =>
        (function (t, e) {
          const n = (t) => {
            switch (t) {
              case 0:
                return 1;
              case 2:
              case 3:
                return 2;
              case 1:
                return 0;
              default:
                return On();
            }
          };
          return n(t) - n(e);
        })(t.type, e.type) || this.ya(t.doc, e.doc),
    ),
      this.Ca(n),
      (r = null != r && r);
    const o = e && !r ? this.Fa() : [],
      a = 0 === this.pa.size && this.current && !r ? 1 : 0,
      c = a !== this.ga;
    return (
      (this.ga = a),
      0 !== s.length || c
        ? {
            snapshot: new eu(
              this.query,
              t.wa,
              i,
              s,
              t.mutatedKeys,
              0 === a,
              c,
              !1,
              !!n && n.resumeToken.approximateByteSize() > 0,
            ),
            Ma: o,
          }
        : { Ma: o }
    );
  }
  sa(t) {
    return this.current && "Offline" === t
      ? ((this.current = !1),
        this.applyChanges(
          { wa: this.wa, Da: new tu(), mutatedKeys: this.mutatedKeys, ls: !1 },
          !1,
        ))
      : { Ma: [] };
  }
  xa(t) {
    return (
      !this.fa.has(t) && !!this.wa.has(t) && !this.wa.get(t).hasLocalMutations
    );
  }
  Ca(t) {
    t &&
      (t.addedDocuments.forEach((t) => (this.fa = this.fa.add(t))),
      t.modifiedDocuments.forEach((t) => {}),
      t.removedDocuments.forEach((t) => (this.fa = this.fa.delete(t))),
      (this.current = t.current));
  }
  Fa() {
    if (!this.current) return [];
    const t = this.pa;
    (this.pa = Ms()),
      this.wa.forEach((t) => {
        this.xa(t.key) && (this.pa = this.pa.add(t.key));
      });
    const e = [];
    return (
      t.forEach((t) => {
        this.pa.has(t) || e.push(new du(t));
      }),
      this.pa.forEach((n) => {
        t.has(n) || e.push(new hu(n));
      }),
      e
    );
  }
  Oa(t) {
    (this.fa = t.gs), (this.pa = Ms());
    const e = this.ba(t.documents);
    return this.applyChanges(e, !0);
  }
  Na() {
    return eu.fromInitialDocuments(
      this.query,
      this.wa,
      this.mutatedKeys,
      0 === this.ga,
      this.hasCachedResults,
    );
  }
}
const pu = "SyncEngine";
class mu {
  constructor(t, e, n) {
    (this.query = t), (this.targetId = e), (this.view = n);
  }
}
class gu {
  constructor(t) {
    (this.key = t), (this.Ba = !1);
  }
}
class yu {
  constructor(t, e, n, r, i, s) {
    (this.localStore = t),
      (this.remoteStore = e),
      (this.eventManager = n),
      (this.sharedClientState = r),
      (this.currentUser = i),
      (this.maxConcurrentLimboResolutions = s),
      (this.La = {}),
      (this.ka = new Is((t) => ys(t), gs)),
      (this.qa = new Map()),
      (this.Qa = new Set()),
      (this.$a = new zr(dr.comparator)),
      (this.Ua = new Map()),
      (this.Ka = new La()),
      (this.Wa = {}),
      (this.Ga = new Map()),
      (this.za = wa.Kn()),
      (this.onlineState = "Unknown"),
      (this.ja = void 0);
  }
  get isPrimaryClient() {
    return !0 === this.ja;
  }
}
async function vu(t, e, n = !0) {
  const r = Fu(t);
  let i;
  const s = r.ka.get(e);
  return (
    s
      ? (r.sharedClientState.addLocalQueryTarget(s.targetId), (i = s.view.Na()))
      : (i = await bu(r, e, n, !0)),
    i
  );
}
async function wu(t, e) {
  const n = Fu(t);
  await bu(n, e, !0, !1);
}
async function bu(t, e, n, r) {
  const i = await (function (t, e) {
      const n = Vn(t);
      return n.persistence
        .runTransaction("Allocate target", "readwrite", (t) => {
          let r;
          return n.Hr.getTargetData(t, e).next((i) =>
            i
              ? ((r = i), wr.resolve(r))
              : n.Hr.allocateTargetId(t).next(
                  (i) => (
                    (r = new la(
                      e,
                      i,
                      "TargetPurposeListen",
                      t.currentSequenceNumber,
                    )),
                    n.Hr.addTargetData(t, r).next(() => r)
                  ),
                ),
          );
        })
        .then((t) => {
          const r = n.Ts.get(t.targetId);
          return (
            (null === r ||
              t.snapshotVersion.compareTo(r.snapshotVersion) > 0) &&
              ((n.Ts = n.Ts.insert(t.targetId, t)), n.Is.set(e, t.targetId)),
            t
          );
        });
    })(t.localStore, fs(e)),
    s = i.targetId,
    o = t.sharedClientState.addLocalQueryTarget(s, n);
  let a;
  return (
    r &&
      (a = await (async function (t, e, n, r, i) {
        t.Ha = (e, n, r) =>
          (async function (t, e, n, r) {
            let i = e.view.ba(n);
            i.ls &&
              (i = await Za(t.localStore, e.query, !1).then(
                ({ documents: t }) => e.view.ba(t, i),
              ));
            const s = r && r.targetChanges.get(e.targetId),
              o = r && null != r.targetMismatches.get(e.targetId),
              a = e.view.applyChanges(i, t.isPrimaryClient, s, o);
            return Ru(t, e.targetId, a.Ma), a.snapshot;
          })(t, e, n, r);
        const s = await Za(t.localStore, e, !0),
          o = new fu(e, s.gs),
          a = o.ba(s.documents),
          c = ko.createSynthesizedTargetChangeForCurrentChange(
            n,
            r && "Offline" !== t.onlineState,
            i,
          ),
          u = o.applyChanges(a, t.isPrimaryClient, c);
        Ru(t, n, u.Ma);
        const l = new mu(e, n, o);
        return (
          t.ka.set(e, l),
          t.qa.has(n) ? t.qa.get(n).push(e) : t.qa.set(n, [e]),
          u.snapshot
        );
      })(t, e, s, "current" === o, i.resumeToken)),
    t.isPrimaryClient && n && _c(t.remoteStore, i),
    a
  );
}
async function Eu(t, e, n) {
  const r = Vn(t),
    i = r.ka.get(e),
    s = r.qa.get(i.targetId);
  if (s.length > 1)
    return (
      r.qa.set(
        i.targetId,
        s.filter((t) => !gs(t, e)),
      ),
      void r.ka.delete(e)
    );
  r.isPrimaryClient
    ? (r.sharedClientState.removeLocalQueryTarget(i.targetId),
      r.sharedClientState.isActiveQueryTarget(i.targetId) ||
        (await Ya(r.localStore, i.targetId, !1)
          .then(() => {
            r.sharedClientState.clearQueryState(i.targetId),
              n && kc(r.remoteStore, i.targetId),
              Du(r, i.targetId);
          })
          .catch(vr)))
    : (Du(r, i.targetId), await Ya(r.localStore, i.targetId, !0));
}
async function Iu(t, e) {
  const n = Vn(t),
    r = n.ka.get(e),
    i = n.qa.get(r.targetId);
  n.isPrimaryClient &&
    1 === i.length &&
    (n.sharedClientState.removeLocalQueryTarget(r.targetId),
    kc(n.remoteStore, r.targetId));
}
async function Tu(t, e) {
  const n = Vn(t);
  try {
    const t = await (function (t, e) {
      const n = Vn(t),
        r = e.snapshotVersion;
      let i = n.Ts;
      return n.persistence
        .runTransaction("Apply remote event", "readwrite-primary", (t) => {
          const s = n.ds.newChangeBuffer({ trackRemovals: !0 });
          i = n.Ts;
          const o = [];
          e.targetChanges.forEach((s, a) => {
            const c = i.get(a);
            if (!c) return;
            o.push(
              n.Hr.removeMatchingKeys(t, s.removedDocuments, a).next(() =>
                n.Hr.addMatchingKeys(t, s.addedDocuments, a),
              ),
            );
            let u = c.withSequenceNumber(t.currentSequenceNumber);
            null !== e.targetMismatches.get(a)
              ? (u = u
                  .withResumeToken(Xr.EMPTY_BYTE_STRING, or.min())
                  .withLastLimboFreeSnapshotVersion(or.min()))
              : s.resumeToken.approximateByteSize() > 0 &&
                (u = u.withResumeToken(s.resumeToken, r)),
              (i = i.insert(a, u)),
              (function (t, e, n) {
                return (
                  0 === t.resumeToken.approximateByteSize() ||
                  e.snapshotVersion.toMicroseconds() -
                    t.snapshotVersion.toMicroseconds() >=
                    Ha ||
                  n.addedDocuments.size +
                    n.modifiedDocuments.size +
                    n.removedDocuments.size >
                    0
                );
              })(c, u, s) && o.push(n.Hr.updateTargetData(t, u));
          });
          let a = Ss(),
            c = Ms();
          if (
            (e.documentUpdates.forEach((r) => {
              e.resolvedLimboDocuments.has(r) &&
                o.push(
                  n.persistence.referenceDelegate.updateLimboDocument(t, r),
                );
            }),
            o.push(
              (function (t, e, n) {
                let r = Ms(),
                  i = Ms();
                return (
                  n.forEach((t) => (r = r.add(t))),
                  e.getEntries(t, r).next((t) => {
                    let r = Ss();
                    return (
                      n.forEach((n, s) => {
                        const o = t.get(n);
                        s.isFoundDocument() !== o.isFoundDocument() &&
                          (i = i.add(n)),
                          s.isNoDocument() && s.version.isEqual(or.min())
                            ? (e.removeEntry(n, s.readTime),
                              (r = r.insert(n, s)))
                            : !o.isValidDocument() ||
                                s.version.compareTo(o.version) > 0 ||
                                (0 === s.version.compareTo(o.version) &&
                                  o.hasPendingWrites)
                              ? (e.addEntry(s), (r = r.insert(n, s)))
                              : Ln(
                                  qa,
                                  "Ignoring outdated watch update for ",
                                  n,
                                  ". Current version:",
                                  o.version,
                                  " Watch version:",
                                  s.version,
                                );
                      }),
                      { Vs: r, fs: i }
                    );
                  })
                );
              })(t, s, e.documentUpdates).next((t) => {
                (a = t.Vs), (c = t.fs);
              }),
            ),
            !r.isEqual(or.min()))
          ) {
            const e = n.Hr.getLastRemoteSnapshotVersion(t).next((e) =>
              n.Hr.setTargetsMetadata(t, t.currentSequenceNumber, r),
            );
            o.push(e);
          }
          return wr
            .waitFor(o)
            .next(() => s.apply(t))
            .next(() => n.localDocuments.getLocalViewOfDocuments(t, a, c))
            .next(() => a);
        })
        .then((t) => ((n.Ts = i), t));
    })(n.localStore, e);
    e.targetChanges.forEach((t, e) => {
      const r = n.Ua.get(e);
      r &&
        (Pn(
          t.addedDocuments.size +
            t.modifiedDocuments.size +
            t.removedDocuments.size <=
            1,
        ),
        t.addedDocuments.size > 0
          ? (r.Ba = !0)
          : t.modifiedDocuments.size > 0
            ? Pn(r.Ba)
            : t.removedDocuments.size > 0 && (Pn(r.Ba), (r.Ba = !1)));
    }),
      await Ou(n, t, e);
  } catch (t) {
    await vr(t);
  }
}
function Su(t, e, n) {
  const r = Vn(t);
  if ((r.isPrimaryClient && 0 === n) || (!r.isPrimaryClient && 1 === n)) {
    const t = [];
    r.ka.forEach((n, r) => {
      const i = r.view.sa(e);
      i.snapshot && t.push(i.snapshot);
    }),
      (function (t, e) {
        const n = Vn(t);
        n.onlineState = e;
        let r = !1;
        n.queries.forEach((t, n) => {
          for (const t of n.ta) t.sa(e) && (r = !0);
        }),
          r && au(n);
      })(r.eventManager, e),
      t.length && r.La.p_(t),
      (r.onlineState = e),
      r.isPrimaryClient && r.sharedClientState.setOnlineState(e);
  }
}
async function _u(t, e, n) {
  const r = Vn(t);
  r.sharedClientState.updateQueryState(e, "rejected", n);
  const i = r.Ua.get(e),
    s = i && i.key;
  if (s) {
    let t = new zr(dr.comparator);
    t = t.insert(s, Oi.newNoDocument(s, or.min()));
    const n = Ms().add(s),
      i = new _o(or.min(), new Map(), new zr(Qn), t, n);
    await Tu(r, i), (r.$a = r.$a.remove(s)), r.Ua.delete(e), xu(r);
  } else
    await Ya(r.localStore, e, !1)
      .then(() => Du(r, e, n))
      .catch(vr);
}
async function ku(t, e) {
  const n = Vn(t),
    r = e.batch.batchId;
  try {
    const t = await (function (t, e) {
      const n = Vn(t);
      return n.persistence.runTransaction(
        "Acknowledge batch",
        "readwrite-primary",
        (t) => {
          const r = e.batch.keys(),
            i = n.ds.newChangeBuffer({ trackRemovals: !0 });
          return (function (t, e, n, r) {
            const i = n.batch,
              s = i.keys();
            let o = wr.resolve();
            return (
              s.forEach((t) => {
                o = o
                  .next(() => r.getEntry(e, t))
                  .next((e) => {
                    const s = n.docVersions.get(t);
                    Pn(null !== s),
                      e.version.compareTo(s) < 0 &&
                        (i.applyToRemoteDocument(e, n),
                        e.isValidDocument() &&
                          (e.setReadTime(n.commitVersion), r.addEntry(e)));
                  });
              }),
              o.next(() => t.mutationQueue.removeMutationBatch(e, i))
            );
          })(n, t, e, i)
            .next(() => i.apply(t))
            .next(() => n.mutationQueue.performConsistencyCheck(t))
            .next(() =>
              n.documentOverlayCache.removeOverlaysForBatchId(
                t,
                r,
                e.batch.batchId,
              ),
            )
            .next(() =>
              n.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(
                t,
                (function (t) {
                  let e = Ms();
                  for (let n = 0; n < t.mutationResults.length; ++n)
                    t.mutationResults[n].transformResults.length > 0 &&
                      (e = e.add(t.batch.mutations[n].key));
                  return e;
                })(e),
              ),
            )
            .next(() => n.localDocuments.getDocuments(t, r));
        },
      );
    })(n.localStore, e);
    Nu(n, r, null),
      Au(n, r),
      n.sharedClientState.updateMutationState(r, "acknowledged"),
      await Ou(n, t);
  } catch (t) {
    await vr(t);
  }
}
async function Cu(t, e, n) {
  const r = Vn(t);
  try {
    const t = await (function (t, e) {
      const n = Vn(t);
      return n.persistence.runTransaction(
        "Reject batch",
        "readwrite-primary",
        (t) => {
          let r;
          return n.mutationQueue
            .lookupMutationBatch(t, e)
            .next(
              (e) => (
                Pn(null !== e),
                (r = e.keys()),
                n.mutationQueue.removeMutationBatch(t, e)
              ),
            )
            .next(() => n.mutationQueue.performConsistencyCheck(t))
            .next(() =>
              n.documentOverlayCache.removeOverlaysForBatchId(t, r, e),
            )
            .next(() =>
              n.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(t, r),
            )
            .next(() => n.localDocuments.getDocuments(t, r));
        },
      );
    })(r.localStore, e);
    Nu(r, e, n),
      Au(r, e),
      r.sharedClientState.updateMutationState(e, "rejected", n),
      await Ou(r, t);
  } catch (n) {
    await vr(n);
  }
}
function Au(t, e) {
  (t.Ga.get(e) || []).forEach((t) => {
    t.resolve();
  }),
    t.Ga.delete(e);
}
function Nu(t, e, n) {
  const r = Vn(t);
  let i = r.Wa[r.currentUser.toKey()];
  if (i) {
    const t = i.get(e);
    t && (n ? t.reject(n) : t.resolve(), (i = i.remove(e))),
      (r.Wa[r.currentUser.toKey()] = i);
  }
}
function Du(t, e, n = null) {
  t.sharedClientState.removeLocalQueryTarget(e);
  for (const r of t.qa.get(e)) t.ka.delete(r), n && t.La.Ja(r, n);
  t.qa.delete(e),
    t.isPrimaryClient &&
      t.Ka.br(e).forEach((e) => {
        t.Ka.containsKey(e) || Lu(t, e);
      });
}
function Lu(t, e) {
  t.Qa.delete(e.path.canonicalString());
  const n = t.$a.get(e);
  null !== n &&
    (kc(t.remoteStore, n), (t.$a = t.$a.remove(e)), t.Ua.delete(n), xu(t));
}
function Ru(t, e, n) {
  for (const r of n)
    r instanceof hu
      ? (t.Ka.addReference(r.key, e), Mu(t, r))
      : r instanceof du
        ? (Ln(pu, "Document no longer in limbo: " + r.key),
          t.Ka.removeReference(r.key, e),
          t.Ka.containsKey(r.key) || Lu(t, r.key))
        : On();
}
function Mu(t, e) {
  const n = e.key,
    r = n.path.canonicalString();
  t.$a.get(n) ||
    t.Qa.has(r) ||
    (Ln(pu, "New document in limbo: " + n), t.Qa.add(r), xu(t));
}
function xu(t) {
  for (; t.Qa.size > 0 && t.$a.size < t.maxConcurrentLimboResolutions; ) {
    const e = t.Qa.values().next().value;
    t.Qa.delete(e);
    const n = new dr(ur.fromString(e)),
      r = t.za.next();
    t.Ua.set(r, new gu(n)),
      (t.$a = t.$a.insert(n, r)),
      _c(
        t.remoteStore,
        new la(fs(us(n.path)), r, "TargetPurposeLimboResolution", Er.ae),
      );
  }
}
async function Ou(t, e, n) {
  const r = Vn(t),
    i = [],
    s = [],
    o = [];
  r.ka.isEmpty() ||
    (r.ka.forEach((t, a) => {
      o.push(
        r.Ha(a, e, n).then((t) => {
          var e;
          if ((t || n) && r.isPrimaryClient) {
            const i = t
              ? !t.fromCache
              : null ===
                    (e =
                      null == n ? void 0 : n.targetChanges.get(a.targetId)) ||
                  void 0 === e
                ? void 0
                : e.current;
            r.sharedClientState.updateQueryState(
              a.targetId,
              i ? "current" : "not-current",
            );
          }
          if (t) {
            i.push(t);
            const e = ja.Yi(a.targetId, t);
            s.push(e);
          }
        }),
      );
    }),
    await Promise.all(o),
    r.La.p_(i),
    await (async function (t, e) {
      const n = Vn(t);
      try {
        await n.persistence.runTransaction(
          "notifyLocalViewChanges",
          "readwrite",
          (t) =>
            wr.forEach(e, (e) =>
              wr
                .forEach(e.Hi, (r) =>
                  n.persistence.referenceDelegate.addReference(
                    t,
                    e.targetId,
                    r,
                  ),
                )
                .next(() =>
                  wr.forEach(e.Ji, (r) =>
                    n.persistence.referenceDelegate.removeReference(
                      t,
                      e.targetId,
                      r,
                    ),
                  ),
                ),
            ),
        );
      } catch (t) {
        if (!br(t)) throw t;
        Ln(qa, "Failed to update sequence numbers: " + t);
      }
      for (const t of e) {
        const e = t.targetId;
        if (!t.fromCache) {
          const t = n.Ts.get(e),
            r = t.snapshotVersion,
            i = t.withLastLimboFreeSnapshotVersion(r);
          n.Ts = n.Ts.insert(e, i);
        }
      }
    })(r.localStore, s));
}
async function Pu(t, e) {
  const n = Vn(t);
  if (!n.currentUser.isEqual(e)) {
    Ln(pu, "User change. New user:", e.toKey());
    const t = await $a(n.localStore, e);
    (n.currentUser = e),
      (function (t) {
        t.Ga.forEach((t) => {
          t.forEach((t) => {
            t.reject(
              new Un(
                Fn.CANCELLED,
                "'waitForPendingWrites' promise is rejected due to a user change.",
              ),
            );
          });
        }),
          t.Ga.clear();
      })(n),
      n.sharedClientState.handleUserChange(
        e,
        t.removedBatchIds,
        t.addedBatchIds,
      ),
      await Ou(n, t.Rs);
  }
}
function Vu(t, e) {
  const n = Vn(t),
    r = n.Ua.get(e);
  if (r && r.Ba) return Ms().add(r.key);
  {
    let t = Ms();
    const r = n.qa.get(e);
    if (!r) return t;
    for (const e of r) {
      const r = n.ka.get(e);
      t = t.unionWith(r.view.Sa);
    }
    return t;
  }
}
function Fu(t) {
  const e = Vn(t);
  return (
    (e.remoteStore.remoteSyncer.applyRemoteEvent = Tu.bind(null, e)),
    (e.remoteStore.remoteSyncer.getRemoteKeysForTarget = Vu.bind(null, e)),
    (e.remoteStore.remoteSyncer.rejectListen = _u.bind(null, e)),
    (e.La.p_ = su.bind(null, e.eventManager)),
    (e.La.Ja = ou.bind(null, e.eventManager)),
    e
  );
}
function Uu(t) {
  const e = Vn(t);
  return (
    (e.remoteStore.remoteSyncer.applySuccessfulWrite = ku.bind(null, e)),
    (e.remoteStore.remoteSyncer.rejectFailedWrite = Cu.bind(null, e)),
    e
  );
}
class Bu {
  constructor() {
    (this.kind = "memory"), (this.synchronizeTabs = !1);
  }
  async initialize(t) {
    (this.serializer = dc(t.databaseInfo.databaseId)),
      (this.sharedClientState = this.Za(t)),
      (this.persistence = this.Xa(t)),
      await this.persistence.start(),
      (this.localStore = this.eu(t)),
      (this.gcScheduler = this.tu(t, this.localStore)),
      (this.indexBackfillerScheduler = this.nu(t, this.localStore));
  }
  tu(t, e) {
    return null;
  }
  nu(t, e) {
    return null;
  }
  eu(t) {
    return (function (t, e, n, r) {
      return new Wa(t, e, n, r);
    })(this.persistence, new Ga(), t.initialUser, this.serializer);
  }
  Xa(t) {
    return new Va(Ua.ri, this.serializer);
  }
  Za(t) {
    return new Ja();
  }
  async terminate() {
    var t, e;
    null === (t = this.gcScheduler) || void 0 === t || t.stop(),
      null === (e = this.indexBackfillerScheduler) || void 0 === e || e.stop(),
      this.sharedClientState.shutdown(),
      await this.persistence.shutdown();
  }
}
Bu.provider = { build: () => new Bu() };
class ju extends Bu {
  constructor(t) {
    super(), (this.cacheSizeBytes = t);
  }
  tu(t, e) {
    Pn(this.persistence.referenceDelegate instanceof Ba);
    const n = this.persistence.referenceDelegate.garbageCollector;
    return new Ta(n, t.asyncQueue, e);
  }
  Xa(t) {
    const e =
      void 0 !== this.cacheSizeBytes
        ? va.withCacheSize(this.cacheSizeBytes)
        : va.DEFAULT;
    return new Va((t) => Ba.ri(t, e), this.serializer);
  }
}
class zu {
  async initialize(t, e) {
    this.localStore ||
      ((this.localStore = t.localStore),
      (this.sharedClientState = t.sharedClientState),
      (this.datastore = this.createDatastore(e)),
      (this.remoteStore = this.createRemoteStore(e)),
      (this.eventManager = this.createEventManager(e)),
      (this.syncEngine = this.createSyncEngine(e, !t.synchronizeTabs)),
      (this.sharedClientState.onlineStateHandler = (t) =>
        Su(this.syncEngine, t, 1)),
      (this.remoteStore.remoteSyncer.handleCredentialChange = Pu.bind(
        null,
        this.syncEngine,
      )),
      await (async function (t, e) {
        const n = Vn(t);
        e
          ? (n.W_.delete(2), await Tc(n))
          : e || (n.W_.add(2), await Sc(n), n.j_.set("Unknown"));
      })(this.remoteStore, this.syncEngine.isPrimaryClient));
  }
  createEventManager(t) {
    return new ru();
  }
  createDatastore(t) {
    const e = dc(t.databaseInfo.databaseId),
      n = (function (t) {
        return new lc(t);
      })(t.databaseInfo);
    return (function (t, e, n, r) {
      return new wc(t, e, n, r);
    })(t.authCredentials, t.appCheckCredentials, n, e);
  }
  createRemoteStore(t) {
    return (function (t, e, n, r, i) {
      return new Ic(t, e, n, r, i);
    })(
      this.localStore,
      this.datastore,
      t.asyncQueue,
      (t) => Su(this.syncEngine, t, 0),
      nc.D() ? new nc() : new tc(),
    );
  }
  createSyncEngine(t, e) {
    return (function (t, e, n, r, i, s, o) {
      const a = new yu(t, e, n, r, i, s);
      return o && (a.ja = !0), a;
    })(
      this.localStore,
      this.remoteStore,
      this.eventManager,
      this.sharedClientState,
      t.initialUser,
      t.maxConcurrentLimboResolutions,
      e,
    );
  }
  async terminate() {
    var t, e;
    await (async function (t) {
      const e = Vn(t);
      Ln(Ec, "RemoteStore shutting down."),
        e.W_.add(5),
        await Sc(e),
        e.z_.shutdown(),
        e.j_.set("Unknown");
    })(this.remoteStore),
      null === (t = this.datastore) || void 0 === t || t.terminate(),
      null === (e = this.eventManager) || void 0 === e || e.terminate();
  }
}
zu.provider = { build: () => new zu() };
class Gu {
  constructor(t) {
    (this.observer = t), (this.muted = !1);
  }
  next(t) {
    this.muted || (this.observer.next && this.iu(this.observer.next, t));
  }
  error(t) {
    this.muted ||
      (this.observer.error
        ? this.iu(this.observer.error, t)
        : Rn("Uncaught Error in snapshot listener:", t.toString()));
  }
  su() {
    this.muted = !0;
  }
  iu(t, e) {
    setTimeout(() => {
      this.muted || t(e);
    }, 0);
  }
}
const qu = "FirestoreClient";
class Hu {
  constructor(t, e, n, r, i) {
    (this.authCredentials = t),
      (this.appCheckCredentials = e),
      (this.asyncQueue = n),
      (this.databaseInfo = r),
      (this.user = Cn.UNAUTHENTICATED),
      (this.clientId = Zn.newId()),
      (this.authCredentialListener = () => Promise.resolve()),
      (this.appCheckCredentialListener = () => Promise.resolve()),
      (this._uninitializedComponentsProvider = i),
      this.authCredentials.start(n, async (t) => {
        Ln(qu, "Received user=", t.uid),
          await this.authCredentialListener(t),
          (this.user = t);
      }),
      this.appCheckCredentials.start(
        n,
        (t) => (
          Ln(qu, "Received new app check token=", t),
          this.appCheckCredentialListener(t, this.user)
        ),
      );
  }
  get configuration() {
    return {
      asyncQueue: this.asyncQueue,
      databaseInfo: this.databaseInfo,
      clientId: this.clientId,
      authCredentials: this.authCredentials,
      appCheckCredentials: this.appCheckCredentials,
      initialUser: this.user,
      maxConcurrentLimboResolutions: 100,
    };
  }
  setCredentialChangeListener(t) {
    this.authCredentialListener = t;
  }
  setAppCheckTokenChangeListener(t) {
    this.appCheckCredentialListener = t;
  }
  terminate() {
    this.asyncQueue.enterRestrictedMode();
    const t = new Bn();
    return (
      this.asyncQueue.enqueueAndForgetEvenWhileRestricted(async () => {
        try {
          this._onlineComponents && (await this._onlineComponents.terminate()),
            this._offlineComponents &&
              (await this._offlineComponents.terminate()),
            this.authCredentials.shutdown(),
            this.appCheckCredentials.shutdown(),
            t.resolve();
        } catch (e) {
          const n = Qc(e, "Failed to shutdown persistence");
          t.reject(n);
        }
      }),
      t.promise
    );
  }
}
async function Wu(t, e) {
  t.asyncQueue.verifyOperationInProgress(),
    Ln(qu, "Initializing OfflineComponentProvider");
  const n = t.configuration;
  await e.initialize(n);
  let r = n.initialUser;
  t.setCredentialChangeListener(async (t) => {
    r.isEqual(t) || (await $a(e.localStore, t), (r = t));
  }),
    e.persistence.setDatabaseDeletedListener(() => t.terminate()),
    (t._offlineComponents = e);
}
async function $u(t, e) {
  t.asyncQueue.verifyOperationInProgress();
  const n = await (async function (t) {
    if (!t._offlineComponents)
      if (t._uninitializedComponentsProvider) {
        Ln(qu, "Using user provided OfflineComponentProvider");
        try {
          await Wu(t, t._uninitializedComponentsProvider._offline);
        } catch (e) {
          const n = e;
          if (
            !(function (t) {
              return "FirebaseError" === t.name
                ? t.code === Fn.FAILED_PRECONDITION ||
                    t.code === Fn.UNIMPLEMENTED
                : !(
                    "undefined" != typeof DOMException &&
                    t instanceof DOMException
                  ) ||
                    22 === t.code ||
                    20 === t.code ||
                    11 === t.code;
            })(n)
          )
            throw n;
          Mn(
            "Error using user provided cache. Falling back to memory cache: " +
              n,
          ),
            await Wu(t, new Bu());
        }
      } else
        Ln(qu, "Using default OfflineComponentProvider"),
          await Wu(t, new ju(void 0));
    return t._offlineComponents;
  })(t);
  Ln(qu, "Initializing OnlineComponentProvider"),
    await e.initialize(n, t.configuration),
    t.setCredentialChangeListener((t) => Kc(e.remoteStore, t)),
    t.setAppCheckTokenChangeListener((t, n) => Kc(e.remoteStore, n)),
    (t._onlineComponents = e);
}
async function Ku(t) {
  return (
    t._onlineComponents ||
      (t._uninitializedComponentsProvider
        ? (Ln(qu, "Using user provided OnlineComponentProvider"),
          await $u(t, t._uninitializedComponentsProvider._online))
        : (Ln(qu, "Using default OnlineComponentProvider"),
          await $u(t, new zu()))),
    t._onlineComponents
  );
}
async function Xu(t) {
  const e = await Ku(t),
    n = e.eventManager;
  return (
    (n.onListen = vu.bind(null, e.syncEngine)),
    (n.onUnlisten = Eu.bind(null, e.syncEngine)),
    (n.onFirstRemoteStoreListen = wu.bind(null, e.syncEngine)),
    (n.onLastRemoteStoreUnlisten = Iu.bind(null, e.syncEngine)),
    n
  );
}
function Yu(t, e, n = {}) {
  const r = new Bn();
  return (
    t.asyncQueue.enqueueAndForget(async () =>
      (function (t, e, n, r, i) {
        const s = new Gu({
            next: (n) => {
              s.su(),
                e.enqueueAndForget(() =>
                  (async function (t, e) {
                    const n = Vn(t),
                      r = e.query;
                    let i = 3;
                    const s = n.queries.get(r);
                    if (s) {
                      const t = s.ta.indexOf(e);
                      t >= 0 &&
                        (s.ta.splice(t, 1),
                        0 === s.ta.length
                          ? (i = e.ra() ? 0 : 1)
                          : !s.na() && e.ra() && (i = 2));
                    }
                    switch (i) {
                      case 0:
                        return n.queries.delete(r), n.onUnlisten(r, !0);
                      case 1:
                        return n.queries.delete(r), n.onUnlisten(r, !1);
                      case 2:
                        return n.onLastRemoteStoreUnlisten(r);
                      default:
                        return;
                    }
                  })(t, o),
                ),
                n.fromCache && "server" === r.source
                  ? i.reject(
                      new Un(
                        Fn.UNAVAILABLE,
                        'Failed to get documents from server. (However, these documents may exist in the local cache. Run again without setting source to "server" to retrieve the cached documents.)',
                      ),
                    )
                  : i.resolve(n);
            },
            error: (t) => i.reject(t),
          }),
          o = new lu(n, s, { includeMetadataChanges: !0, Ta: !0 });
        return (async function (t, e) {
          const n = Vn(t);
          let r = 3;
          const i = e.query;
          let s = n.queries.get(i);
          s
            ? !s.na() && e.ra() && (r = 2)
            : ((s = new nu()), (r = e.ra() ? 0 : 1));
          try {
            switch (r) {
              case 0:
                s.ea = await n.onListen(i, !0);
                break;
              case 1:
                s.ea = await n.onListen(i, !1);
                break;
              case 2:
                await n.onFirstRemoteStoreListen(i);
            }
          } catch (t) {
            const n = Qc(t, `Initialization of query '${vs(e.query)}' failed`);
            return void e.onError(n);
          }
          n.queries.set(i, s),
            s.ta.push(e),
            e.sa(n.onlineState),
            s.ea && e.oa(s.ea) && au(n);
        })(t, o);
      })(await Xu(t), t.asyncQueue, e, n, r),
    ),
    r.promise
  );
}
function Zu(t) {
  const e = {};
  return (
    void 0 !== t.timeoutSeconds && (e.timeoutSeconds = t.timeoutSeconds), e
  );
}
const Qu = new Map();
function Ju(t, e, n) {
  if (!n)
    throw new Un(
      Fn.INVALID_ARGUMENT,
      `Function ${t}() cannot be called with an empty ${e}.`,
    );
}
function tl(t) {
  if (!dr.isDocumentKey(t))
    throw new Un(
      Fn.INVALID_ARGUMENT,
      `Invalid document reference. Document references must have an even number of segments, but ${t} has ${t.length}.`,
    );
}
function el(t) {
  if (dr.isDocumentKey(t))
    throw new Un(
      Fn.INVALID_ARGUMENT,
      `Invalid collection reference. Collection references must have an odd number of segments, but ${t} has ${t.length}.`,
    );
}
function nl(t) {
  if (void 0 === t) return "undefined";
  if (null === t) return "null";
  if ("string" == typeof t)
    return t.length > 20 && (t = `${t.substring(0, 20)}...`), JSON.stringify(t);
  if ("number" == typeof t || "boolean" == typeof t) return "" + t;
  if ("object" == typeof t) {
    if (t instanceof Array) return "an array";
    {
      const e = (function (t) {
        return t.constructor ? t.constructor.name : null;
      })(t);
      return e ? `a custom ${e} object` : "an object";
    }
  }
  return "function" == typeof t ? "a function" : On();
}
function rl(t, e) {
  if (("_delegate" in t && (t = t._delegate), !(t instanceof e))) {
    if (e.name === t.constructor.name)
      throw new Un(
        Fn.INVALID_ARGUMENT,
        "Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?",
      );
    {
      const n = nl(t);
      throw new Un(
        Fn.INVALID_ARGUMENT,
        `Expected type '${e.name}', but it was: ${n}`,
      );
    }
  }
  return t;
}
const il = "firestore.googleapis.com",
  sl = !0;
class ol {
  constructor(t) {
    var e, n;
    if (void 0 === t.host) {
      if (void 0 !== t.ssl)
        throw new Un(
          Fn.INVALID_ARGUMENT,
          "Can't provide ssl option if host option is not set",
        );
      (this.host = il), (this.ssl = sl);
    } else
      (this.host = t.host),
        (this.ssl = null !== (e = t.ssl) && void 0 !== e ? e : sl);
    if (
      ((this.credentials = t.credentials),
      (this.ignoreUndefinedProperties = !!t.ignoreUndefinedProperties),
      (this.localCache = t.localCache),
      void 0 === t.cacheSizeBytes)
    )
      this.cacheSizeBytes = ya;
    else {
      if (-1 !== t.cacheSizeBytes && t.cacheSizeBytes < 1048576)
        throw new Un(
          Fn.INVALID_ARGUMENT,
          "cacheSizeBytes must be at least 1048576",
        );
      this.cacheSizeBytes = t.cacheSizeBytes;
    }
    (function (t, e, n, r) {
      if (!0 === e && !0 === r)
        throw new Un(
          Fn.INVALID_ARGUMENT,
          "experimentalForceLongPolling and experimentalAutoDetectLongPolling cannot be used together.",
        );
    })(
      0,
      t.experimentalForceLongPolling,
      0,
      t.experimentalAutoDetectLongPolling,
    ),
      (this.experimentalForceLongPolling = !!t.experimentalForceLongPolling),
      this.experimentalForceLongPolling
        ? (this.experimentalAutoDetectLongPolling = !1)
        : void 0 === t.experimentalAutoDetectLongPolling
          ? (this.experimentalAutoDetectLongPolling = !0)
          : (this.experimentalAutoDetectLongPolling =
              !!t.experimentalAutoDetectLongPolling),
      (this.experimentalLongPollingOptions = Zu(
        null !== (n = t.experimentalLongPollingOptions) && void 0 !== n
          ? n
          : {},
      )),
      (function (t) {
        if (void 0 !== t.timeoutSeconds) {
          if (isNaN(t.timeoutSeconds))
            throw new Un(
              Fn.INVALID_ARGUMENT,
              `invalid long polling timeout: ${t.timeoutSeconds} (must not be NaN)`,
            );
          if (t.timeoutSeconds < 5)
            throw new Un(
              Fn.INVALID_ARGUMENT,
              `invalid long polling timeout: ${t.timeoutSeconds} (minimum allowed value is 5)`,
            );
          if (t.timeoutSeconds > 30)
            throw new Un(
              Fn.INVALID_ARGUMENT,
              `invalid long polling timeout: ${t.timeoutSeconds} (maximum allowed value is 30)`,
            );
        }
      })(this.experimentalLongPollingOptions),
      (this.useFetchStreams = !!t.useFetchStreams);
  }
  isEqual(t) {
    return (
      this.host === t.host &&
      this.ssl === t.ssl &&
      this.credentials === t.credentials &&
      this.cacheSizeBytes === t.cacheSizeBytes &&
      this.experimentalForceLongPolling === t.experimentalForceLongPolling &&
      this.experimentalAutoDetectLongPolling ===
        t.experimentalAutoDetectLongPolling &&
      (function (t, e) {
        return t.timeoutSeconds === e.timeoutSeconds;
      })(
        this.experimentalLongPollingOptions,
        t.experimentalLongPollingOptions,
      ) &&
      this.ignoreUndefinedProperties === t.ignoreUndefinedProperties &&
      this.useFetchStreams === t.useFetchStreams
    );
  }
}
class al {
  constructor(t, e, n, r) {
    (this._authCredentials = t),
      (this._appCheckCredentials = e),
      (this._databaseId = n),
      (this._app = r),
      (this.type = "firestore-lite"),
      (this._persistenceKey = "(lite)"),
      (this._settings = new ol({})),
      (this._settingsFrozen = !1),
      (this._emulatorOptions = {}),
      (this._terminateTask = "notTerminated");
  }
  get app() {
    if (!this._app)
      throw new Un(
        Fn.FAILED_PRECONDITION,
        "Firestore was not initialized using the Firebase SDK. 'app' is not available",
      );
    return this._app;
  }
  get _initialized() {
    return this._settingsFrozen;
  }
  get _terminated() {
    return "notTerminated" !== this._terminateTask;
  }
  _setSettings(t) {
    if (this._settingsFrozen)
      throw new Un(
        Fn.FAILED_PRECONDITION,
        "Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.",
      );
    (this._settings = new ol(t)),
      (this._emulatorOptions = t.emulatorOptions || {}),
      void 0 !== t.credentials &&
        (this._authCredentials = (function (t) {
          if (!t) return new zn();
          switch (t.type) {
            case "firstParty":
              return new Wn(
                t.sessionIndex || "0",
                t.iamToken || null,
                t.authTokenFactory || null,
              );
            case "provider":
              return t.client;
            default:
              throw new Un(
                Fn.INVALID_ARGUMENT,
                "makeAuthCredentialsProvider failed due to invalid credential type",
              );
          }
        })(t.credentials));
  }
  _getSettings() {
    return this._settings;
  }
  _getEmulatorOptions() {
    return this._emulatorOptions;
  }
  _freezeSettings() {
    return (this._settingsFrozen = !0), this._settings;
  }
  _delete() {
    return (
      "notTerminated" === this._terminateTask &&
        (this._terminateTask = this._terminate()),
      this._terminateTask
    );
  }
  async _restart() {
    "notTerminated" === this._terminateTask
      ? await this._terminate()
      : (this._terminateTask = "notTerminated");
  }
  toJSON() {
    return {
      app: this._app,
      databaseId: this._databaseId,
      settings: this._settings,
    };
  }
  _terminate() {
    return (
      (function (t) {
        const e = Qu.get(t);
        e &&
          (Ln("ComponentProvider", "Removing Datastore"),
          Qu.delete(t),
          e.terminate());
      })(this),
      Promise.resolve()
    );
  }
}
class cl {
  constructor(t, e, n) {
    (this.converter = e),
      (this._query = n),
      (this.type = "query"),
      (this.firestore = t);
  }
  withConverter(t) {
    return new cl(this.firestore, t, this._query);
  }
}
class ul {
  constructor(t, e, n) {
    (this.converter = e),
      (this._key = n),
      (this.type = "document"),
      (this.firestore = t);
  }
  get _path() {
    return this._key.path;
  }
  get id() {
    return this._key.path.lastSegment();
  }
  get path() {
    return this._key.path.canonicalString();
  }
  get parent() {
    return new ll(this.firestore, this.converter, this._key.path.popLast());
  }
  withConverter(t) {
    return new ul(this.firestore, t, this._key);
  }
}
class ll extends cl {
  constructor(t, e, n) {
    super(t, e, us(n)), (this._path = n), (this.type = "collection");
  }
  get id() {
    return this._query.path.lastSegment();
  }
  get path() {
    return this._query.path.canonicalString();
  }
  get parent() {
    const t = this._path.popLast();
    return t.isEmpty() ? null : new ul(this.firestore, null, new dr(t));
  }
  withConverter(t) {
    return new ll(this.firestore, t, this._path);
  }
}
function hl(t, e, ...n) {
  if (
    ((t = Ut(t)),
    1 === arguments.length && (e = Zn.newId()),
    Ju("doc", "path", e),
    t instanceof al)
  ) {
    const r = ur.fromString(e, ...n);
    return tl(r), new ul(t, null, new dr(r));
  }
  {
    if (!(t instanceof ul || t instanceof ll))
      throw new Un(
        Fn.INVALID_ARGUMENT,
        "Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore",
      );
    const r = t._path.child(ur.fromString(e, ...n));
    return (
      tl(r),
      new ul(t.firestore, t instanceof ll ? t.converter : null, new dr(r))
    );
  }
}
const dl = "AsyncQueue";
class fl {
  constructor(t = Promise.resolve()) {
    (this.Vu = []),
      (this.mu = !1),
      (this.fu = []),
      (this.gu = null),
      (this.pu = !1),
      (this.yu = !1),
      (this.wu = []),
      (this.a_ = new fc(this, "async_queue_retry")),
      (this.Su = () => {
        const t = hc();
        t && Ln(dl, "Visibility state changed to " + t.visibilityState),
          this.a_.t_();
      }),
      (this.bu = t);
    const e = hc();
    e &&
      "function" == typeof e.addEventListener &&
      e.addEventListener("visibilitychange", this.Su);
  }
  get isShuttingDown() {
    return this.mu;
  }
  enqueueAndForget(t) {
    this.enqueue(t);
  }
  enqueueAndForgetEvenWhileRestricted(t) {
    this.Du(), this.vu(t);
  }
  enterRestrictedMode(t) {
    if (!this.mu) {
      (this.mu = !0), (this.yu = t || !1);
      const e = hc();
      e &&
        "function" == typeof e.removeEventListener &&
        e.removeEventListener("visibilitychange", this.Su);
    }
  }
  enqueue(t) {
    if ((this.Du(), this.mu)) return new Promise(() => {});
    const e = new Bn();
    return this.vu(() =>
      this.mu && this.yu
        ? Promise.resolve()
        : (t().then(e.resolve, e.reject), e.promise),
    ).then(() => e.promise);
  }
  enqueueRetryable(t) {
    this.enqueueAndForget(() => (this.Vu.push(t), this.Cu()));
  }
  async Cu() {
    if (0 !== this.Vu.length) {
      try {
        await this.Vu[0](), this.Vu.shift(), this.a_.reset();
      } catch (t) {
        if (!br(t)) throw t;
        Ln(dl, "Operation failed with retryable error: " + t);
      }
      this.Vu.length > 0 && this.a_.Xo(() => this.Cu());
    }
  }
  vu(t) {
    const e = this.bu.then(
      () => (
        (this.pu = !0),
        t()
          .catch((t) => {
            (this.gu = t), (this.pu = !1);
            const e = (function (t) {
              let e = t.message || "";
              return (
                t.stack &&
                  (e = t.stack.includes(t.message)
                    ? t.stack
                    : t.message + "\n" + t.stack),
                e
              );
            })(t);
            throw (Rn("INTERNAL UNHANDLED ERROR: ", e), t);
          })
          .then((t) => ((this.pu = !1), t))
      ),
    );
    return (this.bu = e), e;
  }
  enqueueAfterDelay(t, e, n) {
    this.Du(), this.wu.indexOf(t) > -1 && (e = 0);
    const r = Zc.createAndSchedule(this, t, e, n, (t) => this.Fu(t));
    return this.fu.push(r), r;
  }
  Du() {
    this.gu && On();
  }
  verifyOperationInProgress() {}
  async Mu() {
    let t;
    do {
      (t = this.bu), await t;
    } while (t !== this.bu);
  }
  xu(t) {
    for (const e of this.fu) if (e.timerId === t) return !0;
    return !1;
  }
  Ou(t) {
    return this.Mu().then(() => {
      this.fu.sort((t, e) => t.targetTimeMs - e.targetTimeMs);
      for (const e of this.fu)
        if ((e.skipDelay(), "all" !== t && e.timerId === t)) break;
      return this.Mu();
    });
  }
  Nu(t) {
    this.wu.push(t);
  }
  Fu(t) {
    const e = this.fu.indexOf(t);
    this.fu.splice(e, 1);
  }
}
class pl extends al {
  constructor(t, e, n, r) {
    super(t, e, n, r),
      (this.type = "firestore"),
      (this._queue = new fl()),
      (this._persistenceKey = (null == r ? void 0 : r.name) || "[DEFAULT]");
  }
  async _terminate() {
    if (this._firestoreClient) {
      const t = this._firestoreClient.terminate();
      (this._queue = new fl(t)), (this._firestoreClient = void 0), await t;
    }
  }
}
function ml(t, e) {
  const n =
      "object" == typeof t
        ? t
        : (function (t = Ge) {
            const e = He.get(t);
            if (!e && t === Ge && Rt()) return Qe();
            if (!e) throw Ye.create("no-app", { appName: t });
            return e;
          })(),
    r = "string" == typeof t ? t : e || ci,
    i = (function (t, e) {
      const n = t.container
        .getProvider("heartbeat")
        .getImmediate({ optional: !0 });
      return n && n.triggerHeartbeat(), t.container.getProvider(e);
    })(n, "firestore").getImmediate({ identifier: r });
  if (!i._initialized) {
    const t = Lt("firestore");
    t &&
      (function (t, e, n, r = {}) {
        var i;
        const s = (t = rl(t, al))._getSettings(),
          o = Object.assign(Object.assign({}, s), {
            emulatorOptions: t._getEmulatorOptions(),
          }),
          a = `${e}:${n}`;
        s.host !== il &&
          s.host !== a &&
          Mn(
            "Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.",
          );
        const c = Object.assign(Object.assign({}, s), {
          host: a,
          ssl: !1,
          emulatorOptions: r,
        });
        if (!Vt(c, o) && (t._setSettings(c), r.mockUserToken)) {
          let e, n;
          if ("string" == typeof r.mockUserToken)
            (e = r.mockUserToken), (n = Cn.MOCK_USER);
          else {
            e = (function (t, e) {
              if (t.uid)
                throw new Error(
                  'The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.',
                );
              const n = e || "demo-project",
                r = t.iat || 0,
                i = t.sub || t.user_id;
              if (!i)
                throw new Error(
                  "mockUserToken must contain 'sub' or 'user_id' field!",
                );
              const s = Object.assign(
                {
                  iss: `https://securetoken.google.com/${n}`,
                  aud: n,
                  iat: r,
                  exp: r + 3600,
                  auth_time: r,
                  sub: i,
                  user_id: i,
                  firebase: { sign_in_provider: "custom", identities: {} },
                },
                t,
              );
              return [
                Nt(JSON.stringify({ alg: "none", type: "JWT" })),
                Nt(JSON.stringify(s)),
                "",
              ].join(".");
            })(
              r.mockUserToken,
              null === (i = t._app) || void 0 === i
                ? void 0
                : i.options.projectId,
            );
            const s = r.mockUserToken.sub || r.mockUserToken.user_id;
            if (!s)
              throw new Un(
                Fn.INVALID_ARGUMENT,
                "mockUserToken must contain 'sub' or 'user_id' field!",
              );
            n = new Cn(s);
          }
          t._authCredentials = new Gn(new jn(e, n));
        }
      })(i, ...t);
  }
  return i;
}
function gl(t) {
  if (t._terminated)
    throw new Un(
      Fn.FAILED_PRECONDITION,
      "The client has already been terminated.",
    );
  return (
    t._firestoreClient ||
      (function (t) {
        var e, n, r;
        const i = t._freezeSettings(),
          s = (function (t, e, n, r) {
            return new ai(
              t,
              e,
              n,
              r.host,
              r.ssl,
              r.experimentalForceLongPolling,
              r.experimentalAutoDetectLongPolling,
              Zu(r.experimentalLongPollingOptions),
              r.useFetchStreams,
            );
          })(
            t._databaseId,
            (null === (e = t._app) || void 0 === e
              ? void 0
              : e.options.appId) || "",
            t._persistenceKey,
            i,
          );
        t._componentsProvider ||
          ((null === (n = i.localCache) || void 0 === n
            ? void 0
            : n._offlineComponentProvider) &&
            (null === (r = i.localCache) || void 0 === r
              ? void 0
              : r._onlineComponentProvider) &&
            (t._componentsProvider = {
              _offline: i.localCache._offlineComponentProvider,
              _online: i.localCache._onlineComponentProvider,
            })),
          (t._firestoreClient = new Hu(
            t._authCredentials,
            t._appCheckCredentials,
            t._queue,
            s,
            t._componentsProvider &&
              (function (t) {
                const e = null == t ? void 0 : t._online.build();
                return {
                  _offline: null == t ? void 0 : t._offline.build(e),
                  _online: e,
                };
              })(t._componentsProvider),
          ));
      })(t),
    t._firestoreClient
  );
}
class yl {
  constructor(t) {
    this._byteString = t;
  }
  static fromBase64String(t) {
    try {
      return new yl(Xr.fromBase64String(t));
    } catch (t) {
      throw new Un(
        Fn.INVALID_ARGUMENT,
        "Failed to construct data from Base64 string: " + t,
      );
    }
  }
  static fromUint8Array(t) {
    return new yl(Xr.fromUint8Array(t));
  }
  toBase64() {
    return this._byteString.toBase64();
  }
  toUint8Array() {
    return this._byteString.toUint8Array();
  }
  toString() {
    return "Bytes(base64: " + this.toBase64() + ")";
  }
  isEqual(t) {
    return this._byteString.isEqual(t._byteString);
  }
}
class vl {
  constructor(...t) {
    for (let e = 0; e < t.length; ++e)
      if (0 === t[e].length)
        throw new Un(
          Fn.INVALID_ARGUMENT,
          "Invalid field name at argument $(i + 1). Field names must not be empty.",
        );
    this._internalPath = new hr(t);
  }
  isEqual(t) {
    return this._internalPath.isEqual(t._internalPath);
  }
}
class wl {
  constructor(t) {
    this._methodName = t;
  }
}
class bl {
  constructor(t, e) {
    if (!isFinite(t) || t < -90 || t > 90)
      throw new Un(
        Fn.INVALID_ARGUMENT,
        "Latitude must be a number between -90 and 90, but was: " + t,
      );
    if (!isFinite(e) || e < -180 || e > 180)
      throw new Un(
        Fn.INVALID_ARGUMENT,
        "Longitude must be a number between -180 and 180, but was: " + e,
      );
    (this._lat = t), (this._long = e);
  }
  get latitude() {
    return this._lat;
  }
  get longitude() {
    return this._long;
  }
  isEqual(t) {
    return this._lat === t._lat && this._long === t._long;
  }
  toJSON() {
    return { latitude: this._lat, longitude: this._long };
  }
  _compareTo(t) {
    return Qn(this._lat, t._lat) || Qn(this._long, t._long);
  }
}
class El {
  constructor(t) {
    this._values = (t || []).map((t) => t);
  }
  toArray() {
    return this._values.map((t) => t);
  }
  isEqual(t) {
    return (function (t, e) {
      if (t.length !== e.length) return !1;
      for (let n = 0; n < t.length; ++n) if (t[n] !== e[n]) return !1;
      return !0;
    })(this._values, t._values);
  }
}
const Il = /^__.*__$/;
class Tl {
  constructor(t, e, n) {
    (this.data = t), (this.fieldMask = e), (this.fieldTransforms = n);
  }
  toMutation(t, e) {
    return null !== this.fieldMask
      ? new oo(t, this.data, this.fieldMask, e, this.fieldTransforms)
      : new so(t, this.data, e, this.fieldTransforms);
  }
}
class Sl {
  constructor(t, e, n) {
    (this.data = t), (this.fieldMask = e), (this.fieldTransforms = n);
  }
  toMutation(t, e) {
    return new oo(t, this.data, this.fieldMask, e, this.fieldTransforms);
  }
}
function _l(t) {
  switch (t) {
    case 0:
    case 2:
    case 1:
      return !0;
    case 3:
    case 4:
      return !1;
    default:
      throw On();
  }
}
class kl {
  constructor(t, e, n, r, i, s) {
    (this.settings = t),
      (this.databaseId = e),
      (this.serializer = n),
      (this.ignoreUndefinedProperties = r),
      void 0 === i && this.Bu(),
      (this.fieldTransforms = i || []),
      (this.fieldMask = s || []);
  }
  get path() {
    return this.settings.path;
  }
  get Lu() {
    return this.settings.Lu;
  }
  ku(t) {
    return new kl(
      Object.assign(Object.assign({}, this.settings), t),
      this.databaseId,
      this.serializer,
      this.ignoreUndefinedProperties,
      this.fieldTransforms,
      this.fieldMask,
    );
  }
  qu(t) {
    var e;
    const n = null === (e = this.path) || void 0 === e ? void 0 : e.child(t),
      r = this.ku({ path: n, Qu: !1 });
    return r.$u(t), r;
  }
  Uu(t) {
    var e;
    const n = null === (e = this.path) || void 0 === e ? void 0 : e.child(t),
      r = this.ku({ path: n, Qu: !1 });
    return r.Bu(), r;
  }
  Ku(t) {
    return this.ku({ path: void 0, Qu: !0 });
  }
  Wu(t) {
    return Fl(
      t,
      this.settings.methodName,
      this.settings.Gu || !1,
      this.path,
      this.settings.zu,
    );
  }
  contains(t) {
    return (
      void 0 !== this.fieldMask.find((e) => t.isPrefixOf(e)) ||
      void 0 !== this.fieldTransforms.find((e) => t.isPrefixOf(e.field))
    );
  }
  Bu() {
    if (this.path)
      for (let t = 0; t < this.path.length; t++) this.$u(this.path.get(t));
  }
  $u(t) {
    if (0 === t.length) throw this.Wu("Document fields must not be empty");
    if (_l(this.Lu) && Il.test(t))
      throw this.Wu('Document fields cannot begin and end with "__"');
  }
}
class Cl {
  constructor(t, e, n) {
    (this.databaseId = t),
      (this.ignoreUndefinedProperties = e),
      (this.serializer = n || dc(t));
  }
  ju(t, e, n, r = !1) {
    return new kl(
      { Lu: t, methodName: e, zu: n, path: hr.emptyPath(), Qu: !1, Gu: r },
      this.databaseId,
      this.serializer,
      this.ignoreUndefinedProperties,
    );
  }
}
function Al(t) {
  const e = t._freezeSettings(),
    n = dc(t._databaseId);
  return new Cl(t._databaseId, !!e.ignoreUndefinedProperties, n);
}
function Nl(t, e, n, r, i, s = {}) {
  const o = t.ju(s.merge || s.mergeFields ? 2 : 0, e, n, i);
  xl("Data must be an object, but it was:", o, r);
  const a = Rl(r, o);
  let c, u;
  if (s.merge) (c = new $r(o.fieldMask)), (u = o.fieldTransforms);
  else if (s.mergeFields) {
    const t = [];
    for (const r of s.mergeFields) {
      const i = Ol(e, r, n);
      if (!o.contains(i))
        throw new Un(
          Fn.INVALID_ARGUMENT,
          `Field '${i}' is specified in your field mask but missing from your input data.`,
        );
      Ul(t, i) || t.push(i);
    }
    (c = new $r(t)), (u = o.fieldTransforms.filter((t) => c.covers(t.field)));
  } else (c = null), (u = o.fieldTransforms);
  return new Tl(new Mi(a), c, u);
}
class Dl extends wl {
  _toFieldTransform(t) {
    if (2 !== t.Lu)
      throw 1 === t.Lu
        ? t.Wu(
            `${this._methodName}() can only appear at the top level of your update data`,
          )
        : t.Wu(
            `${this._methodName}() cannot be used with set() unless you pass {merge:true}`,
          );
    return t.fieldMask.push(t.path), null;
  }
  isEqual(t) {
    return t instanceof Dl;
  }
}
function Ll(t, e) {
  if (Ml((t = Ut(t)))) return xl("Unsupported field value:", e, t), Rl(t, e);
  if (t instanceof wl)
    return (
      (function (t, e) {
        if (!_l(e.Lu))
          throw e.Wu(
            `${t._methodName}() can only be used with update() and set()`,
          );
        if (!e.path)
          throw e.Wu(
            `${t._methodName}() is not currently supported inside arrays`,
          );
        const n = t._toFieldTransform(e);
        n && e.fieldTransforms.push(n);
      })(t, e),
      null
    );
  if (void 0 === t && e.ignoreUndefinedProperties) return null;
  if ((e.path && e.fieldMask.push(e.path), t instanceof Array)) {
    if (e.settings.Qu && 4 !== e.Lu)
      throw e.Wu("Nested arrays are not supported");
    return (function (t, e) {
      const n = [];
      let r = 0;
      for (const i of t) {
        let t = Ll(i, e.Ku(r));
        null == t && (t = { nullValue: "NULL_VALUE" }), n.push(t), r++;
      }
      return { arrayValue: { values: n } };
    })(t, e);
  }
  return (function (t, e) {
    if (null === (t = Ut(t))) return { nullValue: "NULL_VALUE" };
    if ("number" == typeof t) return Vs(e.serializer, t);
    if ("boolean" == typeof t) return { booleanValue: t };
    if ("string" == typeof t) return { stringValue: t };
    if (t instanceof Date) {
      const n = sr.fromDate(t);
      return { timestampValue: Uo(e.serializer, n) };
    }
    if (t instanceof sr) {
      const n = new sr(t.seconds, 1e3 * Math.floor(t.nanoseconds / 1e3));
      return { timestampValue: Uo(e.serializer, n) };
    }
    if (t instanceof bl)
      return {
        geoPointValue: { latitude: t.latitude, longitude: t.longitude },
      };
    if (t instanceof yl) return { bytesValue: Bo(e.serializer, t._byteString) };
    if (t instanceof ul) {
      const n = e.databaseId,
        r = t.firestore._databaseId;
      if (!r.isEqual(n))
        throw e.Wu(
          `Document reference is for database ${r.projectId}/${r.database} but should be for database ${n.projectId}/${n.database}`,
        );
      return {
        referenceValue: Go(
          t.firestore._databaseId || e.databaseId,
          t._key.path,
        ),
      };
    }
    if (t instanceof El)
      return (function (t, e) {
        return {
          mapValue: {
            fields: {
              [li]: { stringValue: fi },
              [pi]: {
                arrayValue: {
                  values: t.toArray().map((t) => {
                    if ("number" != typeof t)
                      throw e.Wu(
                        "VectorValues must only contain numeric values.",
                      );
                    return Os(e.serializer, t);
                  }),
                },
              },
            },
          },
        };
      })(t, e);
    throw e.Wu(`Unsupported field value: ${nl(t)}`);
  })(t, e);
}
function Rl(t, e) {
  const n = {};
  return (
    jr(t)
      ? e.path && e.path.length > 0 && e.fieldMask.push(e.path)
      : Br(t, (t, r) => {
          const i = Ll(r, e.qu(t));
          null != i && (n[t] = i);
        }),
    { mapValue: { fields: n } }
  );
}
function Ml(t) {
  return !(
    "object" != typeof t ||
    null === t ||
    t instanceof Array ||
    t instanceof Date ||
    t instanceof sr ||
    t instanceof bl ||
    t instanceof yl ||
    t instanceof ul ||
    t instanceof wl ||
    t instanceof El
  );
}
function xl(t, e, n) {
  if (
    !Ml(n) ||
    !(function (t) {
      return (
        "object" == typeof t &&
        null !== t &&
        (Object.getPrototypeOf(t) === Object.prototype ||
          null === Object.getPrototypeOf(t))
      );
    })(n)
  ) {
    const r = nl(n);
    throw "an object" === r ? e.Wu(t + " a custom object") : e.Wu(t + " " + r);
  }
}
function Ol(t, e, n) {
  if ((e = Ut(e)) instanceof vl) return e._internalPath;
  if ("string" == typeof e) return Vl(t, e);
  throw Fl("Field path arguments must be of type string or ", t, !1, void 0, n);
}
const Pl = new RegExp("[~\\*/\\[\\]]");
function Vl(t, e, n) {
  if (e.search(Pl) >= 0)
    throw Fl(
      `Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,
      t,
      !1,
      void 0,
      n,
    );
  try {
    return new vl(...e.split("."))._internalPath;
  } catch (r) {
    throw Fl(
      `Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,
      t,
      !1,
      void 0,
      n,
    );
  }
}
function Fl(t, e, n, r, i) {
  const s = r && !r.isEmpty(),
    o = void 0 !== i;
  let a = `Function ${e}() called with invalid data`;
  n && (a += " (via `toFirestore()`)"), (a += ". ");
  let c = "";
  return (
    (s || o) &&
      ((c += " (found"),
      s && (c += ` in field ${r}`),
      o && (c += ` in document ${i}`),
      (c += ")")),
    new Un(Fn.INVALID_ARGUMENT, a + t + c)
  );
}
function Ul(t, e) {
  return t.some((t) => t.isEqual(e));
}
class Bl {
  constructor(t, e, n, r, i) {
    (this._firestore = t),
      (this._userDataWriter = e),
      (this._key = n),
      (this._document = r),
      (this._converter = i);
  }
  get id() {
    return this._key.path.lastSegment();
  }
  get ref() {
    return new ul(this._firestore, this._converter, this._key);
  }
  exists() {
    return null !== this._document;
  }
  data() {
    if (this._document) {
      if (this._converter) {
        const t = new jl(
          this._firestore,
          this._userDataWriter,
          this._key,
          this._document,
          null,
        );
        return this._converter.fromFirestore(t);
      }
      return this._userDataWriter.convertValue(this._document.data.value);
    }
  }
  get(t) {
    if (this._document) {
      const e = this._document.data.field(zl("DocumentSnapshot.get", t));
      if (null !== e) return this._userDataWriter.convertValue(e);
    }
  }
}
class jl extends Bl {
  data() {
    return super.data();
  }
}
function zl(t, e) {
  return "string" == typeof e
    ? Vl(t, e)
    : e instanceof vl
      ? e._internalPath
      : e._delegate._internalPath;
}
class Gl {}
class ql extends Gl {}
class Hl extends ql {
  constructor(t, e, n) {
    super(),
      (this._field = t),
      (this._op = e),
      (this._value = n),
      (this.type = "where");
  }
  static _create(t, e, n) {
    return new Hl(t, e, n);
  }
  _apply(t) {
    const e = this._parse(t);
    return Yl(t._query, e), new cl(t.firestore, t.converter, ps(t._query, e));
  }
  _parse(t) {
    const e = Al(t.firestore),
      n = (function (t, e, n, r, i, s, o) {
        let a;
        if (i.isKeyField()) {
          if ("array-contains" === s || "array-contains-any" === s)
            throw new Un(
              Fn.INVALID_ARGUMENT,
              `Invalid Query. You can't perform '${s}' queries on documentId().`,
            );
          if ("in" === s || "not-in" === s) {
            Xl(o, s);
            const e = [];
            for (const n of o) e.push(Kl(r, t, n));
            a = { arrayValue: { values: e } };
          } else a = Kl(r, t, o);
        } else
          ("in" !== s && "not-in" !== s && "array-contains-any" !== s) ||
            Xl(o, s),
            (a = (function (t, e, n, r = !1) {
              return Ll(n, t.ju(r ? 4 : 3, e));
            })(n, "where", o, "in" === s || "not-in" === s));
        return zi.create(i, s, a);
      })(
        t._query,
        0,
        e,
        t.firestore._databaseId,
        this._field,
        this._op,
        this._value,
      );
    return n;
  }
}
function Wl(t, e, n) {
  const r = e,
    i = zl("where", t);
  return Hl._create(i, r, n);
}
class $l extends Gl {
  constructor(t, e) {
    super(), (this.type = t), (this._queryConstraints = e);
  }
  static _create(t, e) {
    return new $l(t, e);
  }
  _parse(t) {
    const e = this._queryConstraints
      .map((e) => e._parse(t))
      .filter((t) => t.getFilters().length > 0);
    return 1 === e.length ? e[0] : Gi.create(e, this._getOperator());
  }
  _apply(t) {
    const e = this._parse(t);
    return 0 === e.getFilters().length
      ? t
      : ((function (t, e) {
          let n = t;
          const r = e.getFlattenedFilters();
          for (const t of r) Yl(n, t), (n = ps(n, t));
        })(t._query, e),
        new cl(t.firestore, t.converter, ps(t._query, e)));
  }
  _getQueryConstraints() {
    return this._queryConstraints;
  }
  _getOperator() {
    return "and" === this.type ? "and" : "or";
  }
}
function Kl(t, e, n) {
  if ("string" == typeof (n = Ut(n))) {
    if ("" === n)
      throw new Un(
        Fn.INVALID_ARGUMENT,
        "Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.",
      );
    if (!hs(e) && -1 !== n.indexOf("/"))
      throw new Un(
        Fn.INVALID_ARGUMENT,
        `Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${n}' contains a '/' character.`,
      );
    const r = e.path.child(ur.fromString(n));
    if (!dr.isDocumentKey(r))
      throw new Un(
        Fn.INVALID_ARGUMENT,
        `Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${r}' is not because it has an odd number of segments (${r.length}).`,
      );
    return Si(t, new dr(r));
  }
  if (n instanceof ul) return Si(t, n._key);
  throw new Un(
    Fn.INVALID_ARGUMENT,
    `Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${nl(n)}.`,
  );
}
function Xl(t, e) {
  if (!Array.isArray(t) || 0 === t.length)
    throw new Un(
      Fn.INVALID_ARGUMENT,
      `Invalid Query. A non-empty array is required for '${e.toString()}' filters.`,
    );
}
function Yl(t, e) {
  const n = (function (t, e) {
    for (const n of t)
      for (const t of n.getFlattenedFilters())
        if (e.indexOf(t.op) >= 0) return t.op;
    return null;
  })(
    t.filters,
    (function (t) {
      switch (t) {
        case "!=":
          return ["!=", "not-in"];
        case "array-contains-any":
        case "in":
          return ["not-in"];
        case "not-in":
          return ["array-contains-any", "in", "not-in", "!="];
        default:
          return [];
      }
    })(e.op),
  );
  if (null !== n)
    throw n === e.op
      ? new Un(
          Fn.INVALID_ARGUMENT,
          `Invalid query. You cannot use more than one '${e.op.toString()}' filter.`,
        )
      : new Un(
          Fn.INVALID_ARGUMENT,
          `Invalid query. You cannot use '${e.op.toString()}' filters with '${n.toString()}' filters.`,
        );
}
class Zl {
  convertValue(t, e = "none") {
    switch (mi(t)) {
      case 0:
        return null;
      case 1:
        return t.booleanValue;
      case 2:
        return Qr(t.integerValue || t.doubleValue);
      case 3:
        return this.convertTimestamp(t.timestampValue);
      case 4:
        return this.convertServerTimestamp(t, e);
      case 5:
        return t.stringValue;
      case 6:
        return this.convertBytes(Jr(t.bytesValue));
      case 7:
        return this.convertReference(t.referenceValue);
      case 8:
        return this.convertGeoPoint(t.geoPointValue);
      case 9:
        return this.convertArray(t.arrayValue, e);
      case 11:
        return this.convertObject(t.mapValue, e);
      case 10:
        return this.convertVectorValue(t.mapValue);
      default:
        throw On();
    }
  }
  convertObject(t, e) {
    return this.convertObjectMap(t.fields, e);
  }
  convertObjectMap(t, e = "none") {
    const n = {};
    return (
      Br(t, (t, r) => {
        n[t] = this.convertValue(r, e);
      }),
      n
    );
  }
  convertVectorValue(t) {
    var e, n, r;
    const i =
      null ===
        (r =
          null ===
            (n =
              null === (e = t.fields) || void 0 === e
                ? void 0
                : e[pi].arrayValue) || void 0 === n
            ? void 0
            : n.values) || void 0 === r
        ? void 0
        : r.map((t) => Qr(t.doubleValue));
    return new El(i);
  }
  convertGeoPoint(t) {
    return new bl(Qr(t.latitude), Qr(t.longitude));
  }
  convertArray(t, e) {
    return (t.values || []).map((t) => this.convertValue(t, e));
  }
  convertServerTimestamp(t, e) {
    switch (e) {
      case "previous":
        const n = si(t);
        return null == n ? null : this.convertValue(n, e);
      case "estimate":
        return this.convertTimestamp(oi(t));
      default:
        return null;
    }
  }
  convertTimestamp(t) {
    const e = Zr(t);
    return new sr(e.seconds, e.nanos);
  }
  convertDocumentKey(t, e) {
    const n = ur.fromString(t);
    Pn(ua(n));
    const r = new ui(n.get(1), n.get(3)),
      i = new dr(n.popFirst(5));
    return (
      r.isEqual(e) ||
        Rn(
          `Document ${i} contains a document reference within a different database (${r.projectId}/${r.database}) which is not supported. It will be treated as a reference in the current database (${e.projectId}/${e.database}) instead.`,
        ),
      i
    );
  }
}
class Ql {
  constructor(t, e) {
    (this.hasPendingWrites = t), (this.fromCache = e);
  }
  isEqual(t) {
    return (
      this.hasPendingWrites === t.hasPendingWrites &&
      this.fromCache === t.fromCache
    );
  }
}
class Jl extends Bl {
  constructor(t, e, n, r, i, s) {
    super(t, e, n, r, s),
      (this._firestore = t),
      (this._firestoreImpl = t),
      (this.metadata = i);
  }
  exists() {
    return super.exists();
  }
  data(t = {}) {
    if (this._document) {
      if (this._converter) {
        const e = new th(
          this._firestore,
          this._userDataWriter,
          this._key,
          this._document,
          this.metadata,
          null,
        );
        return this._converter.fromFirestore(e, t);
      }
      return this._userDataWriter.convertValue(
        this._document.data.value,
        t.serverTimestamps,
      );
    }
  }
  get(t, e = {}) {
    if (this._document) {
      const n = this._document.data.field(zl("DocumentSnapshot.get", t));
      if (null !== n)
        return this._userDataWriter.convertValue(n, e.serverTimestamps);
    }
  }
}
class th extends Jl {
  data(t = {}) {
    return super.data(t);
  }
}
class eh {
  constructor(t, e, n, r) {
    (this._firestore = t),
      (this._userDataWriter = e),
      (this._snapshot = r),
      (this.metadata = new Ql(r.hasPendingWrites, r.fromCache)),
      (this.query = n);
  }
  get docs() {
    const t = [];
    return this.forEach((e) => t.push(e)), t;
  }
  get size() {
    return this._snapshot.docs.size;
  }
  get empty() {
    return 0 === this.size;
  }
  forEach(t, e) {
    this._snapshot.docs.forEach((n) => {
      t.call(
        e,
        new th(
          this._firestore,
          this._userDataWriter,
          n.key,
          n,
          new Ql(
            this._snapshot.mutatedKeys.has(n.key),
            this._snapshot.fromCache,
          ),
          this.query.converter,
        ),
      );
    });
  }
  docChanges(t = {}) {
    const e = !!t.includeMetadataChanges;
    if (e && this._snapshot.excludesMetadataChanges)
      throw new Un(
        Fn.INVALID_ARGUMENT,
        "To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().",
      );
    return (
      (this._cachedChanges &&
        this._cachedChangesIncludeMetadataChanges === e) ||
        ((this._cachedChanges = (function (t, e) {
          if (t._snapshot.oldDocs.isEmpty()) {
            let e = 0;
            return t._snapshot.docChanges.map((n) => {
              const r = new th(
                t._firestore,
                t._userDataWriter,
                n.doc.key,
                n.doc,
                new Ql(
                  t._snapshot.mutatedKeys.has(n.doc.key),
                  t._snapshot.fromCache,
                ),
                t.query.converter,
              );
              return (
                n.doc, { type: "added", doc: r, oldIndex: -1, newIndex: e++ }
              );
            });
          }
          {
            let n = t._snapshot.oldDocs;
            return t._snapshot.docChanges
              .filter((t) => e || 3 !== t.type)
              .map((e) => {
                const r = new th(
                  t._firestore,
                  t._userDataWriter,
                  e.doc.key,
                  e.doc,
                  new Ql(
                    t._snapshot.mutatedKeys.has(e.doc.key),
                    t._snapshot.fromCache,
                  ),
                  t.query.converter,
                );
                let i = -1,
                  s = -1;
                return (
                  0 !== e.type &&
                    ((i = n.indexOf(e.doc.key)), (n = n.delete(e.doc.key))),
                  1 !== e.type &&
                    ((n = n.add(e.doc)), (s = n.indexOf(e.doc.key))),
                  { type: nh(e.type), doc: r, oldIndex: i, newIndex: s }
                );
              });
          }
        })(this, e)),
        (this._cachedChangesIncludeMetadataChanges = e)),
      this._cachedChanges
    );
  }
}
function nh(t) {
  switch (t) {
    case 0:
      return "added";
    case 2:
    case 3:
      return "modified";
    case 1:
      return "removed";
    default:
      return On();
  }
}
class rh extends Zl {
  constructor(t) {
    super(), (this.firestore = t);
  }
  convertBytes(t) {
    return new yl(t);
  }
  convertReference(t) {
    const e = this.convertDocumentKey(t, this.firestore._databaseId);
    return new ul(this.firestore, null, e);
  }
}
function ih(t, e, n, ...r) {
  t = rl(t, ul);
  const i = rl(t.firestore, pl),
    s = Al(i);
  let o;
  return (
    (o =
      "string" == typeof (e = Ut(e)) || e instanceof vl
        ? (function (t, e, n, r, i, s) {
            const o = t.ju(1, e, n),
              a = [Ol(e, r, n)],
              c = [i];
            if (s.length % 2 != 0)
              throw new Un(
                Fn.INVALID_ARGUMENT,
                `Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`,
              );
            for (let t = 0; t < s.length; t += 2)
              a.push(Ol(e, s[t])), c.push(s[t + 1]);
            const u = [],
              l = Mi.empty();
            for (let t = a.length - 1; t >= 0; --t)
              if (!Ul(u, a[t])) {
                const e = a[t];
                let n = c[t];
                n = Ut(n);
                const r = o.Uu(e);
                if (n instanceof Dl) u.push(e);
                else {
                  const t = Ll(n, r);
                  null != t && (u.push(e), l.set(e, t));
                }
              }
            const h = new $r(u);
            return new Sl(l, h, o.fieldTransforms);
          })(s, "updateDoc", t._key, e, n, r)
        : (function (t, e, n, r) {
            const i = t.ju(1, e, n);
            xl("Data must be an object, but it was:", i, r);
            const s = [],
              o = Mi.empty();
            Br(r, (t, r) => {
              const a = Vl(e, t, n);
              r = Ut(r);
              const c = i.Uu(a);
              if (r instanceof Dl) s.push(a);
              else {
                const t = Ll(r, c);
                null != t && (s.push(a), o.set(a, t));
              }
            });
            const a = new $r(s);
            return new Sl(o, a, i.fieldTransforms);
          })(s, "updateDoc", t._key, e)),
    sh(i, [o.toMutation(t._key, Zs.exists(!0))])
  );
}
function sh(t, e) {
  return (function (t, e) {
    const n = new Bn();
    return (
      t.asyncQueue.enqueueAndForget(async () =>
        (async function (t, e, n) {
          const r = Uu(t);
          try {
            const t = await (function (t, e) {
              const n = Vn(t),
                r = sr.now(),
                i = e.reduce((t, e) => t.add(e.key), Ms());
              let s, o;
              return n.persistence
                .runTransaction("Locally write mutations", "readwrite", (t) => {
                  let a = Ss(),
                    c = Ms();
                  return n.ds
                    .getEntries(t, i)
                    .next((t) => {
                      (a = t),
                        a.forEach((t, e) => {
                          e.isValidDocument() || (c = c.add(t));
                        });
                    })
                    .next(() => n.localDocuments.getOverlayedDocuments(t, a))
                    .next((i) => {
                      s = i;
                      const o = [];
                      for (const t of e) {
                        const e = ro(t, s.get(t.key).overlayedDocument);
                        null != e &&
                          o.push(
                            new oo(
                              t.key,
                              e,
                              xi(e.value.mapValue),
                              Zs.exists(!0),
                            ),
                          );
                      }
                      return n.mutationQueue.addMutationBatch(t, r, o, e);
                    })
                    .next((e) => {
                      o = e;
                      const r = e.applyToLocalDocumentSet(s, c);
                      return n.documentOverlayCache.saveOverlays(
                        t,
                        e.batchId,
                        r,
                      );
                    });
                })
                .then(() => ({ batchId: o.batchId, changes: Cs(s) }));
            })(r.localStore, e);
            r.sharedClientState.addPendingMutation(t.batchId),
              (function (t, e, n) {
                let r = t.Wa[t.currentUser.toKey()];
                r || (r = new zr(Qn)),
                  (r = r.insert(e, n)),
                  (t.Wa[t.currentUser.toKey()] = r);
              })(r, t.batchId, n),
              await Ou(r, t.changes),
              await Uc(r.remoteStore);
          } catch (t) {
            const e = Qc(t, "Failed to persist write");
            n.reject(e);
          }
        })(
          await (function (t) {
            return Ku(t).then((t) => t.syncEngine);
          })(t),
          e,
          n,
        ),
      ),
      n.promise
    );
  })(gl(t), e);
}
new WeakMap(),
  (function (t, e = !0) {
    (An = "11.6.0"),
      Xe(
        new Bt(
          "firestore",
          (t, { instanceIdentifier: n, options: r }) => {
            const i = t.getProvider("app").getImmediate(),
              s = new pl(
                new qn(t.getProvider("auth-internal")),
                new Kn(i, t.getProvider("app-check-internal")),
                (function (t, e) {
                  if (
                    !Object.prototype.hasOwnProperty.apply(t.options, [
                      "projectId",
                    ])
                  )
                    throw new Un(
                      Fn.INVALID_ARGUMENT,
                      '"projectId" not provided in firebase.initializeApp.',
                    );
                  return new ui(t.options.projectId, e);
                })(i, n),
                i,
              );
            return (
              (r = Object.assign({ useFetchStreams: e }, r)),
              s._setSettings(r),
              s
            );
          },
          "PUBLIC",
        ).setMultipleInstances(!0),
      ),
      Je(_n, kn, t),
      Je(_n, kn, "esm2017");
  })(),
  Je("firebase", "11.6.0", "app");
const oh = ch;
!(function () {
  const t = ch,
    e = hh();
  for (;;)
    try {
      if (
        358279 ==
        -parseInt(t(294)) / 1 +
          -parseInt(t(286)) / 2 +
          (-parseInt(t(296)) / 3) * (-parseInt(t(300)) / 4) +
          parseInt(t(302)) / 5 +
          -parseInt(t(298)) / 6 +
          (parseInt(t(292)) / 7) * (-parseInt(t(289)) / 8) +
          parseInt(t(287)) / 9
      )
        break;
      e.push(e.shift());
    } catch (t) {
      e.push(e.shift());
    }
})();
const ah = oh(295);
function ch(t, e) {
  const n = hh();
  return (ch = function (t, e) {
    return n[(t -= 285)];
  })(t, e);
}
const uh = {
    apiKey: oh(301),
    authDomain: "dfms-81821.firebaseapp.com",
    projectId: oh(297),
    storageBucket: "dfms-81821.appspot.com",
    messagingSenderId: oh(299),
    appId: oh(288),
    measurementId: "G-RSWQ3659YC",
  },
  lh = oh(293);
function hh() {
  const t = [
    "1901880uhYWPc",
    "https://recaptchaenterprise.googleapis.com/v1/projects/bargad-dev-dfms-prj/assessments?key=",
    "318626AhRmmj",
    "11614599oIRDof",
    "1:386813041715:web:c23420bfaae0d9f26b1746",
    "168GUIyJD",
    "AIzaSyDCk6zVdYoUS1OBi-oHABzKCxZdsblwvlI",
    "https://www.google.com/recaptcha/enterprise.js?render=",
    "115157grAHwZ",
    "6Lf46bwmAAAAAEiXqR4obbJUmNtTIynuvjKOxbHP",
    "630249MCUgZu",
    "http://127.0.0.1:8003/api/v1/event",
    "3pMPSPr",
    "dfms-81821",
    "1972188fUqdEl",
    "386813041715",
    "604492mqZPHq",
    "AIzaSyAddbjAZMq-xGMZdP1iBkDnFgTK8UGPOrg",
  ];
  return (hh = function () {
    return t;
  })();
}
const dh = oh(291) + lh,
  fh = oh(290),
  ph = oh(285) + fh,
  mh = gh;
function gh(t, e) {
  const n = Ed();
  return (gh = function (t, e) {
    return n[(t -= 181)];
  })(t, e);
}
let yh;
async function vh(t, e) {
  const n = gh;
  if (
    (await new Promise((t) => setTimeout(t, 1e3)),
    fetch(ah, {
      method: n(436),
      headers: { "Content-Type": n(581), "x-api-key": e },
      body: JSON.stringify(t),
    })
      .then((t) => t[n(514)]())
      [n(324)]((t) => {
        console[n(565)]("Error:", t);
      }),
    "formTime" === t[n(692)].eventName && window[n(368)])
  ) {
    for (const { target: t, type: e, handler: r, options: i } of window[n(368)])
      t[n(443)](e, r, i);
    window[n(368)] = [];
  }
}
async function wh(t, e, n, r) {
  const i = gh;
  var s,
    o = document[i(691)](i(409));
  (o[i(238)] = dh),
    document[i(397)][i(349)](o),
    (o[i(245)] = function () {
      const o = i,
        a = document.getElementById(r.capchaId);
      a
        ? (a[o(294)] = function () {
            const r = o;
            grecaptcha[r(268)].ready(async () => {
              const i = r;
              (s = await grecaptcha[i(268)][i(415)](lh, { action: i(503) })),
                fetch(ph, {
                  method: i(436),
                  headers: { "Content-Type": "application/json" },
                  body: JSON[i(285)]({
                    event: { token: s, siteKey: lh, expectedAction: "LOGIN" },
                  }),
                })
                  .then((t) => t[i(514)]())
                  [i(725)]((r) => {
                    const s = i;
                    vh(
                      {
                        visitorId: t,
                        sessionId: e,
                        webMain: {
                          eventName: "botRiskAnalysis",
                          riskAnalysisScore: r[s(473)][s(676)],
                          reasons: r[s(473)][s(359)],
                          pageName: window[s(516)][s(546)],
                          timestamp: Date.now(),
                        },
                      },
                      n,
                    );
                  })
                  [i(324)]((t) => {
                    const e = i;
                    console[e(565)](e(414), t);
                  });
            });
          })
        : console[o(565)](o(362) + buttonId + o(667));
    });
}
async function bh(t, e) {
  const n = gh,
    r = ml(),
    i = (function (t, e, ...n) {
      if (((t = Ut(t)), Ju("collection", "path", e), t instanceof al)) {
        const r = ur.fromString(e, ...n);
        return el(r), new ll(t, null, r);
      }
      {
        if (!(t instanceof ul || t instanceof ll))
          throw new Un(
            Fn.INVALID_ARGUMENT,
            "Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore",
          );
        const r = t._path.child(ur.fromString(e, ...n));
        return el(r), new ll(t.firestore, null, r);
      }
    })(r, t),
    s = Date.now(),
    o = s - 1e4 - 1e3 * e[n(361)],
    a = (function (t, e, ...n) {
      let r = [];
      e instanceof Gl && r.push(e),
        (r = r.concat(n)),
        (function (t) {
          const e = t.filter((t) => t instanceof $l).length,
            n = t.filter((t) => t instanceof Hl).length;
          if (e > 1 || (e > 0 && n > 0))
            throw new Un(
              Fn.INVALID_ARGUMENT,
              "InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.",
            );
        })(r);
      for (const e of r) t = e._apply(t);
      return t;
    })(
      i,
      Wl(n(653), "==", e[n(653)]),
      Wl(n(325), "==", e[n(325)]),
      Wl("timestamp", ">=", o),
      Wl(n(375), "<=", s),
    ),
    c = await (function (t) {
      t = rl(t, cl);
      const e = rl(t.firestore, pl),
        n = gl(e),
        r = new rh(e);
      return (
        (function (t) {
          if ("L" === t.limitType && 0 === t.explicitOrderBy.length)
            throw new Un(
              Fn.UNIMPLEMENTED,
              "limitToLast() queries require specifying at least one orderBy() clause",
            );
        })(t._query),
        Yu(n, t._query).then((n) => new eh(e, r, t, n))
      );
    })(a);
  if (c[n(192)] > 0) {
    const i = c.docs[0],
      o = hl(r, t, i.id);
    e[n(361)] <= i[n(422)]().timeSpentInSeconds
      ? await ih(o, {
          timestamp: s,
          timeSpentInSeconds: e.timeSpentInSeconds + i[n(422)]()[n(361)],
        })
      : await ih(o, { timestamp: s, timeSpentInSeconds: e[n(361)] });
  } else {
    const r = await (function (t, e) {
      const n = rl(t.firestore, pl),
        r = hl(t),
        i = (function (t, e, n) {
          let r;
          return (
            (r = t
              ? n && (n.merge || n.mergeFields)
                ? t.toFirestore(e, n)
                : t.toFirestore(e)
              : e),
            r
          );
        })(t.converter, e);
      return sh(n, [
        Nl(
          Al(t.firestore),
          "addDoc",
          r._key,
          i,
          null !== t.converter,
          {},
        ).toMutation(r._key, Zs.exists(!1)),
      ]).then(() => r);
    })(i, { ...e });
    console.log(n(693) + t + n(376) + r.id);
  }
}
function Eh(t, e, n, r) {
  const i = gh;
  var s = t.target.id || i(467);
  vh(
    {
      visitorId: e,
      sessionId: n,
      webMain: {
        eventName: i(203),
        event: t[i(462)],
        tagName: t[i(182)][i(620)],
        targetId: s,
        pageName: window[i(516)][i(546)],
        timestamp: Date[i(615)](),
      },
    },
    r,
  );
}
function Ih(t) {
  return t[gh(709)].length > 0;
}
function Th(t, e, n, r) {
  const i = gh;
  if (Ih(t))
    for (var s = t[i(709)], o = 0; o < s[i(531)]; o++) Th(s[o], e, n, r);
  else
    t[i(290)](i(507), function (t) {
      Eh(t, e, n, r);
    }),
      t[i(290)]("focus", function (t) {
        Eh(t, e, n, r);
      }),
      t[i(290)](i(224), function (t) {
        Eh(t, e, n, r);
      });
}
function Sh(t, e, n) {
  Th(document[gh(458)], t, e, n);
}
function _h(t, e, n) {
  const r = gh;
  window[r(290)](r(429), function (i) {
    const s = r;
    var o = i[s(391)] || window[s(391)],
      a = window[s(281)]()[s(247)]();
    o[s(204)](s(578), a);
    var c = o[s(435)](s(578));
    vh(
      {
        visitorId: t,
        sessionId: e,
        webMain: {
          eventName: "clipboardEvent",
          event: "Copy",
          value: c,
          pageName: window[s(516)].href,
          timestamp: Date[s(615)](),
        },
      },
      n,
    );
  }),
    window[r(290)](r(584), function (i) {
      const s = r;
      var o = (i[s(391)] || window[s(391)])[s(435)]("text/plain");
      vh(
        {
          visitorId: t,
          sessionId: e,
          webMain: {
            eventName: s(541),
            event: "Paste",
            value: o,
            pageName: window[s(516)][s(546)],
            timestamp: Date.now(),
          },
        },
        n,
      );
    }),
    window[r(290)](r(669), function (i) {
      const s = r;
      var o = i[s(391)] || window[s(391)],
        a = window[s(281)]()[s(247)]();
      o.setData(s(578), a);
      var c = o[s(435)]("text/plain");
      vh(
        {
          visitorId: t,
          sessionId: e,
          webMain: {
            eventName: s(541),
            event: s(365),
            value: c,
            pageName: window[s(516)][s(546)],
            timestamp: Date.now(),
          },
        },
        n,
      );
    });
}
function kh(t, e, n) {
  const r = gh,
    i = !!navigator[r(557)] && navigator[r(557)];
  vh(
    {
      visitorId: t,
      sessionId: e,
      webMain: {
        eventName: r(557),
        timestamp: Date[r(615)](),
        pageName: window[r(516)].href,
        doNotTrack: i,
      },
    },
    n,
  );
}
!(function () {
  const t = gh,
    e = Ed();
  for (;;)
    try {
      if (
        206608 ==
        (-parseInt(t(672)) / 1) * (-parseInt(t(232)) / 2) +
          parseInt(t(500)) / 3 +
          (-parseInt(t(386)) / 4) * (-parseInt(t(700)) / 5) +
          -parseInt(t(583)) / 6 +
          (-parseInt(t(189)) / 7) * (-parseInt(t(612)) / 8) +
          (-parseInt(t(244)) / 9) * (parseInt(t(442)) / 10) +
          -parseInt(t(519)) / 11
      )
        break;
      e.push(e.shift());
    } catch (t) {
      e.push(e.shift());
    }
})(),
  Qe(uh),
  (window._bargadHandlers = window._bargadHandlers || []),
  (function () {
    const t = gh,
      e = EventTarget[t(479)].addEventListener;
    EventTarget[t(479)].addEventListener = function (n, r, i) {
      const s = t;
      window[s(368)][s(528)]({ target: this, type: n, handler: r, options: i }),
        e.call(this, n, r, i);
    };
  })();
let Ch = !1,
  Ah = !1,
  Nh = !1,
  Dh = !1;
function Lh(t, e, n, r) {
  const i = gh;
  var s;
  if (t && t[i(527)])
    if (
      (t[i(527)] === i(603)
        ? (Ch = t[i(462)] === i(394))
        : t[i(527)] === i(613)
          ? (Ah = t[i(462)] === i(394))
          : t[i(527)] === i(383) && (Nh = "keydown" === t[i(462)]),
      "keyup" === t.type)
    )
      t[i(527)] === i(603) && (Ch = !1),
        t[i(527)] === i(383) && (Nh = !1),
        t[i(527)] === i(613) && (Ah = !1);
    else {
      let o =
        ((s = t[i(527)]),
        !isNaN(parseFloat(s)) && isFinite(s) ? i(521) : i(659));
      if (
        (Ch || Ah || Nh || t.metaKey) &&
        t[i(527)] !== i(603) &&
        t[i(527)] !== i(383) &&
        "Alt" !== t[i(527)]
      ) {
        let s = "";
        Ch && (s += i(293)),
          Nh && (s += "Shift+"),
          Ah && (s += i(344)),
          (Dh = !0),
          Nh
            ? "$" === t[i(527)] || "&" === t[i(527)]
              ? ((o = i(248)),
                vh(
                  {
                    visitorId: e,
                    sessionId: n,
                    webMain: {
                      eventName: i(590),
                      event: "Special character",
                      keyType: o,
                      keyName: t.key,
                      keyAction: t[i(462)],
                      keyCode: t[i(527)],
                      pageName: window[i(516)][i(546)],
                      timestamp: Date[i(615)](),
                    },
                  },
                  r,
                ))
              : ((o = i(577)),
                vh(
                  {
                    visitorId: e,
                    sessionId: n,
                    webMain: {
                      eventName: i(590),
                      event: "Key combination",
                      keyType: o,
                      keyName: t[i(527)],
                      keyAction: t[i(462)],
                      keyCode: s + t[i(527)],
                      pageName: window[i(516)].href,
                      timestamp: Date[i(615)](),
                    },
                  },
                  r,
                ))
            : ((o = "Combination"),
              vh(
                {
                  visitorId: e,
                  sessionId: n,
                  webMain: {
                    eventName: i(590),
                    event: i(577),
                    keyType: o,
                    keyName: t.key,
                    keyAction: t[i(462)],
                    pageName: window[i(516)][i(546)],
                    keyCode: s + t.key,
                    timestamp: Date.now(),
                  },
                },
                r,
              ));
      } else {
        if (!t[i(527)]) return;
        t[i(527)] === i(603) ||
          t[i(527)] === i(383) ||
          t[i(527)] === i(613) ||
          t.key[i(632)](i(660)) ||
          t[i(527)] === i(707) ||
          "Delete" === t.key ||
          t[i(527)] === i(339) ||
          (t[i(462)] === i(654)
            ? (Dh = !Dh && Dh)
            : vh(
                {
                  visitorId: e,
                  sessionId: n,
                  webMain: {
                    eventName: i(590),
                    event: "Key event",
                    keyType: o,
                    keyName: " " === t.key ? i(518) : t[i(527)],
                    keyAction: t[i(462)],
                    keyCode: t[i(256)],
                    pageName: window.location[i(546)],
                    timestamp: Date[i(615)](),
                  },
                },
                r,
              ));
      }
    }
}
function Rh(t, e, n) {
  const r = gh;
  window[r(290)](r(654), function (r) {
    Lh(r, t, e, n);
  }),
    window[r(290)]("keydown", function (r) {
      Lh(r, t, e, n);
    });
}
function Mh(t, e, n) {
  !(function (n) {
    const r = gh;
    var i = document[r(623)]("*");
    let s = [],
      o = null;
    for (const t of i)
      try {
        o = t;
        const e = {
          tagName: t[r(620)],
          id: t.id,
          className: t[r(677)],
          src: t[r(238)] || null,
        };
        s[r(528)](e);
      } catch (t) {
        console[r(304)](t);
      }
    vh(
      {
        visitorId: t,
        sessionId: e,
        htmlElements: s,
        webMain: {
          eventName: r(203),
          pageName: window[r(516)][r(546)],
          timestamp: Date[r(615)](),
        },
      },
      n,
    );
  })(n);
}
function xh(t, e, n) {
  const r = gh;
  function i(r) {
    const i = gh;
    vh(
      {
        visitorId: t,
        sessionId: e,
        webMain: {
          eventName: i(675),
          event: r[i(462)],
          elementId: r.target.id,
          tagName: r[i(182)][i(620)],
          pageName: window[i(516)][i(546)],
          timestamp: Date[i(615)](),
        },
      },
      n,
    );
  }
  document[r(290)]("click", i), document[r(290)](r(520), i);
}
function Oh(t, e, n) {
  const r = gh;
  ("mediaDevices" in navigator &&
    (navigator[r(450)].getUserMedia || navigator[r(450)].enumerateDevices)) ||
  ((r(430) in window || r(724) in window) && r(450) in navigator)
    ? (function (t, e, n) {
        const r = gh,
          i =
            (new (window.AudioContext ||
              window[r(724)] ||
              window[r(221)] ||
              window[r(721)])(),
            async () => {
              const i = r;
              try {
                await navigator[i(450)][i(573)]({ audio: !0 }), s();
              } catch (r) {
                vh(
                  {
                    visitorId: t,
                    sessionId: e,
                    webMain: {
                      eventName: i(308),
                      audioDevices: "Permission denied",
                      pageName: window.location[i(546)],
                      timestamp: Date[i(615)](),
                    },
                  },
                  n,
                ),
                  console.error(i(657), r),
                  s();
              }
            }),
          s = async () => {
            const i = r;
            try {
              const r = [];
              (await navigator[i(450)].enumerateDevices())
                .filter((t) => t[i(593)] === i(183) || t[i(593)] === i(342))
                [i(434)]((t, e) => {
                  const n = i;
                  if (t[n(666)]) {
                    const e = {
                      deviceId: t[n(427)],
                      label: t.label,
                      groupId: t.groupId,
                    };
                    r.push(e);
                  }
                }),
                r[i(531)] > 0 &&
                  vh(
                    {
                      visitorId: t,
                      sessionId: e,
                      audioDevices: r,
                      webMain: {
                        eventName: i(308),
                        pageName: window[i(516)][i(546)],
                        timestamp: Date[i(615)](),
                      },
                    },
                    n,
                  );
            } catch (t) {
              console[i(565)](i(225), t);
            }
          };
        navigator[r(470)] && navigator[r(470)].query
          ? navigator[r(470)]
              [r(562)]({ name: r(426) })
              .then((t) => {
                const e = r;
                t[e(343)] === e(486)
                  ? s()
                  : (t[e(343)] === e(404) || t.state === e(570)) && i();
              })
              [r(324)]((t) => {
                i();
              })
          : i();
      })(t, e, n)
    : console[r(304)](
        "Web Audio API or mediaDevices is not supported in this browser.",
      );
}
var Ph = function () {
  const t = gh;
  var e = document[t(691)](t(626));
  return !(!e.getContext || !e[t(558)]("2d"));
};
function Vh(t, e, n) {
  const r = gh;
  vh(
    {
      visitorId: t,
      sessionId: e,
      webMain: {
        eventName: r(374),
        canvasSupported: Ph(),
        pageName: window.location[r(546)],
        timestamp: Date.now(),
      },
    },
    n,
  );
}
function Fh(t, e, n) {
  const r = gh;
  vh(
    {
      visitorId: t,
      sessionId: e,
      webMain: {
        eventName: "cookiesEnabled",
        timestamp: Date[r(615)](),
        pageName: window[r(516)][r(546)],
        cookies: navigator[r(608)] ? "Enabled" : r(665),
      },
    },
    n,
  );
}
function Uh(t, e, n) {
  !(function () {
    const r = gh,
      i = navigator[r(493)] || r(197);
    vh(
      {
        visitorId: t,
        sessionId: e,
        webMain: {
          eventName: r(523),
          deviceMemory: i,
          pageName: window[r(516)][r(546)],
          timestamp: Date[r(615)](),
        },
      },
      n,
    );
  })();
}
function Bh(t, e, n) {
  !(function () {
    const r = gh;
    vh(
      {
        visitorId: t,
        sessionId: e,
        webMain: {
          eventName: "displaySettings",
          displaySettingsResolution:
            window[r(656)][r(352)] + "x" + window[r(656)][r(544)],
          displaySettingsMaxTouchPoints: navigator[r(699)],
          displaySettingsColorDepth: window[r(656)][r(689)],
          pageName: window[r(516)][r(546)],
          timestamp: Date[r(615)](),
        },
      },
      n,
    );
  })();
}
function jh(t, e, n) {
  new MutationObserver(function (r) {
    const i = gh;
    r[i(434)]((r) => {
      const s = i;
      "childList" === r[s(462)] &&
        r[s(223)][s(434)]((r) => {
          const i = s;
          r[i(620)] === i(537) &&
            vh(
              {
                visitorId: t,
                sessionId: e,
                webMain: {
                  eventName: "scriptLoaded",
                  event: "Script dynamically loaded",
                  src: r[i(238)],
                  type: r.type,
                  pageName: window[i(516)][i(546)],
                  timestamp: Date[i(615)](),
                },
              },
              n,
            );
        });
    });
  }).observe(document.documentElement, { childList: !0, subtree: !0 });
}
function zh(t, e, n) {
  const r = gh;
  document[r(372)]
    ? (function () {
        const r = gh,
          i = [];
        document[r(372)].forEach((t) => {
          const e = r,
            n = {
              name: t[e(398)],
              style: t.style,
              weight: t[e(576)],
              stretch: t[e(187)],
              unicodeRange: t[e(595)],
            };
          i[e(528)](n);
        }),
          vh(
            {
              visitorId: t,
              sessionId: e,
              fonts: i,
              webMain: {
                eventName: "fonts",
                pageName: window[r(516)][r(546)],
                timestamp: Date.now(),
              },
            },
            n,
          );
      })()
    : console.log(r(392));
}
const Gh = new WeakSet();
function qh(t, e, n, r = {}) {
  const { submitId: i, emailId: s, mobileId: o } = r,
    a = Gh,
    c = () => {
      const r = gh,
        c = document[r(315)](i);
      if (!c) return;
      const u = c[r(481)](r(316));
      if (!u) return;
      if (a.has(u)) return;
      let l, h;
      a[r(311)](u),
        u[r(290)]("focusin", () => {
          !l && (l = new Date());
        }),
        c.addEventListener(r(224), () => {
          const i = r,
            a = document[i(315)](s),
            c = a ? a[i(690)] : null,
            u = document.getElementById(o),
            d = u ? u[i(690)][i(639)](/\D/g, "") : null;
          if (((h = new Date()), l && h)) {
            const r = (h - l) / 1e3;
            vh(
              {
                visitorId: t,
                sessionId: e,
                webMain: {
                  eventName: i(366),
                  timeTaken: r,
                  pageName: window.location[i(546)],
                  timestamp: Date[i(615)](),
                  email: c,
                  ip: yh,
                  mobile: d,
                },
              },
              n,
            ),
              (l = null),
              (h = null);
          }
        });
    };
  (() => {
    const t = gh;
    new MutationObserver((t) => {
      const e = gh;
      for (const n of t)
        if (n[e(462)] === e(502))
          for (const t of n[e(223)])
            t instanceof HTMLElement &&
              (t[e(566)]?.("#" + i) || (t.id === i && t)) &&
              c();
    })[t(634)](document[t(458)], { childList: !0, subtree: !0 });
  })(),
    c();
}
function Hh(t, e, n) {
  const r = gh;
  var i = function () {
    const t = gh;
    try {
      var e = (function () {
          const t = gh;
          var e = document[t(691)](t(626)),
            n = null;
          try {
            n = e[t(558)](t(560)) || e[t(558)](t(697));
          } catch (t) {}
          return !n && (n = null), n;
        })(),
        n = e.getExtension("WEBGL_debug_renderer_info"),
        r = e.getParameter(n[t(401)]) + "~" + e[t(193)](n[t(438)]);
      return (
        (function (t) {
          const e = gh;
          var n = t[e(597)](e(272));
          null != n && n[e(710)]();
        })(e),
        r
      );
    } catch (t) {
      return null;
    }
  };
  if (typeof WebGLRenderingContext !== r(681)) {
    const s = document[r(691)]("canvas"),
      o = s[r(558)](r(560)) || s[r(558)](r(697)),
      a = o && o[r(193)](o.RENDERER);
    a
      ? (function (r) {
          const s = gh;
          vh(
            {
              visitorId: t,
              sessionId: e,
              webMain: {
                eventName: s(371),
                graphicCardRenderer: r,
                webGLVendorAndRenderer: i(),
                pageName: window[s(516)][s(546)],
                timestamp: Date[s(615)](),
              },
            },
            n,
          );
        })(a)
      : console.log(r(525));
  } else console[r(304)]("WebGL not supported by this browser.");
}
function Wh(t, e, n) {
  !(async function (t, e, n) {
    const r = gh,
      i = await (async function () {
        const t = gh;
        try {
          const e = await fetch(t(216));
          return (await e[t(514)]()).ip || "";
        } catch (e) {
          return console[t(565)](t(217), e), "";
        }
      })();
    (yh = i),
      vh(
        {
          visitorId: t,
          sessionId: e,
          webMain: {
            eventName: r(433),
            globalIP: i,
            pageName: window[r(516)][r(546)],
            timestamp: Date[r(615)](),
          },
        },
        n,
      );
  })(t, e, n);
}
var $h,
  Kh,
  Xh = {
    af: mh(201),
    sq: mh(196),
    an: mh(617),
    ar: mh(463),
    "ar-dz": "Arabic (Algeria)",
    "ar-bh": mh(299),
    "ar-eg": mh(276),
    "ar-iq": mh(550),
    "ar-jo": mh(445),
    "ar-kw": mh(571),
    "ar-lb": mh(377),
    "ar-ly": mh(453),
    "ar-ma": "Arabic (Morocco)",
    "ar-om": mh(628),
    "ar-qa": "Arabic (Qatar)",
    "ar-sa": mh(278),
    "ar-sy": mh(482),
    "ar-tn": mh(222),
    "ar-ae": "Arabic (U.A.E.)",
    "ar-ye": mh(262),
    hy: mh(594),
    as: mh(444),
    ast: mh(469),
    az: mh(647),
    eu: mh(621),
    bg: mh(205),
    be: "Belarusian",
    bn: mh(420),
    bs: mh(720),
    br: mh(591),
    bg: mh(205),
    my: mh(588),
    ca: mh(379),
    ch: mh(242),
    ce: "Chechen",
    zh: mh(646),
    "zh-hk": mh(492),
    "zh-cn": "Chinese (PRC)",
    "zh-sg": mh(283),
    "zh-tw": mh(364),
    cv: mh(673),
    co: mh(289),
    cr: mh(472),
    hr: mh(327),
    cs: "Czech",
    da: mh(230),
    nl: "Dutch (Standard)",
    "nl-be": mh(501),
    en: "English",
    "en-au": mh(432),
    "en-bz": mh(412),
    "en-ca": mh(266),
    "en-ie": "English (Ireland)",
    "en-jm": "English (Jamaica)",
    "en-nz": mh(549),
    "en-ph": mh(559),
    "en-za": mh(261),
    "en-tt": mh(712),
    "en-gb": mh(302),
    "en-us": mh(572),
    "en-zw": mh(498),
    eo: mh(633),
    et: mh(312),
    fo: mh(688),
    fa: mh(703),
    fj: mh(596),
    fi: mh(378),
    fr: "French (Standard)",
    "fr-be": mh(350),
    "fr-ca": mh(449),
    "fr-fr": "French (France)",
    "fr-lu": mh(702),
    "fr-mc": mh(301),
    "fr-ch": mh(568),
    fy: mh(336),
    fur: mh(631),
    gd: "Gaelic (Scots)",
    "gd-ie": mh(711),
    gl: mh(643),
    ka: "Georgian",
    de: mh(461),
    "de-at": mh(259),
    "de-de": mh(650),
    "de-li": mh(664),
    "de-lu": mh(661),
    "de-ch": mh(645),
    el: mh(490),
    gu: mh(181),
    ht: mh(271),
    he: mh(251),
    hi: mh(254),
    hu: mh(644),
    is: "Icelandic",
    id: "Indonesian",
    iu: mh(522),
    ga: "Irish",
    it: mh(454),
    "it-ch": mh(717),
    ja: mh(587),
    kn: mh(452),
    ks: "Kashmiri",
    kk: mh(257),
    km: mh(460),
    ky: mh(185),
    tlh: mh(466),
    ko: mh(354),
    "ko-kp": mh(708),
    "ko-kr": mh(552),
    la: mh(405),
    lv: mh(237),
    lt: mh(236),
    lb: "Luxembourgish",
    mk: mh(207),
    ms: "Malay",
    ml: "Malayalam",
    mt: "Maltese",
    mi: "Maori",
    mr: mh(390),
    mo: mh(243),
    nv: mh(529),
    ng: mh(556),
    ne: mh(291),
    no: mh(323),
    nb: mh(337),
    nn: "Norwegian (Nynorsk)",
    oc: mh(719),
    or: mh(619),
    om: mh(510),
    fa: mh(331),
    "fa-ir": mh(704),
    pl: mh(348),
    pt: mh(678),
    "pt-br": mh(508),
    pa: mh(199),
    "pa-in": mh(419),
    "pa-pk": "Punjabi (Pakistan)",
    qu: "Quechua",
    rm: "Rhaeto-Romanic",
    ro: "Romanian",
    "ro-mo": mh(306),
    ru: mh(607),
    "ru-mo": mh(487),
    sz: mh(437),
    sg: mh(663),
    sa: mh(610),
    sc: "Sardinian",
    gd: mh(547),
    sd: mh(448),
    si: "Singhalese",
    sr: mh(282),
    sk: "Slovak",
    sl: "Slovenian",
    so: mh(642),
    sb: mh(210),
    es: mh(682),
    "es-ar": mh(459),
    "es-bo": "Spanish (Bolivia)",
    "es-cl": mh(341),
    "es-co": mh(648),
    "es-cr": "Spanish (Costa Rica)",
    "es-do": mh(252),
    "es-ec": "Spanish (Ecuador)",
    "es-sv": mh(296),
    "es-gt": mh(624),
    "es-hn": "Spanish (Honduras)",
    "es-mx": mh(569),
    "es-ni": mh(506),
    "es-pa": mh(370),
    "es-py": mh(718),
    "es-pe": "Spanish (Peru)",
    "es-pr": mh(274),
    "es-es": mh(410),
    "es-uy": mh(668),
    "es-ve": mh(536),
    sx: mh(474),
    sw: mh(270),
    sv: mh(605),
    "sv-fi": mh(440),
    "sv-sv": mh(384),
    ta: mh(512),
    tt: mh(284),
    te: mh(330),
    th: mh(684),
    tig: mh(424),
    ts: mh(475),
    tn: "Tswana",
    tr: mh(511),
    tk: "Turkmen",
    uk: mh(694),
    hsb: mh(658),
    ur: mh(297),
    ve: mh(723),
    vi: mh(715),
    vo: mh(478),
    wa: mh(701),
    cy: mh(213),
    xh: mh(269),
    ji: "Yiddish",
    zu: mh(714),
  };
function Yh(t, e, n) {
  const r = mh,
    i = (navigator[r(592)] || [navigator[r(190)]] || 0).map(
      (t) => Xh[t.toLowerCase()] || t,
    );
  vh(
    {
      visitorId: t,
      sessionId: e,
      webMain: {
        eventName: r(220),
        timestamp: Date[r(615)](),
        pageName: window[r(516)][r(546)],
        languages: i,
      },
    },
    n,
  );
}
function Zh(t, e, n) {
  const r = mh;
  (function (t, e) {
    const n = mh,
      r = {
        setItem: localStorage[n(214)][n(497)](localStorage),
        getItem: localStorage[n(212)][n(497)](localStorage),
        removeItem: localStorage.removeItem[n(497)](localStorage),
        clear: localStorage[n(484)][n(497)](localStorage),
      };
    var i = {};
    const s = new Proxy(r.setItem, {
        apply(s, o, a) {
          const c = n;
          if ("_grecaptcha" !== a[0]) {
            const n = new CustomEvent(c(447), {
              detail: {
                visitorId: t,
                sessionId: e,
                webMain: {
                  eventName: c(396),
                  event: null === r[c(212)](a[0]) ? c(287) : c(655),
                  storageKey: a[0],
                  storageEventOldValue: r.getItem(a[0]),
                  storageEventNewValue: a[1],
                  pageName: window.location[c(546)],
                  timestamp: Date[c(615)](),
                },
              },
            });
            return (
              (i[a[0]] = a[1]),
              window.dispatchEvent(n),
              Reflect[c(652)](s, o, a)
            );
          }
        },
      }),
      o = new Proxy(r[n(495)], {
        apply(r, s, o) {
          const a = n,
            c = o[0];
          delete i[c];
          const u = new CustomEvent(a(447), {
            detail: {
              visitorId: t,
              sessionId: e,
              webMain: {
                eventName: a(396),
                event: a(696),
                storageKey: c,
                pageName: window[a(516)][a(546)],
                timestamp: Date[a(615)](),
              },
            },
          });
          return window[a(579)](u), Reflect[a(652)](r, s, o);
        },
      }),
      a = new Proxy(r[n(484)], {
        apply(r, s, o) {
          const a = n;
          Object[a(600)](i)[a(434)]((t) => {
            const e = a;
            i[t] = localStorage[e(212)](t);
          });
          const c = new CustomEvent("localstorage", {
            detail: {
              visitorId: t,
              sessionId: e,
              webMain: {
                event: a(468),
                clearedKeys: i,
                pageName: window[a(516)][a(546)],
                timestamp: Date.now(),
              },
            },
          });
          return window[a(579)](c), (i = {}), Reflect.apply(r, s, o);
        },
      });
    Object[n(208)](window, "localStorage", {
      value: Object[n(198)]({}, r, { setItem: s, removeItem: o, clear: a }),
    });
  })(t, e),
    window[r(290)]("localstorage", function (t) {
      vh(t[r(540)], n);
    });
}
function Qh(t, e, n) {
  const r = mh;
  (function (t, e) {
    const n = mh,
      r = {
        setItem: sessionStorage[n(214)][n(497)](sessionStorage),
        getItem: sessionStorage.getItem[n(497)](sessionStorage),
        removeItem: sessionStorage[n(495)][n(497)](sessionStorage),
        clear: sessionStorage[n(484)][n(497)](sessionStorage),
      };
    var i = {};
    const s = new Proxy(r.setItem, {
        apply(s, o, a) {
          const c = n,
            u = new CustomEvent(c(446), {
              detail: {
                visitorId: t,
                sessionId: e,
                webMain: {
                  eventName: c(385),
                  event: null === r[c(212)](a[0]) ? "Key set" : "Key update",
                  storageKey: a[0],
                  storageEventOldValue: r.getItem(a[0]),
                  storageEventNewValue: a[1],
                  pageName: window.location[c(546)],
                  timestamp: Date.now(),
                },
              },
            });
          return (i[a[0]] = a[1]), window[c(579)](u), Reflect.apply(s, o, a);
        },
      }),
      o = new Proxy(r[n(495)], {
        apply(r, s, o) {
          const a = n,
            c = o[0];
          delete i[c];
          const u = new CustomEvent(a(446), {
            detail: {
              visitorId: t,
              sessionId: e,
              webMain: {
                eventName: a(385),
                event: "Key removed",
                pageName: window[a(516)][a(546)],
                storageKey: c,
                timestamp: Date[a(615)](),
              },
            },
          });
          return window[a(579)](u), Reflect[a(652)](r, s, o);
        },
      }),
      a = new Proxy(r[n(484)], {
        apply(r, s, o) {
          const a = n;
          Object[a(600)](i)[a(434)]((t) => {
            const e = a;
            i[t] = sessionStorage[e(212)](t);
          });
          const c = new CustomEvent(a(446), {
            detail: {
              visitorId: t,
              sessionId: e,
              webMain: {
                event: a(468),
                eventName: a(385),
                pageName: window[a(516)][a(546)],
                storageKey: i,
                timestamp: Date[a(615)](),
              },
            },
          });
          return window[a(579)](c), (i = {}), Reflect.apply(r, s, o);
        },
      });
    Object[n(208)](window, n(334), {
      value: Object.assign({}, r, { setItem: s, removeItem: o, clear: a }),
    });
  })(t, e),
    window.addEventListener(r(446), function (t) {
      const e = r;
      console.log(e(698), t.detail), vh(t[e(540)], n);
    });
}
function Jh(t, e, n) {
  const r = mh;
  function i(r) {
    const i = gh,
      { latitude: s, longitude: o } = r.coords;
    vh(
      {
        visitorId: t,
        sessionId: e,
        webMain: {
          eventName: i(716),
          pageName: window.location[i(546)],
          locationDataLatitude: s,
          locationDataLongitude: o,
          timestamp: Date[i(615)](),
        },
      },
      n,
    );
  }
  function s() {
    const r = gh;
    vh(
      {
        visitorId: t,
        sessionId: e,
        webMain: {
          pageName: window[r(516)][r(546)],
          locationDataPermission: r(533),
          timestamp: Date.now(),
        },
      },
      n,
    );
  }
  navigator[r(470)] && navigator.permissions[r(562)]
    ? navigator[r(470)].query({ name: r(679) })[r(725)]((t) => {
        const e = r;
        t[e(343)] === e(486)
          ? navigator[e(679)].getCurrentPosition(i)
          : t.state === e(404)
            ? (navigator.geolocation[e(234)](i),
              t[e(290)]("change", (t) => {
                const n = e;
                t[n(182)][n(343)] === n(570) &&
                  (console[n(304)]("Location permission denied"), s());
              }))
            : (s(), console.log(e(553)));
      })
    : navigator.geolocation
      ? navigator[r(679)][r(234)](i)
      : console[r(304)](r(545));
}
function td(t, e, n, r, i, s) {
  const o = mh;
  clearInterval(Kh);
  var a = Date[o(615)]() - $h;
  a > 500 &&
    vh(
      {
        visitorId: r,
        sessionId: i,
        webMain: {
          eventName: "longPressEvents",
          pageName: window[o(516)][o(546)],
          event: o(513),
          targetId: t.id,
          duration: a / 1e3,
          screenX: e,
          screenY: n,
          timestamp: Date[o(615)](),
        },
      },
      s,
    );
}
function ed(t, e, n) {
  const r = mh;
  for (var i = document.querySelectorAll("*"), s = 0; s < i[r(531)]; s++) {
    var o = i[s];
    !Ih(o) &&
      (o[r(290)]("mousedown", function (n) {
        const i = r;
        var s, o, a, c, u;
        (s = n[i(182)]),
          (o = n[i(535)]),
          (a = n[i(641)]),
          (c = t),
          (u = e),
          ($h = Date[mh(615)]()),
          (Kh = setInterval(function () {
            td(s, o, a, c, u, undefined);
          }, 100));
      }),
      o[r(290)]("mouseup", function (n) {
        const i = r;
        td(n[i(182)], n[i(535)], n[i(641)], t, e), clearInterval(Kh);
      }));
  }
}
function nd(t, e, n) {
  const r = mh;
  navigator[r(450)] && navigator[r(450)][r(275)]
    ? navigator[r(450)]
        .enumerateDevices()
        [r(725)]((r) => {
          !(function (r) {
            const i = gh,
              s = r[i(292)]((t) => ({
                deviceId: t[i(427)],
                kind: t.kind,
                label: t.label,
              }));
            vh(
              {
                visitorId: t,
                sessionId: e,
                mediaDevices: s,
                webMain: {
                  eventName: i(450),
                  pageName: window[i(516)].href,
                  timestamp: Date[i(615)](),
                },
              },
              n,
            );
          })(r);
        })
        [r(324)]((t) => {
          const e = r;
          console[e(565)](e(683), t);
        })
    : console[r(304)]("Media devices API is not supported by this browser.");
}
function rd(t, e, n) {
  !(function () {
    const r = gh;
    let i = r(406),
      s = 0,
      o = r(406);
    navigator[r(335)] &&
      (navigator[r(335)].effectiveType
        ? (i = navigator.connection[r(408)])
        : navigator[r(335)][r(462)] && (i = navigator[r(335)][r(462)]),
      navigator[r(335)][r(264)] && (s = navigator.connection.downlink),
      navigator[r(335)][r(524)] && (o = navigator[r(335)][r(524)])),
      vh(
        {
          visitorId: t,
          sessionId: e,
          webMain: {
            eventName: "netInfoEvents",
            pageName: window[r(516)].href,
            connectionType: i,
            downlinkSpeed: s,
            rtt: o,
            timestamp: Date[r(615)](),
          },
        },
        n,
      ),
      navigator[r(335)] &&
        navigator[r(335)][r(290)] &&
        navigator.connection[r(290)]("change", () => {
          const i = r;
          let s = i(406),
            o = i(406);
          navigator.connection.effectiveType
            ? (s = navigator[i(335)][i(408)])
            : navigator[i(335)][i(462)] && (s = navigator[i(335)][i(462)]),
            navigator[i(335)][i(264)] && (o = navigator[i(335)][i(264)]),
            vh(
              {
                visitorId: t,
                sessionId: e,
                webMain: {
                  eventName: i(582),
                  pageName: window[i(516)].href,
                  connectionType: s,
                  downlinkSpeed: o,
                  rtt: navigator.connection[i(524)]
                    ? navigator[i(335)][i(524)]
                    : i(406),
                  timestamp: Date.now(),
                },
              },
              n,
            );
        });
  })();
}
function id(t, e, n) {
  const r = mh;
  vh(
    {
      visitorId: t,
      sessionId: e,
      webMain: {
        eventName: r(554),
        pageName: window[r(516)].href,
        timestamp: Date[r(615)](),
        numberOfCores: navigator[r(687)] || "Unknown",
      },
    },
    n,
  );
}
function sd(t, e, n) {
  const r = mh;
  let i;
  function s() {
    const r = gh,
      s = window.innerWidth > window[r(206)] ? r(246) : r(389);
    i !== s &&
      (vh(
        {
          visitorId: t,
          sessionId: e,
          webMain: {
            eventName: r(194),
            pageName: window[r(516)][r(546)],
            orientation: s,
            timestamp: Date[r(615)](),
          },
        },
        n,
      ),
      (i = s));
  }
  window[r(290)](r(267), s), window[r(290)]("resize", s);
}
function od(t, e, n) {
  !(function () {
    const r = gh,
      i = navigator[r(260)];
    let s, o;
    -1 !== i[r(480)](r(326))
      ? ((s = "Windows"), (o = i[r(300)](/Windows NT (\d+\.\d+)/)[1]))
      : -1 !== i[r(480)]("Mac")
        ? ((s = "MacOS"),
          (o = i.match(/Mac OS X (\d+\_\d+)/)[1].replace("_", ".")))
        : -1 !== i.indexOf(r(575))
          ? ((s = r(575)), (o = "Unknown"))
          : -1 !== i[r(480)](r(618))
            ? ((s = r(618)), (o = i[r(300)](/Android (\d+\.\d+)/)[1]))
            : -1 !== i.indexOf(r(240))
              ? ((s = "iOS"),
                (o = i[r(300)](/OS (\d+_\d+)/)[1].replace("_", ".")))
              : ((s = r(197)), (o = "Unknown")),
      vh(
        {
          visitorId: t,
          sessionId: e,
          webMain: {
            eventName: r(211),
            osType: s,
            osVersion: o,
            timestamp: Date[r(615)](),
          },
        },
        n,
      );
  })();
}
const ad = new Set(),
  cd = new Map();
function ud(t) {
  const e = mh;
  t && !Array[e(555)](t) && (t = [t]),
    t &&
      t[e(434)]((t) => {
        const n = e,
          r = document[n(315)](t);
        if (r && !ad[n(320)](t)) {
          const e = (function (t) {
            const e = mh,
              n = Array[e(555)](t)
                ? t[e(292)]((t) => document.getElementById(t))
                : [document[e(315)](t)],
              r = Array(n.length)[e(381)](0);
            return (
              n[e(434)]((t, n) => {
                const i = e;
                t[i(290)](i(224), function (t) {
                  r[n]++;
                });
              }),
              {
                getAttemptCount: function () {
                  const n = e;
                  return Array[n(555)](t) ? r[n(494)]() : r[0];
                },
                resetAttemptCount: function () {
                  r.fill(0);
                },
              }
            );
          })(t);
          cd[n(318)](t, e),
            r[n(290)](n(224), function (r) {
              const i = n;
              console[i(304)](i(499), t, ":", e.getAttemptCount());
            }),
            ad[n(311)](t);
        }
      });
}
function ld(t, e, n, r = {}) {
  ud(r[mh(317)]),
    (function (t, e, n, r) {
      const i = mh;
      r && !Array[i(555)](r) && (r = [r]),
        new MutationObserver(function (s) {
          const o = i;
          for (let i of s)
            if (i.type === o(502)) {
              ud(r);
              const i = [...ad][o(357)]((t) => !document.getElementById(t));
              i[o(531)] > 0 &&
                i[o(434)]((r) => {
                  const i = o,
                    s = cd[i(532)](r);
                  vh(
                    {
                      visitorId: t,
                      sessionId: e,
                      webMain: {
                        eventName: i(373),
                        pageName: window[i(516)][i(546)],
                        submitId: r,
                        otpAttempts: s[i(209)]() + 1,
                        timestamp: Date.now(),
                      },
                    },
                    n,
                  ),
                    ad.delete(r),
                    cd.delete(r);
                });
              break;
            }
        }).observe(document.documentElement, { childList: !0, subtree: !0 });
    })(t, e, n, r.otpAttempts);
}
function hd(t, e, n) {
  function r(t) {
    return new Promise((e, n) => {
      const r = gh;
      navigator.permissions
        .query({ name: t })
        [r(725)]((t) => {
          const n = r;
          e(t[n(343)] === n(486));
        })
        [r(324)]((t) => {
          n(t);
        });
    });
  }
  function i() {
    return new Promise((t, e) => {
      const n = gh;
      navigator[n(450)][n(573)]({ audio: !1, video: !0 })[n(725)](
        (e) => {
          console[n(304)](e), t(!0);
        },
        (e) => {
          const r = n;
          console[r(304)](r(565), e), t(!1);
        },
      );
    });
  }
  function s() {
    const t = gh;
    try {
      return t(517) in navigator && t(286) in navigator[t(517)];
    } catch (t) {
      return !1;
    }
  }
  !(async function () {
    const o = gh;
    await r(o(679)),
      await new Promise((t, e) => {
        const n = gh;
        navigator[n(450)][n(573)]({ audio: !0, video: !1 }).then(
          (e) => {
            console.log(e), t(!0);
          },
          (e) => {
            const r = n;
            console[r(304)](r(565), e), t(!1);
          },
        );
      }),
      await i(),
      await r(o(322)),
      s(),
      vh(
        {
          visitorId: t,
          sessionId: e,
          webMain: {
            eventName: o(489),
            pageName: window[o(516)][o(546)],
            timestamp: Date[o(615)](),
            permissionsEnabledStorage: s(),
            permissionsEnabledNotifications: await r(o(322)),
            permissionsEnabledLocation: await r(o(679)),
            permissionsEnabledVideo: await i(),
          },
        },
        n,
      );
  })();
}
function dd(t, e, n) {
  const r = mh;
  var i,
    s,
    o = 1,
    a = 1,
    c = !1;
  let u = 0,
    l = !1,
    h = null,
    d = null,
    f = null,
    p = null;
  function m(t) {
    const e = gh,
      n = t[1].clientX - t[0][e(561)];
    return t[1][e(464)], t[0][e(464)], n;
  }
  function g(t) {
    const e = gh;
    2 === t[e(403)][e(531)] &&
      ((d = t.touches), (f = t.touches), (l = !0), (u = m(t[e(403)])));
  }
  function y(t) {
    const e = gh;
    if (2 === t.touches[e(531)]) {
      const n = m(t[e(403)]);
      l &&
        ((f = t.touches),
        (p = n - u),
        (h = Math[e(727)](p) > 13 ? e(p > 0 ? 471 : 314) : null));
    }
  }
  function v(r) {
    const i = gh;
    r[i(403)].length < 2 &&
      l &&
      ((l = !1), h) &&
      vh(
        {
          visitorId: t,
          sessionId: e,
          webMain: {
            eventName: i(456),
            pageName: window.location[i(546)],
            event: "Touch pinch",
            timestamp: Date[i(615)](),
          },
          pinchZoomEvents: {
            zoomType: h,
            pinchStartX1: d[0][i(561)],
            pinchStartX2: d[1][i(561)],
            pinchStartY1: d[0][i(464)],
            pinchStartY2: d[1].clientY,
            pinchEndX1: f[0][i(561)],
            pinchEndX2: f[1].clientX,
            pinchEndY1: f[0][i(464)],
            pinchEndY2: f[1][i(464)],
            pinchDistance: p,
          },
        },
        n,
      );
  }
  function w(r) {
    const u = gh;
    r.ctrlKey
      ? (!c && ((o = a), (c = !0)),
        clearTimeout(i),
        (i = setTimeout(function () {
          const u = gh;
          (s =
            o > 0
              ? a / o > 1
                ? "Zoom In"
                : u(314)
              : a / o < 1
                ? "Zoom In"
                : u(314)),
            (c = !1),
            (i = void 0),
            vh(
              {
                visitorId: t,
                sessionId: e,
                webMain: {
                  eventName: u(456),
                  event: "Trackpad Pinch",
                  pageName: window.location.href,
                  timestamp: Date[u(615)](),
                },
                pinchZoomEvents: {
                  zoomType: s,
                  scale: Math.abs(a),
                  clientX: r[u(561)],
                  clientY: r[u(464)],
                },
              },
              n,
            ),
            (o = 1),
            (a = 1);
        }, 250)),
        (a -= 0.01 * r[u(625)]))
      : (r[u(551)], r[u(625)]);
  }
  function b(r) {
    const i = gh;
    1 !== r[i(629)] &&
      vh(
        {
          visitorId: t,
          sessionId: e,
          webMain: {
            pageName: window[i(516)].href,
            event: i(407),
            timestamp: Date[i(615)](),
          },
          pinchZoomEvents: {
            zoomType: r.scale > 1 ? i(471) : i(314),
            scale: Math[i(727)](r[i(629)]),
            clientX: r[i(561)],
            clientY: r[i(464)],
          },
        },
        n,
      );
  }
  return (
    document[r(290)](r(649), g),
    document.addEventListener(r(356), y),
    document.addEventListener(r(685), v),
    document[r(290)]("wheel", w),
    () => {
      const t = r;
      document.removeEventListener("touchstart", g),
        document[t(443)](t(356), y),
        document[t(443)](t(685), v),
        document[t(443)]("wheel", w),
        navigator[t(260)].includes(t(638)) && document[t(443)](t(627), b);
    }
  );
}
function fd(t, e, n) {
  const r = mh,
    i = [];
  if (navigator[r(338)])
    for (let t = 0; t < navigator[r(338)][r(531)]; t++)
      i[r(528)](navigator[r(338)][t][r(340)]);
  else if (navigator[r(388)] && navigator[r(388)].length > 0)
    for (let t = 0; t < navigator[r(388)][r(531)]; t++)
      i.push(navigator[r(388)][t][r(462)]);
  vh(
    {
      visitorId: t,
      sessionId: e,
      webMain: {
        eventName: r(313),
        pageName: window[r(516)][r(546)],
        timestamp: Date.now(),
        plugins: i,
      },
    },
    n,
  );
}
function pd(t, e, n) {
  const r = mh;
  let i = null;
  function s() {
    i = Date.now();
  }
  function o() {
    const r = gh;
    vh(
      {
        visitorId: t,
        sessionId: e,
        webMain: {
          eventName: r(250),
          pageName: window[r(516)][r(546)],
          event: r(574),
          opened: i,
          closed: Date[r(615)](),
        },
      },
      n,
    );
  }
  window[r(539)]
    ? window[r(539)](r(191))[r(713)]((t) => {
        t[r(253)] ? s() : o();
      })
    : (window[r(290)](r(413), s), window.addEventListener("afterprint", o));
}
const md = function () {
  return new Promise(function (t, e) {
    const n = gh;
    let r = n(197);
    function i(e) {
      t({ isPrivate: e, browserName: r });
    }
    function s(t) {
      const e = n;
      return t === eval[e(247)]()[e(531)];
    }
    function o() {
      const t = n;
      void 0 !== self[t(563)] && void 0 !== self[t(563)][t(288)]
        ? (function () {
            const t = n;
            navigator[t(476)][t(363)](
              function (e, r) {
                const s = t;
                i(
                  Math[s(504)](r / 1048576) <
                    2 *
                      Math[s(504)](
                        (function () {
                          const t = n,
                            e = window;
                          return void 0 !== e[t(505)] &&
                            void 0 !== e.performance[t(239)] &&
                            void 0 !== e[t(505)][t(239)].jsHeapSizeLimit
                            ? performance.memory[t(491)]
                            : 1073741824;
                        })() / 1048576,
                      ),
                );
              },
              function (n) {
                e(
                  new Error(
                    "detectIncognito somehow failed to query storage quota: " +
                      n[t(228)],
                  ),
                );
              },
            );
          })()
        : (0, window[n(635)])(
            0,
            1,
            function () {
              i(!1);
            },
            function () {
              i(!0);
            },
          );
    }
    !(function () {
      const t = n;
      !(function () {
        const t = navigator[n(347)];
        return void 0 !== t && 0 === t.indexOf("Apple") && s(37);
      })()
        ? (function () {
            const t = n,
              e = navigator[t(347)];
            return void 0 !== e && 0 === e[t(480)](t(416)) && s(33);
          })()
          ? ((r = (function () {
              const t = n,
                e = navigator[t(260)];
              return e[t(300)](/Chrome/)
                ? void 0 !== navigator.brave
                  ? t(200)
                  : e.match(/Edg/)
                    ? "Edge"
                    : e.match(/OPR/)
                      ? t(277)
                      : "Chrome"
                : t(227);
            })()),
            o())
          : (function () {
                const t = n;
                return (
                  void 0 !== document[t(380)] &&
                  void 0 !== document[t(380)][t(387)][t(485)] &&
                  s(37)
                );
              })()
            ? ((r = t(451)), i(void 0 === navigator.serviceWorker))
            : void 0 !== navigator.msSaveBlob && s(39)
              ? ((r = t(382)), i(void 0 === window[n(431)]))
              : e(new Error("detectIncognito cannot determine the browser"))
        : ((r = t(638)),
          void 0 !== navigator[n(699)]
            ? (function () {
                const t = n,
                  e = String(Math[t(722)]());
                try {
                  window[t(431)][t(280)](e, 1)[t(421)] = function (n) {
                    const r = t,
                      s = n[r(182)]?.[r(728)];
                    try {
                      s
                        .createObjectStore(r(333), { autoIncrement: !0 })
                        .put(new Blob()),
                        i(!1);
                    } catch (t) {
                      let e = t;
                      return (
                        t instanceof Error && (e = t[r(228)] ?? t),
                        typeof e !== r(465)
                          ? i(!1)
                          : i(/BlobURLs are not yet supported/[r(333)](e))
                      );
                    } finally {
                      s[r(526)](), window[r(431)][r(218)](e);
                    }
                  };
                } catch (t) {
                  return i(!1);
                }
              })()
            : (function () {
                const t = n,
                  e = window[t(319)],
                  r = window.localStorage;
                try {
                  e(null, null, null, null);
                } catch (t) {
                  return i(!0);
                }
                try {
                  r[t(214)](t(333), "1"), r.removeItem(t(333));
                } catch (t) {
                  return i(!0);
                }
                i(!1);
              })());
    })();
  });
};
function gd(t, e, n) {
  const r = mh;
  md()
    [r(725)](function (i) {
      const s = r;
      vh(
        {
          visitorId: t,
          sessionId: e,
          webMain: {
            eventName: s(439),
            pageName: window[s(516)].href,
            private: i[s(307)],
            browser: i.browserName,
            timestamp: Date.now(),
          },
        },
        n,
      );
    })
    [r(324)](function (t) {
      console[r(565)]("Error:", t);
    });
}
function yd(t, e, n, r) {
  const i = mh;
  vh(
    {
      visitorId: e,
      sessionId: n,
      webMain: {
        eventName: i(589),
        pageName: window[i(516)][i(546)],
        event: i(606),
        type: i(248),
        keyName: t[i(527)],
        keyCode: t.code,
        timestamp: Date[i(615)](),
      },
    },
    r,
  );
}
function vd(t, e, n) {
  const r = mh;
  window[r(290)](r(394), function (i) {
    const s = r;
    i &&
      i.key &&
      i.key &&
      "string" == typeof i.key &&
      i[s(527)][s(632)](s(660)) &&
      yd(i, t, e, n);
  }),
    window.addEventListener("keydown", function (i) {
      const s = r;
      i && i[s(527)] && i[s(527)] === s(707) && yd(i, t, e, n);
    }),
    window[r(290)](r(394), function (i) {
      const s = r;
      i && i[s(527)] && "Delete" === i[s(527)] && yd(i, t, e, n);
    }),
    window[r(290)](r(394), function (i) {
      const s = r;
      i && i[s(527)] && i[s(527)] === s(339) && yd(i, t, e, n);
    });
}
function wd(t, e, n) {
  const r = mh;
  let i = Date[r(615)]();
  function s() {
    const s = r;
    vh(
      {
        visitorId: t,
        sessionId: e,
        webMain: {
          eventName: "tabEvents",
          pageName: window.location[s(546)],
          timestamp: Date[s(615)](),
          openTime: i,
          event: "close tab",
        },
      },
      n,
    );
  }
  window[r(290)](r(184), s),
    window[r(290)](r(345), s),
    window[r(290)](r(598), function () {
      const i = r;
      vh(
        {
          visitorId: t,
          sessionId: e,
          webMain: {
            eventName: i(609),
            pageName: window[i(516)].href,
            timestamp: Date[i(615)](),
            event: i(488),
          },
        },
        n,
      );
    }),
    1 === performance[r(369)][r(462)] &&
      vh(
        {
          visitorId: t,
          sessionId: e,
          webMain: {
            eventName: "tabEvents",
            pageName: window[r(516)][r(546)],
            timestamp: Date.now(),
            event: r(226),
            openTime: i,
          },
        },
        n,
      );
}
function bd(t, e, n) {
  const r = mh;
  let i = {
    startStopTimes: {},
    idleTimeoutMs: 3e4,
    currentIdleTimeMs: 0,
    checkIdleStateRateMs: 250,
    isUserCurrentlyOnPage: !0,
    isUserCurrentlyIdle: !1,
    currentPageName: "default-page-name",
    timeElapsedCallbacks: [],
    userLeftCallbacks: [],
    userReturnCallbacks: [],
    trackTimeOnElement: (t) => {
      const e = gh;
      let n = document[e(315)](t);
      n &&
        (n[e(290)]("mouseover", () => {
          i[e(599)](t);
        }),
        n[e(290)](e(726), () => {
          i.startTimer(t);
        }),
        n[e(290)](e(273), () => {
          i[e(622)](t);
        }),
        n[e(290)](e(538), () => {
          i[e(599)](t);
        }),
        n[e(290)](e(598), () => {
          i.startTimer(t);
        }));
    },
    getTimeOnElementInSeconds: (t) => i[gh(534)](t) || 0,
    startTimer: (t, e) => {
      const n = gh;
      if ((!t && (t = i[n(674)]), void 0 === i.startStopTimes[t]))
        i[n(423)][t] = [];
      else {
        let e = i.startStopTimes[t],
          r = e[e[n(531)] - 1];
        if (void 0 !== r && void 0 === r[n(241)]) return;
      }
      i[n(423)][t].push({ startTime: e || new Date(), stopTime: void 0 });
    },
    stopAllTimers: () => {
      const t = gh;
      let e = Object[t(600)](i[t(423)]);
      for (let n = 0; n < e[t(531)]; n++) i[t(622)](e[n]);
    },
    stopTimer: (t, e) => {
      const n = gh;
      !t && (t = i[n(674)]);
      let r = i.startStopTimes[t];
      void 0 !== r &&
        0 !== r[n(531)] &&
        void 0 === r[r.length - 1][n(241)] &&
        (r[r[n(531)] - 1].stopTime = e || new Date());
    },
    getTimeOnCurrentPageInSeconds: () => {
      const t = gh;
      return i[t(534)](i[t(674)]);
    },
    getTimeOnPageInSeconds: (t) => {
      let e = i[gh(358)](t);
      return void 0 === e ? void 0 : e / 1e3;
    },
    getTimeOnCurrentPageInMilliseconds: () => i[gh(358)](i.currentPageName),
    getTimeOnPageInMilliseconds: (t) => {
      const e = gh;
      let n = 0,
        r = i.startStopTimes[t];
      if (void 0 === r) return;
      let s = 0;
      for (let t = 0; t < r[e(531)]; t++) {
        let n = r[t][e(263)],
          i = r[t][e(241)];
        void 0 === i && (i = new Date()), (s += i - n);
      }
      return (n = Number(s)), n;
    },
    getTimeOnAllPagesInSeconds: () => {
      const t = gh;
      let e = [],
        n = Object[t(600)](i.startStopTimes);
      for (let r = 0; r < n[t(531)]; r++) {
        let s = n[r],
          o = i[t(534)](s);
        e[t(528)]({ pageName: s, timeOnPage: o });
      }
      return e;
    },
    setIdleDurationInSeconds: (t) => {
      const e = gh;
      let n = parseFloat(t);
      if (!1 !== isNaN(n))
        throw { name: e(233), message: e(567) + t + ") was provided." };
      i[e(580)] = 1e3 * t;
    },
    setCurrentPageName: (t) => {
      i[gh(674)] = t;
    },
    userActivityDetected: () => {
      const t = gh;
      i[t(564)] && i[t(586)](), i.resetIdleCountdown();
    },
    resetIdleCountdown: () => {
      const t = gh;
      (i[t(564)] = !1), (i[t(346)] = 0);
    },
    callWhenUserLeaves: (t, e) => {
      const n = gh;
      i[n(680)][n(528)]({ callback: t, numberOfTimesToInvoke: e });
    },
    callWhenUserReturns: (t, e) => {
      const n = gh;
      i[n(496)][n(528)]({ callback: t, numberOfTimesToInvoke: e });
    },
    triggerUserHasReturned: () => {
      const t = gh;
      if (!i.isUserCurrentlyOnPage) {
        (i[t(321)] = !0), i[t(616)]();
        for (let e = 0; e < i[t(496)][t(531)]; e++) {
          let n = i.userReturnCallbacks[e],
            r = n[t(614)];
          (isNaN(r) || void 0 === r || r > 0) &&
            ((n[t(614)] -= 1), n.callback());
        }
      }
      i[t(599)]();
    },
    triggerUserHasLeftPageOrGoneIdle: () => {
      const t = gh;
      if (i[t(321)]) {
        i[t(321)] = !1;
        for (let e = 0; e < i[t(680)][t(531)]; e++) {
          let n = i.userLeftCallbacks[e],
            r = n[t(614)];
          (isNaN(r) || void 0 === r || r > 0) &&
            ((n[t(614)] -= 1), n[t(295)]());
        }
      }
      i[t(418)]();
    },
    callAfterTimeElapsedInSeconds: (t, e) => {
      i[gh(611)].push({ timeInSeconds: t, callback: e, pending: !0 });
    },
    checkIdleState: () => {
      const t = gh;
      for (let e = 0; e < i.timeElapsedCallbacks[t(531)]; e++)
        i[t(611)][e][t(695)] &&
          i.getTimeOnCurrentPageInSeconds() > i[t(611)][e][t(235)] &&
          (i[t(611)][e][t(295)](), (i[t(611)][e][t(695)] = !1));
      !1 === i[t(564)] && i[t(346)] > i[t(580)]
        ? ((i[t(564)] = !0), i[t(328)]())
        : (i[t(346)] += i[t(515)]);
    },
    visibilityChangeEventName: void 0,
    hiddenPropName: void 0,
    listenForVisibilityEvents: (t, e) => {
      t && i.listenForUserLeavesOrReturnsEvents(), e && i.listForIdleEvents();
    },
    listenForUserLeavesOrReturnsEvents: () => {
      const t = gh;
      typeof document[t(477)] !== t(681)
        ? ((i[t(651)] = t(477)), (i[t(367)] = "visibilitychange"))
        : void 0 !== document[t(309)]
          ? ((i.hiddenPropName = "mozHidden"), (i[t(367)] = t(483)))
          : typeof document[t(671)] !== t(681)
            ? ((i[t(651)] = t(671)), (i[t(367)] = t(402)))
            : typeof document[t(351)] !== t(681) &&
              ((i[t(651)] = t(351)), (i[t(367)] = "webkitvisibilitychange")),
        document[t(290)](
          i[t(367)],
          () => {
            const e = t;
            document[i.hiddenPropName]
              ? i.triggerUserHasLeftPageOrGoneIdle()
              : i[e(586)]();
          },
          !1,
        ),
        window[t(290)]("blur", () => {
          i[t(328)]();
        }),
        window[t(290)]("focus", () => {
          i[t(586)]();
        });
    },
    listForIdleEvents: () => {
      const t = gh;
      document[t(290)](t(726), () => {
        i.userActivityDetected();
      }),
        document.addEventListener(t(654), () => {
          i.userActivityDetected();
        }),
        document[t(290)]("touchstart", () => {
          i[t(395)]();
        }),
        window.addEventListener("scroll", () => {
          i[t(395)]();
        }),
        setInterval(() => {
          const e = t;
          !0 !== i[e(564)] && i[e(637)]();
        }, i[t(515)]);
    },
    websocket: void 0,
    websocketHost: void 0,
    setUpWebsocket: (t) => {
      const e = gh;
      if (window[e(705)] && t) {
        let n = t[e(411)];
        try {
          (i[e(255)] = new WebSocket(n)),
            (window.onbeforeunload = () => {
              const n = e;
              i[n(202)](t[n(399)]);
            }),
            (i[e(255)][e(509)] = () => {
              const n = e;
              i.sendInitWsRequest(t[n(399)]);
            }),
            (i[e(255)][e(602)] = (t) => {
              const n = e;
              console && console[n(304)](n(530) + t);
            }),
            (i.websocket.onmessage = (t) => {
              const n = e;
              console && console[n(304)](t[n(422)]);
            });
        } catch (t) {
          console && console[e(565)](e(229) + t);
        }
      }
    },
    websocketSend: (t) => {
      const e = gh;
      i.websocket[e(186)](JSON[e(285)](t));
    },
    sendCurrentTime: (t) => {
      let e = {
        type: "INSERT_TIME",
        appId: t,
        timeOnPageMs: i.getTimeOnCurrentPageInMilliseconds(),
        pageName: i.currentPageName,
      };
      i.websocketSend(e);
    },
    sendInitWsRequest: (t) => {
      const e = gh;
      let n = { type: e(303), appId: t };
      i[e(548)](n);
    },
    initialize: (t) => {
      const e = gh;
      let n,
        r,
        s = i[e(580)] || 30,
        o = i[e(674)] || "default-page-name",
        a = !0,
        c = !0;
      t &&
        ((s = t.idleTimeoutInSeconds || s),
        (o = t[e(674)] || o),
        (n = t[e(542)]),
        (r = t[e(636)]),
        !1 === t.trackWhenUserLeavesPage && (a = !1),
        !1 === t[e(298)] && (c = !1)),
        i[e(249)](s),
        i[e(305)](o),
        i[e(332)](n),
        i.listenForVisibilityEvents(a, c),
        i[e(599)](void 0, r);
    },
  };
  i[r(670)]({
    currentPageName: window[r(516)].href,
    trackWhenUserLeavesPage: !0,
  }),
    i[r(393)](function () {
      const s = r;
      i[s(195)](), i[s(674)];
      var o = i[s(455)]();
      vh(
        {
          visitorId: t,
          sessionId: e,
          webMain: {
            eventName: s(630),
            pageName: window[s(516)][s(546)],
            timeSpentInSeconds: o,
            timestamp: Date.now(),
          },
        },
        n,
      );
    });
}
function Ed() {
  const t = [
    "reasons",
    "start",
    "timeSpentInSeconds",
    "Button with ID ",
    "queryUsageAndQuota",
    "Chinese (Taiwan)",
    "Cut",
    "formTime",
    "visibilityChangeEventName",
    "_bargadHandlers",
    "navigation",
    "Spanish (Panama)",
    "graphicCardData",
    "fonts",
    "otpAttempt",
    "canvasSupported",
    "timestamp",
    " collection with ID: ",
    "Arabic (Lebanon)",
    "Finnish",
    "Catalan",
    "documentElement",
    "fill",
    "Internet Explorer",
    "Shift",
    "Swedish (Sweden)",
    "sessionStorageEvents",
    "1481044VmaDRf",
    "style",
    "mimeTypes",
    "portrait",
    "Marathi",
    "clipboardData",
    "Font tracking is not supported in this browser.",
    "callWhenUserLeaves",
    "keydown",
    "userActivityDetected",
    "localStorageEvents",
    "head",
    "family",
    "appId",
    "ctrlKey",
    "UNMASKED_VENDOR_WEBGL",
    "msvisibilitychange",
    "touches",
    "prompt",
    "Latin",
    "Not available",
    "Pinch Zoom",
    "effectiveType",
    "script",
    "Spanish (Spain)",
    "websocketHost",
    "English (Belize)",
    "beforeprint",
    "Error:",
    "execute",
    "Google",
    "resolvedOptions",
    "stopAllTimers",
    "Punjabi (India)",
    "Bengali",
    "onupgradeneeded",
    "data",
    "startStopTimes",
    "Tigre",
    "tablet",
    "microphone",
    "deviceId",
    "touchEvents",
    "copy",
    "AudioContext",
    "indexedDB",
    "English (Australia)",
    "ipData",
    "forEach",
    "getData",
    "POST",
    "Sami (Lappish)",
    "UNMASKED_RENDERER_WEBGL",
    "privateBrowsingInfo",
    "Swedish (Finland)",
    "Non-zero gyroscope readings in this session for visitorId ",
    "51950HGbgSU",
    "removeEventListener",
    "Assamese",
    "Arabic (Jordan)",
    "sessionstorage",
    "localstorage",
    "Sindhi",
    "French (Canada)",
    "mediaDevices",
    "Firefox",
    "Kannada",
    "Arabic (Libya)",
    "Italian (Standard)",
    "getTimeOnCurrentPageInSeconds",
    "pinchZoomEvents",
    "changedTouches",
    "body",
    "Spanish (Argentina)",
    "Khmer",
    "German (Standard)",
    "type",
    "Arabic (Standard)",
    "clientY",
    "string",
    "Klingon",
    "No ID",
    "Clear",
    "Asturian",
    "permissions",
    "Zoom In",
    "Cree",
    "riskAnalysis",
    "Sutu",
    "Tsonga",
    "webkitTemporaryStorage",
    "hidden",
    "Volapuk",
    "prototype",
    "indexOf",
    "closest",
    "Arabic (Syria)",
    "mozvisibilitychange",
    "clear",
    "MozAppearance",
    "granted",
    "Russian (Moldavia)",
    "switch tab",
    "permissionsEnabled",
    "Greek",
    "jsHeapSizeLimit",
    "Chinese (Hong Kong)",
    "deviceMemory",
    "slice",
    "removeItem",
    "userReturnCallbacks",
    "bind",
    "English (Zimbabwe)",
    "Attempt count for",
    "409830Ymoobr",
    "Dutch (Belgian)",
    "childList",
    "LOGIN",
    "round",
    "performance",
    "Spanish (Nicaragua)",
    "input",
    "Portuguese (Brazil)",
    "onopen",
    "Oromo",
    "Turkish",
    "Tamil",
    "longPress",
    "json",
    "checkIdleStateRateMs",
    "location",
    "storage",
    "Spacebar",
    "2122802HHjedj",
    "contextmenu",
    "Number",
    "Inuktitut",
    "deviceMemoryEvents",
    "rtt",
    "WebGL context not available.",
    "close",
    "key",
    "push",
    "Navajo",
    "Error occurred in websocket connection: ",
    "length",
    "get",
    "Permission denied",
    "getTimeOnPageInSeconds",
    "screenX",
    "Spanish (Venezuela)",
    "SCRIPT",
    "keypress",
    "matchMedia",
    "detail",
    "clipboardEvent",
    "websocketOptions",
    "heightFactor",
    "height",
    "Geolocation is not supported by this browser.",
    "href",
    "Scots Gaelic",
    "websocketSend",
    "English (New Zealand)",
    "Arabic (Iraq)",
    "deltaX",
    "Korean (South Korea)",
    "Location permission denied",
    "numberOfCores",
    "isArray",
    "Ndonga",
    "doNotTrack",
    "getContext",
    "English (Philippines)",
    "webgl",
    "clientX",
    "query",
    "Promise",
    "isUserCurrentlyIdle",
    "error",
    "querySelector",
    "An invalid duration time (",
    "French (Switzerland)",
    "Spanish (Mexico)",
    "denied",
    "Arabic (Kuwait)",
    "English (United States)",
    "getUserMedia",
    "Print event",
    "Linux",
    "weight",
    "Combination",
    "text/plain",
    "dispatchEvent",
    "idleTimeoutMs",
    "application/json",
    "netInfoEvents",
    "2357034tjRNup",
    "paste",
    "Touch event",
    "triggerUserHasReturned",
    "Japanese",
    "Burmese",
    "specialKeyEvents",
    "keyEvents",
    "Breton",
    "languages",
    "kind",
    "Armenian",
    "unicodeRange",
    "Fijian",
    "getExtension",
    "focus",
    "startTimer",
    "keys",
    "warn",
    "onerror",
    "Control",
    "innerWidth",
    "Swedish",
    "SpecialKeyEvent",
    "Russian",
    "cookieEnabled",
    "tabEvents",
    "Sanskrit",
    "timeElapsedCallbacks",
    "40ZrkHjQ",
    "Alt",
    "numberOfTimesToInvoke",
    "now",
    "resetIdleCountdown",
    "Aragonese",
    "Android",
    "Oriya",
    "tagName",
    "Basque",
    "stopTimer",
    "querySelectorAll",
    "Spanish (Guatemala)",
    "deltaY",
    "canvas",
    "gestureend",
    "Arabic (Oman)",
    "scale",
    "timeSpentReport",
    "Friulian",
    "startsWith",
    "Esperanto",
    "observe",
    "webkitRequestFileSystem",
    "initialStartTime",
    "checkIdleState",
    "Safari",
    "replace",
    "Gyroscope not supported",
    "screenY",
    "Somani",
    "Galacian",
    "Hungarian",
    "German (Switzerland)",
    "Chinese",
    "Azerbaijani",
    "Spanish (Colombia)",
    "touchstart",
    "German (Germany)",
    "hiddenPropName",
    "apply",
    "visitorId",
    "keyup",
    "Key update",
    "screen",
    "Error requesting microphone permission:",
    "Upper Sorbian",
    "Character",
    "Arrow",
    "German (Luxembourg)",
    "Gyroscope",
    "Sango",
    "German (Liechtenstein)",
    "Disabled",
    "label",
    " is not present in the page",
    "Spanish (Uruguay)",
    "cut",
    "initialize",
    "msHidden",
    "1467EpCiaq",
    "Chuvash",
    "currentPageName",
    "mouseEvents",
    "score",
    "className",
    "Portuguese",
    "geolocation",
    "userLeftCallbacks",
    "undefined",
    "Spanish",
    "Error retrieving media devices:",
    "Thai",
    "touchend",
    "widthFactor",
    "hardwareConcurrency",
    "Faeroese",
    "colorDepth",
    "value",
    "createElement",
    "webMain",
    "Data added to ",
    "Ukrainian",
    "pending",
    "Key removed",
    "experimental-webgl",
    "sessionStorage event:",
    "maxTouchPoints",
    "5dKfecz",
    "Walloon",
    "French (Luxembourg)",
    "Farsi",
    "Persian/Iran",
    "WebSocket",
    "windowEvents",
    "Backspace",
    "Korean (North Korea)",
    "children",
    "loseContext",
    "Gaelic (Irish)",
    "English (Trinidad & Tobago)",
    "addListener",
    "Zulu",
    "Vietnamese",
    "locationData",
    "Italian (Switzerland)",
    "Spanish (Paraguay)",
    "Occitan",
    "Bosnian",
    "oAudioContext",
    "random",
    "Venda",
    "webkitAudioContext",
    "then",
    "mousemove",
    "abs",
    "result",
    "Gujurati",
    "target",
    "audioinput",
    "beforeunload",
    "Kirghiz",
    "send",
    "stretch",
    "desktop",
    "485660uGaHac",
    "language",
    "print",
    "size",
    "getParameter",
    "screenOrientation",
    "getTimeOnAllPagesInSeconds",
    "Albanian",
    "Unknown",
    "assign",
    "Punjabi",
    "Brave",
    "Afrikaans",
    "sendCurrentTime",
    "htmlElements",
    "setData",
    "Bulgarian",
    "innerHeight",
    "FYRO Macedonian",
    "defineProperty",
    "getAttemptCount",
    "Sorbian",
    "operatingSystem",
    "getItem",
    "Welsh",
    "setItem",
    "DateTimeFormat",
    "https://api64.ipify.org/?format=json",
    "Error retrieving global IP address:",
    "deleteDatabase",
    "Linear acceleration sensor error:",
    "browserLanguages",
    "mozAudioContext",
    "Arabic (Tunisia)",
    "addedNodes",
    "click",
    "Error retrieving available audio devices:",
    "open tab",
    "Chromium",
    "message",
    "Failed to connect to websocket host.  Error:",
    "Danish",
    "linearAccelerationData",
    "228iWxtnY",
    "InvalidDurationException",
    "getCurrentPosition",
    "timeInSeconds",
    "Lithuanian",
    "Latvian",
    "src",
    "memory",
    "iOS",
    "stopTime",
    "Chamorro",
    "Moldavian",
    "396hniDkD",
    "onload",
    "landscape",
    "toString",
    "Special",
    "setIdleDurationInSeconds",
    "printDialogEvents",
    "Hebrew",
    "Spanish (Dominican Republic)",
    "matches",
    "Hindi",
    "websocket",
    "code",
    "Kazakh",
    "getTimezoneOffset",
    "German (Austria)",
    "userAgent",
    "English (South Africa)",
    "Arabic (Yemen)",
    "startTime",
    "downlink",
    "blur",
    "English (Canada)",
    "load",
    "enterprise",
    "Xhosa",
    "Swahili",
    "Haitian",
    "WEBGL_lose_context",
    "mouseleave",
    "Spanish (Puerto Rico)",
    "enumerateDevices",
    "Arabic (Egypt)",
    "Opera",
    "Arabic (Saudi Arabia)",
    "timeZone",
    "open",
    "getSelection",
    "Serbian",
    "Chinese (Singapore)",
    "Tatar",
    "stringify",
    "estimate",
    "Key set",
    "allSettled",
    "Corsican",
    "addEventListener",
    "Nepali",
    "map",
    "Ctrl+",
    "onclick",
    "callback",
    "Spanish (El Salvador)",
    "Urdu",
    "trackWhenUserGoesIdle",
    "Arabic (Bahrain)",
    "match",
    "French (Monaco)",
    "English (United Kingdom)",
    "INIT",
    "log",
    "setCurrentPageName",
    "Romanian (Moldavia)",
    "isPrivate",
    "audioDevices",
    "mozHidden",
    "scroll",
    "add",
    "Estonian",
    "browserPlugins",
    "Zoom Out",
    "getElementById",
    "form",
    "otpAttempts",
    "set",
    "openDatabase",
    "has",
    "isUserCurrentlyOnPage",
    "notifications",
    "Norwegian",
    "catch",
    "pageName",
    "Win",
    "Croatian",
    "triggerUserHasLeftPageOrGoneIdle",
    "resize",
    "Teluga",
    "Persian",
    "setUpWebsocket",
    "test",
    "sessionStorage",
    "connection",
    "Frisian",
    "Norwegian (Bokmal)",
    "plugins",
    "PrintScreen",
    "name",
    "Spanish (Chile)",
    "audiooutput",
    "state",
    "Alt+",
    "unload",
    "currentIdleTimeMs",
    "vendor",
    "Polish",
    "appendChild",
    "French (Belgium)",
    "webkitHidden",
    "width",
    "reading",
    "Korean",
    "force",
    "touchmove",
    "filter",
    "getTimeOnPageInMilliseconds",
  ];
  return (Ed = function () {
    return t;
  })();
}
function Id(t, e) {
  const n = mh;
  let r = null,
    i = null,
    s = null,
    o = null,
    a = null,
    c = null;
  function u(t) {
    const e = gh,
      n = t[e(457)];
    if (!c && 1 == n[e(531)]) {
      c = n.length;
      const t = n[0];
      (s = t[e(561)]), (r = t[e(464)]), (a = t[e(355)] || t.pressure || null);
    }
  }
  function l(n) {
    const u = gh,
      l = n.changedTouches;
    if (1 === c) {
      const n = l[0];
      (o = n[u(561)]),
        (i = n[u(464)]),
        (c = null),
        vh(
          {
            visitorId: t,
            sessionId: e,
            webMain: {
              eventName: u(428),
              startX: s,
              startY: r,
              endX: o,
              endY: i,
              pressure: a,
              event: u(585),
              timestamp: Date[u(615)](),
            },
          },
          apiKey,
        );
    }
  }
  return (
    document[n(290)](n(649), u),
    document[n(290)]("touchend", l),
    () => {
      const t = n;
      document[t(443)](t(649), u), document[t(443)](t(685), l);
    }
  );
}
function Td(t, e, n) {
  !(function () {
    const r = gh,
      i = Intl[r(215)]()[r(417)]()[r(279)];
    vh(
      {
        visitorId: t,
        sessionId: e,
        webMain: {
          eventName: r(279),
          timeZone: i,
          timestamp: Date[r(615)](),
          timeZoneOffset: -1 * (new Date()[r(258)]() + 330),
        },
      },
      n,
    );
  })();
}
function Sd(t, e, n) {
  !(function () {
    const r = gh,
      i = navigator[r(260)],
      s = (function () {
        const t = gh,
          e = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i[
            t(333)
          ](navigator[t(260)]),
          n = /Tablet|iPad/i[t(333)](navigator[t(260)]);
        return e ? "mobile" : t(n ? 425 : 188);
      })();
    vh(
      {
        visitorId: t,
        sessionId: e,
        webMain: {
          eventName: "userAgent",
          pageName: window.location[r(546)],
          userAgent: i,
          platform: navigator.platform,
          deviceType: s,
          timestamp: Date[r(615)](),
        },
      },
      n,
    );
  })();
}
function _d(t, e, n) {
  const r = mh;
  let i,
    s = window.innerWidth,
    o = window[r(206)],
    a = !1,
    c = !0;
  function u(u) {
    const l = r;
    if ("resize" === u[l(462)]) {
      let r = window[l(604)],
        i = window[l(206)],
        a = { widthFactor: r / s, heightFactor: i / o };
      if (
        a[l(686)] > 1.25 ||
        a[l(686)] < 0.75 ||
        a[l(543)] > 1.25 ||
        a[l(543)] < 0.75
      ) {
        const c = {
          visitorId: t,
          sessionId: e,
          webMain: {
            eventName: l(706),
            pageName: window[l(516)][l(546)],
            windowEventType: u[l(462)],
            resizingFactor: a,
            timestamp: Date.now(),
          },
        };
        (s = r), (o = i), vh(c, n);
      }
    } else
      "scroll" === u.type
        ? !a &&
          ((a = !0),
          clearTimeout(i),
          (i = setTimeout(function () {
            const r = l;
            (c = !0),
              (a = !1),
              (i = void 0),
              vh(
                {
                  visitorId: t,
                  sessionId: e,
                  webMain: {
                    eventName: "windowEvents",
                    pageName: window[r(516)][r(546)],
                    windowEventType: u[r(462)],
                    timestamp: Date[r(615)](),
                  },
                },
                n,
              );
          }, 250)))
        : vh(
            {
              visitorId: t,
              sessionId: e,
              webMain: {
                eventName: l(706),
                pageName: window[l(516)][l(546)],
                windowEventType: u[l(462)],
                timestamp: Date[l(615)](),
              },
            },
            n,
          );
  }
  return (
    window[r(290)](r(329), u),
    window.addEventListener("focus", u),
    window[r(290)](r(265), u),
    window.addEventListener(r(310), u),
    () => {
      const t = r;
      window[t(443)](t(329), u),
        window[t(443)]("focus", u),
        window.removeEventListener(t(265), u),
        window[t(443)]("scroll", u);
    }
  );
}
function kd(t, e, n) {
  const r = mh;
  let i = 0;
  if ("LinearAccelerationSensor" in window) {
    const s = new LinearAccelerationSensor({ frequency: 1 });
    (s[r(602)] = (t) => console.error(r(219), t)),
      s[r(290)](r(353), () => {
        null !== s.x &&
          null !== s.y &&
          null !== s.z &&
          (0 !== s.x || 0 !== s.y || 0 !== s.z) &&
          i++;
      }),
      s[r(360)](),
      window.addEventListener(r(184), () => {
        const s = r;
        console[s(304)](
          "Non-zero linear acceleration readings in this session for visitorId " +
            t +
            ": " +
            i,
        ),
          vh(
            {
              visitorId: t,
              sessionId: e,
              webMain: {
                eventName: s(231),
                nonZeroReadingCount: i,
                timestamp: Date[s(615)](),
              },
            },
            n,
          );
      });
  } else console.warn("Linear Acceleration Sensor not supported");
}
function Cd(t, e, n) {
  const r = mh;
  let i = 0;
  if (r(662) in window) {
    const s = new Gyroscope({ frequency: 60 });
    (s[r(602)] = (t) => console[r(565)]("Gyroscope sensor error:", t)),
      s[r(290)](r(353), () => {
        (0 !== s.x || 0 !== s.y || 0 !== s.z) && i++;
      }),
      s[r(360)](),
      window[r(290)](r(184), () => {
        const s = r;
        console[s(304)](s(441) + t + ": " + i),
          vh(
            {
              visitorId: t,
              sessionId: e,
              webMain: {
                eventName: "gyroData",
                nonZeroReadingCount: i,
                timestamp: Date[s(615)](),
              },
            },
            n,
          );
      });
  } else console[r(601)](r(640));
}
const Ad = Dd;
function Nd() {
  const t = [
    "657810OuhszQ",
    "trackFormTime",
    "243881KqJtci",
    "trackSessionStorageChanges",
    "trackWindowEvents",
    "trackAudio",
    "apiKey",
    "trackTimeOnAllPages",
    "trackAllHTMLEvents",
    "trackDisplaySettings",
    "trackBrowserLanguages",
    "fpPromise",
    "getGlobalIPAddress",
    "trackLocalStorageChanges",
    "json",
    "trackTimezone",
    "trackBrowserPlugins",
    "20lNVYWs",
    "trackPermissionsEnabled",
    "visitorId",
    "get",
    "trackNumberOfCores",
    "getVisitorId",
    "trackCanvas",
    "trackKeyEvents",
    "trackBotRiskAnalysis",
    "startTracking",
    "6EOHcdS",
    "trackIP",
    "initialize",
    "trackMediaDevices",
    "trackNetInfo",
    "trackLightLevel",
    "Error retrieving global IP address:",
    "3017lPIsyV",
    "Error retrieving visitor ID:",
    "customClipboardEvents",
    "set",
    "trackLinearAcceleration",
    "https://api64.ipify.org/?format=json",
    "trackCookiesEnabled",
    "17574WtFUPb",
    "trackDynamicScripts",
    "trackPrivateBrowsing",
    "trackDeviceMemory",
    "trackOS",
    "31456GspZgF",
    "trackMouseEvents",
    "trackOrientation",
    "trackOTPAttempts",
    "trackGraphicCard",
    "generateSessionId",
    "trackDoNotTrack",
    "trackLocation",
    "53177XxSJra",
    "trackPrintDialog",
    "trackUserAgent",
    "trackSpecialKeyEvents",
    "408LHFskt",
    "8dOwDPT",
    "trackFonts",
    "trackTouchEvents",
    "trackGyroEvents",
    "trackPinchZoom",
    "error",
    "1184705dzjUaa",
    "listAllElements",
    "trackTabEvents",
    "_cleanupFunctions",
  ];
  return (Nd = function () {
    return t;
  })();
}
function Dd(t, e) {
  const n = Nd();
  return (Dd = function (t, e) {
    return n[(t -= 309)];
  })(t, e);
}
!(function () {
  const t = Dd,
    e = Nd();
  for (;;)
    try {
      if (
        164331 ==
        -parseInt(t(331)) / 1 +
          (-parseInt(t(336)) / 2) * (-parseInt(t(318)) / 3) +
          parseInt(t(323)) / 4 +
          (parseInt(t(342)) / 5) * (parseInt(t(373)) / 6) +
          (-parseInt(t(311)) / 7) * (parseInt(t(335)) / 8) +
          -parseInt(t(346)) / 9 +
          (parseInt(t(363)) / 10) * (parseInt(t(348)) / 11)
      )
        break;
      e.push(e.shift());
    } catch (t) {
      e.push(e.shift());
    }
})();
const Ld = new Map();
class Rd {
  constructor(t, e, n, r, i, s, o) {
    const a = Dd;
    (this.visitorId = null),
      (this.apiKey = t),
      (this.args = {
        submitId: n,
        emailId: r,
        mobileId: i,
        capchaId: s,
        otpAttempts: o,
      }),
      (this.trackAllHTMLEvents = e),
      (this.customClipboardEvents = e),
      (this[a(329)] = e),
      (this[a(370)] = e),
      (this[a(343)] = e),
      (this[a(324)] = e),
      (this.trackAudio = e),
      (this[a(371)] = e),
      (this.trackCanvas = e),
      (this.trackCookiesEnabled = e),
      (this[a(321)] = e),
      (this.trackDisplaySettings = e),
      (this[a(319)] = e),
      (this[a(337)] = e),
      (this[a(347)] = e),
      (this[a(327)] = e),
      (this[a(374)] = e),
      (this[a(356)] = e),
      (this[a(359)] = e),
      (this[a(349)] = e),
      (this[a(330)] = e),
      (this[a(376)] = e),
      (this[a(377)] = e),
      (this[a(367)] = e),
      (this[a(325)] = e),
      (this[a(322)] = e),
      (this[a(326)] = e),
      (this[a(364)] = e),
      (this[a(340)] = e),
      (this[a(362)] = e),
      (this.trackPrintDialog = e),
      (this[a(320)] = e),
      (this[a(334)] = e),
      (this[a(344)] = e),
      (this[a(353)] = e),
      (this[a(338)] = e),
      (this[a(361)] = e),
      (this[a(333)] = e),
      (this[a(350)] = e),
      (this[a(339)] = e),
      (this[a(315)] = e),
      (this[a(309)] = e),
      (this[a(345)] = []);
  }
  async [Ad(375)]() {
    const t = Ad;
    Ld[t(314)](t(354), this[t(354)]),
      Ld[t(314)](t(313), this[t(313)]),
      Ld[t(314)]("trackDoNotTrack", this[t(329)]),
      Ld[t(314)](t(370), this[t(370)]),
      Ld[t(314)](t(343), this[t(343)]),
      Ld[t(314)](t(324), this[t(324)]),
      Ld[t(314)]("trackAudio", this[t(351)]),
      Ld[t(314)](t(371), this[t(371)]),
      Ld.set(t(369), this[t(369)]),
      Ld.set(t(317), this[t(317)]),
      Ld[t(314)]("trackDeviceMemory", this[t(321)]),
      Ld.set(t(355), this.trackDisplaySettings),
      Ld[t(314)](t(319), this[t(319)]),
      Ld.set(t(337), this[t(337)]),
      Ld[t(314)](t(347), this.trackFormTime),
      Ld[t(314)](t(327), this[t(327)]),
      Ld[t(314)](t(374), this[t(374)]),
      Ld[t(314)](t(356), this[t(356)]),
      Ld[t(314)]("trackLocalStorageChanges", this.trackLocalStorageChanges),
      Ld[t(314)](t(349), this[t(349)]),
      Ld[t(314)](t(330), this[t(330)]),
      Ld[t(314)](t(376), this[t(376)]),
      Ld[t(314)](t(377), this[t(377)]),
      Ld[t(314)](t(367), this[t(367)]),
      Ld[t(314)](t(325), this.trackOrientation),
      Ld[t(314)](t(322), this.trackOS),
      Ld[t(314)](t(326), this[t(326)]),
      Ld[t(314)]("trackPermissionsEnabled", this.trackPermissionsEnabled),
      Ld[t(314)](t(340), this.trackPinchZoom),
      Ld[t(314)]("trackBrowserPlugins", this[t(362)]),
      Ld[t(314)](t(332), this.trackPrintDialog),
      Ld.set(t(320), this[t(320)]),
      Ld[t(314)](t(334), this[t(334)]),
      Ld.set("trackTabEvents", this[t(344)]),
      Ld[t(314)](t(353), this[t(353)]),
      Ld[t(314)](t(338), this.trackTouchEvents),
      Ld[t(314)](t(361), this[t(361)]),
      Ld[t(314)](t(333), this.trackUserAgent),
      Ld[t(314)](t(350), this[t(350)]),
      (this[t(357)] = await St()),
      await this.startTracking();
  }
  async [Ad(372)]() {
    const t = Ad,
      e = await this[t(368)](),
      n = await this[t(328)](),
      i = this[t(352)];
    let s = this.args;
    if (e) {
      this[t(365)] = e;
      for (let [t, o] of Ld) !0 === o && r[t](e, n, i, s);
    }
  }
  async [Ad(368)]() {
    const t = Ad;
    try {
      const e = await this[t(357)];
      return (await e[t(366)]())[t(365)];
    } catch (e) {
      return console[t(341)](t(312), e), null;
    }
  }
  async [Ad(328)]() {
    const t = Ad;
    try {
      return (
        (await this[t(358)]()).replace(new RegExp(":", "g"), "-") +
        "-" +
        Date.now().toString()
      );
    } catch (e) {
      return console[t(341)](t(312), e), null;
    }
  }
  async [Ad(358)]() {
    const t = Ad;
    try {
      const e = await fetch(t(316));
      return (await e[t(360)]()).ip || "";
    } catch (e) {
      return console.error(t(310), e), "";
    }
  }
}
export { Rd as Bargad };
//# sourceMappingURL=bundle.js.map
