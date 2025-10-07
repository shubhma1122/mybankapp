/*! For license information please see main.js.LICENSE.txt */
(() => {
  "use strict";
  var t = {};
  t.g = (function () {
    if ("object" == typeof globalThis) return globalThis;
    try {
      return this || new Function("return this")();
    } catch (t) {
      if ("object" == typeof window) return window;
    }
  })();
  const e = function (t) {
      const e = [];
      let n = 0;
      for (let i = 0; i < t.length; i++) {
        let r = t.charCodeAt(i);
        r < 128
          ? (e[n++] = r)
          : r < 2048
            ? ((e[n++] = (r >> 6) | 192), (e[n++] = (63 & r) | 128))
            : 55296 == (64512 & r) &&
                i + 1 < t.length &&
                56320 == (64512 & t.charCodeAt(i + 1))
              ? ((r = 65536 + ((1023 & r) << 10) + (1023 & t.charCodeAt(++i))),
                (e[n++] = (r >> 18) | 240),
                (e[n++] = ((r >> 12) & 63) | 128),
                (e[n++] = ((r >> 6) & 63) | 128),
                (e[n++] = (63 & r) | 128))
              : ((e[n++] = (r >> 12) | 224),
                (e[n++] = ((r >> 6) & 63) | 128),
                (e[n++] = (63 & r) | 128));
      }
      return e;
    },
    n = {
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
          i = [];
        for (let e = 0; e < t.length; e += 3) {
          const r = t[e],
            s = e + 1 < t.length,
            o = s ? t[e + 1] : 0,
            a = e + 2 < t.length,
            h = a ? t[e + 2] : 0,
            l = r >> 2,
            u = ((3 & r) << 4) | (o >> 4);
          let c = ((15 & o) << 2) | (h >> 6),
            f = 63 & h;
          a || ((f = 64), s || (c = 64)), i.push(n[l], n[u], n[c], n[f]);
        }
        return i.join("");
      },
      encodeString(t, n) {
        return this.HAS_NATIVE_SUPPORT && !n
          ? btoa(t)
          : this.encodeByteArray(e(t), n);
      },
      decodeString(t, e) {
        return this.HAS_NATIVE_SUPPORT && !e
          ? atob(t)
          : (function (t) {
              const e = [];
              let n = 0,
                i = 0;
              for (; n < t.length; ) {
                const r = t[n++];
                if (r < 128) e[i++] = String.fromCharCode(r);
                else if (r > 191 && r < 224) {
                  const s = t[n++];
                  e[i++] = String.fromCharCode(((31 & r) << 6) | (63 & s));
                } else if (r > 239 && r < 365) {
                  const s =
                    (((7 & r) << 18) |
                      ((63 & t[n++]) << 12) |
                      ((63 & t[n++]) << 6) |
                      (63 & t[n++])) -
                    65536;
                  (e[i++] = String.fromCharCode(55296 + (s >> 10))),
                    (e[i++] = String.fromCharCode(56320 + (1023 & s)));
                } else {
                  const s = t[n++],
                    o = t[n++];
                  e[i++] = String.fromCharCode(
                    ((15 & r) << 12) | ((63 & s) << 6) | (63 & o),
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
          const s = n[t.charAt(e++)],
            o = e < t.length ? n[t.charAt(e)] : 0;
          ++e;
          const a = e < t.length ? n[t.charAt(e)] : 64;
          ++e;
          const h = e < t.length ? n[t.charAt(e)] : 64;
          if ((++e, null == s || null == o || null == a || null == h))
            throw new i();
          const l = (s << 2) | (o >> 4);
          if ((r.push(l), 64 !== a)) {
            const t = ((o << 4) & 240) | (a >> 2);
            if ((r.push(t), 64 !== h)) {
              const t = ((a << 6) & 192) | h;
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
  class i extends Error {
    constructor() {
      super(...arguments), (this.name = "DecodeBase64StringError");
    }
  }
  const r = function (t) {
      return (function (t) {
        const i = e(t);
        return n.encodeByteArray(i, !0);
      })(t).replace(/\./g, "");
    },
    s = () => {
      try {
        return (
          (function () {
            if ("undefined" != typeof self) return self;
            if ("undefined" != typeof window) return window;
            if (void 0 !== t.g) return t.g;
            throw new Error("Unable to locate global object.");
          })().__FIREBASE_DEFAULTS__ ||
          (() => {
            if ("undefined" == typeof process || void 0 === process.env) return;
            const t = process.env.__FIREBASE_DEFAULTS__;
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
                  return n.decodeString(t, !0);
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
    };
  class o {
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
  class a extends Error {
    constructor(t, e, n) {
      super(e),
        (this.code = t),
        (this.customData = n),
        (this.name = "FirebaseError"),
        Object.setPrototypeOf(this, a.prototype),
        Error.captureStackTrace &&
          Error.captureStackTrace(this, h.prototype.create);
    }
  }
  class h {
    constructor(t, e, n) {
      (this.service = t), (this.serviceName = e), (this.errors = n);
    }
    create(t, ...e) {
      const n = e[0] || {},
        i = `${this.service}/${t}`,
        r = this.errors[t],
        s = r
          ? (function (t, e) {
              return t.replace(l, (t, n) => {
                const i = e[n];
                return null != i ? String(i) : `<${n}?>`;
              });
            })(r, n)
          : "Error",
        o = `${this.serviceName}: ${s} (${i}).`;
      return new a(i, o, n);
    }
  }
  const l = /\{\$([^}]+)}/g;
  function u(t, e) {
    if (t === e) return !0;
    const n = Object.keys(t),
      i = Object.keys(e);
    for (const r of n) {
      if (!i.includes(r)) return !1;
      const n = t[r],
        s = e[r];
      if (c(n) && c(s)) {
        if (!u(n, s)) return !1;
      } else if (n !== s) return !1;
    }
    for (const t of i) if (!n.includes(t)) return !1;
    return !0;
  }
  function c(t) {
    return null !== t && "object" == typeof t;
  }
  class f {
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
  const d = "[DEFAULT]";
  class g {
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
        const t = new o();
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
        i = null !== (e = null == t ? void 0 : t.optional) && void 0 !== e && e;
      if (!this.isInitialized(n) && !this.shouldAutoInitialize()) {
        if (i) return null;
        throw Error(`Service ${this.name} is not available`);
      }
      try {
        return this.getOrInitializeService({ instanceIdentifier: n });
      } catch (t) {
        if (i) return null;
        throw t;
      }
    }
    getComponent() {
      return this.component;
    }
    setComponent(t) {
      if (t.name !== this.name)
        throw Error(
          `Mismatching Component ${t.name} for Provider ${this.name}.`,
        );
      if (this.component)
        throw Error(`Component for ${this.name} has already been provided`);
      if (((this.component = t), this.shouldAutoInitialize())) {
        if (
          (function (t) {
            return "EAGER" === t.instantiationMode;
          })(t)
        )
          try {
            this.getOrInitializeService({ instanceIdentifier: d });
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
    clearInstance(t = d) {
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
    isInitialized(t = d) {
      return this.instances.has(t);
    }
    getOptions(t = d) {
      return this.instancesOptions.get(t) || {};
    }
    initialize(t = {}) {
      const { options: e = {} } = t,
        n = this.normalizeInstanceIdentifier(t.instanceIdentifier);
      if (this.isInitialized(n))
        throw Error(`${this.name}(${n}) has already been initialized`);
      if (!this.isComponentSet())
        throw Error(`Component ${this.name} has not been registered yet`);
      const i = this.getOrInitializeService({
        instanceIdentifier: n,
        options: e,
      });
      for (const [t, e] of this.instancesDeferred.entries())
        n === this.normalizeInstanceIdentifier(t) && e.resolve(i);
      return i;
    }
    onInit(t, e) {
      var n;
      const i = this.normalizeInstanceIdentifier(e),
        r =
          null !== (n = this.onInitCallbacks.get(i)) && void 0 !== n
            ? n
            : new Set();
      r.add(t), this.onInitCallbacks.set(i, r);
      const s = this.instances.get(i);
      return (
        s && t(s, i),
        () => {
          r.delete(t);
        }
      );
    }
    invokeOnInitCallbacks(t, e) {
      const n = this.onInitCallbacks.get(e);
      if (n)
        for (const i of n)
          try {
            i(t, e);
          } catch (t) {}
    }
    getOrInitializeService({ instanceIdentifier: t, options: e = {} }) {
      let n = this.instances.get(t);
      if (
        !n &&
        this.component &&
        ((n = this.component.instanceFactory(this.container, {
          instanceIdentifier: ((i = t), i === d ? void 0 : i),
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
      var i;
      return n || null;
    }
    normalizeInstanceIdentifier(t = d) {
      return this.component ? (this.component.multipleInstances ? t : d) : t;
    }
    shouldAutoInitialize() {
      return (
        !!this.component && "EXPLICIT" !== this.component.instantiationMode
      );
    }
  }
  class p {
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
      this.getProvider(t.name).isComponentSet() &&
        this.providers.delete(t.name),
        this.addComponent(t);
    }
    getProvider(t) {
      if (this.providers.has(t)) return this.providers.get(t);
      const e = new g(t, this);
      return this.providers.set(t, e), e;
    }
    getProviders() {
      return Array.from(this.providers.values());
    }
  }
  const m = [];
  var y;
  !(function (t) {
    (t[(t.DEBUG = 0)] = "DEBUG"),
      (t[(t.VERBOSE = 1)] = "VERBOSE"),
      (t[(t.INFO = 2)] = "INFO"),
      (t[(t.WARN = 3)] = "WARN"),
      (t[(t.ERROR = 4)] = "ERROR"),
      (t[(t.SILENT = 5)] = "SILENT");
  })(y || (y = {}));
  const v = {
      debug: y.DEBUG,
      verbose: y.VERBOSE,
      info: y.INFO,
      warn: y.WARN,
      error: y.ERROR,
      silent: y.SILENT,
    },
    w = y.INFO,
    E = {
      [y.DEBUG]: "log",
      [y.VERBOSE]: "log",
      [y.INFO]: "info",
      [y.WARN]: "warn",
      [y.ERROR]: "error",
    },
    b = (t, e, ...n) => {
      if (e < t.logLevel) return;
      const i = new Date().toISOString(),
        r = E[e];
      if (!r)
        throw new Error(
          `Attempted to log a message with an invalid logType (value: ${e})`,
        );
      console[r](`[${i}]  ${t.name}:`, ...n);
    };
  class T {
    constructor(t) {
      (this.name = t),
        (this._logLevel = w),
        (this._logHandler = b),
        (this._userLogHandler = null),
        m.push(this);
    }
    get logLevel() {
      return this._logLevel;
    }
    set logLevel(t) {
      if (!(t in y))
        throw new TypeError(`Invalid value "${t}" assigned to \`logLevel\``);
      this._logLevel = t;
    }
    setLogLevel(t) {
      this._logLevel = "string" == typeof t ? v[t] : t;
    }
    get logHandler() {
      return this._logHandler;
    }
    set logHandler(t) {
      if ("function" != typeof t)
        throw new TypeError(
          "Value assigned to `logHandler` must be a function",
        );
      this._logHandler = t;
    }
    get userLogHandler() {
      return this._userLogHandler;
    }
    set userLogHandler(t) {
      this._userLogHandler = t;
    }
    debug(...t) {
      this._userLogHandler && this._userLogHandler(this, y.DEBUG, ...t),
        this._logHandler(this, y.DEBUG, ...t);
    }
    log(...t) {
      this._userLogHandler && this._userLogHandler(this, y.VERBOSE, ...t),
        this._logHandler(this, y.VERBOSE, ...t);
    }
    info(...t) {
      this._userLogHandler && this._userLogHandler(this, y.INFO, ...t),
        this._logHandler(this, y.INFO, ...t);
    }
    warn(...t) {
      this._userLogHandler && this._userLogHandler(this, y.WARN, ...t),
        this._logHandler(this, y.WARN, ...t);
    }
    error(...t) {
      this._userLogHandler && this._userLogHandler(this, y.ERROR, ...t),
        this._logHandler(this, y.ERROR, ...t);
    }
  }
  let S, A;
  const I = new WeakMap(),
    C = new WeakMap(),
    _ = new WeakMap(),
    D = new WeakMap(),
    N = new WeakMap();
  let k = {
    get(t, e, n) {
      if (t instanceof IDBTransaction) {
        if ("done" === e) return C.get(t);
        if ("objectStoreNames" === e) return t.objectStoreNames || _.get(t);
        if ("store" === e)
          return n.objectStoreNames[1]
            ? void 0
            : n.objectStore(n.objectStoreNames[0]);
      }
      return O(t[e]);
    },
    set: (t, e, n) => ((t[e] = n), !0),
    has: (t, e) =>
      (t instanceof IDBTransaction && ("done" === e || "store" === e)) ||
      e in t,
  };
  function R(t) {
    return "function" == typeof t
      ? (e = t) !== IDBDatabase.prototype.transaction ||
        "objectStoreNames" in IDBTransaction.prototype
        ? (
            A ||
            (A = [
              IDBCursor.prototype.advance,
              IDBCursor.prototype.continue,
              IDBCursor.prototype.continuePrimaryKey,
            ])
          ).includes(e)
          ? function (...t) {
              return e.apply(x(this), t), O(I.get(this));
            }
          : function (...t) {
              return O(e.apply(x(this), t));
            }
        : function (t, ...n) {
            const i = e.call(x(this), t, ...n);
            return _.set(i, t.sort ? t.sort() : [t]), O(i);
          }
      : (t instanceof IDBTransaction &&
          (function (t) {
            if (C.has(t)) return;
            const e = new Promise((e, n) => {
              const i = () => {
                  t.removeEventListener("complete", r),
                    t.removeEventListener("error", s),
                    t.removeEventListener("abort", s);
                },
                r = () => {
                  e(), i();
                },
                s = () => {
                  n(t.error || new DOMException("AbortError", "AbortError")),
                    i();
                };
              t.addEventListener("complete", r),
                t.addEventListener("error", s),
                t.addEventListener("abort", s);
            });
            C.set(t, e);
          })(t),
        (n = t),
        (
          S ||
          (S = [
            IDBDatabase,
            IDBObjectStore,
            IDBIndex,
            IDBCursor,
            IDBTransaction,
          ])
        ).some((t) => n instanceof t)
          ? new Proxy(t, k)
          : t);
    var e, n;
  }
  function O(t) {
    if (t instanceof IDBRequest)
      return (function (t) {
        const e = new Promise((e, n) => {
          const i = () => {
              t.removeEventListener("success", r),
                t.removeEventListener("error", s);
            },
            r = () => {
              e(O(t.result)), i();
            },
            s = () => {
              n(t.error), i();
            };
          t.addEventListener("success", r), t.addEventListener("error", s);
        });
        return (
          e
            .then((e) => {
              e instanceof IDBCursor && I.set(e, t);
            })
            .catch(() => {}),
          N.set(e, t),
          e
        );
      })(t);
    if (D.has(t)) return D.get(t);
    const e = R(t);
    return e !== t && (D.set(t, e), N.set(e, t)), e;
  }
  const x = (t) => N.get(t),
    L = ["get", "getKey", "getAll", "getAllKeys", "count"],
    M = ["put", "add", "delete", "clear"],
    P = new Map();
  function V(t, e) {
    if (!(t instanceof IDBDatabase) || e in t || "string" != typeof e) return;
    if (P.get(e)) return P.get(e);
    const n = e.replace(/FromIndex$/, ""),
      i = e !== n,
      r = M.includes(n);
    if (
      !(n in (i ? IDBIndex : IDBObjectStore).prototype) ||
      (!r && !L.includes(n))
    )
      return;
    const s = async function (t, ...e) {
      const s = this.transaction(t, r ? "readwrite" : "readonly");
      let o = s.store;
      return (
        i && (o = o.index(e.shift())),
        (await Promise.all([o[n](...e), r && s.done]))[0]
      );
    };
    return P.set(e, s), s;
  }
  var F;
  (F = k),
    (k = {
      ...F,
      get: (t, e, n) => V(t, e) || F.get(t, e, n),
      has: (t, e) => !!V(t, e) || F.has(t, e),
    });
  class B {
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
  const U = "@firebase/app",
    j = "0.10.13",
    $ = new T("@firebase/app"),
    H = "@firebase/app-compat",
    K = "@firebase/analytics-compat",
    z = "@firebase/analytics",
    q = "@firebase/app-check-compat",
    G = "@firebase/app-check",
    Q = "@firebase/auth",
    X = "@firebase/auth-compat",
    W = "@firebase/database",
    Y = "@firebase/data-connect",
    J = "@firebase/database-compat",
    Z = "@firebase/functions",
    tt = "@firebase/functions-compat",
    et = "@firebase/installations",
    nt = "@firebase/installations-compat",
    it = "@firebase/messaging",
    rt = "@firebase/messaging-compat",
    st = "@firebase/performance",
    ot = "@firebase/performance-compat",
    at = "@firebase/remote-config",
    ht = "@firebase/remote-config-compat",
    lt = "@firebase/storage",
    ut = "@firebase/storage-compat",
    ct = "@firebase/firestore",
    ft = "@firebase/vertexai-preview",
    dt = "@firebase/firestore-compat",
    gt = "firebase",
    pt = {
      [U]: "fire-core",
      [H]: "fire-core-compat",
      [z]: "fire-analytics",
      [K]: "fire-analytics-compat",
      [G]: "fire-app-check",
      [q]: "fire-app-check-compat",
      [Q]: "fire-auth",
      [X]: "fire-auth-compat",
      [W]: "fire-rtdb",
      [Y]: "fire-data-connect",
      [J]: "fire-rtdb-compat",
      [Z]: "fire-fn",
      [tt]: "fire-fn-compat",
      [et]: "fire-iid",
      [nt]: "fire-iid-compat",
      [it]: "fire-fcm",
      [rt]: "fire-fcm-compat",
      [st]: "fire-perf",
      [ot]: "fire-perf-compat",
      [at]: "fire-rc",
      [ht]: "fire-rc-compat",
      [lt]: "fire-gcs",
      [ut]: "fire-gcs-compat",
      [ct]: "fire-fst",
      [dt]: "fire-fst-compat",
      [ft]: "fire-vertex",
      "fire-js": "fire-js",
      [gt]: "fire-js-all",
    },
    mt = new Map(),
    yt = new Map(),
    vt = new Map();
  function wt(t, e) {
    try {
      t.container.addComponent(e);
    } catch (n) {
      $.debug(
        `Component ${e.name} failed to register with FirebaseApp ${t.name}`,
        n,
      );
    }
  }
  function Et(t) {
    const e = t.name;
    if (vt.has(e))
      return (
        $.debug(`There were multiple attempts to register component ${e}.`), !1
      );
    vt.set(e, t);
    for (const e of mt.values()) wt(e, t);
    for (const e of yt.values()) wt(e, t);
    return !0;
  }
  const bt = new h("app", "Firebase", {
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
  class Tt {
    constructor(t, e, n) {
      (this._isDeleted = !1),
        (this._options = Object.assign({}, t)),
        (this._config = Object.assign({}, e)),
        (this._name = e.name),
        (this._automaticDataCollectionEnabled =
          e.automaticDataCollectionEnabled),
        (this._container = n),
        this.container.addComponent(new f("app", () => this, "PUBLIC"));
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
      if (this.isDeleted)
        throw bt.create("app-deleted", { appName: this._name });
    }
  }
  function St(t, e, n) {
    var i;
    let r = null !== (i = pt[t]) && void 0 !== i ? i : t;
    n && (r += `-${n}`);
    const s = r.match(/\s|\//),
      o = e.match(/\s|\//);
    if (s || o) {
      const t = [`Unable to register library "${r}" with version "${e}":`];
      return (
        s &&
          t.push(
            `library name "${r}" contains illegal characters (whitespace or "/")`,
          ),
        s && o && t.push("and"),
        o &&
          t.push(
            `version name "${e}" contains illegal characters (whitespace or "/")`,
          ),
        void $.warn(t.join(" "))
      );
    }
    Et(new f(`${r}-version`, () => ({ library: r, version: e }), "VERSION"));
  }
  const At = "firebase-heartbeat-store";
  let It = null;
  function Ct() {
    return (
      It ||
        (It = (function (
          t,
          e,
          { blocked: n, upgrade: i, blocking: r, terminated: s } = {},
        ) {
          const o = indexedDB.open(t, e),
            a = O(o);
          return (
            i &&
              o.addEventListener("upgradeneeded", (t) => {
                i(O(o.result), t.oldVersion, t.newVersion, O(o.transaction), t);
              }),
            n &&
              o.addEventListener("blocked", (t) =>
                n(t.oldVersion, t.newVersion, t),
              ),
            a
              .then((t) => {
                s && t.addEventListener("close", () => s()),
                  r &&
                    t.addEventListener("versionchange", (t) =>
                      r(t.oldVersion, t.newVersion, t),
                    );
              })
              .catch(() => {}),
            a
          );
        })("firebase-heartbeat-database", 1, {
          upgrade: (t, e) => {
            if (0 === e)
              try {
                t.createObjectStore(At);
              } catch (t) {
                console.warn(t);
              }
          },
        }).catch((t) => {
          throw bt.create("idb-open", { originalErrorMessage: t.message });
        })),
      It
    );
  }
  async function _t(t, e) {
    try {
      const n = (await Ct()).transaction(At, "readwrite"),
        i = n.objectStore(At);
      await i.put(e, Dt(t)), await n.done;
    } catch (t) {
      if (t instanceof a) $.warn(t.message);
      else {
        const e = bt.create("idb-set", {
          originalErrorMessage: null == t ? void 0 : t.message,
        });
        $.warn(e.message);
      }
    }
  }
  function Dt(t) {
    return `${t.name}!${t.options.appId}`;
  }
  class Nt {
    constructor(t) {
      (this.container = t), (this._heartbeatsCache = null);
      const e = this.container.getProvider("app").getImmediate();
      (this._storage = new Rt(e)),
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
          i = kt();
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
          this._heartbeatsCache.lastSentHeartbeatDate === i ||
          this._heartbeatsCache.heartbeats.some((t) => t.date === i)
        )
          return;
        return (
          this._heartbeatsCache.heartbeats.push({ date: i, agent: n }),
          (this._heartbeatsCache.heartbeats =
            this._heartbeatsCache.heartbeats.filter((t) => {
              const e = new Date(t.date).valueOf();
              return Date.now() - e <= 2592e6;
            })),
          this._storage.overwrite(this._heartbeatsCache)
        );
      } catch (t) {
        $.warn(t);
      }
    }
    async getHeartbeatsHeader() {
      var t;
      try {
        if (
          (null === this._heartbeatsCache &&
            (await this._heartbeatsCachePromise),
          null ==
            (null === (t = this._heartbeatsCache) || void 0 === t
              ? void 0
              : t.heartbeats) || 0 === this._heartbeatsCache.heartbeats.length)
        )
          return "";
        const e = kt(),
          { heartbeatsToSend: n, unsentEntries: i } = (function (t, e = 1024) {
            const n = [];
            let i = t.slice();
            for (const r of t) {
              const t = n.find((t) => t.agent === r.agent);
              if (t) {
                if ((t.dates.push(r.date), Ot(n) > e)) {
                  t.dates.pop();
                  break;
                }
              } else if (
                (n.push({ agent: r.agent, dates: [r.date] }), Ot(n) > e)
              ) {
                n.pop();
                break;
              }
              i = i.slice(1);
            }
            return { heartbeatsToSend: n, unsentEntries: i };
          })(this._heartbeatsCache.heartbeats),
          s = r(JSON.stringify({ version: 2, heartbeats: n }));
        return (
          (this._heartbeatsCache.lastSentHeartbeatDate = e),
          i.length > 0
            ? ((this._heartbeatsCache.heartbeats = i),
              await this._storage.overwrite(this._heartbeatsCache))
            : ((this._heartbeatsCache.heartbeats = []),
              this._storage.overwrite(this._heartbeatsCache)),
          s
        );
      } catch (t) {
        return $.warn(t), "";
      }
    }
  }
  function kt() {
    return new Date().toISOString().substring(0, 10);
  }
  class Rt {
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
            const i = "validate-browser-context-for-indexeddb-analytics-module",
              r = self.indexedDB.open(i);
            (r.onsuccess = () => {
              r.result.close(), n || self.indexedDB.deleteDatabase(i), t(!0);
            }),
              (r.onupgradeneeded = () => {
                n = !1;
              }),
              (r.onerror = () => {
                var t;
                e(
                  (null === (t = r.error) || void 0 === t
                    ? void 0
                    : t.message) || "",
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
            const e = (await Ct()).transaction(At),
              n = await e.objectStore(At).get(Dt(t));
            return await e.done, n;
          } catch (t) {
            if (t instanceof a) $.warn(t.message);
            else {
              const e = bt.create("idb-get", {
                originalErrorMessage: null == t ? void 0 : t.message,
              });
              $.warn(e.message);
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
        return _t(this.app, {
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
        return _t(this.app, {
          lastSentHeartbeatDate:
            null !== (e = t.lastSentHeartbeatDate) && void 0 !== e
              ? e
              : n.lastSentHeartbeatDate,
          heartbeats: [...n.heartbeats, ...t.heartbeats],
        });
      }
    }
  }
  function Ot(t) {
    return r(JSON.stringify({ version: 2, heartbeats: t })).length;
  }
  Et(new f("platform-logger", (t) => new B(t), "PRIVATE")),
    Et(new f("heartbeat", (t) => new Nt(t), "PRIVATE")),
    St(U, j, ""),
    St(U, j, "esm2017"),
    St("fire-js", "");
  var xt,
    Lt =
      "undefined" != typeof globalThis
        ? globalThis
        : "undefined" != typeof window
          ? window
          : "undefined" != typeof global
            ? global
            : "undefined" != typeof self
              ? self
              : {},
    Mt = {};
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
      var i = Array(16);
      if ("string" == typeof e)
        for (var r = 0; 16 > r; ++r)
          i[r] =
            e.charCodeAt(n++) |
            (e.charCodeAt(n++) << 8) |
            (e.charCodeAt(n++) << 16) |
            (e.charCodeAt(n++) << 24);
      else
        for (r = 0; 16 > r; ++r)
          i[r] = e[n++] | (e[n++] << 8) | (e[n++] << 16) | (e[n++] << 24);
      (e = t.g[0]), (n = t.g[1]), (r = t.g[2]);
      var s = t.g[3],
        o = (e + (s ^ (n & (r ^ s))) + i[0] + 3614090360) & 4294967295;
      (o =
        ((n =
          (r =
            (s =
              (e =
                (n =
                  (r =
                    (s =
                      (e =
                        (n =
                          (r =
                            (s =
                              (e =
                                (n =
                                  (r =
                                    (s =
                                      (e =
                                        (n =
                                          (r =
                                            (s =
                                              (e =
                                                (n =
                                                  (r =
                                                    (s =
                                                      (e =
                                                        (n =
                                                          (r =
                                                            (s =
                                                              (e =
                                                                (n =
                                                                  (r =
                                                                    (s =
                                                                      (e =
                                                                        (n =
                                                                          (r =
                                                                            (s =
                                                                              (e =
                                                                                (n =
                                                                                  (r =
                                                                                    (s =
                                                                                      (e =
                                                                                        (n =
                                                                                          (r =
                                                                                            (s =
                                                                                              (e =
                                                                                                (n =
                                                                                                  (r =
                                                                                                    (s =
                                                                                                      (e =
                                                                                                        (n =
                                                                                                          (r =
                                                                                                            (s =
                                                                                                              (e =
                                                                                                                (n =
                                                                                                                  (r =
                                                                                                                    (s =
                                                                                                                      (e =
                                                                                                                        (n =
                                                                                                                          (r =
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
                                                                                                                                  (r ^
                                                                                                                                    (e &
                                                                                                                                      (n ^
                                                                                                                                        r))) +
                                                                                                                                  i[1] +
                                                                                                                                  3905402710) &
                                                                                                                                4294967295) <<
                                                                                                                                12) &
                                                                                                                                4294967295) |
                                                                                                                                (o >>>
                                                                                                                                  20))) +
                                                                                                                            ((((o =
                                                                                                                              (r +
                                                                                                                                (n ^
                                                                                                                                  (s &
                                                                                                                                    (e ^
                                                                                                                                      n))) +
                                                                                                                                i[2] +
                                                                                                                                606105819) &
                                                                                                                              4294967295) <<
                                                                                                                              17) &
                                                                                                                              4294967295) |
                                                                                                                              (o >>>
                                                                                                                                15))) +
                                                                                                                          ((((o =
                                                                                                                            (n +
                                                                                                                              (e ^
                                                                                                                                (r &
                                                                                                                                  (s ^
                                                                                                                                    e))) +
                                                                                                                              i[3] +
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
                                                                                                                                (r ^
                                                                                                                                  s))) +
                                                                                                                            i[4] +
                                                                                                                            4118548399) &
                                                                                                                          4294967295) <<
                                                                                                                          7) &
                                                                                                                          4294967295) |
                                                                                                                          (o >>>
                                                                                                                            25))) +
                                                                                                                      ((((o =
                                                                                                                        (s +
                                                                                                                          (r ^
                                                                                                                            (e &
                                                                                                                              (n ^
                                                                                                                                r))) +
                                                                                                                          i[5] +
                                                                                                                          1200080426) &
                                                                                                                        4294967295) <<
                                                                                                                        12) &
                                                                                                                        4294967295) |
                                                                                                                        (o >>>
                                                                                                                          20))) +
                                                                                                                    ((((o =
                                                                                                                      (r +
                                                                                                                        (n ^
                                                                                                                          (s &
                                                                                                                            (e ^
                                                                                                                              n))) +
                                                                                                                        i[6] +
                                                                                                                        2821735955) &
                                                                                                                      4294967295) <<
                                                                                                                      17) &
                                                                                                                      4294967295) |
                                                                                                                      (o >>>
                                                                                                                        15))) +
                                                                                                                  ((((o =
                                                                                                                    (n +
                                                                                                                      (e ^
                                                                                                                        (r &
                                                                                                                          (s ^
                                                                                                                            e))) +
                                                                                                                      i[7] +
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
                                                                                                                        (r ^
                                                                                                                          s))) +
                                                                                                                    i[8] +
                                                                                                                    1770035416) &
                                                                                                                  4294967295) <<
                                                                                                                  7) &
                                                                                                                  4294967295) |
                                                                                                                  (o >>>
                                                                                                                    25))) +
                                                                                                              ((((o =
                                                                                                                (s +
                                                                                                                  (r ^
                                                                                                                    (e &
                                                                                                                      (n ^
                                                                                                                        r))) +
                                                                                                                  i[9] +
                                                                                                                  2336552879) &
                                                                                                                4294967295) <<
                                                                                                                12) &
                                                                                                                4294967295) |
                                                                                                                (o >>>
                                                                                                                  20))) +
                                                                                                            ((((o =
                                                                                                              (r +
                                                                                                                (n ^
                                                                                                                  (s &
                                                                                                                    (e ^
                                                                                                                      n))) +
                                                                                                                i[10] +
                                                                                                                4294925233) &
                                                                                                              4294967295) <<
                                                                                                              17) &
                                                                                                              4294967295) |
                                                                                                              (o >>>
                                                                                                                15))) +
                                                                                                          ((((o =
                                                                                                            (n +
                                                                                                              (e ^
                                                                                                                (r &
                                                                                                                  (s ^
                                                                                                                    e))) +
                                                                                                              i[11] +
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
                                                                                                                (r ^
                                                                                                                  s))) +
                                                                                                            i[12] +
                                                                                                            1804603682) &
                                                                                                          4294967295) <<
                                                                                                          7) &
                                                                                                          4294967295) |
                                                                                                          (o >>>
                                                                                                            25))) +
                                                                                                      ((((o =
                                                                                                        (s +
                                                                                                          (r ^
                                                                                                            (e &
                                                                                                              (n ^
                                                                                                                r))) +
                                                                                                          i[13] +
                                                                                                          4254626195) &
                                                                                                        4294967295) <<
                                                                                                        12) &
                                                                                                        4294967295) |
                                                                                                        (o >>>
                                                                                                          20))) +
                                                                                                    ((((o =
                                                                                                      (r +
                                                                                                        (n ^
                                                                                                          (s &
                                                                                                            (e ^
                                                                                                              n))) +
                                                                                                        i[14] +
                                                                                                        2792965006) &
                                                                                                      4294967295) <<
                                                                                                      17) &
                                                                                                      4294967295) |
                                                                                                      (o >>>
                                                                                                        15))) +
                                                                                                  ((((o =
                                                                                                    (n +
                                                                                                      (e ^
                                                                                                        (r &
                                                                                                          (s ^
                                                                                                            e))) +
                                                                                                      i[15] +
                                                                                                      1236535329) &
                                                                                                    4294967295) <<
                                                                                                    22) &
                                                                                                    4294967295) |
                                                                                                    (o >>>
                                                                                                      10))) +
                                                                                                ((((o =
                                                                                                  (e +
                                                                                                    (r ^
                                                                                                      (s &
                                                                                                        (n ^
                                                                                                          r))) +
                                                                                                    i[1] +
                                                                                                    4129170786) &
                                                                                                  4294967295) <<
                                                                                                  5) &
                                                                                                  4294967295) |
                                                                                                  (o >>>
                                                                                                    27))) +
                                                                                              ((((o =
                                                                                                (s +
                                                                                                  (n ^
                                                                                                    (r &
                                                                                                      (e ^
                                                                                                        n))) +
                                                                                                  i[6] +
                                                                                                  3225465664) &
                                                                                                4294967295) <<
                                                                                                9) &
                                                                                                4294967295) |
                                                                                                (o >>>
                                                                                                  23))) +
                                                                                            ((((o =
                                                                                              (r +
                                                                                                (e ^
                                                                                                  (n &
                                                                                                    (s ^
                                                                                                      e))) +
                                                                                                i[11] +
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
                                                                                                  (r ^
                                                                                                    s))) +
                                                                                              i[0] +
                                                                                              3921069994) &
                                                                                            4294967295) <<
                                                                                            20) &
                                                                                            4294967295) |
                                                                                            (o >>>
                                                                                              12))) +
                                                                                        ((((o =
                                                                                          (e +
                                                                                            (r ^
                                                                                              (s &
                                                                                                (n ^
                                                                                                  r))) +
                                                                                            i[5] +
                                                                                            3593408605) &
                                                                                          4294967295) <<
                                                                                          5) &
                                                                                          4294967295) |
                                                                                          (o >>>
                                                                                            27))) +
                                                                                      ((((o =
                                                                                        (s +
                                                                                          (n ^
                                                                                            (r &
                                                                                              (e ^
                                                                                                n))) +
                                                                                          i[10] +
                                                                                          38016083) &
                                                                                        4294967295) <<
                                                                                        9) &
                                                                                        4294967295) |
                                                                                        (o >>>
                                                                                          23))) +
                                                                                    ((((o =
                                                                                      (r +
                                                                                        (e ^
                                                                                          (n &
                                                                                            (s ^
                                                                                              e))) +
                                                                                        i[15] +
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
                                                                                          (r ^
                                                                                            s))) +
                                                                                      i[4] +
                                                                                      3889429448) &
                                                                                    4294967295) <<
                                                                                    20) &
                                                                                    4294967295) |
                                                                                    (o >>>
                                                                                      12))) +
                                                                                ((((o =
                                                                                  (e +
                                                                                    (r ^
                                                                                      (s &
                                                                                        (n ^
                                                                                          r))) +
                                                                                    i[9] +
                                                                                    568446438) &
                                                                                  4294967295) <<
                                                                                  5) &
                                                                                  4294967295) |
                                                                                  (o >>>
                                                                                    27))) +
                                                                              ((((o =
                                                                                (s +
                                                                                  (n ^
                                                                                    (r &
                                                                                      (e ^
                                                                                        n))) +
                                                                                  i[14] +
                                                                                  3275163606) &
                                                                                4294967295) <<
                                                                                9) &
                                                                                4294967295) |
                                                                                (o >>>
                                                                                  23))) +
                                                                            ((((o =
                                                                              (r +
                                                                                (e ^
                                                                                  (n &
                                                                                    (s ^
                                                                                      e))) +
                                                                                i[3] +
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
                                                                                  (r ^
                                                                                    s))) +
                                                                              i[8] +
                                                                              1163531501) &
                                                                            4294967295) <<
                                                                            20) &
                                                                            4294967295) |
                                                                            (o >>>
                                                                              12))) +
                                                                        ((((o =
                                                                          (e +
                                                                            (r ^
                                                                              (s &
                                                                                (n ^
                                                                                  r))) +
                                                                            i[13] +
                                                                            2850285829) &
                                                                          4294967295) <<
                                                                          5) &
                                                                          4294967295) |
                                                                          (o >>>
                                                                            27))) +
                                                                      ((((o =
                                                                        (s +
                                                                          (n ^
                                                                            (r &
                                                                              (e ^
                                                                                n))) +
                                                                          i[2] +
                                                                          4243563512) &
                                                                        4294967295) <<
                                                                        9) &
                                                                        4294967295) |
                                                                        (o >>>
                                                                          23))) +
                                                                    ((((o =
                                                                      (r +
                                                                        (e ^
                                                                          (n &
                                                                            (s ^
                                                                              e))) +
                                                                        i[7] +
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
                                                                          (r ^
                                                                            s))) +
                                                                      i[12] +
                                                                      2368359562) &
                                                                    4294967295) <<
                                                                    20) &
                                                                    4294967295) |
                                                                    (o >>>
                                                                      12))) +
                                                                ((((o =
                                                                  (e +
                                                                    (n ^
                                                                      r ^
                                                                      s) +
                                                                    i[5] +
                                                                    4294588738) &
                                                                  4294967295) <<
                                                                  4) &
                                                                  4294967295) |
                                                                  (o >>> 28))) +
                                                              ((((o =
                                                                (s +
                                                                  (e ^ n ^ r) +
                                                                  i[8] +
                                                                  2272392833) &
                                                                4294967295) <<
                                                                11) &
                                                                4294967295) |
                                                                (o >>> 21))) +
                                                            ((((o =
                                                              (r +
                                                                (s ^ e ^ n) +
                                                                i[11] +
                                                                1839030562) &
                                                              4294967295) <<
                                                              16) &
                                                              4294967295) |
                                                              (o >>> 16))) +
                                                          ((((o =
                                                            (n +
                                                              (r ^ s ^ e) +
                                                              i[14] +
                                                              4259657740) &
                                                            4294967295) <<
                                                            23) &
                                                            4294967295) |
                                                            (o >>> 9))) +
                                                        ((((o =
                                                          (e +
                                                            (n ^ r ^ s) +
                                                            i[1] +
                                                            2763975236) &
                                                          4294967295) <<
                                                          4) &
                                                          4294967295) |
                                                          (o >>> 28))) +
                                                      ((((o =
                                                        (s +
                                                          (e ^ n ^ r) +
                                                          i[4] +
                                                          1272893353) &
                                                        4294967295) <<
                                                        11) &
                                                        4294967295) |
                                                        (o >>> 21))) +
                                                    ((((o =
                                                      (r +
                                                        (s ^ e ^ n) +
                                                        i[7] +
                                                        4139469664) &
                                                      4294967295) <<
                                                      16) &
                                                      4294967295) |
                                                      (o >>> 16))) +
                                                  ((((o =
                                                    (n +
                                                      (r ^ s ^ e) +
                                                      i[10] +
                                                      3200236656) &
                                                    4294967295) <<
                                                    23) &
                                                    4294967295) |
                                                    (o >>> 9))) +
                                                ((((o =
                                                  (e +
                                                    (n ^ r ^ s) +
                                                    i[13] +
                                                    681279174) &
                                                  4294967295) <<
                                                  4) &
                                                  4294967295) |
                                                  (o >>> 28))) +
                                              ((((o =
                                                (s +
                                                  (e ^ n ^ r) +
                                                  i[0] +
                                                  3936430074) &
                                                4294967295) <<
                                                11) &
                                                4294967295) |
                                                (o >>> 21))) +
                                            ((((o =
                                              (r +
                                                (s ^ e ^ n) +
                                                i[3] +
                                                3572445317) &
                                              4294967295) <<
                                              16) &
                                              4294967295) |
                                              (o >>> 16))) +
                                          ((((o =
                                            (n +
                                              (r ^ s ^ e) +
                                              i[6] +
                                              76029189) &
                                            4294967295) <<
                                            23) &
                                            4294967295) |
                                            (o >>> 9))) +
                                        ((((o =
                                          (e +
                                            (n ^ r ^ s) +
                                            i[9] +
                                            3654602809) &
                                          4294967295) <<
                                          4) &
                                          4294967295) |
                                          (o >>> 28))) +
                                      ((((o =
                                        (s + (e ^ n ^ r) + i[12] + 3873151461) &
                                        4294967295) <<
                                        11) &
                                        4294967295) |
                                        (o >>> 21))) +
                                    ((((o =
                                      (r + (s ^ e ^ n) + i[15] + 530742520) &
                                      4294967295) <<
                                      16) &
                                      4294967295) |
                                      (o >>> 16))) +
                                  ((((o =
                                    (n + (r ^ s ^ e) + i[2] + 3299628645) &
                                    4294967295) <<
                                    23) &
                                    4294967295) |
                                    (o >>> 9))) +
                                ((((o =
                                  (e + (r ^ (n | ~s)) + i[0] + 4096336452) &
                                  4294967295) <<
                                  6) &
                                  4294967295) |
                                  (o >>> 26))) +
                              ((((o =
                                (s + (n ^ (e | ~r)) + i[7] + 1126891415) &
                                4294967295) <<
                                10) &
                                4294967295) |
                                (o >>> 22))) +
                            ((((o =
                              (r + (e ^ (s | ~n)) + i[14] + 2878612391) &
                              4294967295) <<
                              15) &
                              4294967295) |
                              (o >>> 17))) +
                          ((((o =
                            (n + (s ^ (r | ~e)) + i[5] + 4237533241) &
                            4294967295) <<
                            21) &
                            4294967295) |
                            (o >>> 11))) +
                        ((((o =
                          (e + (r ^ (n | ~s)) + i[12] + 1700485571) &
                          4294967295) <<
                          6) &
                          4294967295) |
                          (o >>> 26))) +
                      ((((o =
                        (s + (n ^ (e | ~r)) + i[3] + 2399980690) &
                        4294967295) <<
                        10) &
                        4294967295) |
                        (o >>> 22))) +
                    ((((o =
                      (r + (e ^ (s | ~n)) + i[10] + 4293915773) & 4294967295) <<
                      15) &
                      4294967295) |
                      (o >>> 17))) +
                  ((((o =
                    (n + (s ^ (r | ~e)) + i[1] + 2240044497) & 4294967295) <<
                    21) &
                    4294967295) |
                    (o >>> 11))) +
                ((((o =
                  (e + (r ^ (n | ~s)) + i[8] + 1873313359) & 4294967295) <<
                  6) &
                  4294967295) |
                  (o >>> 26))) +
              ((((o = (s + (n ^ (e | ~r)) + i[15] + 4264355552) & 4294967295) <<
                10) &
                4294967295) |
                (o >>> 22))) +
            ((((o = (r + (e ^ (s | ~n)) + i[6] + 2734768916) & 4294967295) <<
              15) &
              4294967295) |
              (o >>> 17))) +
          ((((o = (n + (s ^ (r | ~e)) + i[13] + 1309151649) & 4294967295) <<
            21) &
            4294967295) |
            (o >>> 11))) +
          ((s =
            (e =
              n +
              ((((o = (e + (r ^ (n | ~s)) + i[4] + 4149444226) & 4294967295) <<
                6) &
                4294967295) |
                (o >>> 26))) +
            ((((o = (s + (n ^ (e | ~r)) + i[11] + 3174756917) & 4294967295) <<
              10) &
              4294967295) |
              (o >>> 22))) ^
            ((r =
              s +
              ((((o = (r + (e ^ (s | ~n)) + i[2] + 718787259) & 4294967295) <<
                15) &
                4294967295) |
                (o >>> 17))) |
              ~e)) +
          i[9] +
          3951481745) &
        4294967295),
        (t.g[0] = (t.g[0] + e) & 4294967295),
        (t.g[1] =
          (t.g[1] + (r + (((o << 21) & 4294967295) | (o >>> 11)))) &
          4294967295),
        (t.g[2] = (t.g[2] + r) & 4294967295),
        (t.g[3] = (t.g[3] + s) & 4294967295);
    }
    function i(t, e) {
      this.h = e;
      for (var n = [], i = !0, r = t.length - 1; 0 <= r; r--) {
        var s = 0 | t[r];
        (i && s == e) || ((n[r] = s), (i = !1));
      }
      this.g = n;
    }
    !(function (t, e) {
      function n() {}
      (n.prototype = e.prototype),
        (t.D = e.prototype),
        (t.prototype = new n()),
        (t.prototype.constructor = t),
        (t.C = function (t, n, i) {
          for (
            var r = Array(arguments.length - 2), s = 2;
            s < arguments.length;
            s++
          )
            r[s - 2] = arguments[s];
          return e.prototype[n].apply(t, r);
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
        for (
          var i = e - this.blockSize, r = this.B, s = this.h, o = 0;
          o < e;

        ) {
          if (0 == s) for (; o <= i; ) n(this, t, o), (o += this.blockSize);
          if ("string" == typeof t) {
            for (; o < e; )
              if (((r[s++] = t.charCodeAt(o++)), s == this.blockSize)) {
                n(this, r), (s = 0);
                break;
              }
          } else
            for (; o < e; )
              if (((r[s++] = t[o++]), s == this.blockSize)) {
                n(this, r), (s = 0);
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
          for (var i = 0; 32 > i; i += 8) t[n++] = (this.g[e] >>> i) & 255;
        return t;
      });
    var r = {};
    function s(t) {
      return -128 <= t && 128 > t
        ? (function (t) {
            var e = r;
            return Object.prototype.hasOwnProperty.call(e, t)
              ? e[t]
              : (e[t] = (function (t) {
                  return new i([0 | t], 0 > t ? -1 : 0);
                })(t));
          })(t)
        : new i([0 | t], 0 > t ? -1 : 0);
    }
    function o(t) {
      if (isNaN(t) || !isFinite(t)) return a;
      if (0 > t) return f(o(-t));
      for (var e = [], n = 1, r = 0; t >= n; r++)
        (e[r] = (t / n) | 0), (n *= 4294967296);
      return new i(e, 0);
    }
    var a = s(0),
      h = s(1),
      l = s(16777216);
    function u(t) {
      if (0 != t.h) return !1;
      for (var e = 0; e < t.g.length; e++) if (0 != t.g[e]) return !1;
      return !0;
    }
    function c(t) {
      return -1 == t.h;
    }
    function f(t) {
      for (var e = t.g.length, n = [], r = 0; r < e; r++) n[r] = ~t.g[r];
      return new i(n, ~t.h).add(h);
    }
    function d(t, e) {
      return t.add(f(e));
    }
    function g(t, e) {
      for (; (65535 & t[e]) != t[e]; )
        (t[e + 1] += t[e] >>> 16), (t[e] &= 65535), e++;
    }
    function p(t, e) {
      (this.g = t), (this.h = e);
    }
    function m(t, e) {
      if (u(e)) throw Error("division by zero");
      if (u(t)) return new p(a, a);
      if (c(t)) return (e = m(f(t), e)), new p(f(e.g), f(e.h));
      if (c(e)) return (e = m(t, f(e))), new p(f(e.g), e.h);
      if (30 < t.g.length) {
        if (c(t) || c(e))
          throw Error("slowDivide_ only works with positive integers.");
        for (var n = h, i = e; 0 >= i.l(t); ) (n = y(n)), (i = y(i));
        var r = v(n, 1),
          s = v(i, 1);
        for (i = v(i, 2), n = v(n, 2); !u(i); ) {
          var l = s.add(i);
          0 >= l.l(t) && ((r = r.add(n)), (s = l)),
            (i = v(i, 1)),
            (n = v(n, 1));
        }
        return (e = d(t, r.j(e))), new p(r, e);
      }
      for (r = a; 0 <= t.l(e); ) {
        for (
          n = Math.max(1, Math.floor(t.m() / e.m())),
            i =
              48 >= (i = Math.ceil(Math.log(n) / Math.LN2))
                ? 1
                : Math.pow(2, i - 48),
            l = (s = o(n)).j(e);
          c(l) || 0 < l.l(t);

        )
          l = (s = o((n -= i))).j(e);
        u(s) && (s = h), (r = r.add(s)), (t = d(t, l));
      }
      return new p(r, t);
    }
    function y(t) {
      for (var e = t.g.length + 1, n = [], r = 0; r < e; r++)
        n[r] = (t.i(r) << 1) | (t.i(r - 1) >>> 31);
      return new i(n, t.h);
    }
    function v(t, e) {
      var n = e >> 5;
      e %= 32;
      for (var r = t.g.length - n, s = [], o = 0; o < r; o++)
        s[o] =
          0 < e
            ? (t.i(o + n) >>> e) | (t.i(o + n + 1) << (32 - e))
            : t.i(o + n);
      return new i(s, t.h);
    }
    ((t = i.prototype).m = function () {
      if (c(this)) return -f(this).m();
      for (var t = 0, e = 1, n = 0; n < this.g.length; n++) {
        var i = this.i(n);
        (t += (0 <= i ? i : 4294967296 + i) * e), (e *= 4294967296);
      }
      return t;
    }),
      (t.toString = function (t) {
        if (2 > (t = t || 10) || 36 < t)
          throw Error("radix out of range: " + t);
        if (u(this)) return "0";
        if (c(this)) return "-" + f(this).toString(t);
        for (var e = o(Math.pow(t, 6)), n = this, i = ""; ; ) {
          var r = m(n, e).g,
            s = (
              (0 < (n = d(n, r.j(e))).g.length ? n.g[0] : n.h) >>> 0
            ).toString(t);
          if (u((n = r))) return s + i;
          for (; 6 > s.length; ) s = "0" + s;
          i = s + i;
        }
      }),
      (t.i = function (t) {
        return 0 > t ? 0 : t < this.g.length ? this.g[t] : this.h;
      }),
      (t.l = function (t) {
        return c((t = d(this, t))) ? -1 : u(t) ? 0 : 1;
      }),
      (t.abs = function () {
        return c(this) ? f(this) : this;
      }),
      (t.add = function (t) {
        for (
          var e = Math.max(this.g.length, t.g.length), n = [], r = 0, s = 0;
          s <= e;
          s++
        ) {
          var o = r + (65535 & this.i(s)) + (65535 & t.i(s)),
            a = (o >>> 16) + (this.i(s) >>> 16) + (t.i(s) >>> 16);
          (r = a >>> 16), (o &= 65535), (a &= 65535), (n[s] = (a << 16) | o);
        }
        return new i(n, -2147483648 & n[n.length - 1] ? -1 : 0);
      }),
      (t.j = function (t) {
        if (u(this) || u(t)) return a;
        if (c(this)) return c(t) ? f(this).j(f(t)) : f(f(this).j(t));
        if (c(t)) return f(this.j(f(t)));
        if (0 > this.l(l) && 0 > t.l(l)) return o(this.m() * t.m());
        for (var e = this.g.length + t.g.length, n = [], r = 0; r < 2 * e; r++)
          n[r] = 0;
        for (r = 0; r < this.g.length; r++)
          for (var s = 0; s < t.g.length; s++) {
            var h = this.i(r) >>> 16,
              d = 65535 & this.i(r),
              p = t.i(s) >>> 16,
              m = 65535 & t.i(s);
            (n[2 * r + 2 * s] += d * m),
              g(n, 2 * r + 2 * s),
              (n[2 * r + 2 * s + 1] += h * m),
              g(n, 2 * r + 2 * s + 1),
              (n[2 * r + 2 * s + 1] += d * p),
              g(n, 2 * r + 2 * s + 1),
              (n[2 * r + 2 * s + 2] += h * p),
              g(n, 2 * r + 2 * s + 2);
          }
        for (r = 0; r < e; r++) n[r] = (n[2 * r + 1] << 16) | n[2 * r];
        for (r = e; r < 2 * e; r++) n[r] = 0;
        return new i(n, 0);
      }),
      (t.A = function (t) {
        return m(this, t).h;
      }),
      (t.and = function (t) {
        for (
          var e = Math.max(this.g.length, t.g.length), n = [], r = 0;
          r < e;
          r++
        )
          n[r] = this.i(r) & t.i(r);
        return new i(n, this.h & t.h);
      }),
      (t.or = function (t) {
        for (
          var e = Math.max(this.g.length, t.g.length), n = [], r = 0;
          r < e;
          r++
        )
          n[r] = this.i(r) | t.i(r);
        return new i(n, this.h | t.h);
      }),
      (t.xor = function (t) {
        for (
          var e = Math.max(this.g.length, t.g.length), n = [], r = 0;
          r < e;
          r++
        )
          n[r] = this.i(r) ^ t.i(r);
        return new i(n, this.h ^ t.h);
      }),
      (e.prototype.digest = e.prototype.v),
      (e.prototype.reset = e.prototype.s),
      (e.prototype.update = e.prototype.u),
      (Mt.Md5 = e),
      (i.prototype.add = i.prototype.add),
      (i.prototype.multiply = i.prototype.j),
      (i.prototype.modulo = i.prototype.A),
      (i.prototype.compare = i.prototype.l),
      (i.prototype.toNumber = i.prototype.m),
      (i.prototype.toString = i.prototype.toString),
      (i.prototype.getBits = i.prototype.i),
      (i.fromNumber = o),
      (i.fromString = function t(e, n) {
        if (0 == e.length) throw Error("number format error: empty string");
        if (2 > (n = n || 10) || 36 < n)
          throw Error("radix out of range: " + n);
        if ("-" == e.charAt(0)) return f(t(e.substring(1), n));
        if (0 <= e.indexOf("-"))
          throw Error('number format error: interior "-" character');
        for (var i = o(Math.pow(n, 8)), r = a, s = 0; s < e.length; s += 8) {
          var h = Math.min(8, e.length - s),
            l = parseInt(e.substring(s, s + h), n);
          8 > h
            ? ((h = o(Math.pow(n, h))), (r = r.j(h).add(o(l))))
            : (r = (r = r.j(i)).add(o(l)));
        }
        return r;
      }),
      (xt = Mt.Integer = i);
  }).apply(
    void 0 !== Lt
      ? Lt
      : "undefined" != typeof self
        ? self
        : "undefined" != typeof window
          ? window
          : {},
  );
  var Pt,
    Vt,
    Ft,
    Bt,
    Ut,
    jt,
    $t,
    Ht,
    Kt =
      "undefined" != typeof globalThis
        ? globalThis
        : "undefined" != typeof window
          ? window
          : "undefined" != typeof global
            ? global
            : "undefined" != typeof self
              ? self
              : {},
    zt = {};
  (function () {
    var t,
      e =
        "function" == typeof Object.defineProperties
          ? Object.defineProperty
          : function (t, e, n) {
              return (
                t == Array.prototype ||
                  t == Object.prototype ||
                  (t[e] = n.value),
                t
              );
            },
      n = (function (t) {
        t = [
          "object" == typeof globalThis && globalThis,
          t,
          "object" == typeof window && window,
          "object" == typeof self && self,
          "object" == typeof Kt && Kt,
        ];
        for (var e = 0; e < t.length; ++e) {
          var n = t[e];
          if (n && n.Math == Math) return n;
        }
        throw Error("Cannot find global object");
      })(this);
    !(function (t, i) {
      if (i)
        t: {
          var r = n;
          t = t.split(".");
          for (var s = 0; s < t.length - 1; s++) {
            var o = t[s];
            if (!(o in r)) break t;
            r = r[o];
          }
          (i = i((s = r[(t = t[t.length - 1])]))) != s &&
            null != i &&
            e(r, t, { configurable: !0, writable: !0, value: i });
        }
    })("Array.prototype.values", function (t) {
      return (
        t ||
        function () {
          return (function (t, e) {
            t instanceof String && (t += "");
            var n = 0,
              i = !1,
              r = {
                next: function () {
                  if (!i && n < t.length) {
                    var r = n++;
                    return { value: e(0, t[r]), done: !1 };
                  }
                  return (i = !0), { done: !0, value: void 0 };
                },
              };
            return (
              (r[Symbol.iterator] = function () {
                return r;
              }),
              r
            );
          })(this, function (t, e) {
            return e;
          });
        }
      );
    });
    var i = i || {},
      r = this || self;
    function s(t) {
      var e = typeof t;
      return (
        "array" ==
          (e =
            "object" != e
              ? e
              : t
                ? Array.isArray(t)
                  ? "array"
                  : e
                : "null") ||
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
    function h(t, e, n) {
      if (!t) throw Error();
      if (2 < arguments.length) {
        var i = Array.prototype.slice.call(arguments, 2);
        return function () {
          var n = Array.prototype.slice.call(arguments);
          return Array.prototype.unshift.apply(n, i), t.apply(e, n);
        };
      }
      return function () {
        return t.apply(e, arguments);
      };
    }
    function l(t, e, n) {
      return (l =
        Function.prototype.bind &&
        -1 != Function.prototype.bind.toString().indexOf("native code")
          ? a
          : h).apply(null, arguments);
    }
    function u(t, e) {
      var n = Array.prototype.slice.call(arguments, 1);
      return function () {
        var e = n.slice();
        return e.push.apply(e, arguments), t.apply(this, e);
      };
    }
    function c(t, e) {
      function n() {}
      (n.prototype = e.prototype),
        (t.aa = e.prototype),
        (t.prototype = new n()),
        (t.prototype.constructor = t),
        (t.Qb = function (t, n, i) {
          for (
            var r = Array(arguments.length - 2), s = 2;
            s < arguments.length;
            s++
          )
            r[s - 2] = arguments[s];
          return e.prototype[n].apply(t, r);
        });
    }
    function f(t) {
      const e = t.length;
      if (0 < e) {
        const n = Array(e);
        for (let i = 0; i < e; i++) n[i] = t[i];
        return n;
      }
      return [];
    }
    function d(t, e) {
      for (let e = 1; e < arguments.length; e++) {
        const n = arguments[e];
        if (s(n)) {
          const e = t.length || 0,
            i = n.length || 0;
          t.length = e + i;
          for (let r = 0; r < i; r++) t[e + r] = n[r];
        } else t.push(n);
      }
    }
    function g(t) {
      return /^[\s\xa0]*$/.test(t);
    }
    function p() {
      var t = r.navigator;
      return t && (t = t.userAgent) ? t : "";
    }
    function m(t) {
      return m[" "](t), t;
    }
    m[" "] = function () {};
    var y = !(
      -1 == p().indexOf("Gecko") ||
      (-1 != p().toLowerCase().indexOf("webkit") &&
        -1 == p().indexOf("Edge")) ||
      -1 != p().indexOf("Trident") ||
      -1 != p().indexOf("MSIE") ||
      -1 != p().indexOf("Edge")
    );
    function v(t, e, n) {
      for (const i in t) e.call(n, t[i], i, t);
    }
    function w(t) {
      const e = {};
      for (const n in t) e[n] = t[n];
      return e;
    }
    const E =
      "constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(
        " ",
      );
    function b(t, e) {
      let n, i;
      for (let e = 1; e < arguments.length; e++) {
        for (n in ((i = arguments[e]), i)) t[n] = i[n];
        for (let e = 0; e < E.length; e++)
          (n = E[e]),
            Object.prototype.hasOwnProperty.call(i, n) && (t[n] = i[n]);
      }
    }
    function T(t) {
      var e = 1;
      t = t.split(":");
      const n = [];
      for (; 0 < e && t.length; ) n.push(t.shift()), e--;
      return t.length && n.push(t.join(":")), n;
    }
    function S(t) {
      r.setTimeout(() => {
        throw t;
      }, 0);
    }
    function A() {
      var t = N;
      let e = null;
      return (
        t.g &&
          ((e = t.g), (t.g = t.g.next), t.g || (t.h = null), (e.next = null)),
        e
      );
    }
    var I = new (class {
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
      () => new C(),
      (t) => t.reset(),
    );
    class C {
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
    let _,
      D = !1,
      N = new (class {
        constructor() {
          this.h = this.g = null;
        }
        add(t, e) {
          const n = I.get();
          n.set(t, e), this.h ? (this.h.next = n) : (this.g = n), (this.h = n);
        }
      })(),
      k = () => {
        const t = r.Promise.resolve(void 0);
        _ = () => {
          t.then(R);
        };
      };
    var R = () => {
      for (var t; (t = A()); ) {
        try {
          t.h.call(t.g);
        } catch (t) {
          S(t);
        }
        var e = I;
        e.j(t), 100 > e.h && (e.h++, (t.next = e.g), (e.g = t));
      }
      D = !1;
    };
    function O() {
      (this.s = this.s), (this.C = this.C);
    }
    function x(t, e) {
      (this.type = t), (this.g = this.target = e), (this.defaultPrevented = !1);
    }
    (O.prototype.s = !1),
      (O.prototype.ma = function () {
        this.s || ((this.s = !0), this.N());
      }),
      (O.prototype.N = function () {
        if (this.C) for (; this.C.length; ) this.C.shift()();
      }),
      (x.prototype.h = function () {
        this.defaultPrevented = !0;
      });
    var L = (function () {
      if (!r.addEventListener || !Object.defineProperty) return !1;
      var t = !1,
        e = Object.defineProperty({}, "passive", {
          get: function () {
            t = !0;
          },
        });
      try {
        const t = () => {};
        r.addEventListener("test", t, e), r.removeEventListener("test", t, e);
      } catch (t) {}
      return t;
    })();
    function M(t, e) {
      if (
        (x.call(this, t ? t.type : ""),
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
          i =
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
                m(e.nodeName);
                var r = !0;
                break t;
              } catch (t) {}
              r = !1;
            }
            r || (e = null);
          }
        } else
          "mouseover" == n
            ? (e = t.fromElement)
            : "mouseout" == n && (e = t.toElement);
        (this.relatedTarget = e),
          i
            ? ((this.clientX = void 0 !== i.clientX ? i.clientX : i.pageX),
              (this.clientY = void 0 !== i.clientY ? i.clientY : i.pageY),
              (this.screenX = i.screenX || 0),
              (this.screenY = i.screenY || 0))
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
          t.defaultPrevented && M.aa.h.call(this);
      }
    }
    c(M, x);
    var P = { 2: "touch", 3: "pen", 4: "mouse" };
    M.prototype.h = function () {
      M.aa.h.call(this);
      var t = this.i;
      t.preventDefault ? t.preventDefault() : (t.returnValue = !1);
    };
    var V = "closure_listenable_" + ((1e6 * Math.random()) | 0),
      F = 0;
    function B(t, e, n, i, r) {
      (this.listener = t),
        (this.proxy = null),
        (this.src = e),
        (this.type = n),
        (this.capture = !!i),
        (this.ha = r),
        (this.key = ++F),
        (this.da = this.fa = !1);
    }
    function U(t) {
      (t.da = !0),
        (t.listener = null),
        (t.proxy = null),
        (t.src = null),
        (t.ha = null);
    }
    function j(t) {
      (this.src = t), (this.g = {}), (this.h = 0);
    }
    function $(t, e) {
      var n = e.type;
      if (n in t.g) {
        var i,
          r = t.g[n],
          s = Array.prototype.indexOf.call(r, e, void 0);
        (i = 0 <= s) && Array.prototype.splice.call(r, s, 1),
          i && (U(e), 0 == t.g[n].length && (delete t.g[n], t.h--));
      }
    }
    function H(t, e, n, i) {
      for (var r = 0; r < t.length; ++r) {
        var s = t[r];
        if (!s.da && s.listener == e && s.capture == !!n && s.ha == i) return r;
      }
      return -1;
    }
    j.prototype.add = function (t, e, n, i, r) {
      var s = t.toString();
      (t = this.g[s]) || ((t = this.g[s] = []), this.h++);
      var o = H(t, e, i, r);
      return (
        -1 < o
          ? ((e = t[o]), n || (e.fa = !1))
          : (((e = new B(e, this.src, s, !!i, r)).fa = n), t.push(e)),
        e
      );
    };
    var K = "closure_lm_" + ((1e6 * Math.random()) | 0),
      z = {};
    function q(t, e, n, i, r) {
      if (i && i.once) return Q(t, e, n, i, r);
      if (Array.isArray(e)) {
        for (var s = 0; s < e.length; s++) q(t, e[s], n, i, r);
        return null;
      }
      return (
        (n = et(n)),
        t && t[V]
          ? t.K(e, n, o(i) ? !!i.capture : !!i, r)
          : G(t, e, n, !1, i, r)
      );
    }
    function G(t, e, n, i, r, s) {
      if (!e) throw Error("Invalid event type");
      var a = o(r) ? !!r.capture : !!r,
        h = Z(t);
      if ((h || (t[K] = h = new j(t)), (n = h.add(e, n, i, a, s)).proxy))
        return n;
      if (
        ((i = (function () {
          const t = J;
          return function e(n) {
            return t.call(e.src, e.listener, n);
          };
        })()),
        (n.proxy = i),
        (i.src = t),
        (i.listener = n),
        t.addEventListener)
      )
        L || (r = a),
          void 0 === r && (r = !1),
          t.addEventListener(e.toString(), i, r);
      else if (t.attachEvent) t.attachEvent(Y(e.toString()), i);
      else {
        if (!t.addListener || !t.removeListener)
          throw Error("addEventListener and attachEvent are unavailable.");
        t.addListener(i);
      }
      return n;
    }
    function Q(t, e, n, i, r) {
      if (Array.isArray(e)) {
        for (var s = 0; s < e.length; s++) Q(t, e[s], n, i, r);
        return null;
      }
      return (
        (n = et(n)),
        t && t[V]
          ? t.L(e, n, o(i) ? !!i.capture : !!i, r)
          : G(t, e, n, !0, i, r)
      );
    }
    function X(t, e, n, i, r) {
      if (Array.isArray(e))
        for (var s = 0; s < e.length; s++) X(t, e[s], n, i, r);
      else
        (i = o(i) ? !!i.capture : !!i),
          (n = et(n)),
          t && t[V]
            ? ((t = t.i),
              (e = String(e).toString()) in t.g &&
                -1 < (n = H((s = t.g[e]), n, i, r)) &&
                (U(s[n]),
                Array.prototype.splice.call(s, n, 1),
                0 == s.length && (delete t.g[e], t.h--)))
            : t &&
              (t = Z(t)) &&
              ((e = t.g[e.toString()]),
              (t = -1),
              e && (t = H(e, n, i, r)),
              (n = -1 < t ? e[t] : null) && W(n));
    }
    function W(t) {
      if ("number" != typeof t && t && !t.da) {
        var e = t.src;
        if (e && e[V]) $(e.i, t);
        else {
          var n = t.type,
            i = t.proxy;
          e.removeEventListener
            ? e.removeEventListener(n, i, t.capture)
            : e.detachEvent
              ? e.detachEvent(Y(n), i)
              : e.addListener && e.removeListener && e.removeListener(i),
            (n = Z(e))
              ? ($(n, t), 0 == n.h && ((n.src = null), (e[K] = null)))
              : U(t);
        }
      }
    }
    function Y(t) {
      return t in z ? z[t] : (z[t] = "on" + t);
    }
    function J(t, e) {
      if (t.da) t = !0;
      else {
        e = new M(e, this);
        var n = t.listener,
          i = t.ha || t.src;
        t.fa && W(t), (t = n.call(i, e));
      }
      return t;
    }
    function Z(t) {
      return (t = t[K]) instanceof j ? t : null;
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
      O.call(this), (this.i = new j(this)), (this.M = this), (this.F = null);
    }
    function it(t, e) {
      var n,
        i = t.F;
      if (i) for (n = []; i; i = i.F) n.push(i);
      if (((t = t.M), (i = e.type || e), "string" == typeof e)) e = new x(e, t);
      else if (e instanceof x) e.target = e.target || t;
      else {
        var r = e;
        b((e = new x(i, t)), r);
      }
      if (((r = !0), n))
        for (var s = n.length - 1; 0 <= s; s--) {
          var o = (e.g = n[s]);
          r = rt(o, i, !0, e) && r;
        }
      if (
        ((r = rt((o = e.g = t), i, !0, e) && r), (r = rt(o, i, !1, e) && r), n)
      )
        for (s = 0; s < n.length; s++) r = rt((o = e.g = n[s]), i, !1, e) && r;
    }
    function rt(t, e, n, i) {
      if (!(e = t.i.g[String(e)])) return !0;
      e = e.concat();
      for (var r = !0, s = 0; s < e.length; ++s) {
        var o = e[s];
        if (o && !o.da && o.capture == n) {
          var a = o.listener,
            h = o.ha || o.src;
          o.fa && $(t.i, o), (r = !1 !== a.call(h, i) && r);
        }
      }
      return r && !i.defaultPrevented;
    }
    function st(t, e, n) {
      if ("function" == typeof t) n && (t = l(t, n));
      else {
        if (!t || "function" != typeof t.handleEvent)
          throw Error("Invalid listener argument");
        t = l(t.handleEvent, t);
      }
      return 2147483647 < Number(e) ? -1 : r.setTimeout(t, e || 0);
    }
    function ot(t) {
      t.g = st(() => {
        (t.g = null), t.i && ((t.i = !1), ot(t));
      }, t.l);
      const e = t.h;
      (t.h = null), t.m.apply(null, e);
    }
    c(nt, O),
      (nt.prototype[V] = !0),
      (nt.prototype.removeEventListener = function (t, e, n, i) {
        X(this, t, e, n, i);
      }),
      (nt.prototype.N = function () {
        if ((nt.aa.N.call(this), this.i)) {
          var t,
            e = this.i;
          for (t in e.g) {
            for (var n = e.g[t], i = 0; i < n.length; i++) U(n[i]);
            delete e.g[t], e.h--;
          }
        }
        this.F = null;
      }),
      (nt.prototype.K = function (t, e, n, i) {
        return this.i.add(String(t), e, !1, n, i);
      }),
      (nt.prototype.L = function (t, e, n, i) {
        return this.i.add(String(t), e, !0, n, i);
      });
    class at extends O {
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
            (r.clearTimeout(this.g),
            (this.g = null),
            (this.i = !1),
            (this.h = null));
      }
    }
    function ht(t) {
      O.call(this), (this.h = t), (this.g = {});
    }
    c(ht, O);
    var lt = [];
    function ut(t) {
      v(
        t.g,
        function (t, e) {
          this.g.hasOwnProperty(e) && W(t);
        },
        t,
      ),
        (t.g = {});
    }
    (ht.prototype.N = function () {
      ht.aa.N.call(this), ut(this);
    }),
      (ht.prototype.handleEvent = function () {
        throw Error("EventHandler.handleEvent not implemented");
      });
    var ct = r.JSON.stringify,
      ft = r.JSON.parse,
      dt = class {
        stringify(t) {
          return r.JSON.stringify(t, void 0);
        }
        parse(t) {
          return r.JSON.parse(t, void 0);
        }
      };
    function gt() {}
    function pt(t) {
      return t.h || (t.h = t.i());
    }
    function mt() {}
    gt.prototype.h = null;
    var yt = { OPEN: "a", kb: "b", Ja: "c", wb: "d" };
    function vt() {
      x.call(this, "d");
    }
    function wt() {
      x.call(this, "c");
    }
    c(vt, x), c(wt, x);
    var Et = {},
      bt = null;
    function Tt() {
      return (bt = bt || new nt());
    }
    function St(t) {
      x.call(this, Et.La, t);
    }
    function At(t) {
      const e = Tt();
      it(e, new St(e));
    }
    function It(t, e) {
      x.call(this, Et.STAT_EVENT, t), (this.stat = e);
    }
    function Ct(t) {
      const e = Tt();
      it(e, new It(e, t));
    }
    function _t(t, e) {
      x.call(this, Et.Ma, t), (this.size = e);
    }
    function Dt(t, e) {
      if ("function" != typeof t)
        throw Error("Fn must not be null and must be a function");
      return r.setTimeout(function () {
        t();
      }, e);
    }
    function Nt() {
      this.g = !0;
    }
    function kt(t, e, n, i) {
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
                    var i = n[t];
                    if (!(2 > i.length)) {
                      var r = i[1];
                      if (Array.isArray(r) && !(1 > r.length)) {
                        var s = r[0];
                        if ("noop" != s && "stop" != s && "close" != s)
                          for (var o = 1; o < r.length; o++) r[o] = "";
                      }
                    }
                  }
              return ct(n);
            } catch (t) {
              return e;
            }
          })(t, n) +
          (i ? " " + i : "")
        );
      });
    }
    (Et.La = "serverreachability"),
      c(St, x),
      (Et.STAT_EVENT = "statevent"),
      c(It, x),
      (Et.Ma = "timingevent"),
      c(_t, x),
      (Nt.prototype.xa = function () {
        this.g = !1;
      }),
      (Nt.prototype.info = function () {});
    var Rt,
      Ot = {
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
      xt = {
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
    function Lt() {}
    function Mt(t, e, n, i) {
      (this.j = t),
        (this.i = e),
        (this.l = n),
        (this.R = i || 1),
        (this.U = new ht(this)),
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
        (this.h = new qt());
    }
    function qt() {
      (this.i = null), (this.g = ""), (this.h = !1);
    }
    c(Lt, gt),
      (Lt.prototype.g = function () {
        return new XMLHttpRequest();
      }),
      (Lt.prototype.i = function () {
        return {};
      }),
      (Rt = new Lt());
    var Gt = {},
      Qt = {};
    function Xt(t, e, n) {
      (t.L = 1), (t.v = be(me(e))), (t.m = n), (t.P = !0), Wt(t, null);
    }
    function Wt(t, e) {
      (t.F = Date.now()), Zt(t), (t.A = me(t.v));
      var n = t.A,
        i = t.R;
      Array.isArray(i) || (i = [String(i)]),
        Me(n.i, "t", i),
        (t.C = 0),
        (n = t.j.J),
        (t.h = new qt()),
        (t.g = Sn(t.j, n ? e : null, !t.m)),
        0 < t.O && (t.M = new at(l(t.Y, t, t.g), t.O)),
        (e = t.U),
        (n = t.g),
        (i = t.ca);
      var r = "readystatechange";
      Array.isArray(r) || (r && (lt[0] = r.toString()), (r = lt));
      for (var s = 0; s < r.length; s++) {
        var o = q(n, r[s], i || e.handleEvent, !1, e.h || e);
        if (!o) break;
        e.g[o.key] = o;
      }
      (e = t.H ? w(t.H) : {}),
        t.m
          ? (t.u || (t.u = "POST"),
            (e["Content-Type"] = "application/x-www-form-urlencoded"),
            t.g.ea(t.A, t.u, t.m, e))
          : ((t.u = "GET"), t.g.ea(t.A, t.u, null, e)),
        At(),
        (function (t, e, n, i, r, s) {
          t.info(function () {
            if (t.g)
              if (s)
                for (var o = "", a = s.split("&"), h = 0; h < a.length; h++) {
                  var l = a[h].split("=");
                  if (1 < l.length) {
                    var u = l[0];
                    l = l[1];
                    var c = u.split("_");
                    o =
                      2 <= c.length && "type" == c[1]
                        ? o + (u + "=") + l + "&"
                        : o + (u + "=redacted&");
                  }
                }
              else o = null;
            else o = s;
            return (
              "XMLHTTP REQ (" +
              i +
              ") [attempt " +
              r +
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
    function Yt(t) {
      return !!t.g && "GET" == t.u && 2 != t.L && t.j.Ca;
    }
    function Jt(t, e) {
      var n = t.C,
        i = e.indexOf("\n", n);
      return -1 == i
        ? Qt
        : ((n = Number(e.substring(n, i))),
          isNaN(n)
            ? Gt
            : (i += 1) + n > e.length
              ? Qt
              : ((e = e.slice(i, i + n)), (t.C = i + n), e));
    }
    function Zt(t) {
      (t.S = Date.now() + t.I), te(t, t.I);
    }
    function te(t, e) {
      if (null != t.B) throw Error("WatchDog timer not null");
      t.B = Dt(l(t.ba, t), e);
    }
    function ee(t) {
      t.B && (r.clearTimeout(t.B), (t.B = null));
    }
    function ne(t) {
      0 == t.j.G || t.J || vn(t.j, t);
    }
    function ie(t) {
      ee(t);
      var e = t.M;
      e && "function" == typeof e.ma && e.ma(),
        (t.M = null),
        ut(t.U),
        t.g && ((e = t.g), (t.g = null), e.abort(), e.ma());
    }
    function re(t, e) {
      try {
        var n = t.j;
        if (0 != n.G && (n.g == t || le(n.h, t)))
          if (!t.K && le(n.h, t) && 3 == n.G) {
            try {
              var i = n.Da.g.parse(e);
            } catch (t) {
              i = null;
            }
            if (Array.isArray(i) && 3 == i.length) {
              var r = i;
              if (0 == r[0]) {
                t: if (!n.u) {
                  if (n.g) {
                    if (!(n.g.F + 3e3 < t.F)) break t;
                    yn(n), an(n);
                  }
                  gn(n), Ct(18);
                }
              } else
                (n.za = r[1]),
                  0 < n.za - n.T &&
                    37500 > r[2] &&
                    n.F &&
                    0 == n.v &&
                    !n.C &&
                    (n.C = Dt(l(n.Za, n), 6e3));
              if (1 >= he(n.h) && n.ca) {
                try {
                  n.ca();
                } catch (t) {}
                n.ca = void 0;
              }
            } else En(n, 11);
          } else if (((t.K || n.g == t) && yn(n), !g(e)))
            for (r = n.Da.g.parse(e), e = 0; e < r.length; e++) {
              let l = r[e];
              if (((n.T = l[0]), (l = l[1]), 2 == n.G))
                if ("c" == l[0]) {
                  (n.K = l[1]), (n.ia = l[2]);
                  const e = l[3];
                  null != e && ((n.la = e), n.j.info("VER=" + n.la));
                  const r = l[4];
                  null != r && ((n.Aa = r), n.j.info("SVER=" + n.Aa));
                  const u = l[5];
                  null != u &&
                    "number" == typeof u &&
                    0 < u &&
                    ((i = 1.5 * u),
                    (n.L = i),
                    n.j.info("backChannelRequestTimeoutMs_=" + i)),
                    (i = n);
                  const c = t.g;
                  if (c) {
                    const t = c.g
                      ? c.g.getResponseHeader("X-Client-Wire-Protocol")
                      : null;
                    if (t) {
                      var s = i.h;
                      s.g ||
                        (-1 == t.indexOf("spdy") &&
                          -1 == t.indexOf("quic") &&
                          -1 == t.indexOf("h2")) ||
                        ((s.j = s.l),
                        (s.g = new Set()),
                        s.h && (ue(s, s.h), (s.h = null)));
                    }
                    if (i.D) {
                      const t = c.g
                        ? c.g.getResponseHeader("X-HTTP-Session-Id")
                        : null;
                      t && ((i.ya = t), Ee(i.I, i.D, t));
                    }
                  }
                  (n.G = 3),
                    n.l && n.l.ua(),
                    n.ba &&
                      ((n.R = Date.now() - t.F),
                      n.j.info("Handshake RTT: " + n.R + "ms"));
                  var o = t;
                  if ((((i = n).qa = Tn(i, i.J ? i.ia : null, i.W)), o.K)) {
                    ce(i.h, o);
                    var a = o,
                      h = i.L;
                    h && (a.I = h), a.B && (ee(a), Zt(a)), (i.g = o);
                  } else dn(i);
                  0 < n.i.length && ln(n);
                } else ("stop" != l[0] && "close" != l[0]) || En(n, 7);
              else
                3 == n.G &&
                  ("stop" == l[0] || "close" == l[0]
                    ? "stop" == l[0]
                      ? En(n, 7)
                      : on(n)
                    : "noop" != l[0] && n.l && n.l.ta(l),
                  (n.v = 0));
            }
        At();
      } catch (t) {}
    }
    (Mt.prototype.ca = function (t) {
      t = t.target;
      const e = this.M;
      e && 3 == en(t) ? e.j() : this.Y(t);
    }),
      (Mt.prototype.Y = function (t) {
        try {
          if (t == this.g)
            t: {
              const f = en(this.g);
              var e = this.g.Ba();
              if (
                (this.g.Z(),
                !(3 > f) &&
                  (3 != f ||
                    (this.g && (this.h.h || this.g.oa() || nn(this.g)))))
              ) {
                this.J || 4 != f || 7 == e || At(), ee(this);
                var n = this.g.Z();
                this.X = n;
                e: if (Yt(this)) {
                  var i = nn(this.g);
                  t = "";
                  var s = i.length,
                    o = 4 == en(this.g);
                  if (!this.h.i) {
                    if ("undefined" == typeof TextDecoder) {
                      ie(this), ne(this);
                      var a = "";
                      break e;
                    }
                    this.h.i = new r.TextDecoder();
                  }
                  for (e = 0; e < s; e++)
                    (this.h.h = !0),
                      (t += this.h.i.decode(i[e], {
                        stream: !(o && e == s - 1),
                      }));
                  (i.length = 0), (this.h.g += t), (this.C = 0), (a = this.h.g);
                } else a = this.g.oa();
                if (
                  ((this.o = 200 == n),
                  (function (t, e, n, i, r, s, o) {
                    t.info(function () {
                      return (
                        "XMLHTTP RESP (" +
                        i +
                        ") [ attempt " +
                        r +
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
                  })(this.i, this.u, this.A, this.l, this.R, f, n),
                  this.o)
                ) {
                  if (this.T && !this.K) {
                    e: {
                      if (this.g) {
                        var h,
                          l = this.g;
                        if (
                          (h = l.g
                            ? l.g.getResponseHeader("X-HTTP-Initial-Response")
                            : null) &&
                          !g(h)
                        ) {
                          var u = h;
                          break e;
                        }
                      }
                      u = null;
                    }
                    if (!(n = u)) {
                      (this.o = !1), (this.s = 3), Ct(12), ie(this), ne(this);
                      break t;
                    }
                    kt(
                      this.i,
                      this.l,
                      n,
                      "Initial handshake response via X-HTTP-Initial-Response",
                    ),
                      (this.K = !0),
                      re(this, n);
                  }
                  if (this.P) {
                    let t;
                    for (n = !0; !this.J && this.C < a.length; ) {
                      if (((t = Jt(this, a)), t == Qt)) {
                        4 == f && ((this.s = 4), Ct(14), (n = !1)),
                          kt(this.i, this.l, null, "[Incomplete Response]");
                        break;
                      }
                      if (t == Gt) {
                        (this.s = 4),
                          Ct(15),
                          kt(this.i, this.l, a, "[Invalid Chunk]"),
                          (n = !1);
                        break;
                      }
                      kt(this.i, this.l, t, null), re(this, t);
                    }
                    if (
                      (Yt(this) &&
                        0 != this.C &&
                        ((this.h.g = this.h.g.slice(this.C)), (this.C = 0)),
                      4 != f ||
                        0 != a.length ||
                        this.h.h ||
                        ((this.s = 1), Ct(16), (n = !1)),
                      (this.o = this.o && n),
                      n)
                    ) {
                      if (0 < a.length && !this.W) {
                        this.W = !0;
                        var c = this.j;
                        c.g == this &&
                          c.ba &&
                          !c.M &&
                          (c.j.info(
                            "Great, no buffering proxy detected. Bytes received: " +
                              a.length,
                          ),
                          pn(c),
                          (c.M = !0),
                          Ct(11));
                      }
                    } else
                      kt(this.i, this.l, a, "[Invalid Chunked Response]"),
                        ie(this),
                        ne(this);
                  } else kt(this.i, this.l, a, null), re(this, a);
                  4 == f && ie(this),
                    this.o &&
                      !this.J &&
                      (4 == f ? vn(this.j, this) : ((this.o = !1), Zt(this)));
                } else
                  (function (t) {
                    const e = {};
                    t = (
                      (t.g && 2 <= en(t) && t.g.getAllResponseHeaders()) ||
                      ""
                    ).split("\r\n");
                    for (let i = 0; i < t.length; i++) {
                      if (g(t[i])) continue;
                      var n = T(t[i]);
                      const r = n[0];
                      if ("string" != typeof (n = n[1])) continue;
                      n = n.trim();
                      const s = e[r] || [];
                      (e[r] = s), s.push(n);
                    }
                    !(function (t, e) {
                      for (const n in t) e.call(void 0, t[n], n, t);
                    })(e, function (t) {
                      return t.join(", ");
                    });
                  })(this.g),
                    400 == n && 0 < a.indexOf("Unknown SID")
                      ? ((this.s = 3), Ct(12))
                      : ((this.s = 0), Ct(13)),
                    ie(this),
                    ne(this);
              }
            }
        } catch (t) {}
      }),
      (Mt.prototype.cancel = function () {
        (this.J = !0), ie(this);
      }),
      (Mt.prototype.ba = function () {
        this.B = null;
        const t = Date.now();
        0 <= t - this.S
          ? ((function (t, e) {
              t.info(function () {
                return "TIMEOUT: " + e;
              });
            })(this.i, this.A),
            2 != this.L && (At(), Ct(17)),
            ie(this),
            (this.s = 2),
            ne(this))
          : te(this, this.S - t);
      });
    var se = class {
      constructor(t, e) {
        (this.g = t), (this.map = e);
      }
    };
    function oe(t) {
      (this.l = t || 10),
        (t = r.PerformanceNavigationTiming
          ? 0 < (t = r.performance.getEntriesByType("navigation")).length &&
            ("hq" == t[0].nextHopProtocol || "h2" == t[0].nextHopProtocol)
          : !!(
              r.chrome &&
              r.chrome.loadTimes &&
              r.chrome.loadTimes() &&
              r.chrome.loadTimes().wasFetchedViaSpdy
            )),
        (this.j = t ? this.l : 1),
        (this.g = null),
        1 < this.j && (this.g = new Set()),
        (this.h = null),
        (this.i = []);
    }
    function ae(t) {
      return !!t.h || (!!t.g && t.g.size >= t.j);
    }
    function he(t) {
      return t.h ? 1 : t.g ? t.g.size : 0;
    }
    function le(t, e) {
      return t.h ? t.h == e : !!t.g && t.g.has(e);
    }
    function ue(t, e) {
      t.g ? t.g.add(e) : (t.h = e);
    }
    function ce(t, e) {
      t.h && t.h == e ? (t.h = null) : t.g && t.g.has(e) && t.g.delete(e);
    }
    function fe(t) {
      if (null != t.h) return t.i.concat(t.h.D);
      if (null != t.g && 0 !== t.g.size) {
        let e = t.i;
        for (const n of t.g.values()) e = e.concat(n.D);
        return e;
      }
      return f(t.i);
    }
    function de(t, e) {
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
                  for (const i in t) e[n++] = i;
                  return e;
                }
              }
            })(t),
            i = (function (t) {
              if (t.V && "function" == typeof t.V) return t.V();
              if (
                ("undefined" != typeof Map && t instanceof Map) ||
                ("undefined" != typeof Set && t instanceof Set)
              )
                return Array.from(t.values());
              if ("string" == typeof t) return t.split("");
              if (s(t)) {
                for (var e = [], n = t.length, i = 0; i < n; i++) e.push(t[i]);
                return e;
              }
              for (i in ((e = []), (n = 0), t)) e[n++] = t[i];
              return e;
            })(t),
            r = i.length,
            o = 0;
          o < r;
          o++
        )
          e.call(void 0, i[o], n && n[o], t);
    }
    oe.prototype.cancel = function () {
      if (((this.i = fe(this)), this.h)) this.h.cancel(), (this.h = null);
      else if (this.g && 0 !== this.g.size) {
        for (const t of this.g.values()) t.cancel();
        this.g.clear();
      }
    };
    var ge = RegExp(
      "^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$",
    );
    function pe(t) {
      if (
        ((this.g = this.o = this.j = ""),
        (this.s = null),
        (this.m = this.l = ""),
        (this.h = !1),
        t instanceof pe)
      ) {
        (this.h = t.h),
          ye(this, t.j),
          (this.o = t.o),
          (this.g = t.g),
          ve(this, t.s),
          (this.l = t.l);
        var e = t.i,
          n = new Re();
        (n.i = e.i),
          e.g && ((n.g = new Map(e.g)), (n.h = e.h)),
          we(this, n),
          (this.m = t.m);
      } else
        t && (e = String(t).match(ge))
          ? ((this.h = !1),
            ye(this, e[1] || "", !0),
            (this.o = Te(e[2] || "")),
            (this.g = Te(e[3] || "", !0)),
            ve(this, e[4]),
            (this.l = Te(e[5] || "", !0)),
            we(this, e[6] || "", !0),
            (this.m = Te(e[7] || "")))
          : ((this.h = !1), (this.i = new Re(null, this.h)));
    }
    function me(t) {
      return new pe(t);
    }
    function ye(t, e, n) {
      (t.j = n ? Te(e, !0) : e), t.j && (t.j = t.j.replace(/:$/, ""));
    }
    function ve(t, e) {
      if (e) {
        if (((e = Number(e)), isNaN(e) || 0 > e))
          throw Error("Bad port number " + e);
        t.s = e;
      } else t.s = null;
    }
    function we(t, e, n) {
      e instanceof Re
        ? ((t.i = e),
          (function (t, e) {
            e &&
              !t.j &&
              (Oe(t),
              (t.i = null),
              t.g.forEach(function (t, e) {
                var n = e.toLowerCase();
                e != n && (xe(this, e), Me(this, n, t));
              }, t)),
              (t.j = e);
          })(t.i, t.h))
        : (n || (e = Se(e, Ne)), (t.i = new Re(e, t.h)));
    }
    function Ee(t, e, n) {
      t.i.set(e, n);
    }
    function be(t) {
      return (
        Ee(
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
    function Te(t, e) {
      return t
        ? e
          ? decodeURI(t.replace(/%25/g, "%2525"))
          : decodeURIComponent(t)
        : "";
    }
    function Se(t, e, n) {
      return "string" == typeof t
        ? ((t = encodeURI(t).replace(e, Ae)),
          n && (t = t.replace(/%25([0-9a-fA-F]{2})/g, "%$1")),
          t)
        : null;
    }
    function Ae(t) {
      return (
        "%" +
        (((t = t.charCodeAt(0)) >> 4) & 15).toString(16) +
        (15 & t).toString(16)
      );
    }
    pe.prototype.toString = function () {
      var t = [],
        e = this.j;
      e && t.push(Se(e, Ce, !0), ":");
      var n = this.g;
      return (
        (n || "file" == e) &&
          (t.push("//"),
          (e = this.o) && t.push(Se(e, Ce, !0), "@"),
          t.push(
            encodeURIComponent(String(n)).replace(
              /%25([0-9a-fA-F]{2})/g,
              "%$1",
            ),
          ),
          null != (n = this.s) && t.push(":", String(n))),
        (n = this.l) &&
          (this.g && "/" != n.charAt(0) && t.push("/"),
          t.push(Se(n, "/" == n.charAt(0) ? De : _e, !0))),
        (n = this.i.toString()) && t.push("?", n),
        (n = this.m) && t.push("#", Se(n, ke)),
        t.join("")
      );
    };
    var Ie,
      Ce = /[#\/\?@]/g,
      _e = /[#\?:]/g,
      De = /[#\?]/g,
      Ne = /[#\?@]/g,
      ke = /#/g;
    function Re(t, e) {
      (this.h = this.g = null), (this.i = t || null), (this.j = !!e);
    }
    function Oe(t) {
      t.g ||
        ((t.g = new Map()),
        (t.h = 0),
        t.i &&
          (function (t, e) {
            if (t) {
              t = t.split("&");
              for (var n = 0; n < t.length; n++) {
                var i = t[n].indexOf("="),
                  r = null;
                if (0 <= i) {
                  var s = t[n].substring(0, i);
                  r = t[n].substring(i + 1);
                } else s = t[n];
                e(s, r ? decodeURIComponent(r.replace(/\+/g, " ")) : "");
              }
            }
          })(t.i, function (e, n) {
            t.add(decodeURIComponent(e.replace(/\+/g, " ")), n);
          }));
    }
    function xe(t, e) {
      Oe(t),
        (e = Pe(t, e)),
        t.g.has(e) && ((t.i = null), (t.h -= t.g.get(e).length), t.g.delete(e));
    }
    function Le(t, e) {
      return Oe(t), (e = Pe(t, e)), t.g.has(e);
    }
    function Me(t, e, n) {
      xe(t, e),
        0 < n.length &&
          ((t.i = null), t.g.set(Pe(t, e), f(n)), (t.h += n.length));
    }
    function Pe(t, e) {
      return (e = String(e)), t.j && (e = e.toLowerCase()), e;
    }
    function Ve(t, e, n, i, r) {
      try {
        r &&
          ((r.onload = null),
          (r.onerror = null),
          (r.onabort = null),
          (r.ontimeout = null)),
          i(n);
      } catch (t) {}
    }
    function Fe() {
      this.g = new dt();
    }
    function Be(t, e, n) {
      const i = n || "";
      try {
        de(t, function (t, n) {
          let r = t;
          o(t) && (r = ct(t)), e.push(i + n + "=" + encodeURIComponent(r));
        });
      } catch (t) {
        throw (e.push(i + "type=" + encodeURIComponent("_badmap")), t);
      }
    }
    function Ue(t) {
      (this.l = t.Ub || null), (this.j = t.eb || !1);
    }
    function je(t, e) {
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
    function $e(t) {
      t.j.read().then(t.Pa.bind(t)).catch(t.ga.bind(t));
    }
    function He(t) {
      (t.readyState = 4), (t.l = null), (t.j = null), (t.v = null), Ke(t);
    }
    function Ke(t) {
      t.onreadystatechange && t.onreadystatechange.call(t);
    }
    function ze(t) {
      let e = "";
      return (
        v(t, function (t, n) {
          (e += n), (e += ":"), (e += t), (e += "\r\n");
        }),
        e
      );
    }
    function qe(t, e, n) {
      t: {
        for (i in n) {
          var i = !1;
          break t;
        }
        i = !0;
      }
      i ||
        ((n = ze(n)),
        "string" == typeof t
          ? null != n && encodeURIComponent(String(n))
          : Ee(t, e, n));
    }
    function Ge(t) {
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
    ((t = Re.prototype).add = function (t, e) {
      Oe(this), (this.i = null), (t = Pe(this, t));
      var n = this.g.get(t);
      return n || this.g.set(t, (n = [])), n.push(e), (this.h += 1), this;
    }),
      (t.forEach = function (t, e) {
        Oe(this),
          this.g.forEach(function (n, i) {
            n.forEach(function (n) {
              t.call(e, n, i, this);
            }, this);
          }, this);
      }),
      (t.na = function () {
        Oe(this);
        const t = Array.from(this.g.values()),
          e = Array.from(this.g.keys()),
          n = [];
        for (let i = 0; i < e.length; i++) {
          const r = t[i];
          for (let t = 0; t < r.length; t++) n.push(e[i]);
        }
        return n;
      }),
      (t.V = function (t) {
        Oe(this);
        let e = [];
        if ("string" == typeof t)
          Le(this, t) && (e = e.concat(this.g.get(Pe(this, t))));
        else {
          t = Array.from(this.g.values());
          for (let n = 0; n < t.length; n++) e = e.concat(t[n]);
        }
        return e;
      }),
      (t.set = function (t, e) {
        return (
          Oe(this),
          (this.i = null),
          Le(this, (t = Pe(this, t))) && (this.h -= this.g.get(t).length),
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
          var i = e[n];
          const s = encodeURIComponent(String(i)),
            o = this.V(i);
          for (i = 0; i < o.length; i++) {
            var r = s;
            "" !== o[i] && (r += "=" + encodeURIComponent(String(o[i]))),
              t.push(r);
          }
        }
        return (this.i = t.join("&"));
      }),
      c(Ue, gt),
      (Ue.prototype.g = function () {
        return new je(this.l, this.j);
      }),
      (Ue.prototype.i =
        ((Ie = {}),
        function () {
          return Ie;
        })),
      c(je, nt),
      ((t = je.prototype).open = function (t, e) {
        if (0 != this.readyState)
          throw (this.abort(), Error("Error reopening a connection"));
        (this.B = t), (this.A = e), (this.readyState = 1), Ke(this);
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
          (this.D || r)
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
            ((this.g = !1), He(this)),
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
            Ke(this)),
          this.g && ((this.readyState = 3), Ke(this), this.g))
        )
          if ("arraybuffer" === this.responseType)
            t.arrayBuffer().then(this.Qa.bind(this), this.ga.bind(this));
          else if (void 0 !== r.ReadableStream && "body" in t) {
            if (((this.j = t.body.getReader()), this.o)) {
              if (this.responseType)
                throw Error(
                  'responseType must be empty for "streamBinaryChunks" mode responses.',
                );
              this.response = [];
            } else
              (this.response = this.responseText = ""),
                (this.v = new TextDecoder());
            $e(this);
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
          t.done ? He(this) : Ke(this), 3 == this.readyState && $e(this);
        }
      }),
      (t.Ra = function (t) {
        this.g && ((this.response = this.responseText = t), He(this));
      }),
      (t.Qa = function (t) {
        this.g && ((this.response = t), He(this));
      }),
      (t.ga = function () {
        this.g && He(this);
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
      Object.defineProperty(je.prototype, "withCredentials", {
        get: function () {
          return "include" === this.m;
        },
        set: function (t) {
          this.m = t ? "include" : "same-origin";
        },
      }),
      c(Ge, nt);
    var Qe = /^https?$/i,
      Xe = ["POST", "PUT"];
    function We(t, e) {
      (t.h = !1),
        t.g && ((t.j = !0), t.g.abort(), (t.j = !1)),
        (t.l = e),
        (t.m = 5),
        Ye(t),
        Ze(t);
    }
    function Ye(t) {
      t.A || ((t.A = !0), it(t, "complete"), it(t, "error"));
    }
    function Je(t) {
      if (t.h && void 0 !== i && (!t.v[1] || 4 != en(t) || 2 != t.Z()))
        if (t.u && 4 == en(t)) st(t.Ea, 0, t);
        else if ((it(t, "readystatechange"), 4 == en(t))) {
          t.h = !1;
          try {
            const i = t.Z();
            t: switch (i) {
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
              if ((s = 0 === i)) {
                var o = String(t.D).match(ge)[1] || null;
                !o &&
                  r.self &&
                  r.self.location &&
                  (o = r.self.location.protocol.slice(0, -1)),
                  (s = !Qe.test(o ? o.toLowerCase() : ""));
              }
              n = s;
            }
            if (n) it(t, "complete"), it(t, "success");
            else {
              t.m = 6;
              try {
                var a = 2 < en(t) ? t.g.statusText : "";
              } catch (t) {
                a = "";
              }
              (t.l = a + " [" + t.Z() + "]"), Ye(t);
            }
          } finally {
            Ze(t);
          }
        }
    }
    function Ze(t, e) {
      if (t.g) {
        tn(t);
        const n = t.g,
          i = t.v[0] ? () => {} : null;
        (t.g = null), (t.v = null), e || it(t, "ready");
        try {
          n.onreadystatechange = i;
        } catch (t) {}
      }
    }
    function tn(t) {
      t.I && (r.clearTimeout(t.I), (t.I = null));
    }
    function en(t) {
      return t.g ? t.g.readyState : 0;
    }
    function nn(t) {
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
    function rn(t, e, n) {
      return (n && n.internalChannelParams && n.internalChannelParams[t]) || e;
    }
    function sn(t) {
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
        (this.Va = rn("failFast", !1, t)),
        (this.F = this.C = this.u = this.s = this.l = null),
        (this.X = !0),
        (this.za = this.T = -1),
        (this.Y = this.v = this.B = 0),
        (this.Ta = rn("baseRetryDelayMs", 5e3, t)),
        (this.cb = rn("retryDelaySeedMs", 1e4, t)),
        (this.Wa = rn("forwardChannelMaxRetries", 2, t)),
        (this.wa = rn("forwardChannelRequestTimeoutMs", 2e4, t)),
        (this.pa = (t && t.xmlHttpFactory) || void 0),
        (this.Xa = (t && t.Tb) || void 0),
        (this.Ca = (t && t.useFetchStreams) || !1),
        (this.L = void 0),
        (this.J = (t && t.supportsCrossDomainXhr) || !1),
        (this.K = ""),
        (this.h = new oe(t && t.concurrentRequestLimit)),
        (this.Da = new Fe()),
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
    function on(t) {
      if ((hn(t), 3 == t.G)) {
        var e = t.U++,
          n = me(t.I);
        if (
          (Ee(n, "SID", t.K),
          Ee(n, "RID", e),
          Ee(n, "TYPE", "terminate"),
          cn(t, n),
          ((e = new Mt(t, t.j, e)).L = 2),
          (e.v = be(me(n))),
          (n = !1),
          r.navigator && r.navigator.sendBeacon)
        )
          try {
            n = r.navigator.sendBeacon(e.v.toString(), "");
          } catch (t) {}
        !n && r.Image && ((new Image().src = e.v), (n = !0)),
          n || ((e.g = Sn(e.j, null)), e.g.ea(e.v)),
          (e.F = Date.now()),
          Zt(e);
      }
      bn(t);
    }
    function an(t) {
      t.g && (pn(t), t.g.cancel(), (t.g = null));
    }
    function hn(t) {
      an(t),
        t.u && (r.clearTimeout(t.u), (t.u = null)),
        yn(t),
        t.h.cancel(),
        t.s && ("number" == typeof t.s && r.clearTimeout(t.s), (t.s = null));
    }
    function ln(t) {
      if (!ae(t.h) && !t.s) {
        t.s = !0;
        var e = t.Ga;
        _ || k(), D || (_(), (D = !0)), N.add(e, t), (t.B = 0);
      }
    }
    function un(t, e) {
      var n;
      n = e ? e.l : t.U++;
      const i = me(t.I);
      Ee(i, "SID", t.K),
        Ee(i, "RID", n),
        Ee(i, "AID", t.T),
        cn(t, i),
        t.m && t.o && qe(i, t.m, t.o),
        (n = new Mt(t, t.j, n, t.B + 1)),
        null === t.m && (n.H = t.o),
        e && (t.i = e.D.concat(t.i)),
        (e = fn(t, n, 1e3)),
        (n.I = Math.round(0.5 * t.wa) + Math.round(0.5 * t.wa * Math.random())),
        ue(t.h, n),
        Xt(n, i, e);
    }
    function cn(t, e) {
      t.H &&
        v(t.H, function (t, n) {
          Ee(e, n, t);
        }),
        t.l &&
          de({}, function (t, n) {
            Ee(e, n, t);
          });
    }
    function fn(t, e, n) {
      n = Math.min(t.i.length, n);
      var i = t.l ? l(t.l.Na, t.l, t) : null;
      t: {
        var r = t.i;
        let e = -1;
        for (;;) {
          const t = ["count=" + n];
          -1 == e
            ? 0 < n
              ? ((e = r[0].g), t.push("ofs=" + e))
              : (e = 0)
            : t.push("ofs=" + e);
          let s = !0;
          for (let o = 0; o < n; o++) {
            let n = r[o].g;
            const a = r[o].map;
            if (((n -= e), 0 > n)) (e = Math.max(0, r[o].g - 100)), (s = !1);
            else
              try {
                Be(a, t, "req" + n + "_");
              } catch (t) {
                i && i(a);
              }
          }
          if (s) {
            i = t.join("&");
            break t;
          }
        }
      }
      return (t = t.i.splice(0, n)), (e.D = t), i;
    }
    function dn(t) {
      if (!t.g && !t.u) {
        t.Y = 1;
        var e = t.Fa;
        _ || k(), D || (_(), (D = !0)), N.add(e, t), (t.v = 0);
      }
    }
    function gn(t) {
      return !(
        t.g ||
        t.u ||
        3 <= t.v ||
        (t.Y++, (t.u = Dt(l(t.Fa, t), wn(t, t.v))), t.v++, 0)
      );
    }
    function pn(t) {
      null != t.A && (r.clearTimeout(t.A), (t.A = null));
    }
    function mn(t) {
      (t.g = new Mt(t, t.j, "rpc", t.Y)),
        null === t.m && (t.g.H = t.o),
        (t.g.O = 0);
      var e = me(t.qa);
      Ee(e, "RID", "rpc"),
        Ee(e, "SID", t.K),
        Ee(e, "AID", t.T),
        Ee(e, "CI", t.F ? "0" : "1"),
        !t.F && t.ja && Ee(e, "TO", t.ja),
        Ee(e, "TYPE", "xmlhttp"),
        cn(t, e),
        t.m && t.o && qe(e, t.m, t.o),
        t.L && (t.g.I = t.L);
      var n = t.g;
      (t = t.ia),
        (n.L = 1),
        (n.v = be(me(e))),
        (n.m = null),
        (n.P = !0),
        Wt(n, t);
    }
    function yn(t) {
      null != t.C && (r.clearTimeout(t.C), (t.C = null));
    }
    function vn(t, e) {
      var n = null;
      if (t.g == e) {
        yn(t), pn(t), (t.g = null);
        var i = 2;
      } else {
        if (!le(t.h, e)) return;
        (n = e.D), ce(t.h, e), (i = 1);
      }
      if (0 != t.G)
        if (e.o)
          if (1 == i) {
            (n = e.m ? e.m.length : 0), (e = Date.now() - e.F);
            var r = t.B;
            it((i = Tt()), new _t(i, n)), ln(t);
          } else dn(t);
        else if (
          3 == (r = e.s) ||
          (0 == r && 0 < e.X) ||
          !(
            (1 == i &&
              (function (t, e) {
                return !(
                  he(t.h) >= t.h.j - (t.s ? 1 : 0) ||
                  (t.s
                    ? ((t.i = e.D.concat(t.i)), 0)
                    : 1 == t.G ||
                      2 == t.G ||
                      t.B >= (t.Va ? 0 : t.Wa) ||
                      ((t.s = Dt(l(t.Ga, t, e), wn(t, t.B))), t.B++, 0))
                );
              })(t, e)) ||
            (2 == i && gn(t))
          )
        )
          switch (
            (n && 0 < n.length && ((e = t.h), (e.i = e.i.concat(n))), r)
          ) {
            case 1:
              En(t, 5);
              break;
            case 4:
              En(t, 10);
              break;
            case 3:
              En(t, 6);
              break;
            default:
              En(t, 2);
          }
    }
    function wn(t, e) {
      let n = t.Ta + Math.floor(Math.random() * t.cb);
      return t.isActive() || (n *= 2), n * e;
    }
    function En(t, e) {
      if ((t.j.info("Error code " + e), 2 == e)) {
        var n = l(t.fb, t),
          i = t.Xa;
        const e = !i;
        (i = new pe(i || "//www.google.com/images/cleardot.gif")),
          (r.location && "http" == r.location.protocol) || ye(i, "https"),
          be(i),
          e
            ? (function (t, e) {
                const n = new Nt();
                if (r.Image) {
                  const i = new Image();
                  (i.onload = u(Ve, n, "TestLoadImage: loaded", !0, e, i)),
                    (i.onerror = u(Ve, n, "TestLoadImage: error", !1, e, i)),
                    (i.onabort = u(Ve, n, "TestLoadImage: abort", !1, e, i)),
                    (i.ontimeout = u(
                      Ve,
                      n,
                      "TestLoadImage: timeout",
                      !1,
                      e,
                      i,
                    )),
                    r.setTimeout(function () {
                      i.ontimeout && i.ontimeout();
                    }, 1e4),
                    (i.src = t);
                } else e(!1);
              })(i.toString(), n)
            : (function (t, e) {
                new Nt();
                const n = new AbortController(),
                  i = setTimeout(() => {
                    n.abort(), Ve(0, 0, !1, e);
                  }, 1e4);
                fetch(t, { signal: n.signal })
                  .then((t) => {
                    clearTimeout(i), t.ok ? Ve(0, 0, !0, e) : Ve(0, 0, !1, e);
                  })
                  .catch(() => {
                    clearTimeout(i), Ve(0, 0, !1, e);
                  });
              })(i.toString(), n);
      } else Ct(2);
      (t.G = 0), t.l && t.l.sa(e), bn(t), hn(t);
    }
    function bn(t) {
      if (((t.G = 0), (t.ka = []), t.l)) {
        const e = fe(t.h);
        (0 == e.length && 0 == t.i.length) ||
          (d(t.ka, e),
          d(t.ka, t.i),
          (t.h.i.length = 0),
          f(t.i),
          (t.i.length = 0)),
          t.l.ra();
      }
    }
    function Tn(t, e, n) {
      var i = n instanceof pe ? me(n) : new pe(n);
      if ("" != i.g) e && (i.g = e + "." + i.g), ve(i, i.s);
      else {
        var s = r.location;
        (i = s.protocol),
          (e = e ? e + "." + s.hostname : s.hostname),
          (s = +s.port);
        var o = new pe(null);
        i && ye(o, i), e && (o.g = e), s && ve(o, s), n && (o.l = n), (i = o);
      }
      return (
        (n = t.D),
        (e = t.ya),
        n && e && Ee(i, n, e),
        Ee(i, "VER", t.la),
        cn(t, i),
        i
      );
    }
    function Sn(t, e, n) {
      if (e && !t.J)
        throw Error("Can't create secondary domain capable XhrIo object.");
      return (
        (e = t.Ca && !t.pa ? new Ge(new Ue({ eb: n })) : new Ge(t.pa)).Ha(t.J),
        e
      );
    }
    function An() {}
    function In() {}
    function Cn(t, e) {
      nt.call(this),
        (this.g = new sn(e)),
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
        (t = e && e.Sb) && !g(t) && (this.g.m = t),
        (this.v = (e && e.supportsCrossDomainXhr) || !1),
        (this.u = (e && e.sendRawJson) || !1),
        (e = e && e.httpSessionIdParam) &&
          !g(e) &&
          ((this.g.D = e),
          null !== (t = this.h) && e in t && e in (t = this.h) && delete t[e]),
        (this.j = new Nn(this));
    }
    function _n(t) {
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
    function Dn() {
      wt.call(this), (this.status = 1);
    }
    function Nn(t) {
      this.g = t;
    }
    ((t = Ge.prototype).Ha = function (t) {
      this.J = t;
    }),
      (t.ea = function (t, e, n, i) {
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
          (this.g = this.o ? this.o.g() : Rt.g()),
          (this.v = this.o ? pt(this.o) : pt(Rt)),
          (this.g.onreadystatechange = l(this.Ea, this));
        try {
          (this.B = !0), this.g.open(e, String(t), !0), (this.B = !1);
        } catch (t) {
          return void We(this, t);
        }
        if (((t = n || ""), (n = new Map(this.headers)), i))
          if (Object.getPrototypeOf(i) === Object.prototype)
            for (var s in i) n.set(s, i[s]);
          else {
            if ("function" != typeof i.keys || "function" != typeof i.get)
              throw Error("Unknown input type for opt_headers: " + String(i));
            for (const t of i.keys()) n.set(t, i.get(t));
          }
        (i = Array.from(n.keys()).find(
          (t) => "content-type" == t.toLowerCase(),
        )),
          (s = r.FormData && t instanceof r.FormData),
          !(0 <= Array.prototype.indexOf.call(Xe, e, void 0)) ||
            i ||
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
          tn(this), (this.u = !0), this.g.send(t), (this.u = !1);
        } catch (t) {
          We(this, t);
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
          it(this, "complete"),
          it(this, "abort"),
          Ze(this));
      }),
      (t.N = function () {
        this.g &&
          (this.h &&
            ((this.h = !1), (this.j = !0), this.g.abort(), (this.j = !1)),
          Ze(this, !0)),
          Ge.aa.N.call(this);
      }),
      (t.Ea = function () {
        this.s || (this.B || this.u || this.j ? Je(this) : this.bb());
      }),
      (t.bb = function () {
        Je(this);
      }),
      (t.isActive = function () {
        return !!this.g;
      }),
      (t.Z = function () {
        try {
          return 2 < en(this) ? this.g.status : -1;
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
          return t && 0 == e.indexOf(t) && (e = e.substring(t.length)), ft(e);
        }
      }),
      (t.Ba = function () {
        return this.m;
      }),
      (t.Ka = function () {
        return "string" == typeof this.l ? this.l : String(this.l);
      }),
      ((t = sn.prototype).la = 8),
      (t.G = 1),
      (t.connect = function (t, e, n, i) {
        Ct(0),
          (this.W = t),
          (this.H = e || {}),
          n && void 0 !== i && ((this.H.OSID = n), (this.H.OAID = i)),
          (this.F = this.X),
          (this.I = Tn(this, null, this.W)),
          ln(this);
      }),
      (t.Ga = function (t) {
        if (this.s)
          if (((this.s = null), 1 == this.G)) {
            if (!t) {
              (this.U = Math.floor(1e5 * Math.random())), (t = this.U++);
              const r = new Mt(this, this.j, t);
              let s = this.o;
              if (
                (this.S && (s ? ((s = w(s)), b(s, this.S)) : (s = this.S)),
                null !== this.m || this.O || ((r.H = s), (s = null)),
                this.P)
              )
                t: {
                  for (var e = 0, n = 0; n < this.i.length; n++) {
                    var i = this.i[n];
                    if (
                      void 0 ===
                      (i =
                        "__data__" in i.map &&
                        "string" == typeof (i = i.map.__data__)
                          ? i.length
                          : void 0)
                    )
                      break;
                    if (4096 < (e += i)) {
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
              (e = fn(this, r, e)),
                Ee((n = me(this.I)), "RID", t),
                Ee(n, "CVER", 22),
                this.D && Ee(n, "X-HTTP-Session-Id", this.D),
                cn(this, n),
                s &&
                  (this.O
                    ? (e =
                        "headers=" +
                        encodeURIComponent(String(ze(s))) +
                        "&" +
                        e)
                    : this.m && qe(n, this.m, s)),
                ue(this.h, r),
                this.Ua && Ee(n, "TYPE", "init"),
                this.P
                  ? (Ee(n, "$req", e),
                    Ee(n, "SID", "null"),
                    (r.T = !0),
                    Xt(r, n, null))
                  : Xt(r, n, e),
                (this.G = 2);
            }
          } else
            3 == this.G &&
              (t ? un(this, t) : 0 == this.i.length || ae(this.h) || un(this));
      }),
      (t.Fa = function () {
        if (
          ((this.u = null),
          mn(this),
          this.ba && !(this.M || null == this.g || 0 >= this.R))
        ) {
          var t = 2 * this.R;
          this.j.info("BP detection timer enabled: " + t),
            (this.A = Dt(l(this.ab, this), t));
        }
      }),
      (t.ab = function () {
        this.A &&
          ((this.A = null),
          this.j.info("BP detection timeout reached."),
          this.j.info("Buffering proxy detected and switch to long-polling!"),
          (this.F = !1),
          (this.M = !0),
          Ct(10),
          an(this),
          mn(this));
      }),
      (t.Za = function () {
        null != this.C && ((this.C = null), an(this), gn(this), Ct(19));
      }),
      (t.fb = function (t) {
        t
          ? (this.j.info("Successfully pinged google.com"), Ct(2))
          : (this.j.info("Failed to ping google.com"), Ct(1));
      }),
      (t.isActive = function () {
        return !!this.l && this.l.isActive(this);
      }),
      ((t = An.prototype).ua = function () {}),
      (t.ta = function () {}),
      (t.sa = function () {}),
      (t.ra = function () {}),
      (t.isActive = function () {
        return !0;
      }),
      (t.Na = function () {}),
      (In.prototype.g = function (t, e) {
        return new Cn(t, e);
      }),
      c(Cn, nt),
      (Cn.prototype.m = function () {
        (this.g.l = this.j),
          this.v && (this.g.J = !0),
          this.g.connect(this.l, this.h || void 0);
      }),
      (Cn.prototype.close = function () {
        on(this.g);
      }),
      (Cn.prototype.o = function (t) {
        var e = this.g;
        if ("string" == typeof t) {
          var n = {};
          (n.__data__ = t), (t = n);
        } else this.u && (((n = {}).__data__ = ct(t)), (t = n));
        e.i.push(new se(e.Ya++, t)), 3 == e.G && ln(e);
      }),
      (Cn.prototype.N = function () {
        (this.g.l = null),
          delete this.j,
          on(this.g),
          delete this.g,
          Cn.aa.N.call(this);
      }),
      c(_n, vt),
      c(Dn, wt),
      c(Nn, An),
      (Nn.prototype.ua = function () {
        it(this.g, "a");
      }),
      (Nn.prototype.ta = function (t) {
        it(this.g, new _n(t));
      }),
      (Nn.prototype.sa = function (t) {
        it(this.g, new Dn());
      }),
      (Nn.prototype.ra = function () {
        it(this.g, "b");
      }),
      (In.prototype.createWebChannel = In.prototype.g),
      (Cn.prototype.send = Cn.prototype.o),
      (Cn.prototype.open = Cn.prototype.m),
      (Cn.prototype.close = Cn.prototype.close),
      (Ht = zt.createWebChannelTransport =
        function () {
          return new In();
        }),
      ($t = zt.getStatEventTarget =
        function () {
          return Tt();
        }),
      (jt = zt.Event = Et),
      (Ut = zt.Stat =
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
      (Ot.NO_ERROR = 0),
      (Ot.TIMEOUT = 8),
      (Ot.HTTP_ERROR = 6),
      (Bt = zt.ErrorCode = Ot),
      (xt.COMPLETE = "complete"),
      (Ft = zt.EventType = xt),
      (mt.EventType = yt),
      (yt.OPEN = "a"),
      (yt.CLOSE = "b"),
      (yt.ERROR = "c"),
      (yt.MESSAGE = "d"),
      (nt.prototype.listen = nt.prototype.K),
      (Vt = zt.WebChannel = mt),
      (zt.FetchXmlHttpFactory = Ue),
      (Ge.prototype.listenOnce = Ge.prototype.L),
      (Ge.prototype.getLastError = Ge.prototype.Ka),
      (Ge.prototype.getLastErrorCode = Ge.prototype.Ba),
      (Ge.prototype.getStatus = Ge.prototype.Z),
      (Ge.prototype.getResponseJson = Ge.prototype.Oa),
      (Ge.prototype.getResponseText = Ge.prototype.oa),
      (Ge.prototype.send = Ge.prototype.ea),
      (Ge.prototype.setWithCredentials = Ge.prototype.Ha),
      (Pt = zt.XhrIo = Ge);
  }).apply(
    void 0 !== Kt
      ? Kt
      : "undefined" != typeof self
        ? self
        : "undefined" != typeof window
          ? window
          : {},
  );
  const qt = "@firebase/firestore";
  class Gt {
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
  (Gt.UNAUTHENTICATED = new Gt(null)),
    (Gt.GOOGLE_CREDENTIALS = new Gt("google-credentials-uid")),
    (Gt.FIRST_PARTY = new Gt("first-party-uid")),
    (Gt.MOCK_USER = new Gt("mock-user"));
  let Qt = "10.14.0";
  const Xt = new T("@firebase/firestore");
  function Wt() {
    return Xt.logLevel;
  }
  function Yt(t, ...e) {
    if (Xt.logLevel <= y.DEBUG) {
      const n = e.map(te);
      Xt.debug(`Firestore (${Qt}): ${t}`, ...n);
    }
  }
  function Jt(t, ...e) {
    if (Xt.logLevel <= y.ERROR) {
      const n = e.map(te);
      Xt.error(`Firestore (${Qt}): ${t}`, ...n);
    }
  }
  function Zt(t, ...e) {
    if (Xt.logLevel <= y.WARN) {
      const n = e.map(te);
      Xt.warn(`Firestore (${Qt}): ${t}`, ...n);
    }
  }
  function te(t) {
    if ("string" == typeof t) return t;
    try {
      return (function (t) {
        return JSON.stringify(t);
      })(t);
    } catch (e) {
      return t;
    }
  }
  function ee(t = "Unexpected state") {
    const e = `FIRESTORE (${Qt}) INTERNAL ASSERTION FAILED: ` + t;
    throw (Jt(e), new Error(e));
  }
  function ne(t, e) {
    t || ee();
  }
  function ie(t, e) {
    return t;
  }
  const re = {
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
  class se extends a {
    constructor(t, e) {
      super(t, e),
        (this.code = t),
        (this.message = e),
        (this.toString = () =>
          `${this.name}: [code=${this.code}]: ${this.message}`);
    }
  }
  class oe {
    constructor() {
      this.promise = new Promise((t, e) => {
        (this.resolve = t), (this.reject = e);
      });
    }
  }
  class ae {
    constructor(t, e) {
      (this.user = e),
        (this.type = "OAuth"),
        (this.headers = new Map()),
        this.headers.set("Authorization", `Bearer ${t}`);
    }
  }
  class he {
    getToken() {
      return Promise.resolve(null);
    }
    invalidateToken() {}
    start(t, e) {
      t.enqueueRetryable(() => e(Gt.UNAUTHENTICATED));
    }
    shutdown() {}
  }
  class le {
    constructor(t) {
      (this.t = t),
        (this.currentUser = Gt.UNAUTHENTICATED),
        (this.i = 0),
        (this.forceRefresh = !1),
        (this.auth = null);
    }
    start(t, e) {
      ne(void 0 === this.o);
      let n = this.i;
      const i = (t) =>
        this.i !== n ? ((n = this.i), e(t)) : Promise.resolve();
      let r = new oe();
      this.o = () => {
        this.i++,
          (this.currentUser = this.u()),
          r.resolve(),
          (r = new oe()),
          t.enqueueRetryable(() => i(this.currentUser));
      };
      const s = () => {
          const e = r;
          t.enqueueRetryable(async () => {
            await e.promise, await i(this.currentUser);
          });
        },
        o = (t) => {
          Yt("FirebaseAuthCredentialsProvider", "Auth detected"),
            (this.auth = t),
            this.o && (this.auth.addAuthTokenListener(this.o), s());
        };
      this.t.onInit((t) => o(t)),
        setTimeout(() => {
          if (!this.auth) {
            const t = this.t.getImmediate({ optional: !0 });
            t
              ? o(t)
              : (Yt("FirebaseAuthCredentialsProvider", "Auth not yet detected"),
                r.resolve(),
                (r = new oe()));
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
                  ? (Yt(
                      "FirebaseAuthCredentialsProvider",
                      "getToken aborted due to token change.",
                    ),
                    this.getToken())
                  : e
                    ? (ne("string" == typeof e.accessToken),
                      new ae(e.accessToken, this.currentUser))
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
      return ne(null === t || "string" == typeof t), new Gt(t);
    }
  }
  class ue {
    constructor(t, e, n) {
      (this.l = t),
        (this.h = e),
        (this.P = n),
        (this.type = "FirstParty"),
        (this.user = Gt.FIRST_PARTY),
        (this.I = new Map());
    }
    T() {
      return this.P ? this.P() : null;
    }
    get headers() {
      this.I.set("X-Goog-AuthUser", this.l);
      const t = this.T();
      return (
        t && this.I.set("Authorization", t),
        this.h && this.I.set("X-Goog-Iam-Authorization-Token", this.h),
        this.I
      );
    }
  }
  class ce {
    constructor(t, e, n) {
      (this.l = t), (this.h = e), (this.P = n);
    }
    getToken() {
      return Promise.resolve(new ue(this.l, this.h, this.P));
    }
    start(t, e) {
      t.enqueueRetryable(() => e(Gt.FIRST_PARTY));
    }
    shutdown() {}
    invalidateToken() {}
  }
  class fe {
    constructor(t) {
      (this.value = t),
        (this.type = "AppCheck"),
        (this.headers = new Map()),
        t &&
          t.length > 0 &&
          this.headers.set("x-firebase-appcheck", this.value);
    }
  }
  class de {
    constructor(t) {
      (this.A = t),
        (this.forceRefresh = !1),
        (this.appCheck = null),
        (this.R = null);
    }
    start(t, e) {
      ne(void 0 === this.o);
      const n = (t) => {
        null != t.error &&
          Yt(
            "FirebaseAppCheckTokenProvider",
            `Error getting App Check token; using placeholder token instead. Error: ${t.error.message}`,
          );
        const n = t.token !== this.R;
        return (
          (this.R = t.token),
          Yt(
            "FirebaseAppCheckTokenProvider",
            `Received ${n ? "new" : "existing"} token.`,
          ),
          n ? e(t.token) : Promise.resolve()
        );
      };
      this.o = (e) => {
        t.enqueueRetryable(() => n(e));
      };
      const i = (t) => {
        Yt("FirebaseAppCheckTokenProvider", "AppCheck detected"),
          (this.appCheck = t),
          this.o && this.appCheck.addTokenListener(this.o);
      };
      this.A.onInit((t) => i(t)),
        setTimeout(() => {
          if (!this.appCheck) {
            const t = this.A.getImmediate({ optional: !0 });
            t
              ? i(t)
              : Yt(
                  "FirebaseAppCheckTokenProvider",
                  "AppCheck not yet detected",
                );
          }
        }, 0);
    }
    getToken() {
      const t = this.forceRefresh;
      return (
        (this.forceRefresh = !1),
        this.appCheck
          ? this.appCheck
              .getToken(t)
              .then((t) =>
                t
                  ? (ne("string" == typeof t.token),
                    (this.R = t.token),
                    new fe(t.token))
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
  function ge(t, e) {
    return t < e ? -1 : t > e ? 1 : 0;
  }
  function pe(t, e, n) {
    return t.length === e.length && t.every((t, i) => n(t, e[i]));
  }
  class me {
    constructor(t, e) {
      if (((this.seconds = t), (this.nanoseconds = e), e < 0))
        throw new se(
          re.INVALID_ARGUMENT,
          "Timestamp nanoseconds out of range: " + e,
        );
      if (e >= 1e9)
        throw new se(
          re.INVALID_ARGUMENT,
          "Timestamp nanoseconds out of range: " + e,
        );
      if (t < -62135596800)
        throw new se(
          re.INVALID_ARGUMENT,
          "Timestamp seconds out of range: " + t,
        );
      if (t >= 253402300800)
        throw new se(
          re.INVALID_ARGUMENT,
          "Timestamp seconds out of range: " + t,
        );
    }
    static now() {
      return me.fromMillis(Date.now());
    }
    static fromDate(t) {
      return me.fromMillis(t.getTime());
    }
    static fromMillis(t) {
      const e = Math.floor(t / 1e3),
        n = Math.floor(1e6 * (t - 1e3 * e));
      return new me(e, n);
    }
    toDate() {
      return new Date(this.toMillis());
    }
    toMillis() {
      return 1e3 * this.seconds + this.nanoseconds / 1e6;
    }
    _compareTo(t) {
      return this.seconds === t.seconds
        ? ge(this.nanoseconds, t.nanoseconds)
        : ge(this.seconds, t.seconds);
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
      const t = this.seconds - -62135596800;
      return (
        String(t).padStart(12, "0") +
        "." +
        String(this.nanoseconds).padStart(9, "0")
      );
    }
  }
  class ye {
    constructor(t) {
      this.timestamp = t;
    }
    static fromTimestamp(t) {
      return new ye(t);
    }
    static min() {
      return new ye(new me(0, 0));
    }
    static max() {
      return new ye(new me(253402300799, 999999999));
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
  class ve {
    constructor(t, e, n) {
      void 0 === e ? (e = 0) : e > t.length && ee(),
        void 0 === n ? (n = t.length - e) : n > t.length - e && ee(),
        (this.segments = t),
        (this.offset = e),
        (this.len = n);
    }
    get length() {
      return this.len;
    }
    isEqual(t) {
      return 0 === ve.comparator(this, t);
    }
    child(t) {
      const e = this.segments.slice(this.offset, this.limit());
      return (
        t instanceof ve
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
      for (let e = this.offset, n = this.limit(); e < n; e++)
        t(this.segments[e]);
    }
    toArray() {
      return this.segments.slice(this.offset, this.limit());
    }
    static comparator(t, e) {
      const n = Math.min(t.length, e.length);
      for (let i = 0; i < n; i++) {
        const n = t.get(i),
          r = e.get(i);
        if (n < r) return -1;
        if (n > r) return 1;
      }
      return t.length < e.length ? -1 : t.length > e.length ? 1 : 0;
    }
  }
  class we extends ve {
    construct(t, e, n) {
      return new we(t, e, n);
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
          throw new se(
            re.INVALID_ARGUMENT,
            `Invalid segment (${n}). Paths must not contain // in them.`,
          );
        e.push(...n.split("/").filter((t) => t.length > 0));
      }
      return new we(e);
    }
    static emptyPath() {
      return new we([]);
    }
  }
  const Ee = /^[_a-zA-Z][_a-zA-Z0-9]*$/;
  class be extends ve {
    construct(t, e, n) {
      return new be(t, e, n);
    }
    static isValidIdentifier(t) {
      return Ee.test(t);
    }
    canonicalString() {
      return this.toArray()
        .map(
          (t) => (
            (t = t.replace(/\\/g, "\\\\").replace(/`/g, "\\`")),
            be.isValidIdentifier(t) || (t = "`" + t + "`"),
            t
          ),
        )
        .join(".");
    }
    toString() {
      return this.canonicalString();
    }
    isKeyField() {
      return 1 === this.length && "__name__" === this.get(0);
    }
    static keyField() {
      return new be(["__name__"]);
    }
    static fromServerFormat(t) {
      const e = [];
      let n = "",
        i = 0;
      const r = () => {
        if (0 === n.length)
          throw new se(
            re.INVALID_ARGUMENT,
            `Invalid field path (${t}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,
          );
        e.push(n), (n = "");
      };
      let s = !1;
      for (; i < t.length; ) {
        const e = t[i];
        if ("\\" === e) {
          if (i + 1 === t.length)
            throw new se(
              re.INVALID_ARGUMENT,
              "Path has trailing escape character: " + t,
            );
          const e = t[i + 1];
          if ("\\" !== e && "." !== e && "`" !== e)
            throw new se(
              re.INVALID_ARGUMENT,
              "Path has invalid escape sequence: " + t,
            );
          (n += e), (i += 2);
        } else
          "`" === e
            ? ((s = !s), i++)
            : "." !== e || s
              ? ((n += e), i++)
              : (r(), i++);
      }
      if ((r(), s))
        throw new se(re.INVALID_ARGUMENT, "Unterminated ` in path: " + t);
      return new be(e);
    }
    static emptyPath() {
      return new be([]);
    }
  }
  class Te {
    constructor(t) {
      this.path = t;
    }
    static fromPath(t) {
      return new Te(we.fromString(t));
    }
    static fromName(t) {
      return new Te(we.fromString(t).popFirst(5));
    }
    static empty() {
      return new Te(we.emptyPath());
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
      return null !== t && 0 === we.comparator(this.path, t.path);
    }
    toString() {
      return this.path.toString();
    }
    static comparator(t, e) {
      return we.comparator(t.path, e.path);
    }
    static isDocumentKey(t) {
      return t.length % 2 == 0;
    }
    static fromSegments(t) {
      return new Te(new we(t.slice()));
    }
  }
  function Se(t) {
    return new Ae(t.readTime, t.key, -1);
  }
  class Ae {
    constructor(t, e, n) {
      (this.readTime = t), (this.documentKey = e), (this.largestBatchId = n);
    }
    static min() {
      return new Ae(ye.min(), Te.empty(), -1);
    }
    static max() {
      return new Ae(ye.max(), Te.empty(), -1);
    }
  }
  function Ie(t, e) {
    let n = t.readTime.compareTo(e.readTime);
    return 0 !== n
      ? n
      : ((n = Te.comparator(t.documentKey, e.documentKey)),
        0 !== n ? n : ge(t.largestBatchId, e.largestBatchId));
  }
  class Ce {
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
  class _e {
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
        this.callbackAttached && ee(),
        (this.callbackAttached = !0),
        this.isDone
          ? this.error
            ? this.wrapFailure(e, this.error)
            : this.wrapSuccess(t, this.result)
          : new _e((n, i) => {
              (this.nextCallback = (e) => {
                this.wrapSuccess(t, e).next(n, i);
              }),
                (this.catchCallback = (t) => {
                  this.wrapFailure(e, t).next(n, i);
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
        return e instanceof _e ? e : _e.resolve(e);
      } catch (t) {
        return _e.reject(t);
      }
    }
    wrapSuccess(t, e) {
      return t ? this.wrapUserFunction(() => t(e)) : _e.resolve(e);
    }
    wrapFailure(t, e) {
      return t ? this.wrapUserFunction(() => t(e)) : _e.reject(e);
    }
    static resolve(t) {
      return new _e((e, n) => {
        e(t);
      });
    }
    static reject(t) {
      return new _e((e, n) => {
        n(t);
      });
    }
    static waitFor(t) {
      return new _e((e, n) => {
        let i = 0,
          r = 0,
          s = !1;
        t.forEach((t) => {
          ++i,
            t.next(
              () => {
                ++r, s && r === i && e();
              },
              (t) => n(t),
            );
        }),
          (s = !0),
          r === i && e();
      });
    }
    static or(t) {
      let e = _e.resolve(!1);
      for (const n of t) e = e.next((t) => (t ? _e.resolve(t) : n()));
      return e;
    }
    static forEach(t, e) {
      const n = [];
      return (
        t.forEach((t, i) => {
          n.push(e.call(this, t, i));
        }),
        this.waitFor(n)
      );
    }
    static mapArray(t, e) {
      return new _e((n, i) => {
        const r = t.length,
          s = new Array(r);
        let o = 0;
        for (let a = 0; a < r; a++) {
          const h = a;
          e(t[h]).next(
            (t) => {
              (s[h] = t), ++o, o === r && n(s);
            },
            (t) => i(t),
          );
        }
      });
    }
    static doWhile(t, e) {
      return new _e((n, i) => {
        const r = () => {
          !0 === t()
            ? e().next(() => {
                r();
              }, i)
            : n();
        };
        r();
      });
    }
  }
  function De(t) {
    return "IndexedDbTransactionError" === t.name;
  }
  class Ne {
    constructor(t, e) {
      (this.previousValue = t),
        e &&
          ((e.sequenceNumberHandler = (t) => this.ie(t)),
          (this.se = (t) => e.writeSequenceNumber(t)));
    }
    ie(t) {
      return (
        (this.previousValue = Math.max(t, this.previousValue)),
        this.previousValue
      );
    }
    next() {
      const t = ++this.previousValue;
      return this.se && this.se(t), t;
    }
  }
  function ke(t) {
    return null == t;
  }
  function Re(t) {
    return 0 === t && 1 / t == -1 / 0;
  }
  Ne.oe = -1;
  function Oe(t) {
    let e = 0;
    for (const n in t) Object.prototype.hasOwnProperty.call(t, n) && e++;
    return e;
  }
  function xe(t, e) {
    for (const n in t) Object.prototype.hasOwnProperty.call(t, n) && e(n, t[n]);
  }
  class Le {
    constructor(t, e) {
      (this.comparator = t), (this.root = e || Pe.EMPTY);
    }
    insert(t, e) {
      return new Le(
        this.comparator,
        this.root
          .insert(t, e, this.comparator)
          .copy(null, null, Pe.BLACK, null, null),
      );
    }
    remove(t) {
      return new Le(
        this.comparator,
        this.root
          .remove(t, this.comparator)
          .copy(null, null, Pe.BLACK, null, null),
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
        const i = this.comparator(t, n.key);
        if (0 === i) return e + n.left.size;
        i < 0 ? (n = n.left) : ((e += n.left.size + 1), (n = n.right));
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
      return new Me(this.root, null, this.comparator, !1);
    }
    getIteratorFrom(t) {
      return new Me(this.root, t, this.comparator, !1);
    }
    getReverseIterator() {
      return new Me(this.root, null, this.comparator, !0);
    }
    getReverseIteratorFrom(t) {
      return new Me(this.root, t, this.comparator, !0);
    }
  }
  class Me {
    constructor(t, e, n, i) {
      (this.isReverse = i), (this.nodeStack = []);
      let r = 1;
      for (; !t.isEmpty(); )
        if (((r = e ? n(t.key, e) : 1), e && i && (r *= -1), r < 0))
          t = this.isReverse ? t.left : t.right;
        else {
          if (0 === r) {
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
      else
        for (t = t.right; !t.isEmpty(); ) this.nodeStack.push(t), (t = t.left);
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
  class Pe {
    constructor(t, e, n, i, r) {
      (this.key = t),
        (this.value = e),
        (this.color = null != n ? n : Pe.RED),
        (this.left = null != i ? i : Pe.EMPTY),
        (this.right = null != r ? r : Pe.EMPTY),
        (this.size = this.left.size + 1 + this.right.size);
    }
    copy(t, e, n, i, r) {
      return new Pe(
        null != t ? t : this.key,
        null != e ? e : this.value,
        null != n ? n : this.color,
        null != i ? i : this.left,
        null != r ? r : this.right,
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
      let i = this;
      const r = n(t, i.key);
      return (
        (i =
          r < 0
            ? i.copy(null, null, null, i.left.insert(t, e, n), null)
            : 0 === r
              ? i.copy(null, e, null, null, null)
              : i.copy(null, null, null, null, i.right.insert(t, e, n))),
        i.fixUp()
      );
    }
    removeMin() {
      if (this.left.isEmpty()) return Pe.EMPTY;
      let t = this;
      return (
        t.left.isRed() || t.left.left.isRed() || (t = t.moveRedLeft()),
        (t = t.copy(null, null, null, t.left.removeMin(), null)),
        t.fixUp()
      );
    }
    remove(t, e) {
      let n,
        i = this;
      if (e(t, i.key) < 0)
        i.left.isEmpty() ||
          i.left.isRed() ||
          i.left.left.isRed() ||
          (i = i.moveRedLeft()),
          (i = i.copy(null, null, null, i.left.remove(t, e), null));
      else {
        if (
          (i.left.isRed() && (i = i.rotateRight()),
          i.right.isEmpty() ||
            i.right.isRed() ||
            i.right.left.isRed() ||
            (i = i.moveRedRight()),
          0 === e(t, i.key))
        ) {
          if (i.right.isEmpty()) return Pe.EMPTY;
          (n = i.right.min()),
            (i = i.copy(n.key, n.value, null, null, i.right.removeMin()));
        }
        i = i.copy(null, null, null, null, i.right.remove(t, e));
      }
      return i.fixUp();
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
      const t = this.copy(null, null, Pe.RED, null, this.right.left);
      return this.right.copy(null, null, this.color, t, null);
    }
    rotateRight() {
      const t = this.copy(null, null, Pe.RED, this.left.right, null);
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
      if (this.isRed() && this.left.isRed()) throw ee();
      if (this.right.isRed()) throw ee();
      const t = this.left.check();
      if (t !== this.right.check()) throw ee();
      return t + (this.isRed() ? 0 : 1);
    }
  }
  (Pe.EMPTY = null),
    (Pe.RED = !0),
    (Pe.BLACK = !1),
    (Pe.EMPTY = new (class {
      constructor() {
        this.size = 0;
      }
      get key() {
        throw ee();
      }
      get value() {
        throw ee();
      }
      get color() {
        throw ee();
      }
      get left() {
        throw ee();
      }
      get right() {
        throw ee();
      }
      copy(t, e, n, i, r) {
        return this;
      }
      insert(t, e, n) {
        return new Pe(t, e);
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
  class Ve {
    constructor(t) {
      (this.comparator = t), (this.data = new Le(this.comparator));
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
        const i = n.getNext();
        if (this.comparator(i.key, t[1]) >= 0) return;
        e(i.key);
      }
    }
    forEachWhile(t, e) {
      let n;
      for (
        n =
          void 0 !== e ? this.data.getIteratorFrom(e) : this.data.getIterator();
        n.hasNext();

      )
        if (!t(n.getNext().key)) return;
    }
    firstAfterOrEqual(t) {
      const e = this.data.getIteratorFrom(t);
      return e.hasNext() ? e.getNext().key : null;
    }
    getIterator() {
      return new Fe(this.data.getIterator());
    }
    getIteratorFrom(t) {
      return new Fe(this.data.getIteratorFrom(t));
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
      if (!(t instanceof Ve)) return !1;
      if (this.size !== t.size) return !1;
      const e = this.data.getIterator(),
        n = t.data.getIterator();
      for (; e.hasNext(); ) {
        const t = e.getNext().key,
          i = n.getNext().key;
        if (0 !== this.comparator(t, i)) return !1;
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
      const e = new Ve(this.comparator);
      return (e.data = t), e;
    }
  }
  class Fe {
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
  class Be {
    constructor(t) {
      (this.fields = t), t.sort(be.comparator);
    }
    static empty() {
      return new Be([]);
    }
    unionWith(t) {
      let e = new Ve(be.comparator);
      for (const t of this.fields) e = e.add(t);
      for (const n of t) e = e.add(n);
      return new Be(e.toArray());
    }
    covers(t) {
      for (const e of this.fields) if (e.isPrefixOf(t)) return !0;
      return !1;
    }
    isEqual(t) {
      return pe(this.fields, t.fields, (t, e) => t.isEqual(e));
    }
  }
  class Ue extends Error {
    constructor() {
      super(...arguments), (this.name = "Base64DecodeError");
    }
  }
  class je {
    constructor(t) {
      this.binaryString = t;
    }
    static fromBase64String(t) {
      const e = (function (t) {
        try {
          return atob(t);
        } catch (t) {
          throw "undefined" != typeof DOMException && t instanceof DOMException
            ? new Ue("Invalid base64 string: " + t)
            : t;
        }
      })(t);
      return new je(e);
    }
    static fromUint8Array(t) {
      const e = (function (t) {
        let e = "";
        for (let n = 0; n < t.length; ++n) e += String.fromCharCode(t[n]);
        return e;
      })(t);
      return new je(e);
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
      return ge(this.binaryString, t.binaryString);
    }
    isEqual(t) {
      return this.binaryString === t.binaryString;
    }
  }
  je.EMPTY_BYTE_STRING = new je("");
  const $e = new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);
  function He(t) {
    if ((ne(!!t), "string" == typeof t)) {
      let e = 0;
      const n = $e.exec(t);
      if ((ne(!!n), n[1])) {
        let t = n[1];
        (t = (t + "000000000").substr(0, 9)), (e = Number(t));
      }
      const i = new Date(t);
      return { seconds: Math.floor(i.getTime() / 1e3), nanos: e };
    }
    return { seconds: Ke(t.seconds), nanos: Ke(t.nanos) };
  }
  function Ke(t) {
    return "number" == typeof t ? t : "string" == typeof t ? Number(t) : 0;
  }
  function ze(t) {
    return "string" == typeof t ? je.fromBase64String(t) : je.fromUint8Array(t);
  }
  function qe(t) {
    var e, n;
    return (
      "server_timestamp" ===
      (null ===
        (n = (
          (null === (e = null == t ? void 0 : t.mapValue) || void 0 === e
            ? void 0
            : e.fields) || {}
        ).__type__) || void 0 === n
        ? void 0
        : n.stringValue)
    );
  }
  function Ge(t) {
    const e = t.mapValue.fields.__previous_value__;
    return qe(e) ? Ge(e) : e;
  }
  function Qe(t) {
    const e = He(t.mapValue.fields.__local_write_time__.timestampValue);
    return new me(e.seconds, e.nanos);
  }
  class Xe {
    constructor(t, e) {
      (this.projectId = t), (this.database = e || "(default)");
    }
    static empty() {
      return new Xe("", "");
    }
    get isDefaultDatabase() {
      return "(default)" === this.database;
    }
    isEqual(t) {
      return (
        t instanceof Xe &&
        t.projectId === this.projectId &&
        t.database === this.database
      );
    }
  }
  const We = { fields: { __type__: { stringValue: "__max__" } } };
  function Ye(t) {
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
                        ? qe(t)
                          ? 4
                          : cn(t)
                            ? 9007199254740991
                            : ln(t)
                              ? 10
                              : 11
                        : ee();
  }
  function Je(t, e) {
    if (t === e) return !0;
    const n = Ye(t);
    if (n !== Ye(e)) return !1;
    switch (n) {
      case 0:
      case 9007199254740991:
        return !0;
      case 1:
        return t.booleanValue === e.booleanValue;
      case 4:
        return Qe(t).isEqual(Qe(e));
      case 3:
        return (function (t, e) {
          if (
            "string" == typeof t.timestampValue &&
            "string" == typeof e.timestampValue &&
            t.timestampValue.length === e.timestampValue.length
          )
            return t.timestampValue === e.timestampValue;
          const n = He(t.timestampValue),
            i = He(e.timestampValue);
          return n.seconds === i.seconds && n.nanos === i.nanos;
        })(t, e);
      case 5:
        return t.stringValue === e.stringValue;
      case 6:
        return (function (t, e) {
          return ze(t.bytesValue).isEqual(ze(e.bytesValue));
        })(t, e);
      case 7:
        return t.referenceValue === e.referenceValue;
      case 8:
        return (function (t, e) {
          return (
            Ke(t.geoPointValue.latitude) === Ke(e.geoPointValue.latitude) &&
            Ke(t.geoPointValue.longitude) === Ke(e.geoPointValue.longitude)
          );
        })(t, e);
      case 2:
        return (function (t, e) {
          if ("integerValue" in t && "integerValue" in e)
            return Ke(t.integerValue) === Ke(e.integerValue);
          if ("doubleValue" in t && "doubleValue" in e) {
            const n = Ke(t.doubleValue),
              i = Ke(e.doubleValue);
            return n === i ? Re(n) === Re(i) : isNaN(n) && isNaN(i);
          }
          return !1;
        })(t, e);
      case 9:
        return pe(t.arrayValue.values || [], e.arrayValue.values || [], Je);
      case 10:
      case 11:
        return (function (t, e) {
          const n = t.mapValue.fields || {},
            i = e.mapValue.fields || {};
          if (Oe(n) !== Oe(i)) return !1;
          for (const t in n)
            if (n.hasOwnProperty(t) && (void 0 === i[t] || !Je(n[t], i[t])))
              return !1;
          return !0;
        })(t, e);
      default:
        return ee();
    }
  }
  function Ze(t, e) {
    return void 0 !== (t.values || []).find((t) => Je(t, e));
  }
  function tn(t, e) {
    if (t === e) return 0;
    const n = Ye(t),
      i = Ye(e);
    if (n !== i) return ge(n, i);
    switch (n) {
      case 0:
      case 9007199254740991:
        return 0;
      case 1:
        return ge(t.booleanValue, e.booleanValue);
      case 2:
        return (function (t, e) {
          const n = Ke(t.integerValue || t.doubleValue),
            i = Ke(e.integerValue || e.doubleValue);
          return n < i
            ? -1
            : n > i
              ? 1
              : n === i
                ? 0
                : isNaN(n)
                  ? isNaN(i)
                    ? 0
                    : -1
                  : 1;
        })(t, e);
      case 3:
        return en(t.timestampValue, e.timestampValue);
      case 4:
        return en(Qe(t), Qe(e));
      case 5:
        return ge(t.stringValue, e.stringValue);
      case 6:
        return (function (t, e) {
          const n = ze(t),
            i = ze(e);
          return n.compareTo(i);
        })(t.bytesValue, e.bytesValue);
      case 7:
        return (function (t, e) {
          const n = t.split("/"),
            i = e.split("/");
          for (let t = 0; t < n.length && t < i.length; t++) {
            const e = ge(n[t], i[t]);
            if (0 !== e) return e;
          }
          return ge(n.length, i.length);
        })(t.referenceValue, e.referenceValue);
      case 8:
        return (function (t, e) {
          const n = ge(Ke(t.latitude), Ke(e.latitude));
          return 0 !== n ? n : ge(Ke(t.longitude), Ke(e.longitude));
        })(t.geoPointValue, e.geoPointValue);
      case 9:
        return nn(t.arrayValue, e.arrayValue);
      case 10:
        return (function (t, e) {
          var n, i, r, s;
          const o = t.fields || {},
            a = e.fields || {},
            h = null === (n = o.value) || void 0 === n ? void 0 : n.arrayValue,
            l = null === (i = a.value) || void 0 === i ? void 0 : i.arrayValue,
            u = ge(
              (null === (r = null == h ? void 0 : h.values) || void 0 === r
                ? void 0
                : r.length) || 0,
              (null === (s = null == l ? void 0 : l.values) || void 0 === s
                ? void 0
                : s.length) || 0,
            );
          return 0 !== u ? u : nn(h, l);
        })(t.mapValue, e.mapValue);
      case 11:
        return (function (t, e) {
          if (t === We && e === We) return 0;
          if (t === We) return 1;
          if (e === We) return -1;
          const n = t.fields || {},
            i = Object.keys(n),
            r = e.fields || {},
            s = Object.keys(r);
          i.sort(), s.sort();
          for (let t = 0; t < i.length && t < s.length; ++t) {
            const e = ge(i[t], s[t]);
            if (0 !== e) return e;
            const o = tn(n[i[t]], r[s[t]]);
            if (0 !== o) return o;
          }
          return ge(i.length, s.length);
        })(t.mapValue, e.mapValue);
      default:
        throw ee();
    }
  }
  function en(t, e) {
    if ("string" == typeof t && "string" == typeof e && t.length === e.length)
      return ge(t, e);
    const n = He(t),
      i = He(e),
      r = ge(n.seconds, i.seconds);
    return 0 !== r ? r : ge(n.nanos, i.nanos);
  }
  function nn(t, e) {
    const n = t.values || [],
      i = e.values || [];
    for (let t = 0; t < n.length && t < i.length; ++t) {
      const e = tn(n[t], i[t]);
      if (e) return e;
    }
    return ge(n.length, i.length);
  }
  function rn(t) {
    return sn(t);
  }
  function sn(t) {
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
                  const e = He(t);
                  return `time(${e.seconds},${e.nanos})`;
                })(t.timestampValue)
              : "stringValue" in t
                ? t.stringValue
                : "bytesValue" in t
                  ? (function (t) {
                      return ze(t).toBase64();
                    })(t.bytesValue)
                  : "referenceValue" in t
                    ? (function (t) {
                        return Te.fromName(t).toString();
                      })(t.referenceValue)
                    : "geoPointValue" in t
                      ? (function (t) {
                          return `geo(${t.latitude},${t.longitude})`;
                        })(t.geoPointValue)
                      : "arrayValue" in t
                        ? (function (t) {
                            let e = "[",
                              n = !0;
                            for (const i of t.values || [])
                              n ? (n = !1) : (e += ","), (e += sn(i));
                            return e + "]";
                          })(t.arrayValue)
                        : "mapValue" in t
                          ? (function (t) {
                              const e = Object.keys(t.fields || {}).sort();
                              let n = "{",
                                i = !0;
                              for (const r of e)
                                i ? (i = !1) : (n += ","),
                                  (n += `${r}:${sn(t.fields[r])}`);
                              return n + "}";
                            })(t.mapValue)
                          : ee();
  }
  function on(t) {
    return !!t && "integerValue" in t;
  }
  function an(t) {
    return !!t && "arrayValue" in t;
  }
  function hn(t) {
    return !!t && "mapValue" in t;
  }
  function ln(t) {
    var e, n;
    return (
      "__vector__" ===
      (null ===
        (n = (
          (null === (e = null == t ? void 0 : t.mapValue) || void 0 === e
            ? void 0
            : e.fields) || {}
        ).__type__) || void 0 === n
        ? void 0
        : n.stringValue)
    );
  }
  function un(t) {
    if (t.geoPointValue)
      return { geoPointValue: Object.assign({}, t.geoPointValue) };
    if (t.timestampValue && "object" == typeof t.timestampValue)
      return { timestampValue: Object.assign({}, t.timestampValue) };
    if (t.mapValue) {
      const e = { mapValue: { fields: {} } };
      return xe(t.mapValue.fields, (t, n) => (e.mapValue.fields[t] = un(n))), e;
    }
    if (t.arrayValue) {
      const e = { arrayValue: { values: [] } };
      for (let n = 0; n < (t.arrayValue.values || []).length; ++n)
        e.arrayValue.values[n] = un(t.arrayValue.values[n]);
      return e;
    }
    return Object.assign({}, t);
  }
  function cn(t) {
    return (
      "__max__" ===
      (((t.mapValue || {}).fields || {}).__type__ || {}).stringValue
    );
  }
  class fn {
    constructor(t) {
      this.value = t;
    }
    static empty() {
      return new fn({ mapValue: {} });
    }
    field(t) {
      if (t.isEmpty()) return this.value;
      {
        let e = this.value;
        for (let n = 0; n < t.length - 1; ++n)
          if (((e = (e.mapValue.fields || {})[t.get(n)]), !hn(e))) return null;
        return (e = (e.mapValue.fields || {})[t.lastSegment()]), e || null;
      }
    }
    set(t, e) {
      this.getFieldsMap(t.popLast())[t.lastSegment()] = un(e);
    }
    setAll(t) {
      let e = be.emptyPath(),
        n = {},
        i = [];
      t.forEach((t, r) => {
        if (!e.isImmediateParentOf(r)) {
          const t = this.getFieldsMap(e);
          this.applyChanges(t, n, i), (n = {}), (i = []), (e = r.popLast());
        }
        t ? (n[r.lastSegment()] = un(t)) : i.push(r.lastSegment());
      });
      const r = this.getFieldsMap(e);
      this.applyChanges(r, n, i);
    }
    delete(t) {
      const e = this.field(t.popLast());
      hn(e) && e.mapValue.fields && delete e.mapValue.fields[t.lastSegment()];
    }
    isEqual(t) {
      return Je(this.value, t.value);
    }
    getFieldsMap(t) {
      let e = this.value;
      e.mapValue.fields || (e.mapValue = { fields: {} });
      for (let n = 0; n < t.length; ++n) {
        let i = e.mapValue.fields[t.get(n)];
        (hn(i) && i.mapValue.fields) ||
          ((i = { mapValue: { fields: {} } }),
          (e.mapValue.fields[t.get(n)] = i)),
          (e = i);
      }
      return e.mapValue.fields;
    }
    applyChanges(t, e, n) {
      xe(e, (e, n) => (t[e] = n));
      for (const e of n) delete t[e];
    }
    clone() {
      return new fn(un(this.value));
    }
  }
  class dn {
    constructor(t, e, n, i, r, s, o) {
      (this.key = t),
        (this.documentType = e),
        (this.version = n),
        (this.readTime = i),
        (this.createTime = r),
        (this.data = s),
        (this.documentState = o);
    }
    static newInvalidDocument(t) {
      return new dn(t, 0, ye.min(), ye.min(), ye.min(), fn.empty(), 0);
    }
    static newFoundDocument(t, e, n, i) {
      return new dn(t, 1, e, ye.min(), n, i, 0);
    }
    static newNoDocument(t, e) {
      return new dn(t, 2, e, ye.min(), ye.min(), fn.empty(), 0);
    }
    static newUnknownDocument(t, e) {
      return new dn(t, 3, e, ye.min(), ye.min(), fn.empty(), 2);
    }
    convertToFoundDocument(t, e) {
      return (
        !this.createTime.isEqual(ye.min()) ||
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
        (this.data = fn.empty()),
        (this.documentState = 0),
        this
      );
    }
    convertToUnknownDocument(t) {
      return (
        (this.version = t),
        (this.documentType = 3),
        (this.data = fn.empty()),
        (this.documentState = 2),
        this
      );
    }
    setHasCommittedMutations() {
      return (this.documentState = 2), this;
    }
    setHasLocalMutations() {
      return (this.documentState = 1), (this.version = ye.min()), this;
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
        t instanceof dn &&
        this.key.isEqual(t.key) &&
        this.version.isEqual(t.version) &&
        this.documentType === t.documentType &&
        this.documentState === t.documentState &&
        this.data.isEqual(t.data)
      );
    }
    mutableCopy() {
      return new dn(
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
      return `Document(${this.key}, ${this.version}, ${JSON.stringify(
        this.data.value,
      )}, {createTime: ${this.createTime}}), {documentType: ${
        this.documentType
      }}), {documentState: ${this.documentState}})`;
    }
  }
  class gn {
    constructor(t, e) {
      (this.position = t), (this.inclusive = e);
    }
  }
  function pn(t, e, n) {
    let i = 0;
    for (let r = 0; r < t.position.length; r++) {
      const s = e[r],
        o = t.position[r];
      if (
        ((i = s.field.isKeyField()
          ? Te.comparator(Te.fromName(o.referenceValue), n.key)
          : tn(o, n.data.field(s.field))),
        "desc" === s.dir && (i *= -1),
        0 !== i)
      )
        break;
    }
    return i;
  }
  function mn(t, e) {
    if (null === t) return null === e;
    if (null === e) return !1;
    if (t.inclusive !== e.inclusive || t.position.length !== e.position.length)
      return !1;
    for (let n = 0; n < t.position.length; n++)
      if (!Je(t.position[n], e.position[n])) return !1;
    return !0;
  }
  class yn {
    constructor(t, e = "asc") {
      (this.field = t), (this.dir = e);
    }
  }
  function vn(t, e) {
    return t.dir === e.dir && t.field.isEqual(e.field);
  }
  class wn {}
  class En extends wn {
    constructor(t, e, n) {
      super(), (this.field = t), (this.op = e), (this.value = n);
    }
    static create(t, e, n) {
      return t.isKeyField()
        ? "in" === e || "not-in" === e
          ? this.createKeyFieldInFilter(t, e, n)
          : new _n(t, e, n)
        : "array-contains" === e
          ? new Rn(t, n)
          : "in" === e
            ? new On(t, n)
            : "not-in" === e
              ? new xn(t, n)
              : "array-contains-any" === e
                ? new Ln(t, n)
                : new En(t, e, n);
    }
    static createKeyFieldInFilter(t, e, n) {
      return "in" === e ? new Dn(t, n) : new Nn(t, n);
    }
    matches(t) {
      const e = t.data.field(this.field);
      return "!=" === this.op
        ? null !== e && this.matchesComparison(tn(e, this.value))
        : null !== e &&
            Ye(this.value) === Ye(e) &&
            this.matchesComparison(tn(e, this.value));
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
          return ee();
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
  class bn extends wn {
    constructor(t, e) {
      super(), (this.filters = t), (this.op = e), (this.ae = null);
    }
    static create(t, e) {
      return new bn(t, e);
    }
    matches(t) {
      return Tn(this)
        ? void 0 === this.filters.find((e) => !e.matches(t))
        : void 0 !== this.filters.find((e) => e.matches(t));
    }
    getFlattenedFilters() {
      return (
        null !== this.ae ||
          (this.ae = this.filters.reduce(
            (t, e) => t.concat(e.getFlattenedFilters()),
            [],
          )),
        this.ae
      );
    }
    getFilters() {
      return Object.assign([], this.filters);
    }
  }
  function Tn(t) {
    return "and" === t.op;
  }
  function Sn(t) {
    return (
      (function (t) {
        for (const e of t.filters) if (e instanceof bn) return !1;
        return !0;
      })(t) && Tn(t)
    );
  }
  function An(t) {
    if (t instanceof En)
      return t.field.canonicalString() + t.op.toString() + rn(t.value);
    if (Sn(t)) return t.filters.map((t) => An(t)).join(",");
    {
      const e = t.filters.map((t) => An(t)).join(",");
      return `${t.op}(${e})`;
    }
  }
  function In(t, e) {
    return t instanceof En
      ? (function (t, e) {
          return (
            e instanceof En &&
            t.op === e.op &&
            t.field.isEqual(e.field) &&
            Je(t.value, e.value)
          );
        })(t, e)
      : t instanceof bn
        ? (function (t, e) {
            return (
              e instanceof bn &&
              t.op === e.op &&
              t.filters.length === e.filters.length &&
              t.filters.reduce((t, n, i) => t && In(n, e.filters[i]), !0)
            );
          })(t, e)
        : void ee();
  }
  function Cn(t) {
    return t instanceof En
      ? (function (t) {
          return `${t.field.canonicalString()} ${t.op} ${rn(t.value)}`;
        })(t)
      : t instanceof bn
        ? (function (t) {
            return (
              t.op.toString() + " {" + t.getFilters().map(Cn).join(" ,") + "}"
            );
          })(t)
        : "Filter";
  }
  class _n extends En {
    constructor(t, e, n) {
      super(t, e, n), (this.key = Te.fromName(n.referenceValue));
    }
    matches(t) {
      const e = Te.comparator(t.key, this.key);
      return this.matchesComparison(e);
    }
  }
  class Dn extends En {
    constructor(t, e) {
      super(t, "in", e), (this.keys = kn(0, e));
    }
    matches(t) {
      return this.keys.some((e) => e.isEqual(t.key));
    }
  }
  class Nn extends En {
    constructor(t, e) {
      super(t, "not-in", e), (this.keys = kn(0, e));
    }
    matches(t) {
      return !this.keys.some((e) => e.isEqual(t.key));
    }
  }
  function kn(t, e) {
    var n;
    return (
      (null === (n = e.arrayValue) || void 0 === n ? void 0 : n.values) || []
    ).map((t) => Te.fromName(t.referenceValue));
  }
  class Rn extends En {
    constructor(t, e) {
      super(t, "array-contains", e);
    }
    matches(t) {
      const e = t.data.field(this.field);
      return an(e) && Ze(e.arrayValue, this.value);
    }
  }
  class On extends En {
    constructor(t, e) {
      super(t, "in", e);
    }
    matches(t) {
      const e = t.data.field(this.field);
      return null !== e && Ze(this.value.arrayValue, e);
    }
  }
  class xn extends En {
    constructor(t, e) {
      super(t, "not-in", e);
    }
    matches(t) {
      if (Ze(this.value.arrayValue, { nullValue: "NULL_VALUE" })) return !1;
      const e = t.data.field(this.field);
      return null !== e && !Ze(this.value.arrayValue, e);
    }
  }
  class Ln extends En {
    constructor(t, e) {
      super(t, "array-contains-any", e);
    }
    matches(t) {
      const e = t.data.field(this.field);
      return (
        !(!an(e) || !e.arrayValue.values) &&
        e.arrayValue.values.some((t) => Ze(this.value.arrayValue, t))
      );
    }
  }
  class Mn {
    constructor(t, e = null, n = [], i = [], r = null, s = null, o = null) {
      (this.path = t),
        (this.collectionGroup = e),
        (this.orderBy = n),
        (this.filters = i),
        (this.limit = r),
        (this.startAt = s),
        (this.endAt = o),
        (this.ue = null);
    }
  }
  function Pn(t, e = null, n = [], i = [], r = null, s = null, o = null) {
    return new Mn(t, e, n, i, r, s, o);
  }
  function Vn(t) {
    const e = ie(t);
    if (null === e.ue) {
      let t = e.path.canonicalString();
      null !== e.collectionGroup && (t += "|cg:" + e.collectionGroup),
        (t += "|f:"),
        (t += e.filters.map((t) => An(t)).join(",")),
        (t += "|ob:"),
        (t += e.orderBy
          .map((t) =>
            (function (t) {
              return t.field.canonicalString() + t.dir;
            })(t),
          )
          .join(",")),
        ke(e.limit) || ((t += "|l:"), (t += e.limit)),
        e.startAt &&
          ((t += "|lb:"),
          (t += e.startAt.inclusive ? "b:" : "a:"),
          (t += e.startAt.position.map((t) => rn(t)).join(","))),
        e.endAt &&
          ((t += "|ub:"),
          (t += e.endAt.inclusive ? "a:" : "b:"),
          (t += e.endAt.position.map((t) => rn(t)).join(","))),
        (e.ue = t);
    }
    return e.ue;
  }
  function Fn(t, e) {
    if (t.limit !== e.limit) return !1;
    if (t.orderBy.length !== e.orderBy.length) return !1;
    for (let n = 0; n < t.orderBy.length; n++)
      if (!vn(t.orderBy[n], e.orderBy[n])) return !1;
    if (t.filters.length !== e.filters.length) return !1;
    for (let n = 0; n < t.filters.length; n++)
      if (!In(t.filters[n], e.filters[n])) return !1;
    return (
      t.collectionGroup === e.collectionGroup &&
      !!t.path.isEqual(e.path) &&
      !!mn(t.startAt, e.startAt) &&
      mn(t.endAt, e.endAt)
    );
  }
  class Bn {
    constructor(
      t,
      e = null,
      n = [],
      i = [],
      r = null,
      s = "F",
      o = null,
      a = null,
    ) {
      (this.path = t),
        (this.collectionGroup = e),
        (this.explicitOrderBy = n),
        (this.filters = i),
        (this.limit = r),
        (this.limitType = s),
        (this.startAt = o),
        (this.endAt = a),
        (this.ce = null),
        (this.le = null),
        (this.he = null),
        this.startAt,
        this.endAt;
    }
  }
  function Un(t) {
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
  function jn(t) {
    const e = ie(t);
    if (null === e.ce) {
      e.ce = [];
      const t = new Set();
      for (const n of e.explicitOrderBy)
        e.ce.push(n), t.add(n.field.canonicalString());
      const n =
          e.explicitOrderBy.length > 0
            ? e.explicitOrderBy[e.explicitOrderBy.length - 1].dir
            : "asc",
        i = (function (t) {
          let e = new Ve(be.comparator);
          return (
            t.filters.forEach((t) => {
              t.getFlattenedFilters().forEach((t) => {
                t.isInequality() && (e = e.add(t.field));
              });
            }),
            e
          );
        })(e);
      i.forEach((i) => {
        t.has(i.canonicalString()) || i.isKeyField() || e.ce.push(new yn(i, n));
      }),
        t.has(be.keyField().canonicalString()) ||
          e.ce.push(new yn(be.keyField(), n));
    }
    return e.ce;
  }
  function $n(t) {
    const e = ie(t);
    return (
      e.le ||
        (e.le = (function (t, e) {
          if ("F" === t.limitType)
            return Pn(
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
              return new yn(t.field, e);
            });
            const n = t.endAt
                ? new gn(t.endAt.position, t.endAt.inclusive)
                : null,
              i = t.startAt
                ? new gn(t.startAt.position, t.startAt.inclusive)
                : null;
            return Pn(t.path, t.collectionGroup, e, t.filters, t.limit, n, i);
          }
        })(e, jn(t))),
      e.le
    );
  }
  function Hn(t, e, n) {
    return new Bn(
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
  function Kn(t, e) {
    return Fn($n(t), $n(e)) && t.limitType === e.limitType;
  }
  function zn(t) {
    return `${Vn($n(t))}|lt:${t.limitType}`;
  }
  function qn(t) {
    return `Query(target=${(function (t) {
      let e = t.path.canonicalString();
      return (
        null !== t.collectionGroup &&
          (e += " collectionGroup=" + t.collectionGroup),
        t.filters.length > 0 &&
          (e += `, filters: [${t.filters.map((t) => Cn(t)).join(", ")}]`),
        ke(t.limit) || (e += ", limit: " + t.limit),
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
          (e += t.startAt.position.map((t) => rn(t)).join(","))),
        t.endAt &&
          ((e += ", endAt: "),
          (e += t.endAt.inclusive ? "a:" : "b:"),
          (e += t.endAt.position.map((t) => rn(t)).join(","))),
        `Target(${e})`
      );
    })($n(t))}; limitType=${t.limitType})`;
  }
  function Gn(t, e) {
    return (
      e.isFoundDocument() &&
      (function (t, e) {
        const n = e.key.path;
        return null !== t.collectionGroup
          ? e.key.hasCollectionId(t.collectionGroup) && t.path.isPrefixOf(n)
          : Te.isDocumentKey(t.path)
            ? t.path.isEqual(n)
            : t.path.isImmediateParentOf(n);
      })(t, e) &&
      (function (t, e) {
        for (const n of jn(t))
          if (!n.field.isKeyField() && null === e.data.field(n.field))
            return !1;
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
              const i = pn(t, e, n);
              return t.inclusive ? i <= 0 : i < 0;
            })(t.startAt, jn(t), e)) ||
          (t.endAt &&
            !(function (t, e, n) {
              const i = pn(t, e, n);
              return t.inclusive ? i >= 0 : i > 0;
            })(t.endAt, jn(t), e))
        );
      })(t, e)
    );
  }
  function Qn(t, e, n) {
    const i = t.field.isKeyField()
      ? Te.comparator(e.key, n.key)
      : (function (t, e, n) {
          const i = e.data.field(t),
            r = n.data.field(t);
          return null !== i && null !== r ? tn(i, r) : ee();
        })(t.field, e, n);
    switch (t.dir) {
      case "asc":
        return i;
      case "desc":
        return -1 * i;
      default:
        return ee();
    }
  }
  class Xn {
    constructor(t, e) {
      (this.mapKeyFn = t),
        (this.equalsFn = e),
        (this.inner = {}),
        (this.innerSize = 0);
    }
    get(t) {
      const e = this.mapKeyFn(t),
        n = this.inner[e];
      if (void 0 !== n)
        for (const [e, i] of n) if (this.equalsFn(e, t)) return i;
    }
    has(t) {
      return void 0 !== this.get(t);
    }
    set(t, e) {
      const n = this.mapKeyFn(t),
        i = this.inner[n];
      if (void 0 === i)
        return (this.inner[n] = [[t, e]]), void this.innerSize++;
      for (let n = 0; n < i.length; n++)
        if (this.equalsFn(i[n][0], t)) return void (i[n] = [t, e]);
      i.push([t, e]), this.innerSize++;
    }
    delete(t) {
      const e = this.mapKeyFn(t),
        n = this.inner[e];
      if (void 0 === n) return !1;
      for (let i = 0; i < n.length; i++)
        if (this.equalsFn(n[i][0], t))
          return (
            1 === n.length ? delete this.inner[e] : n.splice(i, 1),
            this.innerSize--,
            !0
          );
      return !1;
    }
    forEach(t) {
      xe(this.inner, (e, n) => {
        for (const [e, i] of n) t(e, i);
      });
    }
    isEmpty() {
      return (function (t) {
        for (const e in t)
          if (Object.prototype.hasOwnProperty.call(t, e)) return !1;
        return !0;
      })(this.inner);
    }
    size() {
      return this.innerSize;
    }
  }
  const Wn = new Le(Te.comparator);
  function Yn() {
    return Wn;
  }
  const Jn = new Le(Te.comparator);
  function Zn(...t) {
    let e = Jn;
    for (const n of t) e = e.insert(n.key, n);
    return e;
  }
  function ti(t) {
    let e = Jn;
    return t.forEach((t, n) => (e = e.insert(t, n.overlayedDocument))), e;
  }
  function ei() {
    return ii();
  }
  function ni() {
    return ii();
  }
  function ii() {
    return new Xn(
      (t) => t.toString(),
      (t, e) => t.isEqual(e),
    );
  }
  new Le(Te.comparator);
  const ri = new Ve(Te.comparator);
  function si(...t) {
    let e = ri;
    for (const n of t) e = e.add(n);
    return e;
  }
  const oi = new Ve(ge);
  class ai {
    constructor() {
      this._ = void 0;
    }
  }
  function hi(t, e, n) {
    return t instanceof ui
      ? (function (t, e) {
          const n = {
            fields: {
              __type__: { stringValue: "server_timestamp" },
              __local_write_time__: {
                timestampValue: { seconds: t.seconds, nanos: t.nanoseconds },
              },
            },
          };
          return (
            e && qe(e) && (e = Ge(e)),
            e && (n.fields.__previous_value__ = e),
            { mapValue: n }
          );
        })(n, e)
      : t instanceof ci
        ? fi(t, e)
        : t instanceof di
          ? gi(t, e)
          : (function (t, e) {
              const n = (function (t, e) {
                  return t instanceof pi
                    ? (function (t) {
                        return (
                          on(t) ||
                          (function (t) {
                            return !!t && "doubleValue" in t;
                          })(t)
                        );
                      })(e)
                      ? e
                      : { integerValue: 0 }
                    : null;
                })(t, e),
                i = mi(n) + mi(t.Pe);
              return on(n) && on(t.Pe)
                ? (function (t) {
                    return { integerValue: "" + t };
                  })(i)
                : (function (t, e) {
                    if (t.useProto3Json) {
                      if (isNaN(e)) return { doubleValue: "NaN" };
                      if (e === 1 / 0) return { doubleValue: "Infinity" };
                      if (e === -1 / 0) return { doubleValue: "-Infinity" };
                    }
                    return { doubleValue: Re(e) ? "-0" : e };
                  })(t.serializer, i);
            })(t, e);
  }
  function li(t, e, n) {
    return t instanceof ci ? fi(t, e) : t instanceof di ? gi(t, e) : n;
  }
  class ui extends ai {}
  class ci extends ai {
    constructor(t) {
      super(), (this.elements = t);
    }
  }
  function fi(t, e) {
    const n = yi(e);
    for (const e of t.elements) n.some((t) => Je(t, e)) || n.push(e);
    return { arrayValue: { values: n } };
  }
  class di extends ai {
    constructor(t) {
      super(), (this.elements = t);
    }
  }
  function gi(t, e) {
    let n = yi(e);
    for (const e of t.elements) n = n.filter((t) => !Je(t, e));
    return { arrayValue: { values: n } };
  }
  class pi extends ai {
    constructor(t, e) {
      super(), (this.serializer = t), (this.Pe = e);
    }
  }
  function mi(t) {
    return Ke(t.integerValue || t.doubleValue);
  }
  function yi(t) {
    return an(t) && t.arrayValue.values ? t.arrayValue.values.slice() : [];
  }
  class vi {
    constructor(t, e) {
      (this.updateTime = t), (this.exists = e);
    }
    static none() {
      return new vi();
    }
    static exists(t) {
      return new vi(void 0, t);
    }
    static updateTime(t) {
      return new vi(t);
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
  function wi(t, e) {
    return void 0 !== t.updateTime
      ? e.isFoundDocument() && e.version.isEqual(t.updateTime)
      : void 0 === t.exists || t.exists === e.isFoundDocument();
  }
  class Ei {}
  function bi(t, e) {
    if (!t.hasLocalMutations || (e && 0 === e.fields.length)) return null;
    if (null === e)
      return t.isNoDocument()
        ? new ki(t.key, vi.none())
        : new Ii(t.key, t.data, vi.none());
    {
      const n = t.data,
        i = fn.empty();
      let r = new Ve(be.comparator);
      for (let t of e.fields)
        if (!r.has(t)) {
          let e = n.field(t);
          null === e && t.length > 1 && ((t = t.popLast()), (e = n.field(t))),
            null === e ? i.delete(t) : i.set(t, e),
            (r = r.add(t));
        }
      return new Ci(t.key, i, new Be(r.toArray()), vi.none());
    }
  }
  function Ti(t, e, n) {
    t instanceof Ii
      ? (function (t, e, n) {
          const i = t.value.clone(),
            r = Di(t.fieldTransforms, e, n.transformResults);
          i.setAll(r),
            e.convertToFoundDocument(n.version, i).setHasCommittedMutations();
        })(t, e, n)
      : t instanceof Ci
        ? (function (t, e, n) {
            if (!wi(t.precondition, e))
              return void e.convertToUnknownDocument(n.version);
            const i = Di(t.fieldTransforms, e, n.transformResults),
              r = e.data;
            r.setAll(_i(t)),
              r.setAll(i),
              e.convertToFoundDocument(n.version, r).setHasCommittedMutations();
          })(t, e, n)
        : (function (t, e, n) {
            e.convertToNoDocument(n.version).setHasCommittedMutations();
          })(0, e, n);
  }
  function Si(t, e, n, i) {
    return t instanceof Ii
      ? (function (t, e, n, i) {
          if (!wi(t.precondition, e)) return n;
          const r = t.value.clone(),
            s = Ni(t.fieldTransforms, i, e);
          return (
            r.setAll(s),
            e.convertToFoundDocument(e.version, r).setHasLocalMutations(),
            null
          );
        })(t, e, n, i)
      : t instanceof Ci
        ? (function (t, e, n, i) {
            if (!wi(t.precondition, e)) return n;
            const r = Ni(t.fieldTransforms, i, e),
              s = e.data;
            return (
              s.setAll(_i(t)),
              s.setAll(r),
              e.convertToFoundDocument(e.version, s).setHasLocalMutations(),
              null === n
                ? null
                : n
                    .unionWith(t.fieldMask.fields)
                    .unionWith(t.fieldTransforms.map((t) => t.field))
            );
          })(t, e, n, i)
        : (function (t, e, n) {
            return wi(t.precondition, e)
              ? (e.convertToNoDocument(e.version).setHasLocalMutations(), null)
              : n;
          })(t, e, n);
  }
  function Ai(t, e) {
    return (
      t.type === e.type &&
      !!t.key.isEqual(e.key) &&
      !!t.precondition.isEqual(e.precondition) &&
      !!(function (t, e) {
        return (
          (void 0 === t && void 0 === e) ||
          (!(!t || !e) &&
            pe(t, e, (t, e) =>
              (function (t, e) {
                return (
                  t.field.isEqual(e.field) &&
                  (function (t, e) {
                    return (t instanceof ci && e instanceof ci) ||
                      (t instanceof di && e instanceof di)
                      ? pe(t.elements, e.elements, Je)
                      : t instanceof pi && e instanceof pi
                        ? Je(t.Pe, e.Pe)
                        : t instanceof ui && e instanceof ui;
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
  class Ii extends Ei {
    constructor(t, e, n, i = []) {
      super(),
        (this.key = t),
        (this.value = e),
        (this.precondition = n),
        (this.fieldTransforms = i),
        (this.type = 0);
    }
    getFieldMask() {
      return null;
    }
  }
  class Ci extends Ei {
    constructor(t, e, n, i, r = []) {
      super(),
        (this.key = t),
        (this.data = e),
        (this.fieldMask = n),
        (this.precondition = i),
        (this.fieldTransforms = r),
        (this.type = 1);
    }
    getFieldMask() {
      return this.fieldMask;
    }
  }
  function _i(t) {
    const e = new Map();
    return (
      t.fieldMask.fields.forEach((n) => {
        if (!n.isEmpty()) {
          const i = t.data.field(n);
          e.set(n, i);
        }
      }),
      e
    );
  }
  function Di(t, e, n) {
    const i = new Map();
    ne(t.length === n.length);
    for (let r = 0; r < n.length; r++) {
      const s = t[r],
        o = s.transform,
        a = e.data.field(s.field);
      i.set(s.field, li(o, a, n[r]));
    }
    return i;
  }
  function Ni(t, e, n) {
    const i = new Map();
    for (const r of t) {
      const t = r.transform,
        s = n.data.field(r.field);
      i.set(r.field, hi(t, s, e));
    }
    return i;
  }
  class ki extends Ei {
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
  class Ri {
    constructor(t, e, n, i) {
      (this.batchId = t),
        (this.localWriteTime = e),
        (this.baseMutations = n),
        (this.mutations = i);
    }
    applyToRemoteDocument(t, e) {
      const n = e.mutationResults;
      for (let e = 0; e < this.mutations.length; e++) {
        const i = this.mutations[e];
        i.key.isEqual(t.key) && Ti(i, t, n[e]);
      }
    }
    applyToLocalView(t, e) {
      for (const n of this.baseMutations)
        n.key.isEqual(t.key) && (e = Si(n, t, e, this.localWriteTime));
      for (const n of this.mutations)
        n.key.isEqual(t.key) && (e = Si(n, t, e, this.localWriteTime));
      return e;
    }
    applyToLocalDocumentSet(t, e) {
      const n = ni();
      return (
        this.mutations.forEach((i) => {
          const r = t.get(i.key),
            s = r.overlayedDocument;
          let o = this.applyToLocalView(s, r.mutatedFields);
          o = e.has(i.key) ? null : o;
          const a = bi(s, o);
          null !== a && n.set(i.key, a),
            s.isValidDocument() || s.convertToNoDocument(ye.min());
        }),
        n
      );
    }
    keys() {
      return this.mutations.reduce((t, e) => t.add(e.key), si());
    }
    isEqual(t) {
      return (
        this.batchId === t.batchId &&
        pe(this.mutations, t.mutations, (t, e) => Ai(t, e)) &&
        pe(this.baseMutations, t.baseMutations, (t, e) => Ai(t, e))
      );
    }
  }
  class Oi {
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
      return `Overlay{\n      largestBatchId: ${
        this.largestBatchId
      },\n      mutation: ${this.mutation.toString()}\n    }`;
    }
  }
  var xi, Li;
  ((Li = xi || (xi = {}))[(Li.OK = 0)] = "OK"),
    (Li[(Li.CANCELLED = 1)] = "CANCELLED"),
    (Li[(Li.UNKNOWN = 2)] = "UNKNOWN"),
    (Li[(Li.INVALID_ARGUMENT = 3)] = "INVALID_ARGUMENT"),
    (Li[(Li.DEADLINE_EXCEEDED = 4)] = "DEADLINE_EXCEEDED"),
    (Li[(Li.NOT_FOUND = 5)] = "NOT_FOUND"),
    (Li[(Li.ALREADY_EXISTS = 6)] = "ALREADY_EXISTS"),
    (Li[(Li.PERMISSION_DENIED = 7)] = "PERMISSION_DENIED"),
    (Li[(Li.UNAUTHENTICATED = 16)] = "UNAUTHENTICATED"),
    (Li[(Li.RESOURCE_EXHAUSTED = 8)] = "RESOURCE_EXHAUSTED"),
    (Li[(Li.FAILED_PRECONDITION = 9)] = "FAILED_PRECONDITION"),
    (Li[(Li.ABORTED = 10)] = "ABORTED"),
    (Li[(Li.OUT_OF_RANGE = 11)] = "OUT_OF_RANGE"),
    (Li[(Li.UNIMPLEMENTED = 12)] = "UNIMPLEMENTED"),
    (Li[(Li.INTERNAL = 13)] = "INTERNAL"),
    (Li[(Li.UNAVAILABLE = 14)] = "UNAVAILABLE"),
    (Li[(Li.DATA_LOSS = 15)] = "DATA_LOSS"),
    new xt([4294967295, 4294967295], 0),
    Error;
  class Mi {
    constructor(t, e) {
      (this.databaseId = t), (this.useProto3Json = e);
    }
  }
  function Pi(t) {
    return (
      ne(!!t),
      ye.fromTimestamp(
        (function (t) {
          const e = He(t);
          return new me(e.seconds, e.nanos);
        })(t),
      )
    );
  }
  function Vi(t, e) {
    const n = (function (t) {
      return new we(["projects", t.projectId, "databases", t.database]);
    })(t).child("documents");
    return void 0 === e ? n : n.child(e);
  }
  function Fi(t) {
    const e = (function (t) {
      const e = we.fromString(t);
      return (
        ne(
          (function (t) {
            return (
              t.length >= 4 &&
              "projects" === t.get(0) &&
              "databases" === t.get(2)
            );
          })(e),
        ),
        e
      );
    })(t);
    return 4 === e.length
      ? we.emptyPath()
      : (function (t) {
          return ne(t.length > 4 && "documents" === t.get(4)), t.popFirst(5);
        })(e);
  }
  function Bi(t) {
    let e = Fi(t.parent);
    const n = t.structuredQuery,
      i = n.from ? n.from.length : 0;
    let r = null;
    if (i > 0) {
      ne(1 === i);
      const t = n.from[0];
      t.allDescendants ? (r = t.collectionId) : (e = e.child(t.collectionId));
    }
    let s = [];
    n.where &&
      (s = (function (t) {
        const e = Ui(t);
        return e instanceof bn && Sn(e) ? e.getFilters() : [e];
      })(n.where));
    let o = [];
    n.orderBy &&
      (o = (function (t) {
        return t.map((t) =>
          (function (t) {
            return new yn(
              ji(t.field),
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
        return (e = "object" == typeof t ? t.value : t), ke(e) ? null : e;
      })(n.limit));
    let h = null;
    n.startAt &&
      (h = (function (t) {
        const e = !!t.before,
          n = t.values || [];
        return new gn(n, e);
      })(n.startAt));
    let l = null;
    return (
      n.endAt &&
        (l = (function (t) {
          const e = !t.before,
            n = t.values || [];
          return new gn(n, e);
        })(n.endAt)),
      (function (t, e, n, i, r, s, o, a) {
        return new Bn(t, e, n, i, r, s, o, a);
      })(e, r, o, s, a, "F", h, l)
    );
  }
  function Ui(t) {
    return void 0 !== t.unaryFilter
      ? (function (t) {
          switch (t.unaryFilter.op) {
            case "IS_NAN":
              const e = ji(t.unaryFilter.field);
              return En.create(e, "==", { doubleValue: NaN });
            case "IS_NULL":
              const n = ji(t.unaryFilter.field);
              return En.create(n, "==", { nullValue: "NULL_VALUE" });
            case "IS_NOT_NAN":
              const i = ji(t.unaryFilter.field);
              return En.create(i, "!=", { doubleValue: NaN });
            case "IS_NOT_NULL":
              const r = ji(t.unaryFilter.field);
              return En.create(r, "!=", { nullValue: "NULL_VALUE" });
            default:
              return ee();
          }
        })(t)
      : void 0 !== t.fieldFilter
        ? (function (t) {
            return En.create(
              ji(t.fieldFilter.field),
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
                    return ee();
                }
              })(t.fieldFilter.op),
              t.fieldFilter.value,
            );
          })(t)
        : void 0 !== t.compositeFilter
          ? (function (t) {
              return bn.create(
                t.compositeFilter.filters.map((t) => Ui(t)),
                (function (t) {
                  switch (t) {
                    case "AND":
                      return "and";
                    case "OR":
                      return "or";
                    default:
                      return ee();
                  }
                })(t.compositeFilter.op),
              );
            })(t)
          : ee();
  }
  function ji(t) {
    return be.fromServerFormat(t.fieldPath);
  }
  class $i {
    constructor(t) {
      this.ct = t;
    }
  }
  function Hi(t) {
    const e = Bi({ parent: t.parent, structuredQuery: t.structuredQuery });
    return "LAST" === t.limitType ? Hn(e, e.limit, "L") : e;
  }
  class Ki {
    constructor() {}
    It(t, e) {
      this.Tt(t, e), e.Et();
    }
    Tt(t, e) {
      if ("nullValue" in t) this.dt(e, 5);
      else if ("booleanValue" in t)
        this.dt(e, 10), e.At(t.booleanValue ? 1 : 0);
      else if ("integerValue" in t) this.dt(e, 15), e.At(Ke(t.integerValue));
      else if ("doubleValue" in t) {
        const n = Ke(t.doubleValue);
        isNaN(n) ? this.dt(e, 13) : (this.dt(e, 15), Re(n) ? e.At(0) : e.At(n));
      } else if ("timestampValue" in t) {
        let n = t.timestampValue;
        this.dt(e, 20),
          "string" == typeof n && (n = He(n)),
          e.Rt(`${n.seconds || ""}`),
          e.At(n.nanos || 0);
      } else if ("stringValue" in t) this.Vt(t.stringValue, e), this.ft(e);
      else if ("bytesValue" in t)
        this.dt(e, 30), e.gt(ze(t.bytesValue)), this.ft(e);
      else if ("referenceValue" in t) this.yt(t.referenceValue, e);
      else if ("geoPointValue" in t) {
        const n = t.geoPointValue;
        this.dt(e, 45), e.At(n.latitude || 0), e.At(n.longitude || 0);
      } else
        "mapValue" in t
          ? cn(t)
            ? this.dt(e, Number.MAX_SAFE_INTEGER)
            : ln(t)
              ? this.wt(t.mapValue, e)
              : (this.St(t.mapValue, e), this.ft(e))
          : "arrayValue" in t
            ? (this.bt(t.arrayValue, e), this.ft(e))
            : ee();
    }
    Vt(t, e) {
      this.dt(e, 25), this.Dt(t, e);
    }
    Dt(t, e) {
      e.Rt(t);
    }
    St(t, e) {
      const n = t.fields || {};
      this.dt(e, 55);
      for (const t of Object.keys(n)) this.Vt(t, e), this.Tt(n[t], e);
    }
    wt(t, e) {
      var n, i;
      const r = t.fields || {};
      this.dt(e, 53);
      const s = "value",
        o =
          (null ===
            (i =
              null === (n = r[s].arrayValue) || void 0 === n
                ? void 0
                : n.values) || void 0 === i
            ? void 0
            : i.length) || 0;
      this.dt(e, 15), e.At(Ke(o)), this.Vt(s, e), this.Tt(r[s], e);
    }
    bt(t, e) {
      const n = t.values || [];
      this.dt(e, 50);
      for (const t of n) this.Tt(t, e);
    }
    yt(t, e) {
      this.dt(e, 37),
        Te.fromName(t).path.forEach((t) => {
          this.dt(e, 60), this.Dt(t, e);
        });
    }
    dt(t, e) {
      t.At(e);
    }
    ft(t) {
      t.At(2);
    }
  }
  Ki.vt = new Ki();
  class zi {
    constructor() {
      this.un = new qi();
    }
    addToCollectionParentIndex(t, e) {
      return this.un.add(e), _e.resolve();
    }
    getCollectionParents(t, e) {
      return _e.resolve(this.un.getEntries(e));
    }
    addFieldIndex(t, e) {
      return _e.resolve();
    }
    deleteFieldIndex(t, e) {
      return _e.resolve();
    }
    deleteAllFieldIndexes(t) {
      return _e.resolve();
    }
    createTargetIndexes(t, e) {
      return _e.resolve();
    }
    getDocumentsMatchingTarget(t, e) {
      return _e.resolve(null);
    }
    getIndexType(t, e) {
      return _e.resolve(0);
    }
    getFieldIndexes(t, e) {
      return _e.resolve([]);
    }
    getNextCollectionGroupToUpdate(t) {
      return _e.resolve(null);
    }
    getMinOffset(t, e) {
      return _e.resolve(Ae.min());
    }
    getMinOffsetFromCollectionGroup(t, e) {
      return _e.resolve(Ae.min());
    }
    updateCollectionGroup(t, e, n) {
      return _e.resolve();
    }
    updateIndexEntries(t, e) {
      return _e.resolve();
    }
  }
  class qi {
    constructor() {
      this.index = {};
    }
    add(t) {
      const e = t.lastSegment(),
        n = t.popLast(),
        i = this.index[e] || new Ve(we.comparator),
        r = !i.has(n);
      return (this.index[e] = i.add(n)), r;
    }
    has(t) {
      const e = t.lastSegment(),
        n = t.popLast(),
        i = this.index[e];
      return i && i.has(n);
    }
    getEntries(t) {
      return (this.index[t] || new Ve(we.comparator)).toArray();
    }
  }
  new Uint8Array(0);
  class Gi {
    constructor(t, e, n) {
      (this.cacheSizeCollectionThreshold = t),
        (this.percentileToCollect = e),
        (this.maximumSequenceNumbersToCollect = n);
    }
    static withCacheSize(t) {
      return new Gi(
        t,
        Gi.DEFAULT_COLLECTION_PERCENTILE,
        Gi.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT,
      );
    }
  }
  (Gi.DEFAULT_COLLECTION_PERCENTILE = 10),
    (Gi.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT = 1e3),
    (Gi.DEFAULT = new Gi(
      41943040,
      Gi.DEFAULT_COLLECTION_PERCENTILE,
      Gi.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT,
    )),
    (Gi.DISABLED = new Gi(-1, 0, 0));
  class Qi {
    constructor(t) {
      this.Ln = t;
    }
    next() {
      return (this.Ln += 2), this.Ln;
    }
    static Bn() {
      return new Qi(0);
    }
    static kn() {
      return new Qi(-1);
    }
  }
  class Xi {
    constructor() {
      (this.changes = new Xn(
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
        this.changes.set(t, dn.newInvalidDocument(t).setReadTime(e));
    }
    getEntry(t, e) {
      this.assertNotApplied();
      const n = this.changes.get(e);
      return void 0 !== n ? _e.resolve(n) : this.getFromCache(t, e);
    }
    getEntries(t, e) {
      return this.getAllFromCache(t, e);
    }
    apply(t) {
      return (
        this.assertNotApplied(),
        (this.changesApplied = !0),
        this.applyChanges(t)
      );
    }
    assertNotApplied() {}
  }
  class Wi {
    constructor(t, e) {
      (this.overlayedDocument = t), (this.mutatedFields = e);
    }
  }
  class Yi {
    constructor(t, e, n, i) {
      (this.remoteDocumentCache = t),
        (this.mutationQueue = e),
        (this.documentOverlayCache = n),
        (this.indexManager = i);
    }
    getDocument(t, e) {
      let n = null;
      return this.documentOverlayCache
        .getOverlay(t, e)
        .next((i) => ((n = i), this.remoteDocumentCache.getEntry(t, e)))
        .next(
          (t) => (null !== n && Si(n.mutation, t, Be.empty(), me.now()), t),
        );
    }
    getDocuments(t, e) {
      return this.remoteDocumentCache
        .getEntries(t, e)
        .next((e) => this.getLocalViewOfDocuments(t, e, si()).next(() => e));
    }
    getLocalViewOfDocuments(t, e, n = si()) {
      const i = ei();
      return this.populateOverlays(t, i, e).next(() =>
        this.computeViews(t, e, i, n).next((t) => {
          let e = Zn();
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
      const n = ei();
      return this.populateOverlays(t, n, e).next(() =>
        this.computeViews(t, e, n, si()),
      );
    }
    populateOverlays(t, e, n) {
      const i = [];
      return (
        n.forEach((t) => {
          e.has(t) || i.push(t);
        }),
        this.documentOverlayCache.getOverlays(t, i).next((t) => {
          t.forEach((t, n) => {
            e.set(t, n);
          });
        })
      );
    }
    computeViews(t, e, n, i) {
      let r = Yn();
      const s = ii(),
        o = ii();
      return (
        e.forEach((t, e) => {
          const o = n.get(e.key);
          i.has(e.key) && (void 0 === o || o.mutation instanceof Ci)
            ? (r = r.insert(e.key, e))
            : void 0 !== o
              ? (s.set(e.key, o.mutation.getFieldMask()),
                Si(o.mutation, e, o.mutation.getFieldMask(), me.now()))
              : s.set(e.key, Be.empty());
        }),
        this.recalculateAndSaveOverlays(t, r).next(
          (t) => (
            t.forEach((t, e) => s.set(t, e)),
            e.forEach((t, e) => {
              var n;
              return o.set(
                t,
                new Wi(e, null !== (n = s.get(t)) && void 0 !== n ? n : null),
              );
            }),
            o
          ),
        )
      );
    }
    recalculateAndSaveOverlays(t, e) {
      const n = ii();
      let i = new Le((t, e) => t - e),
        r = si();
      return this.mutationQueue
        .getAllMutationBatchesAffectingDocumentKeys(t, e)
        .next((t) => {
          for (const r of t)
            r.keys().forEach((t) => {
              const s = e.get(t);
              if (null === s) return;
              let o = n.get(t) || Be.empty();
              (o = r.applyToLocalView(s, o)), n.set(t, o);
              const a = (i.get(r.batchId) || si()).add(t);
              i = i.insert(r.batchId, a);
            });
        })
        .next(() => {
          const s = [],
            o = i.getReverseIterator();
          for (; o.hasNext(); ) {
            const i = o.getNext(),
              a = i.key,
              h = i.value,
              l = ni();
            h.forEach((t) => {
              if (!r.has(t)) {
                const i = bi(e.get(t), n.get(t));
                null !== i && l.set(t, i), (r = r.add(t));
              }
            }),
              s.push(this.documentOverlayCache.saveOverlays(t, a, l));
          }
          return _e.waitFor(s);
        })
        .next(() => n);
    }
    recalculateAndSaveOverlaysForDocumentKeys(t, e) {
      return this.remoteDocumentCache
        .getEntries(t, e)
        .next((e) => this.recalculateAndSaveOverlays(t, e));
    }
    getDocumentsMatchingQuery(t, e, n, i) {
      return (function (t) {
        return (
          Te.isDocumentKey(t.path) &&
          null === t.collectionGroup &&
          0 === t.filters.length
        );
      })(e)
        ? this.getDocumentsMatchingDocumentQuery(t, e.path)
        : (function (t) {
              return null !== t.collectionGroup;
            })(e)
          ? this.getDocumentsMatchingCollectionGroupQuery(t, e, n, i)
          : this.getDocumentsMatchingCollectionQuery(t, e, n, i);
    }
    getNextDocuments(t, e, n, i) {
      return this.remoteDocumentCache
        .getAllFromCollectionGroup(t, e, n, i)
        .next((r) => {
          const s =
            i - r.size > 0
              ? this.documentOverlayCache.getOverlaysForCollectionGroup(
                  t,
                  e,
                  n.largestBatchId,
                  i - r.size,
                )
              : _e.resolve(ei());
          let o = -1,
            a = r;
          return s.next((e) =>
            _e
              .forEach(
                e,
                (e, n) => (
                  o < n.largestBatchId && (o = n.largestBatchId),
                  r.get(e)
                    ? _e.resolve()
                    : this.remoteDocumentCache.getEntry(t, e).next((t) => {
                        a = a.insert(e, t);
                      })
                ),
              )
              .next(() => this.populateOverlays(t, e, r))
              .next(() => this.computeViews(t, a, e, si()))
              .next((t) => ({ batchId: o, changes: ti(t) })),
          );
        });
    }
    getDocumentsMatchingDocumentQuery(t, e) {
      return this.getDocument(t, new Te(e)).next((t) => {
        let e = Zn();
        return t.isFoundDocument() && (e = e.insert(t.key, t)), e;
      });
    }
    getDocumentsMatchingCollectionGroupQuery(t, e, n, i) {
      const r = e.collectionGroup;
      let s = Zn();
      return this.indexManager.getCollectionParents(t, r).next((o) =>
        _e
          .forEach(o, (o) => {
            const a = (function (t, e) {
              return new Bn(
                e,
                null,
                t.explicitOrderBy.slice(),
                t.filters.slice(),
                t.limit,
                t.limitType,
                t.startAt,
                t.endAt,
              );
            })(e, o.child(r));
            return this.getDocumentsMatchingCollectionQuery(t, a, n, i).next(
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
    getDocumentsMatchingCollectionQuery(t, e, n, i) {
      let r;
      return this.documentOverlayCache
        .getOverlaysForCollection(t, e.path, n.largestBatchId)
        .next(
          (s) => (
            (r = s),
            this.remoteDocumentCache.getDocumentsMatchingQuery(t, e, n, r, i)
          ),
        )
        .next((t) => {
          r.forEach((e, n) => {
            const i = n.getKey();
            null === t.get(i) && (t = t.insert(i, dn.newInvalidDocument(i)));
          });
          let n = Zn();
          return (
            t.forEach((t, i) => {
              const s = r.get(t);
              void 0 !== s && Si(s.mutation, i, Be.empty(), me.now()),
                Gn(e, i) && (n = n.insert(t, i));
            }),
            n
          );
        });
    }
  }
  class Ji {
    constructor(t) {
      (this.serializer = t), (this.hr = new Map()), (this.Pr = new Map());
    }
    getBundleMetadata(t, e) {
      return _e.resolve(this.hr.get(e));
    }
    saveBundleMetadata(t, e) {
      return (
        this.hr.set(
          e.id,
          (function (t) {
            return {
              id: t.id,
              version: t.version,
              createTime: Pi(t.createTime),
            };
          })(e),
        ),
        _e.resolve()
      );
    }
    getNamedQuery(t, e) {
      return _e.resolve(this.Pr.get(e));
    }
    saveNamedQuery(t, e) {
      return (
        this.Pr.set(
          e.name,
          (function (t) {
            return {
              name: t.name,
              query: Hi(t.bundledQuery),
              readTime: Pi(t.readTime),
            };
          })(e),
        ),
        _e.resolve()
      );
    }
  }
  class Zi {
    constructor() {
      (this.overlays = new Le(Te.comparator)), (this.Ir = new Map());
    }
    getOverlay(t, e) {
      return _e.resolve(this.overlays.get(e));
    }
    getOverlays(t, e) {
      const n = ei();
      return _e
        .forEach(e, (e) =>
          this.getOverlay(t, e).next((t) => {
            null !== t && n.set(e, t);
          }),
        )
        .next(() => n);
    }
    saveOverlays(t, e, n) {
      return (
        n.forEach((n, i) => {
          this.ht(t, e, i);
        }),
        _e.resolve()
      );
    }
    removeOverlaysForBatchId(t, e, n) {
      const i = this.Ir.get(n);
      return (
        void 0 !== i &&
          (i.forEach((t) => (this.overlays = this.overlays.remove(t))),
          this.Ir.delete(n)),
        _e.resolve()
      );
    }
    getOverlaysForCollection(t, e, n) {
      const i = ei(),
        r = e.length + 1,
        s = new Te(e.child("")),
        o = this.overlays.getIteratorFrom(s);
      for (; o.hasNext(); ) {
        const t = o.getNext().value,
          s = t.getKey();
        if (!e.isPrefixOf(s.path)) break;
        s.path.length === r && t.largestBatchId > n && i.set(t.getKey(), t);
      }
      return _e.resolve(i);
    }
    getOverlaysForCollectionGroup(t, e, n, i) {
      let r = new Le((t, e) => t - e);
      const s = this.overlays.getIterator();
      for (; s.hasNext(); ) {
        const t = s.getNext().value;
        if (t.getKey().getCollectionGroup() === e && t.largestBatchId > n) {
          let e = r.get(t.largestBatchId);
          null === e && ((e = ei()), (r = r.insert(t.largestBatchId, e))),
            e.set(t.getKey(), t);
        }
      }
      const o = ei(),
        a = r.getIterator();
      for (
        ;
        a.hasNext() &&
        (a.getNext().value.forEach((t, e) => o.set(t, e)), !(o.size() >= i));

      );
      return _e.resolve(o);
    }
    ht(t, e, n) {
      const i = this.overlays.get(n.key);
      if (null !== i) {
        const t = this.Ir.get(i.largestBatchId).delete(n.key);
        this.Ir.set(i.largestBatchId, t);
      }
      this.overlays = this.overlays.insert(n.key, new Oi(e, n));
      let r = this.Ir.get(e);
      void 0 === r && ((r = si()), this.Ir.set(e, r)),
        this.Ir.set(e, r.add(n.key));
    }
  }
  class tr {
    constructor() {
      this.sessionToken = je.EMPTY_BYTE_STRING;
    }
    getSessionToken(t) {
      return _e.resolve(this.sessionToken);
    }
    setSessionToken(t, e) {
      return (this.sessionToken = e), _e.resolve();
    }
  }
  class er {
    constructor() {
      (this.Tr = new Ve(nr.Er)), (this.dr = new Ve(nr.Ar));
    }
    isEmpty() {
      return this.Tr.isEmpty();
    }
    addReference(t, e) {
      const n = new nr(t, e);
      (this.Tr = this.Tr.add(n)), (this.dr = this.dr.add(n));
    }
    Rr(t, e) {
      t.forEach((t) => this.addReference(t, e));
    }
    removeReference(t, e) {
      this.Vr(new nr(t, e));
    }
    mr(t, e) {
      t.forEach((t) => this.removeReference(t, e));
    }
    gr(t) {
      const e = new Te(new we([])),
        n = new nr(e, t),
        i = new nr(e, t + 1),
        r = [];
      return (
        this.dr.forEachInRange([n, i], (t) => {
          this.Vr(t), r.push(t.key);
        }),
        r
      );
    }
    pr() {
      this.Tr.forEach((t) => this.Vr(t));
    }
    Vr(t) {
      (this.Tr = this.Tr.delete(t)), (this.dr = this.dr.delete(t));
    }
    yr(t) {
      const e = new Te(new we([])),
        n = new nr(e, t),
        i = new nr(e, t + 1);
      let r = si();
      return (
        this.dr.forEachInRange([n, i], (t) => {
          r = r.add(t.key);
        }),
        r
      );
    }
    containsKey(t) {
      const e = new nr(t, 0),
        n = this.Tr.firstAfterOrEqual(e);
      return null !== n && t.isEqual(n.key);
    }
  }
  class nr {
    constructor(t, e) {
      (this.key = t), (this.wr = e);
    }
    static Er(t, e) {
      return Te.comparator(t.key, e.key) || ge(t.wr, e.wr);
    }
    static Ar(t, e) {
      return ge(t.wr, e.wr) || Te.comparator(t.key, e.key);
    }
  }
  class ir {
    constructor(t, e) {
      (this.indexManager = t),
        (this.referenceDelegate = e),
        (this.mutationQueue = []),
        (this.Sr = 1),
        (this.br = new Ve(nr.Er));
    }
    checkEmpty(t) {
      return _e.resolve(0 === this.mutationQueue.length);
    }
    addMutationBatch(t, e, n, i) {
      const r = this.Sr;
      this.Sr++,
        this.mutationQueue.length > 0 &&
          this.mutationQueue[this.mutationQueue.length - 1];
      const s = new Ri(r, e, n, i);
      this.mutationQueue.push(s);
      for (const e of i)
        (this.br = this.br.add(new nr(e.key, r))),
          this.indexManager.addToCollectionParentIndex(t, e.key.path.popLast());
      return _e.resolve(s);
    }
    lookupMutationBatch(t, e) {
      return _e.resolve(this.Dr(e));
    }
    getNextMutationBatchAfterBatchId(t, e) {
      const n = e + 1,
        i = this.vr(n),
        r = i < 0 ? 0 : i;
      return _e.resolve(
        this.mutationQueue.length > r ? this.mutationQueue[r] : null,
      );
    }
    getHighestUnacknowledgedBatchId() {
      return _e.resolve(0 === this.mutationQueue.length ? -1 : this.Sr - 1);
    }
    getAllMutationBatches(t) {
      return _e.resolve(this.mutationQueue.slice());
    }
    getAllMutationBatchesAffectingDocumentKey(t, e) {
      const n = new nr(e, 0),
        i = new nr(e, Number.POSITIVE_INFINITY),
        r = [];
      return (
        this.br.forEachInRange([n, i], (t) => {
          const e = this.Dr(t.wr);
          r.push(e);
        }),
        _e.resolve(r)
      );
    }
    getAllMutationBatchesAffectingDocumentKeys(t, e) {
      let n = new Ve(ge);
      return (
        e.forEach((t) => {
          const e = new nr(t, 0),
            i = new nr(t, Number.POSITIVE_INFINITY);
          this.br.forEachInRange([e, i], (t) => {
            n = n.add(t.wr);
          });
        }),
        _e.resolve(this.Cr(n))
      );
    }
    getAllMutationBatchesAffectingQuery(t, e) {
      const n = e.path,
        i = n.length + 1;
      let r = n;
      Te.isDocumentKey(r) || (r = r.child(""));
      const s = new nr(new Te(r), 0);
      let o = new Ve(ge);
      return (
        this.br.forEachWhile((t) => {
          const e = t.key.path;
          return !!n.isPrefixOf(e) && (e.length === i && (o = o.add(t.wr)), !0);
        }, s),
        _e.resolve(this.Cr(o))
      );
    }
    Cr(t) {
      const e = [];
      return (
        t.forEach((t) => {
          const n = this.Dr(t);
          null !== n && e.push(n);
        }),
        e
      );
    }
    removeMutationBatch(t, e) {
      ne(0 === this.Fr(e.batchId, "removed")), this.mutationQueue.shift();
      let n = this.br;
      return _e
        .forEach(e.mutations, (i) => {
          const r = new nr(i.key, e.batchId);
          return (
            (n = n.delete(r)),
            this.referenceDelegate.markPotentiallyOrphaned(t, i.key)
          );
        })
        .next(() => {
          this.br = n;
        });
    }
    On(t) {}
    containsKey(t, e) {
      const n = new nr(e, 0),
        i = this.br.firstAfterOrEqual(n);
      return _e.resolve(e.isEqual(i && i.key));
    }
    performConsistencyCheck(t) {
      return this.mutationQueue.length, _e.resolve();
    }
    Fr(t, e) {
      return this.vr(t);
    }
    vr(t) {
      return 0 === this.mutationQueue.length
        ? 0
        : t - this.mutationQueue[0].batchId;
    }
    Dr(t) {
      const e = this.vr(t);
      return e < 0 || e >= this.mutationQueue.length
        ? null
        : this.mutationQueue[e];
    }
  }
  class rr {
    constructor(t) {
      (this.Mr = t), (this.docs = new Le(Te.comparator)), (this.size = 0);
    }
    setIndexManager(t) {
      this.indexManager = t;
    }
    addEntry(t, e) {
      const n = e.key,
        i = this.docs.get(n),
        r = i ? i.size : 0,
        s = this.Mr(e);
      return (
        (this.docs = this.docs.insert(n, {
          document: e.mutableCopy(),
          size: s,
        })),
        (this.size += s - r),
        this.indexManager.addToCollectionParentIndex(t, n.path.popLast())
      );
    }
    removeEntry(t) {
      const e = this.docs.get(t);
      e && ((this.docs = this.docs.remove(t)), (this.size -= e.size));
    }
    getEntry(t, e) {
      const n = this.docs.get(e);
      return _e.resolve(
        n ? n.document.mutableCopy() : dn.newInvalidDocument(e),
      );
    }
    getEntries(t, e) {
      let n = Yn();
      return (
        e.forEach((t) => {
          const e = this.docs.get(t);
          n = n.insert(
            t,
            e ? e.document.mutableCopy() : dn.newInvalidDocument(t),
          );
        }),
        _e.resolve(n)
      );
    }
    getDocumentsMatchingQuery(t, e, n, i) {
      let r = Yn();
      const s = e.path,
        o = new Te(s.child("")),
        a = this.docs.getIteratorFrom(o);
      for (; a.hasNext(); ) {
        const {
          key: t,
          value: { document: o },
        } = a.getNext();
        if (!s.isPrefixOf(t.path)) break;
        t.path.length > s.length + 1 ||
          Ie(Se(o), n) <= 0 ||
          ((i.has(o.key) || Gn(e, o)) &&
            (r = r.insert(o.key, o.mutableCopy())));
      }
      return _e.resolve(r);
    }
    getAllFromCollectionGroup(t, e, n, i) {
      ee();
    }
    Or(t, e) {
      return _e.forEach(this.docs, (t) => e(t));
    }
    newChangeBuffer(t) {
      return new sr(this);
    }
    getSize(t) {
      return _e.resolve(this.size);
    }
  }
  class sr extends Xi {
    constructor(t) {
      super(), (this.cr = t);
    }
    applyChanges(t) {
      const e = [];
      return (
        this.changes.forEach((n, i) => {
          i.isValidDocument()
            ? e.push(this.cr.addEntry(t, i))
            : this.cr.removeEntry(n);
        }),
        _e.waitFor(e)
      );
    }
    getFromCache(t, e) {
      return this.cr.getEntry(t, e);
    }
    getAllFromCache(t, e) {
      return this.cr.getEntries(t, e);
    }
  }
  class or {
    constructor(t) {
      (this.persistence = t),
        (this.Nr = new Xn((t) => Vn(t), Fn)),
        (this.lastRemoteSnapshotVersion = ye.min()),
        (this.highestTargetId = 0),
        (this.Lr = 0),
        (this.Br = new er()),
        (this.targetCount = 0),
        (this.kr = Qi.Bn());
    }
    forEachTarget(t, e) {
      return this.Nr.forEach((t, n) => e(n)), _e.resolve();
    }
    getLastRemoteSnapshotVersion(t) {
      return _e.resolve(this.lastRemoteSnapshotVersion);
    }
    getHighestSequenceNumber(t) {
      return _e.resolve(this.Lr);
    }
    allocateTargetId(t) {
      return (
        (this.highestTargetId = this.kr.next()),
        _e.resolve(this.highestTargetId)
      );
    }
    setTargetsMetadata(t, e, n) {
      return (
        n && (this.lastRemoteSnapshotVersion = n),
        e > this.Lr && (this.Lr = e),
        _e.resolve()
      );
    }
    Kn(t) {
      this.Nr.set(t.target, t);
      const e = t.targetId;
      e > this.highestTargetId &&
        ((this.kr = new Qi(e)), (this.highestTargetId = e)),
        t.sequenceNumber > this.Lr && (this.Lr = t.sequenceNumber);
    }
    addTargetData(t, e) {
      return this.Kn(e), (this.targetCount += 1), _e.resolve();
    }
    updateTargetData(t, e) {
      return this.Kn(e), _e.resolve();
    }
    removeTargetData(t, e) {
      return (
        this.Nr.delete(e.target),
        this.Br.gr(e.targetId),
        (this.targetCount -= 1),
        _e.resolve()
      );
    }
    removeTargets(t, e, n) {
      let i = 0;
      const r = [];
      return (
        this.Nr.forEach((s, o) => {
          o.sequenceNumber <= e &&
            null === n.get(o.targetId) &&
            (this.Nr.delete(s),
            r.push(this.removeMatchingKeysForTargetId(t, o.targetId)),
            i++);
        }),
        _e.waitFor(r).next(() => i)
      );
    }
    getTargetCount(t) {
      return _e.resolve(this.targetCount);
    }
    getTargetData(t, e) {
      const n = this.Nr.get(e) || null;
      return _e.resolve(n);
    }
    addMatchingKeys(t, e, n) {
      return this.Br.Rr(e, n), _e.resolve();
    }
    removeMatchingKeys(t, e, n) {
      this.Br.mr(e, n);
      const i = this.persistence.referenceDelegate,
        r = [];
      return (
        i &&
          e.forEach((e) => {
            r.push(i.markPotentiallyOrphaned(t, e));
          }),
        _e.waitFor(r)
      );
    }
    removeMatchingKeysForTargetId(t, e) {
      return this.Br.gr(e), _e.resolve();
    }
    getMatchingKeysForTargetId(t, e) {
      const n = this.Br.yr(e);
      return _e.resolve(n);
    }
    containsKey(t, e) {
      return _e.resolve(this.Br.containsKey(e));
    }
  }
  class ar {
    constructor(t, e) {
      (this.qr = {}),
        (this.overlays = {}),
        (this.Qr = new Ne(0)),
        (this.Kr = !1),
        (this.Kr = !0),
        (this.$r = new tr()),
        (this.referenceDelegate = t(this)),
        (this.Ur = new or(this)),
        (this.indexManager = new zi()),
        (this.remoteDocumentCache = (function (t) {
          return new rr(t);
        })((t) => this.referenceDelegate.Wr(t))),
        (this.serializer = new $i(e)),
        (this.Gr = new Ji(this.serializer));
    }
    start() {
      return Promise.resolve();
    }
    shutdown() {
      return (this.Kr = !1), Promise.resolve();
    }
    get started() {
      return this.Kr;
    }
    setDatabaseDeletedListener() {}
    setNetworkEnabled() {}
    getIndexManager(t) {
      return this.indexManager;
    }
    getDocumentOverlayCache(t) {
      let e = this.overlays[t.toKey()];
      return e || ((e = new Zi()), (this.overlays[t.toKey()] = e)), e;
    }
    getMutationQueue(t, e) {
      let n = this.qr[t.toKey()];
      return (
        n ||
          ((n = new ir(e, this.referenceDelegate)), (this.qr[t.toKey()] = n)),
        n
      );
    }
    getGlobalsCache() {
      return this.$r;
    }
    getTargetCache() {
      return this.Ur;
    }
    getRemoteDocumentCache() {
      return this.remoteDocumentCache;
    }
    getBundleCache() {
      return this.Gr;
    }
    runTransaction(t, e, n) {
      Yt("MemoryPersistence", "Starting transaction:", t);
      const i = new hr(this.Qr.next());
      return (
        this.referenceDelegate.zr(),
        n(i)
          .next((t) => this.referenceDelegate.jr(i).next(() => t))
          .toPromise()
          .then((t) => (i.raiseOnCommittedEvent(), t))
      );
    }
    Hr(t, e) {
      return _e.or(
        Object.values(this.qr).map((n) => () => n.containsKey(t, e)),
      );
    }
  }
  class hr extends Ce {
    constructor(t) {
      super(), (this.currentSequenceNumber = t);
    }
  }
  class lr {
    constructor(t) {
      (this.persistence = t), (this.Jr = new er()), (this.Yr = null);
    }
    static Zr(t) {
      return new lr(t);
    }
    get Xr() {
      if (this.Yr) return this.Yr;
      throw ee();
    }
    addReference(t, e, n) {
      return (
        this.Jr.addReference(n, e), this.Xr.delete(n.toString()), _e.resolve()
      );
    }
    removeReference(t, e, n) {
      return (
        this.Jr.removeReference(n, e), this.Xr.add(n.toString()), _e.resolve()
      );
    }
    markPotentiallyOrphaned(t, e) {
      return this.Xr.add(e.toString()), _e.resolve();
    }
    removeTarget(t, e) {
      this.Jr.gr(e.targetId).forEach((t) => this.Xr.add(t.toString()));
      const n = this.persistence.getTargetCache();
      return n
        .getMatchingKeysForTargetId(t, e.targetId)
        .next((t) => {
          t.forEach((t) => this.Xr.add(t.toString()));
        })
        .next(() => n.removeTargetData(t, e));
    }
    zr() {
      this.Yr = new Set();
    }
    jr(t) {
      const e = this.persistence.getRemoteDocumentCache().newChangeBuffer();
      return _e
        .forEach(this.Xr, (n) => {
          const i = Te.fromPath(n);
          return this.ei(t, i).next((t) => {
            t || e.removeEntry(i, ye.min());
          });
        })
        .next(() => ((this.Yr = null), e.apply(t)));
    }
    updateLimboDocument(t, e) {
      return this.ei(t, e).next((t) => {
        t ? this.Xr.delete(e.toString()) : this.Xr.add(e.toString());
      });
    }
    Wr(t) {
      return 0;
    }
    ei(t, e) {
      return _e.or([
        () => _e.resolve(this.Jr.containsKey(e)),
        () => this.persistence.getTargetCache().containsKey(t, e),
        () => this.persistence.Hr(t, e),
      ]);
    }
  }
  class ur {
    constructor(t, e, n, i) {
      (this.targetId = t), (this.fromCache = e), (this.$i = n), (this.Ui = i);
    }
    static Wi(t, e) {
      let n = si(),
        i = si();
      for (const t of e.docChanges)
        switch (t.type) {
          case 0:
            n = n.add(t.doc.key);
            break;
          case 1:
            i = i.add(t.doc.key);
        }
      return new ur(t, e.fromCache, n, i);
    }
  }
  class cr {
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
  class fr {
    constructor() {
      (this.Gi = !1),
        (this.zi = !1),
        (this.ji = 100),
        (this.Hi =
          !(function () {
            var e;
            const n =
              null === (e = s()) || void 0 === e ? void 0 : e.forceEnvironment;
            if ("node" === n) return !0;
            if ("browser" === n) return !1;
            try {
              return (
                "[object process]" ===
                Object.prototype.toString.call(t.g.process)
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
      (this.Ji = t), (this.indexManager = e), (this.Gi = !0);
    }
    getDocumentsMatchingQuery(t, e, n, i) {
      const r = { result: null };
      return this.Yi(t, e)
        .next((t) => {
          r.result = t;
        })
        .next(() => {
          if (!r.result)
            return this.Zi(t, e, i, n).next((t) => {
              r.result = t;
            });
        })
        .next(() => {
          if (r.result) return;
          const n = new cr();
          return this.Xi(t, e, n).next((i) => {
            if (((r.result = i), this.zi)) return this.es(t, e, n, i.size);
          });
        })
        .next(() => r.result);
    }
    es(t, e, n, i) {
      return n.documentReadCount < this.ji
        ? (Wt() <= y.DEBUG &&
            Yt(
              "QueryEngine",
              "SDK will not create cache indexes for query:",
              qn(e),
              "since it only creates cache indexes for collection contains",
              "more than or equal to",
              this.ji,
              "documents",
            ),
          _e.resolve())
        : (Wt() <= y.DEBUG &&
            Yt(
              "QueryEngine",
              "Query:",
              qn(e),
              "scans",
              n.documentReadCount,
              "local documents and returns",
              i,
              "documents as results.",
            ),
          n.documentReadCount > this.Hi * i
            ? (Wt() <= y.DEBUG &&
                Yt(
                  "QueryEngine",
                  "The SDK decides to create cache indexes for query:",
                  qn(e),
                  "as using cache indexes may help improve performance.",
                ),
              this.indexManager.createTargetIndexes(t, $n(e)))
            : _e.resolve());
    }
    Yi(t, e) {
      if (Un(e)) return _e.resolve(null);
      let n = $n(e);
      return this.indexManager.getIndexType(t, n).next((i) =>
        0 === i
          ? null
          : (null !== e.limit &&
              1 === i &&
              ((e = Hn(e, null, "F")), (n = $n(e))),
            this.indexManager.getDocumentsMatchingTarget(t, n).next((i) => {
              const r = si(...i);
              return this.Ji.getDocuments(t, r).next((i) =>
                this.indexManager.getMinOffset(t, n).next((n) => {
                  const s = this.ts(e, i);
                  return this.ns(e, s, r, n.readTime)
                    ? this.Yi(t, Hn(e, null, "F"))
                    : this.rs(t, s, e, n);
                }),
              );
            })),
      );
    }
    Zi(t, e, n, i) {
      return Un(e) || i.isEqual(ye.min())
        ? _e.resolve(null)
        : this.Ji.getDocuments(t, n).next((r) => {
            const s = this.ts(e, r);
            return this.ns(e, s, n, i)
              ? _e.resolve(null)
              : (Wt() <= y.DEBUG &&
                  Yt(
                    "QueryEngine",
                    "Re-using previous result from %s to execute query: %s",
                    i.toString(),
                    qn(e),
                  ),
                this.rs(
                  t,
                  s,
                  e,
                  (function (t, e) {
                    const n = t.toTimestamp().seconds,
                      i = t.toTimestamp().nanoseconds + 1,
                      r = ye.fromTimestamp(
                        1e9 === i ? new me(n + 1, 0) : new me(n, i),
                      );
                    return new Ae(r, Te.empty(), e);
                  })(i, -1),
                ).next((t) => t));
          });
    }
    ts(t, e) {
      let n = new Ve(
        (function (t) {
          return (e, n) => {
            let i = !1;
            for (const r of jn(t)) {
              const t = Qn(r, e, n);
              if (0 !== t) return t;
              i = i || r.field.isKeyField();
            }
            return 0;
          };
        })(t),
      );
      return (
        e.forEach((e, i) => {
          Gn(t, i) && (n = n.add(i));
        }),
        n
      );
    }
    ns(t, e, n, i) {
      if (null === t.limit) return !1;
      if (n.size !== e.size) return !0;
      const r = "F" === t.limitType ? e.last() : e.first();
      return !!r && (r.hasPendingWrites || r.version.compareTo(i) > 0);
    }
    Xi(t, e, n) {
      return (
        Wt() <= y.DEBUG &&
          Yt(
            "QueryEngine",
            "Using full collection scan to execute query:",
            qn(e),
          ),
        this.Ji.getDocumentsMatchingQuery(t, e, Ae.min(), n)
      );
    }
    rs(t, e, n, i) {
      return this.Ji.getDocumentsMatchingQuery(t, n, i).next(
        (t) => (
          e.forEach((e) => {
            t = t.insert(e.key, e);
          }),
          t
        ),
      );
    }
  }
  class dr {
    constructor(t, e, n, i) {
      (this.persistence = t),
        (this.ss = e),
        (this.serializer = i),
        (this.os = new Le(ge)),
        (this._s = new Xn((t) => Vn(t), Fn)),
        (this.us = new Map()),
        (this.cs = t.getRemoteDocumentCache()),
        (this.Ur = t.getTargetCache()),
        (this.Gr = t.getBundleCache()),
        this.ls(n);
    }
    ls(t) {
      (this.documentOverlayCache = this.persistence.getDocumentOverlayCache(t)),
        (this.indexManager = this.persistence.getIndexManager(t)),
        (this.mutationQueue = this.persistence.getMutationQueue(
          t,
          this.indexManager,
        )),
        (this.localDocuments = new Yi(
          this.cs,
          this.mutationQueue,
          this.documentOverlayCache,
          this.indexManager,
        )),
        this.cs.setIndexManager(this.indexManager),
        this.ss.initialize(this.localDocuments, this.indexManager);
    }
    collectGarbage(t) {
      return this.persistence.runTransaction(
        "Collect garbage",
        "readwrite-primary",
        (e) => t.collect(e, this.os),
      );
    }
  }
  class gr {
    constructor() {
      this.activeTargetIds = oi;
    }
    fs(t) {
      this.activeTargetIds = this.activeTargetIds.add(t);
    }
    gs(t) {
      this.activeTargetIds = this.activeTargetIds.delete(t);
    }
    Vs() {
      const t = {
        activeTargetIds: this.activeTargetIds.toArray(),
        updateTimeMs: Date.now(),
      };
      return JSON.stringify(t);
    }
  }
  class pr {
    constructor() {
      (this.so = new gr()),
        (this.oo = {}),
        (this.onlineStateHandler = null),
        (this.sequenceNumberHandler = null);
    }
    addPendingMutation(t) {}
    updateMutationState(t, e, n) {}
    addLocalQueryTarget(t, e = !0) {
      return e && this.so.fs(t), this.oo[t] || "not-current";
    }
    updateQueryState(t, e, n) {
      this.oo[t] = e;
    }
    removeLocalQueryTarget(t) {
      this.so.gs(t);
    }
    isLocalQueryTarget(t) {
      return this.so.activeTargetIds.has(t);
    }
    clearQueryState(t) {
      delete this.oo[t];
    }
    getAllActiveQueryTargets() {
      return this.so.activeTargetIds;
    }
    isActiveQueryTarget(t) {
      return this.so.activeTargetIds.has(t);
    }
    start() {
      return (this.so = new gr()), Promise.resolve();
    }
    handleUserChange(t, e, n) {}
    setOnlineState(t) {}
    shutdown() {}
    writeSequenceNumber(t) {}
    notifyBundleLoaded(t) {}
  }
  class mr {
    _o(t) {}
    shutdown() {}
  }
  class yr {
    constructor() {
      (this.ao = () => this.uo()),
        (this.co = () => this.lo()),
        (this.ho = []),
        this.Po();
    }
    _o(t) {
      this.ho.push(t);
    }
    shutdown() {
      window.removeEventListener("online", this.ao),
        window.removeEventListener("offline", this.co);
    }
    Po() {
      window.addEventListener("online", this.ao),
        window.addEventListener("offline", this.co);
    }
    uo() {
      Yt("ConnectivityMonitor", "Network connectivity changed: AVAILABLE");
      for (const t of this.ho) t(0);
    }
    lo() {
      Yt("ConnectivityMonitor", "Network connectivity changed: UNAVAILABLE");
      for (const t of this.ho) t(1);
    }
    static D() {
      return (
        "undefined" != typeof window &&
        void 0 !== window.addEventListener &&
        void 0 !== window.removeEventListener
      );
    }
  }
  let vr = null;
  function wr() {
    return (
      null === vr
        ? (vr = 268435456 + Math.round(2147483648 * Math.random()))
        : vr++,
      "0x" + vr.toString(16)
    );
  }
  const Er = {
    BatchGetDocuments: "batchGet",
    Commit: "commit",
    RunQuery: "runQuery",
    RunAggregationQuery: "runAggregationQuery",
  };
  class br {
    constructor(t) {
      (this.Io = t.Io), (this.To = t.To);
    }
    Eo(t) {
      this.Ao = t;
    }
    Ro(t) {
      this.Vo = t;
    }
    mo(t) {
      this.fo = t;
    }
    onMessage(t) {
      this.po = t;
    }
    close() {
      this.To();
    }
    send(t) {
      this.Io(t);
    }
    yo() {
      this.Ao();
    }
    wo() {
      this.Vo();
    }
    So(t) {
      this.fo(t);
    }
    bo(t) {
      this.po(t);
    }
  }
  const Tr = "WebChannelConnection";
  class Sr extends class {
    constructor(t) {
      (this.databaseInfo = t), (this.databaseId = t.databaseId);
      const e = t.ssl ? "https" : "http",
        n = encodeURIComponent(this.databaseId.projectId),
        i = encodeURIComponent(this.databaseId.database);
      (this.Do = e + "://" + t.host),
        (this.vo = `projects/${n}/databases/${i}`),
        (this.Co =
          "(default)" === this.databaseId.database
            ? `project_id=${n}`
            : `project_id=${n}&database_id=${i}`);
    }
    get Fo() {
      return !1;
    }
    Mo(t, e, n, i, r) {
      const s = wr(),
        o = this.xo(t, e.toUriEncodedString());
      Yt("RestConnection", `Sending RPC '${t}' ${s}:`, o, n);
      const a = {
        "google-cloud-resource-prefix": this.vo,
        "x-goog-request-params": this.Co,
      };
      return (
        this.Oo(a, i, r),
        this.No(t, o, a, n).then(
          (e) => (Yt("RestConnection", `Received RPC '${t}' ${s}: `, e), e),
          (e) => {
            throw (
              (Zt(
                "RestConnection",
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
    Lo(t, e, n, i, r, s) {
      return this.Mo(t, e, n, i, r);
    }
    Oo(t, e, n) {
      (t["X-Goog-Api-Client"] = "gl-js/ fire/" + Qt),
        (t["Content-Type"] = "text/plain"),
        this.databaseInfo.appId &&
          (t["X-Firebase-GMPID"] = this.databaseInfo.appId),
        e && e.headers.forEach((e, n) => (t[n] = e)),
        n && n.headers.forEach((e, n) => (t[n] = e));
    }
    xo(t, e) {
      const n = Er[t];
      return `${this.Do}/v1/${e}:${n}`;
    }
    terminate() {}
  } {
    constructor(t) {
      super(t),
        (this.forceLongPolling = t.forceLongPolling),
        (this.autoDetectLongPolling = t.autoDetectLongPolling),
        (this.useFetchStreams = t.useFetchStreams),
        (this.longPollingOptions = t.longPollingOptions);
    }
    No(t, e, n, i) {
      const r = wr();
      return new Promise((s, o) => {
        const a = new Pt();
        a.setWithCredentials(!0),
          a.listenOnce(Ft.COMPLETE, () => {
            try {
              switch (a.getLastErrorCode()) {
                case Bt.NO_ERROR:
                  const e = a.getResponseJson();
                  Yt(
                    Tr,
                    `XHR for RPC '${t}' ${r} received:`,
                    JSON.stringify(e),
                  ),
                    s(e);
                  break;
                case Bt.TIMEOUT:
                  Yt(Tr, `RPC '${t}' ${r} timed out`),
                    o(new se(re.DEADLINE_EXCEEDED, "Request time out"));
                  break;
                case Bt.HTTP_ERROR:
                  const n = a.getStatus();
                  if (
                    (Yt(
                      Tr,
                      `RPC '${t}' ${r} failed with status:`,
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
                        return Object.values(re).indexOf(e) >= 0
                          ? e
                          : re.UNKNOWN;
                      })(e.status);
                      o(new se(t, e.message));
                    } else
                      o(
                        new se(
                          re.UNKNOWN,
                          "Server responded with status " + a.getStatus(),
                        ),
                      );
                  } else o(new se(re.UNAVAILABLE, "Connection failed."));
                  break;
                default:
                  ee();
              }
            } finally {
              Yt(Tr, `RPC '${t}' ${r} completed.`);
            }
          });
        const h = JSON.stringify(i);
        Yt(Tr, `RPC '${t}' ${r} sending request:`, i),
          a.send(e, "POST", h, n, 15);
      });
    }
    Bo(t, e, n) {
      const i = wr(),
        r = [this.Do, "/", "google.firestore.v1.Firestore", "/", t, "/channel"],
        s = Ht(),
        o = $t(),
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
        h = this.longPollingOptions.timeoutSeconds;
      void 0 !== h && (a.longPollingTimeout = Math.round(1e3 * h)),
        this.useFetchStreams && (a.useFetchStreams = !0),
        this.Oo(a.initMessageHeaders, e, n),
        (a.encodeInitMessageHeaders = !0);
      const l = r.join("");
      Yt(Tr, `Creating RPC '${t}' stream ${i}: ${l}`, a);
      const u = s.createWebChannel(l, a);
      let c = !1,
        f = !1;
      const d = new br({
          Io: (e) => {
            f
              ? Yt(
                  Tr,
                  `Not sending because RPC '${t}' stream ${i} is closed:`,
                  e,
                )
              : (c ||
                  (Yt(Tr, `Opening RPC '${t}' stream ${i} transport.`),
                  u.open(),
                  (c = !0)),
                Yt(Tr, `RPC '${t}' stream ${i} sending:`, e),
                u.send(e));
          },
          To: () => u.close(),
        }),
        g = (t, e, n) => {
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
        g(u, Vt.EventType.OPEN, () => {
          f || (Yt(Tr, `RPC '${t}' stream ${i} transport opened.`), d.yo());
        }),
        g(u, Vt.EventType.CLOSE, () => {
          f ||
            ((f = !0),
            Yt(Tr, `RPC '${t}' stream ${i} transport closed`),
            d.So());
        }),
        g(u, Vt.EventType.ERROR, (e) => {
          f ||
            ((f = !0),
            Zt(Tr, `RPC '${t}' stream ${i} transport errored:`, e),
            d.So(
              new se(re.UNAVAILABLE, "The operation could not be completed"),
            ));
        }),
        g(u, Vt.EventType.MESSAGE, (e) => {
          var n;
          if (!f) {
            const r = e.data[0];
            ne(!!r);
            const s = r,
              o =
                s.error ||
                (null === (n = s[0]) || void 0 === n ? void 0 : n.error);
            if (o) {
              Yt(Tr, `RPC '${t}' stream ${i} received error:`, o);
              const e = o.status;
              let n = (function (t) {
                  const e = xi[t];
                  if (void 0 !== e)
                    return (function (t) {
                      if (void 0 === t)
                        return Jt("GRPC error has no .code"), re.UNKNOWN;
                      switch (t) {
                        case xi.OK:
                          return re.OK;
                        case xi.CANCELLED:
                          return re.CANCELLED;
                        case xi.UNKNOWN:
                          return re.UNKNOWN;
                        case xi.DEADLINE_EXCEEDED:
                          return re.DEADLINE_EXCEEDED;
                        case xi.RESOURCE_EXHAUSTED:
                          return re.RESOURCE_EXHAUSTED;
                        case xi.INTERNAL:
                          return re.INTERNAL;
                        case xi.UNAVAILABLE:
                          return re.UNAVAILABLE;
                        case xi.UNAUTHENTICATED:
                          return re.UNAUTHENTICATED;
                        case xi.INVALID_ARGUMENT:
                          return re.INVALID_ARGUMENT;
                        case xi.NOT_FOUND:
                          return re.NOT_FOUND;
                        case xi.ALREADY_EXISTS:
                          return re.ALREADY_EXISTS;
                        case xi.PERMISSION_DENIED:
                          return re.PERMISSION_DENIED;
                        case xi.FAILED_PRECONDITION:
                          return re.FAILED_PRECONDITION;
                        case xi.ABORTED:
                          return re.ABORTED;
                        case xi.OUT_OF_RANGE:
                          return re.OUT_OF_RANGE;
                        case xi.UNIMPLEMENTED:
                          return re.UNIMPLEMENTED;
                        case xi.DATA_LOSS:
                          return re.DATA_LOSS;
                        default:
                          return ee();
                      }
                    })(e);
                })(e),
                r = o.message;
              void 0 === n &&
                ((n = re.INTERNAL),
                (r =
                  "Unknown error status: " + e + " with message " + o.message)),
                (f = !0),
                d.So(new se(n, r)),
                u.close();
            } else Yt(Tr, `RPC '${t}' stream ${i} received:`, r), d.bo(r);
          }
        }),
        g(o, jt.STAT_EVENT, (e) => {
          e.stat === Ut.PROXY
            ? Yt(Tr, `RPC '${t}' stream ${i} detected buffering proxy`)
            : e.stat === Ut.NOPROXY &&
              Yt(Tr, `RPC '${t}' stream ${i} detected no buffering proxy`);
        }),
        setTimeout(() => {
          d.wo();
        }, 0),
        d
      );
    }
  }
  function Ar() {
    return "undefined" != typeof document ? document : null;
  }
  function Ir(t) {
    return new Mi(t, !0);
  }
  class Cr {
    constructor(t, e, n = 1e3, i = 1.5, r = 6e4) {
      (this.ui = t),
        (this.timerId = e),
        (this.ko = n),
        (this.qo = i),
        (this.Qo = r),
        (this.Ko = 0),
        (this.$o = null),
        (this.Uo = Date.now()),
        this.reset();
    }
    reset() {
      this.Ko = 0;
    }
    Wo() {
      this.Ko = this.Qo;
    }
    Go(t) {
      this.cancel();
      const e = Math.floor(this.Ko + this.zo()),
        n = Math.max(0, Date.now() - this.Uo),
        i = Math.max(0, e - n);
      i > 0 &&
        Yt(
          "ExponentialBackoff",
          `Backing off for ${i} ms (base delay: ${this.Ko} ms, delay with jitter: ${e} ms, last attempt: ${n} ms ago)`,
        ),
        (this.$o = this.ui.enqueueAfterDelay(
          this.timerId,
          i,
          () => ((this.Uo = Date.now()), t()),
        )),
        (this.Ko *= this.qo),
        this.Ko < this.ko && (this.Ko = this.ko),
        this.Ko > this.Qo && (this.Ko = this.Qo);
    }
    jo() {
      null !== this.$o && (this.$o.skipDelay(), (this.$o = null));
    }
    cancel() {
      null !== this.$o && (this.$o.cancel(), (this.$o = null));
    }
    zo() {
      return (Math.random() - 0.5) * this.Ko;
    }
  }
  class _r extends class {} {
    constructor(t, e, n, i) {
      super(),
        (this.authCredentials = t),
        (this.appCheckCredentials = e),
        (this.connection = n),
        (this.serializer = i),
        (this.y_ = !1);
    }
    w_() {
      if (this.y_)
        throw new se(
          re.FAILED_PRECONDITION,
          "The client has already been terminated.",
        );
    }
    Mo(t, e, n, i) {
      return (
        this.w_(),
        Promise.all([
          this.authCredentials.getToken(),
          this.appCheckCredentials.getToken(),
        ])
          .then(([r, s]) => this.connection.Mo(t, Vi(e, n), i, r, s))
          .catch((t) => {
            throw "FirebaseError" === t.name
              ? (t.code === re.UNAUTHENTICATED &&
                  (this.authCredentials.invalidateToken(),
                  this.appCheckCredentials.invalidateToken()),
                t)
              : new se(re.UNKNOWN, t.toString());
          })
      );
    }
    Lo(t, e, n, i, r) {
      return (
        this.w_(),
        Promise.all([
          this.authCredentials.getToken(),
          this.appCheckCredentials.getToken(),
        ])
          .then(([s, o]) => this.connection.Lo(t, Vi(e, n), i, s, o, r))
          .catch((t) => {
            throw "FirebaseError" === t.name
              ? (t.code === re.UNAUTHENTICATED &&
                  (this.authCredentials.invalidateToken(),
                  this.appCheckCredentials.invalidateToken()),
                t)
              : new se(re.UNKNOWN, t.toString());
          })
      );
    }
    terminate() {
      (this.y_ = !0), this.connection.terminate();
    }
  }
  class Dr {
    constructor(t, e) {
      (this.asyncQueue = t),
        (this.onlineStateHandler = e),
        (this.state = "Unknown"),
        (this.S_ = 0),
        (this.b_ = null),
        (this.D_ = !0);
    }
    v_() {
      0 === this.S_ &&
        (this.C_("Unknown"),
        (this.b_ = this.asyncQueue.enqueueAfterDelay(
          "online_state_timeout",
          1e4,
          () => (
            (this.b_ = null),
            this.F_("Backend didn't respond within 10 seconds."),
            this.C_("Offline"),
            Promise.resolve()
          ),
        )));
    }
    M_(t) {
      "Online" === this.state
        ? this.C_("Unknown")
        : (this.S_++,
          this.S_ >= 1 &&
            (this.x_(),
            this.F_(
              `Connection failed 1 times. Most recent error: ${t.toString()}`,
            ),
            this.C_("Offline")));
    }
    set(t) {
      this.x_(), (this.S_ = 0), "Online" === t && (this.D_ = !1), this.C_(t);
    }
    C_(t) {
      t !== this.state && ((this.state = t), this.onlineStateHandler(t));
    }
    F_(t) {
      const e = `Could not reach Cloud Firestore backend. ${t}\nThis typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;
      this.D_ ? (Jt(e), (this.D_ = !1)) : Yt("OnlineStateTracker", e);
    }
    x_() {
      null !== this.b_ && (this.b_.cancel(), (this.b_ = null));
    }
  }
  class Nr {
    constructor(t, e, n, i, r) {
      (this.localStore = t),
        (this.datastore = e),
        (this.asyncQueue = n),
        (this.remoteSyncer = {}),
        (this.O_ = []),
        (this.N_ = new Map()),
        (this.L_ = new Set()),
        (this.B_ = []),
        (this.k_ = r),
        this.k_._o((t) => {
          n.enqueueAndForget(async () => {
            Or(this) &&
              (Yt(
                "RemoteStore",
                "Restarting streams for network reachability change.",
              ),
              await (async function (t) {
                const e = ie(t);
                e.L_.add(4),
                  await Rr(e),
                  e.q_.set("Unknown"),
                  e.L_.delete(4),
                  await kr(e);
              })(this));
          });
        }),
        (this.q_ = new Dr(n, i));
    }
  }
  async function kr(t) {
    if (Or(t)) for (const e of t.B_) await e(!0);
  }
  async function Rr(t) {
    for (const e of t.B_) await e(!1);
  }
  function Or(t) {
    return 0 === ie(t).L_.size;
  }
  class xr {
    constructor(t, e, n, i, r) {
      (this.asyncQueue = t),
        (this.timerId = e),
        (this.targetTimeMs = n),
        (this.op = i),
        (this.removalCallback = r),
        (this.deferred = new oe()),
        (this.then = this.deferred.promise.then.bind(this.deferred.promise)),
        this.deferred.promise.catch((t) => {});
    }
    get promise() {
      return this.deferred.promise;
    }
    static createAndSchedule(t, e, n, i, r) {
      const s = Date.now() + n,
        o = new xr(t, e, s, i, r);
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
          new se(re.CANCELLED, "Operation cancelled" + (t ? ": " + t : "")),
        ));
    }
    handleDelayElapsed() {
      this.asyncQueue.enqueueAndForget(() =>
        null !== this.timerHandle
          ? (this.clearTimeout(),
            this.op().then((t) => this.deferred.resolve(t)))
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
  class Lr {
    constructor() {
      (this.queries = Mr()),
        (this.onlineState = "Unknown"),
        (this.Y_ = new Set());
    }
    terminate() {
      !(function (t, e) {
        const n = ie(t),
          i = n.queries;
        (n.queries = Mr()),
          i.forEach((t, n) => {
            for (const t of n.j_) t.onError(e);
          });
      })(this, new se(re.ABORTED, "Firestore shutting down"));
    }
  }
  function Mr() {
    return new Xn((t) => zn(t), Kn);
  }
  var Pr, Vr;
  ((Vr = Pr || (Pr = {})).ea = "default"), (Vr.Cache = "cache");
  class Fr {
    constructor(t, e, n, i, r, s) {
      (this.localStore = t),
        (this.remoteStore = e),
        (this.eventManager = n),
        (this.sharedClientState = i),
        (this.currentUser = r),
        (this.maxConcurrentLimboResolutions = s),
        (this.Ca = {}),
        (this.Fa = new Xn((t) => zn(t), Kn)),
        (this.Ma = new Map()),
        (this.xa = new Set()),
        (this.Oa = new Le(Te.comparator)),
        (this.Na = new Map()),
        (this.La = new er()),
        (this.Ba = {}),
        (this.ka = new Map()),
        (this.qa = Qi.kn()),
        (this.onlineState = "Unknown"),
        (this.Qa = void 0);
    }
    get isPrimaryClient() {
      return !0 === this.Qa;
    }
  }
  function Br(t, e, n) {
    const i = ie(t);
    if ((i.isPrimaryClient && 0 === n) || (!i.isPrimaryClient && 1 === n)) {
      const t = [];
      i.Fa.forEach((n, i) => {
        const r = i.view.Z_(e);
        r.snapshot && t.push(r.snapshot);
      }),
        (function (t, e) {
          const n = ie(t);
          n.onlineState = e;
          let i = !1;
          n.queries.forEach((t, n) => {
            for (const t of n.j_) t.Z_(e) && (i = !0);
          }),
            i &&
              (function (t) {
                t.Y_.forEach((t) => {
                  t.next();
                });
              })(n);
        })(i.eventManager, e),
        t.length && i.Ca.d_(t),
        (i.onlineState = e),
        i.isPrimaryClient && i.sharedClientState.setOnlineState(e);
    }
  }
  async function Ur(t, e) {
    const n = ie(t);
    if (!n.currentUser.isEqual(e)) {
      Yt("SyncEngine", "User change. New user:", e.toKey());
      const t = await (async function (t, e) {
        const n = ie(t);
        return await n.persistence.runTransaction(
          "Handle user change",
          "readonly",
          (t) => {
            let i;
            return n.mutationQueue
              .getAllMutationBatches(t)
              .next(
                (r) => (
                  (i = r), n.ls(e), n.mutationQueue.getAllMutationBatches(t)
                ),
              )
              .next((e) => {
                const r = [],
                  s = [];
                let o = si();
                for (const t of i) {
                  r.push(t.batchId);
                  for (const e of t.mutations) o = o.add(e.key);
                }
                for (const t of e) {
                  s.push(t.batchId);
                  for (const e of t.mutations) o = o.add(e.key);
                }
                return n.localDocuments.getDocuments(t, o).next((t) => ({
                  hs: t,
                  removedBatchIds: r,
                  addedBatchIds: s,
                }));
              });
          },
        );
      })(n.localStore, e);
      (n.currentUser = e),
        (function (t) {
          t.ka.forEach((t) => {
            t.forEach((t) => {
              t.reject(
                new se(
                  re.CANCELLED,
                  "'waitForPendingWrites' promise is rejected due to a user change.",
                ),
              );
            });
          }),
            t.ka.clear();
        })(n),
        n.sharedClientState.handleUserChange(
          e,
          t.removedBatchIds,
          t.addedBatchIds,
        ),
        await (async function (t, e, n) {
          const i = ie(t),
            r = [],
            s = [],
            o = [];
          i.Fa.isEmpty() ||
            (i.Fa.forEach((t, a) => {
              o.push(
                i.Ka(a, e, n).then((t) => {
                  var e;
                  if ((t || n) && i.isPrimaryClient) {
                    const r = t
                      ? !t.fromCache
                      : null ===
                            (e =
                              null == n
                                ? void 0
                                : n.targetChanges.get(a.targetId)) ||
                          void 0 === e
                        ? void 0
                        : e.current;
                    i.sharedClientState.updateQueryState(
                      a.targetId,
                      r ? "current" : "not-current",
                    );
                  }
                  if (t) {
                    r.push(t);
                    const e = ur.Wi(a.targetId, t);
                    s.push(e);
                  }
                }),
              );
            }),
            await Promise.all(o),
            i.Ca.d_(r),
            await (async function (t, e) {
              const n = ie(t);
              try {
                await n.persistence.runTransaction(
                  "notifyLocalViewChanges",
                  "readwrite",
                  (t) =>
                    _e.forEach(e, (e) =>
                      _e
                        .forEach(e.$i, (i) =>
                          n.persistence.referenceDelegate.addReference(
                            t,
                            e.targetId,
                            i,
                          ),
                        )
                        .next(() =>
                          _e.forEach(e.Ui, (i) =>
                            n.persistence.referenceDelegate.removeReference(
                              t,
                              e.targetId,
                              i,
                            ),
                          ),
                        ),
                    ),
                );
              } catch (t) {
                if (!De(t)) throw t;
                Yt("LocalStore", "Failed to update sequence numbers: " + t);
              }
              for (const t of e) {
                const e = t.targetId;
                if (!t.fromCache) {
                  const t = n.os.get(e),
                    i = t.snapshotVersion,
                    r = t.withLastLimboFreeSnapshotVersion(i);
                  n.os = n.os.insert(e, r);
                }
              }
            })(i.localStore, s));
        })(n, t.hs);
    }
  }
  class jr {
    constructor() {
      (this.kind = "memory"), (this.synchronizeTabs = !1);
    }
    async initialize(t) {
      (this.serializer = Ir(t.databaseInfo.databaseId)),
        (this.sharedClientState = this.Wa(t)),
        (this.persistence = this.Ga(t)),
        await this.persistence.start(),
        (this.localStore = this.za(t)),
        (this.gcScheduler = this.ja(t, this.localStore)),
        (this.indexBackfillerScheduler = this.Ha(t, this.localStore));
    }
    ja(t, e) {
      return null;
    }
    Ha(t, e) {
      return null;
    }
    za(t) {
      return (function (t, e, n, i) {
        return new dr(t, e, n, i);
      })(this.persistence, new fr(), t.initialUser, this.serializer);
    }
    Ga(t) {
      return new ar(lr.Zr, this.serializer);
    }
    Wa(t) {
      return new pr();
    }
    async terminate() {
      var t, e;
      null === (t = this.gcScheduler) || void 0 === t || t.stop(),
        null === (e = this.indexBackfillerScheduler) ||
          void 0 === e ||
          e.stop(),
        this.sharedClientState.shutdown(),
        await this.persistence.shutdown();
    }
  }
  jr.provider = { build: () => new jr() };
  class $r {
    async initialize(t, e) {
      this.localStore ||
        ((this.localStore = t.localStore),
        (this.sharedClientState = t.sharedClientState),
        (this.datastore = this.createDatastore(e)),
        (this.remoteStore = this.createRemoteStore(e)),
        (this.eventManager = this.createEventManager(e)),
        (this.syncEngine = this.createSyncEngine(e, !t.synchronizeTabs)),
        (this.sharedClientState.onlineStateHandler = (t) =>
          Br(this.syncEngine, t, 1)),
        (this.remoteStore.remoteSyncer.handleCredentialChange = Ur.bind(
          null,
          this.syncEngine,
        )),
        await (async function (t, e) {
          const n = ie(t);
          e
            ? (n.L_.delete(2), await kr(n))
            : e || (n.L_.add(2), await Rr(n), n.q_.set("Unknown"));
        })(this.remoteStore, this.syncEngine.isPrimaryClient));
    }
    createEventManager(t) {
      return new Lr();
    }
    createDatastore(t) {
      const e = Ir(t.databaseInfo.databaseId),
        n = (function (t) {
          return new Sr(t);
        })(t.databaseInfo);
      return (function (t, e, n, i) {
        return new _r(t, e, n, i);
      })(t.authCredentials, t.appCheckCredentials, n, e);
    }
    createRemoteStore(t) {
      return (function (t, e, n, i, r) {
        return new Nr(t, e, n, i, r);
      })(
        this.localStore,
        this.datastore,
        t.asyncQueue,
        (t) => Br(this.syncEngine, t, 0),
        yr.D() ? new yr() : new mr(),
      );
    }
    createSyncEngine(t, e) {
      return (function (t, e, n, i, r, s, o) {
        const a = new Fr(t, e, n, i, r, s);
        return o && (a.Qa = !0), a;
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
        const e = ie(t);
        Yt("RemoteStore", "RemoteStore shutting down."),
          e.L_.add(5),
          await Rr(e),
          e.k_.shutdown(),
          e.q_.set("Unknown");
      })(this.remoteStore),
        null === (t = this.datastore) || void 0 === t || t.terminate(),
        null === (e = this.eventManager) || void 0 === e || e.terminate();
    }
  }
  $r.provider = { build: () => new $r() };
  const Hr = new Map();
  class Kr {
    constructor(t) {
      var e, n;
      if (void 0 === t.host) {
        if (void 0 !== t.ssl)
          throw new se(
            re.INVALID_ARGUMENT,
            "Can't provide ssl option if host option is not set",
          );
        (this.host = "firestore.googleapis.com"), (this.ssl = !0);
      } else
        (this.host = t.host),
          (this.ssl = null === (e = t.ssl) || void 0 === e || e);
      if (
        ((this.credentials = t.credentials),
        (this.ignoreUndefinedProperties = !!t.ignoreUndefinedProperties),
        (this.localCache = t.localCache),
        void 0 === t.cacheSizeBytes)
      )
        this.cacheSizeBytes = 41943040;
      else {
        if (-1 !== t.cacheSizeBytes && t.cacheSizeBytes < 1048576)
          throw new se(
            re.INVALID_ARGUMENT,
            "cacheSizeBytes must be at least 1048576",
          );
        this.cacheSizeBytes = t.cacheSizeBytes;
      }
      (function (t, e, n, i) {
        if (!0 === e && !0 === i)
          throw new se(
            re.INVALID_ARGUMENT,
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
        (this.experimentalLongPollingOptions = (function (t) {
          const e = {};
          return (
            void 0 !== t.timeoutSeconds &&
              (e.timeoutSeconds = t.timeoutSeconds),
            e
          );
        })(
          null !== (n = t.experimentalLongPollingOptions) && void 0 !== n
            ? n
            : {},
        )),
        (function (t) {
          if (void 0 !== t.timeoutSeconds) {
            if (isNaN(t.timeoutSeconds))
              throw new se(
                re.INVALID_ARGUMENT,
                `invalid long polling timeout: ${t.timeoutSeconds} (must not be NaN)`,
              );
            if (t.timeoutSeconds < 5)
              throw new se(
                re.INVALID_ARGUMENT,
                `invalid long polling timeout: ${t.timeoutSeconds} (minimum allowed value is 5)`,
              );
            if (t.timeoutSeconds > 30)
              throw new se(
                re.INVALID_ARGUMENT,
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
  class zr {
    constructor(t, e, n, i) {
      (this._authCredentials = t),
        (this._appCheckCredentials = e),
        (this._databaseId = n),
        (this._app = i),
        (this.type = "firestore-lite"),
        (this._persistenceKey = "(lite)"),
        (this._settings = new Kr({})),
        (this._settingsFrozen = !1),
        (this._terminateTask = "notTerminated");
    }
    get app() {
      if (!this._app)
        throw new se(
          re.FAILED_PRECONDITION,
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
        throw new se(
          re.FAILED_PRECONDITION,
          "Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.",
        );
      (this._settings = new Kr(t)),
        void 0 !== t.credentials &&
          (this._authCredentials = (function (t) {
            if (!t) return new he();
            switch (t.type) {
              case "firstParty":
                return new ce(
                  t.sessionIndex || "0",
                  t.iamToken || null,
                  t.authTokenFactory || null,
                );
              case "provider":
                return t.client;
              default:
                throw new se(
                  re.INVALID_ARGUMENT,
                  "makeAuthCredentialsProvider failed due to invalid credential type",
                );
            }
          })(t.credentials));
    }
    _getSettings() {
      return this._settings;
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
          const e = Hr.get(t);
          e &&
            (Yt("ComponentProvider", "Removing Datastore"),
            Hr.delete(t),
            e.terminate());
        })(this),
        Promise.resolve()
      );
    }
  }
  class qr {
    constructor(t = Promise.resolve()) {
      (this.Pu = []),
        (this.Iu = !1),
        (this.Tu = []),
        (this.Eu = null),
        (this.du = !1),
        (this.Au = !1),
        (this.Ru = []),
        (this.t_ = new Cr(this, "async_queue_retry")),
        (this.Vu = () => {
          const t = Ar();
          t &&
            Yt(
              "AsyncQueue",
              "Visibility state changed to " + t.visibilityState,
            ),
            this.t_.jo();
        }),
        (this.mu = t);
      const e = Ar();
      e &&
        "function" == typeof e.addEventListener &&
        e.addEventListener("visibilitychange", this.Vu);
    }
    get isShuttingDown() {
      return this.Iu;
    }
    enqueueAndForget(t) {
      this.enqueue(t);
    }
    enqueueAndForgetEvenWhileRestricted(t) {
      this.fu(), this.gu(t);
    }
    enterRestrictedMode(t) {
      if (!this.Iu) {
        (this.Iu = !0), (this.Au = t || !1);
        const e = Ar();
        e &&
          "function" == typeof e.removeEventListener &&
          e.removeEventListener("visibilitychange", this.Vu);
      }
    }
    enqueue(t) {
      if ((this.fu(), this.Iu)) return new Promise(() => {});
      const e = new oe();
      return this.gu(() =>
        this.Iu && this.Au
          ? Promise.resolve()
          : (t().then(e.resolve, e.reject), e.promise),
      ).then(() => e.promise);
    }
    enqueueRetryable(t) {
      this.enqueueAndForget(() => (this.Pu.push(t), this.pu()));
    }
    async pu() {
      if (0 !== this.Pu.length) {
        try {
          await this.Pu[0](), this.Pu.shift(), this.t_.reset();
        } catch (t) {
          if (!De(t)) throw t;
          Yt("AsyncQueue", "Operation failed with retryable error: " + t);
        }
        this.Pu.length > 0 && this.t_.Go(() => this.pu());
      }
    }
    gu(t) {
      const e = this.mu.then(
        () => (
          (this.du = !0),
          t()
            .catch((t) => {
              (this.Eu = t), (this.du = !1);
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
              throw (Jt("INTERNAL UNHANDLED ERROR: ", e), t);
            })
            .then((t) => ((this.du = !1), t))
        ),
      );
      return (this.mu = e), e;
    }
    enqueueAfterDelay(t, e, n) {
      this.fu(), this.Ru.indexOf(t) > -1 && (e = 0);
      const i = xr.createAndSchedule(this, t, e, n, (t) => this.yu(t));
      return this.Tu.push(i), i;
    }
    fu() {
      this.Eu && ee();
    }
    verifyOperationInProgress() {}
    async wu() {
      let t;
      do {
        (t = this.mu), await t;
      } while (t !== this.mu);
    }
    Su(t) {
      for (const e of this.Tu) if (e.timerId === t) return !0;
      return !1;
    }
    bu(t) {
      return this.wu().then(() => {
        this.Tu.sort((t, e) => t.targetTimeMs - e.targetTimeMs);
        for (const e of this.Tu)
          if ((e.skipDelay(), "all" !== t && e.timerId === t)) break;
        return this.wu();
      });
    }
    Du(t) {
      this.Ru.push(t);
    }
    yu(t) {
      const e = this.Tu.indexOf(t);
      this.Tu.splice(e, 1);
    }
  }
  class Gr extends zr {
    constructor(t, e, n, i) {
      super(t, e, n, i),
        (this.type = "firestore"),
        (this._queue = new qr()),
        (this._persistenceKey = (null == i ? void 0 : i.name) || "[DEFAULT]");
    }
    async _terminate() {
      if (this._firestoreClient) {
        const t = this._firestoreClient.terminate();
        (this._queue = new qr(t)), (this._firestoreClient = void 0), await t;
      }
    }
  }
  new RegExp("[~\\*/\\[\\]]"),
    new WeakMap(),
    (function (t, e = !0) {
      (Qt = "10.14.1"),
        Et(
          new f(
            "firestore",
            (t, { instanceIdentifier: n, options: i }) => {
              const r = t.getProvider("app").getImmediate(),
                s = new Gr(
                  new le(t.getProvider("auth-internal")),
                  new de(t.getProvider("app-check-internal")),
                  (function (t, e) {
                    if (
                      !Object.prototype.hasOwnProperty.apply(t.options, [
                        "projectId",
                      ])
                    )
                      throw new se(
                        re.INVALID_ARGUMENT,
                        '"projectId" not provided in firebase.initializeApp.',
                      );
                    return new Xe(t.options.projectId, e);
                  })(r, n),
                  r,
                );
              return (
                (i = Object.assign({ useFetchStreams: e }, i)),
                s._setSettings(i),
                s
              );
            },
            "PUBLIC",
          ).setMultipleInstances(!0),
        ),
        St(qt, "4.7.3", t),
        St(qt, "4.7.3", "esm2017");
    })(),
    St("firebase", "10.14.1", "app"),
    (function (t, e = {}) {
      let n = t;
      "object" != typeof e && (e = { name: e });
      const i = Object.assign(
          { name: "[DEFAULT]", automaticDataCollectionEnabled: !1 },
          e,
        ),
        r = i.name;
      if ("string" != typeof r || !r)
        throw bt.create("bad-app-name", { appName: String(r) });
      var o;
      if (
        (n || (n = null === (o = s()) || void 0 === o ? void 0 : o.config), !n)
      )
        throw bt.create("no-options");
      const a = mt.get(r);
      if (a) {
        if (u(n, a.options) && u(i, a.config)) return a;
        throw bt.create("duplicate-app", { appName: r });
      }
      const h = new p(r);
      for (const t of vt.values()) h.addComponent(t);
      const l = new Tt(n, i, h);
      mt.set(r, l);
    })({
      apiKey: "AIzaSyAddbjAZMq-xGMZdP1iBkDnFgTK8UGPOrg",
      authDomain: "dfms-81821.firebaseapp.com",
      projectId: "dfms-81821",
      storageBucket: "dfms-81821.appspot.com",
      messagingSenderId: "386813041715",
      appId: "1:386813041715:web:c23420bfaae0d9f26b1746",
      measurementId: "G-RSWQ3659YC",
    }),
    new Set(),
    new Map(),
    new Map();
})();
