const a2_0x297a8d = a2_0x3dad;
(function (_0xe8d652, _0x50dd92) {
  const _0x302557 = a2_0x3dad,
    _0x1a994a = _0xe8d652();
  while (!![]) {
    try {
      const _0x5981fc =
        (-parseInt(_0x302557(0x2a0)) / 0x1) *
          (-parseInt(_0x302557(0xe8)) / 0x2) +
        parseInt(_0x302557(0x1f4)) / 0x3 +
        (-parseInt(_0x302557(0x182)) / 0x4) *
          (-parseInt(_0x302557(0x2bc)) / 0x5) +
        -parseInt(_0x302557(0x247)) / 0x6 +
        (-parseInt(_0x302557(0xbd)) / 0x7) *
          (-parseInt(_0x302557(0x264)) / 0x8) +
        (-parseInt(_0x302557(0xf4)) / 0x9) *
          (parseInt(_0x302557(0x1ba)) / 0xa) +
        -parseInt(_0x302557(0x207)) / 0xb;
      if (_0x5981fc === _0x50dd92) break;
      else _0x1a994a["push"](_0x1a994a["shift"]());
    } catch (_0x476476) {
      _0x1a994a["push"](_0x1a994a["shift"]());
    }
  }
})(a2_0x220a, 0x32710);
function a2_0x3dad(_0x2837cb, _0x39e116) {
  const _0x220a05 = a2_0x220a();
  return (
    (a2_0x3dad = function (_0x3dad45, _0xade6f1) {
      _0x3dad45 = _0x3dad45 - 0xb5;
      let _0x21f7b5 = _0x220a05[_0x3dad45];
      return _0x21f7b5;
    }),
    a2_0x3dad(_0x2837cb, _0x39e116)
  );
}
import {
  getFirestore,
  collection,
  query,
  where,
  getDocs,
  addDoc,
  updateDoc,
  doc,
  serverTimestamp,
} from "firebase/firestore";
import { initializeApp } from "firebase/app";
import {
  API_URL,
  FIREBASE_CONFIG,
  RECAPTCHA_SERVICE_URL,
  RECAPTCHA_SITE_KEY,
  GOOGLE_RECAPTCHA_API_URL,
} from "./config";
const app = initializeApp(FIREBASE_CONFIG);
let globalIp;
(window["_bargadHandlers"] = window["_bargadHandlers"] || []),
  (function () {
    const _0xa6433d = a2_0x3dad,
      _0x5ed3e5 = EventTarget[_0xa6433d(0x1df)]["addEventListener"];
    EventTarget[_0xa6433d(0x1df)]["addEventListener"] = function (
      _0x2ce82c,
      _0x19e3ce,
      _0x25843b,
    ) {
      const _0x505ad8 = _0xa6433d;
      window[_0x505ad8(0x170)][_0x505ad8(0x210)]({
        target: this,
        type: _0x2ce82c,
        handler: _0x19e3ce,
        options: _0x25843b,
      }),
        _0x5ed3e5["call"](this, _0x2ce82c, _0x19e3ce, _0x25843b);
    };
  })();
export async function addDataToEvents(_0x46866d, _0x40d053) {
  const _0x45157c = a2_0x3dad;
  await new Promise((_0x13adf6) => setTimeout(_0x13adf6, 0x3e8)),
    fetch(API_URL, {
      method: _0x45157c(0x1b4),
      headers: { "Content-Type": _0x45157c(0x245), "x-api-key": _0x40d053 },
      body: JSON["stringify"](_0x46866d),
    })
      ["then"]((_0x290b43) => _0x290b43[_0x45157c(0x202)]())
      [_0x45157c(0x144)]((_0x419621) => {
        const _0x5d31d7 = _0x45157c;
        console[_0x5d31d7(0x235)]("Error:", _0x419621);
      });
  if (_0x46866d[_0x45157c(0x2b4)]["eventName"] === "formTime") {
    if (window[_0x45157c(0x170)]) {
      for (const {
        target: _0x1389fe,
        type: _0x1d02b6,
        handler: _0x5cb70b,
        options: _0xca64e9,
      } of window[_0x45157c(0x170)]) {
        _0x1389fe[_0x45157c(0x1bb)](_0x1d02b6, _0x5cb70b, _0xca64e9);
      }
      window[_0x45157c(0x170)] = [];
    }
  }
}
export async function trackBotRiskAnalysis(
  _0x11dfb0,
  _0x3231d1,
  _0x155461,
  _0x41a753,
) {
  const _0x44ad98 = a2_0x3dad;
  var _0xa6f34f = document[_0x44ad98(0x2b3)](_0x44ad98(0x199));
  (_0xa6f34f[_0x44ad98(0xee)] = RECAPTCHA_SERVICE_URL),
    document[_0x44ad98(0x18d)][_0x44ad98(0x15d)](_0xa6f34f);
  var _0x437f1e;
  _0xa6f34f[_0x44ad98(0xf5)] = function () {
    const _0x2d916c = _0x44ad98,
      _0x4196f4 = document["getElementById"](_0x41a753["capchaId"]);
    _0x4196f4
      ? (_0x4196f4[_0x2d916c(0x126)] = function () {
          const _0xc50fe6 = _0x2d916c;
          grecaptcha[_0xc50fe6(0x10c)]["ready"](async () => {
            const _0xd555be = _0xc50fe6;
            (_0x437f1e = await grecaptcha[_0xd555be(0x10c)][_0xd555be(0x19f)](
              RECAPTCHA_SITE_KEY,
              { action: _0xd555be(0x1f7) },
            )),
              fetch(GOOGLE_RECAPTCHA_API_URL, {
                method: _0xd555be(0x1b4),
                headers: { "Content-Type": "application/json" },
                body: JSON[_0xd555be(0x11d)]({
                  event: {
                    token: _0x437f1e,
                    siteKey: RECAPTCHA_SITE_KEY,
                    expectedAction: "LOGIN",
                  },
                }),
              })
                ["then"]((_0x3e7cb7) => _0x3e7cb7[_0xd555be(0x202)]())
                [_0xd555be(0x2d5)]((_0x2cdad6) => {
                  const _0x5c6d98 = _0xd555be,
                    _0x3af600 = {
                      visitorId: _0x11dfb0,
                      sessionId: _0x3231d1,
                      webMain: {
                        eventName: "botRiskAnalysis",
                        riskAnalysisScore:
                          _0x2cdad6[_0x5c6d98(0x1d9)][_0x5c6d98(0x2a4)],
                        reasons: _0x2cdad6[_0x5c6d98(0x1d9)][_0x5c6d98(0x167)],
                        pageName: window[_0x5c6d98(0x204)][_0x5c6d98(0x222)],
                        timestamp: Date["now"](),
                      },
                    };
                  addDataToEvents(_0x3af600, _0x155461);
                })
                [_0xd555be(0x144)]((_0x241588) => {
                  const _0xf91286 = _0xd555be;
                  console[_0xf91286(0x235)](_0xf91286(0x19e), _0x241588);
                });
          });
        })
      : console[_0x2d916c(0x235)](
          _0x2d916c(0x16a) + buttonId + _0x2d916c(0x29b),
        );
  };
}
export async function addTimeData(_0x25e15d, _0x36572a) {
  const _0x15356d = a2_0x3dad,
    _0x6a13a3 = getFirestore(),
    _0x9d6e50 = collection(_0x6a13a3, _0x25e15d),
    _0x1e7334 = Date["now"](),
    _0x1cfccb = _0x1e7334 - 0x2710 - _0x36572a[_0x15356d(0x169)] * 0x3e8,
    _0x280160 = query(
      _0x9d6e50,
      where(_0x15356d(0x28d), "==", _0x36572a[_0x15356d(0x28d)]),
      where(_0x15356d(0x145), "==", _0x36572a[_0x15356d(0x145)]),
      where("timestamp", ">=", _0x1cfccb),
      where(_0x15356d(0x177), "<=", _0x1e7334),
    ),
    _0x43cd1c = await getDocs(_0x280160);
  if (_0x43cd1c[_0x15356d(0xc0)] > 0x0) {
    const _0x5d2b0c = _0x43cd1c["docs"][0x0],
      _0x541320 = doc(_0x6a13a3, _0x25e15d, _0x5d2b0c["id"]);
    _0x36572a[_0x15356d(0x169)] <=
    _0x5d2b0c[_0x15356d(0x1a6)]()["timeSpentInSeconds"]
      ? await updateDoc(_0x541320, {
          timestamp: _0x1e7334,
          timeSpentInSeconds:
            _0x36572a["timeSpentInSeconds"] +
            _0x5d2b0c[_0x15356d(0x1a6)]()[_0x15356d(0x169)],
        })
      : await updateDoc(_0x541320, {
          timestamp: _0x1e7334,
          timeSpentInSeconds: _0x36572a[_0x15356d(0x169)],
        });
  } else {
    const _0x5219c0 = await addDoc(_0x9d6e50, { ..._0x36572a });
    console["log"](
      _0x15356d(0x2b5) + _0x25e15d + _0x15356d(0x178) + _0x5219c0["id"],
    );
  }
}
function logEvent(_0x35a346, _0x3603d9, _0x4d824a, _0x1d2d91) {
  const _0xd6b769 = a2_0x3dad;
  var _0xf95009 = _0x35a346["target"]["id"] || _0xd6b769(0x1d3);
  const _0x5ead0a = {
    visitorId: _0x3603d9,
    sessionId: _0x4d824a,
    webMain: {
      eventName: _0xd6b769(0xcb),
      event: _0x35a346[_0xd6b769(0x1ce)],
      tagName: _0x35a346[_0xd6b769(0xb6)][_0xd6b769(0x26c)],
      targetId: _0xf95009,
      pageName: window[_0xd6b769(0x204)][_0xd6b769(0x222)],
      timestamp: Date[_0xd6b769(0x267)](),
    },
  };
  addDataToEvents(_0x5ead0a, _0x1d2d91);
}
function hasChildren(_0x505a58) {
  const _0x2f23e5 = a2_0x3dad;
  return _0x505a58[_0x2f23e5(0x2c5)]["length"] > 0x0;
}
function attachEventListeners(_0x1c8140, _0x1fb79d, _0x37c424, _0x5a7fc7) {
  const _0x426c1c = a2_0x3dad;
  if (!hasChildren(_0x1c8140))
    _0x1c8140[_0x426c1c(0x122)](_0x426c1c(0x1fb), function (_0x3d9adc) {
      logEvent(_0x3d9adc, _0x1fb79d, _0x37c424, _0x5a7fc7);
    }),
      _0x1c8140[_0x426c1c(0x122)]("focus", function (_0x721a92) {
        logEvent(_0x721a92, _0x1fb79d, _0x37c424, _0x5a7fc7);
      }),
      _0x1c8140[_0x426c1c(0x122)](_0x426c1c(0xe0), function (_0x5a6306) {
        logEvent(_0x5a6306, _0x1fb79d, _0x37c424, _0x5a7fc7);
      });
  else {
    var _0x5d336c = _0x1c8140[_0x426c1c(0x2c5)];
    for (
      var _0x507ce8 = 0x0;
      _0x507ce8 < _0x5d336c[_0x426c1c(0x213)];
      _0x507ce8++
    ) {
      attachEventListeners(
        _0x5d336c[_0x507ce8],
        _0x1fb79d,
        _0x37c424,
        _0x5a7fc7,
      );
    }
  }
}
export function trackAllHTMLEvents(_0x298055, _0x21ddb6, _0x2247e4) {
  const _0x46d55f = a2_0x3dad;
  var _0x1b841c = document[_0x46d55f(0x1ca)];
  attachEventListeners(_0x1b841c, _0x298055, _0x21ddb6, _0x2247e4);
}
export function customClipboardEvents(_0x388b8f, _0x3f0732, _0x512378) {
  const _0x2f0303 = a2_0x3dad;
  window[_0x2f0303(0x122)](_0x2f0303(0x1ad), function (_0xb2cbdf) {
    const _0xa097c1 = _0x2f0303;
    var _0x5c865a = _0xb2cbdf[_0xa097c1(0x187)] || window[_0xa097c1(0x187)],
      _0x5d178e = window[_0xa097c1(0x119)]()[_0xa097c1(0xf7)]();
    _0x5c865a[_0xa097c1(0xcc)](_0xa097c1(0x242), _0x5d178e);
    var _0x78989f = _0x5c865a[_0xa097c1(0x1b3)](_0xa097c1(0x242));
    const _0x3ffe5b = {
      visitorId: _0x388b8f,
      sessionId: _0x3f0732,
      webMain: {
        eventName: "clipboardEvent",
        event: "Copy",
        value: _0x78989f,
        pageName: window[_0xa097c1(0x204)]["href"],
        timestamp: Date[_0xa097c1(0x267)](),
      },
    };
    addDataToEvents(_0x3ffe5b, _0x512378);
  }),
    window[_0x2f0303(0x122)](_0x2f0303(0x248), function (_0x56e665) {
      const _0x35fba2 = _0x2f0303;
      var _0x394f70 = _0x56e665[_0x35fba2(0x187)] || window[_0x35fba2(0x187)],
        _0x4eab9b = _0x394f70[_0x35fba2(0x1b3)]("text/plain");
      const _0x2570d6 = {
        visitorId: _0x388b8f,
        sessionId: _0x3f0732,
        webMain: {
          eventName: _0x35fba2(0x21d),
          event: "Paste",
          value: _0x4eab9b,
          pageName: window[_0x35fba2(0x204)][_0x35fba2(0x222)],
          timestamp: Date["now"](),
        },
      };
      addDataToEvents(_0x2570d6, _0x512378);
    }),
    window[_0x2f0303(0x122)](_0x2f0303(0x29d), function (_0x4ee401) {
      const _0x4fab34 = _0x2f0303;
      var _0x25b0c6 = _0x4ee401[_0x4fab34(0x187)] || window[_0x4fab34(0x187)],
        _0x13e60d = window[_0x4fab34(0x119)]()[_0x4fab34(0xf7)]();
      _0x25b0c6["setData"](_0x4fab34(0x242), _0x13e60d);
      var _0x1bb3f8 = _0x25b0c6[_0x4fab34(0x1b3)]("text/plain");
      const _0x409d7b = {
        visitorId: _0x388b8f,
        sessionId: _0x3f0732,
        webMain: {
          eventName: _0x4fab34(0x21d),
          event: _0x4fab34(0x16d),
          value: _0x1bb3f8,
          pageName: window[_0x4fab34(0x204)][_0x4fab34(0x222)],
          timestamp: Date["now"](),
        },
      };
      addDataToEvents(_0x409d7b, _0x512378);
    });
}
export function trackDoNotTrack(_0x3fb6fd, _0x2a0ebe, _0x450b42) {
  const _0x3d5050 = a2_0x3dad,
    _0x1e50d1 = navigator[_0x3d5050(0x22d)] ? navigator[_0x3d5050(0x22d)] : ![],
    _0x4265cd = {
      visitorId: _0x3fb6fd,
      sessionId: _0x2a0ebe,
      webMain: {
        eventName: _0x3d5050(0x22d),
        timestamp: Date[_0x3d5050(0x267)](),
        pageName: window[_0x3d5050(0x204)]["href"],
        doNotTrack: _0x1e50d1,
      },
    };
  addDataToEvents(_0x4265cd, _0x450b42);
}
let ctrlPressed = ![],
  altPressed = ![],
  shiftPressed = ![],
  combo = ![];
function isNumber(_0x197b93) {
  return !isNaN(parseFloat(_0x197b93)) && isFinite(_0x197b93);
}
function logKeyEvent(_0x371547, _0x569455, _0x47ff20, _0x15de22) {
  const _0x1c6824 = a2_0x3dad;
  if (!_0x371547 || !_0x371547[_0x1c6824(0x20f)]) return;
  if (_0x371547[_0x1c6824(0x20f)] === _0x1c6824(0x25b))
    ctrlPressed = _0x371547[_0x1c6824(0x1ce)] === _0x1c6824(0x18a);
  else {
    if (_0x371547[_0x1c6824(0x20f)] === _0x1c6824(0x265))
      altPressed = _0x371547[_0x1c6824(0x1ce)] === _0x1c6824(0x18a);
    else
      _0x371547[_0x1c6824(0x20f)] === _0x1c6824(0x17f) &&
        (shiftPressed = _0x371547[_0x1c6824(0x1ce)] === "keydown");
  }
  if (_0x371547["type"] === "keyup")
    _0x371547[_0x1c6824(0x20f)] === _0x1c6824(0x25b) && (ctrlPressed = ![]),
      _0x371547[_0x1c6824(0x20f)] === _0x1c6824(0x17f) && (shiftPressed = ![]),
      _0x371547[_0x1c6824(0x20f)] === _0x1c6824(0x265) && (altPressed = ![]);
  else {
    let _0x4a8db5 = isNumber(_0x371547[_0x1c6824(0x20f)])
      ? _0x1c6824(0x209)
      : _0x1c6824(0x293);
    if (
      (ctrlPressed || altPressed || shiftPressed || _0x371547["metaKey"]) &&
      _0x371547[_0x1c6824(0x20f)] !== _0x1c6824(0x25b) &&
      _0x371547[_0x1c6824(0x20f)] !== _0x1c6824(0x17f) &&
      _0x371547[_0x1c6824(0x20f)] !== "Alt"
    ) {
      let _0x39d1d6 = "";
      ctrlPressed && (_0x39d1d6 += _0x1c6824(0x125));
      shiftPressed && (_0x39d1d6 += "Shift+");
      altPressed && (_0x39d1d6 += _0x1c6824(0x158));
      combo = !![];
      if (shiftPressed) {
        if (
          _0x371547[_0x1c6824(0x20f)] === "$" ||
          _0x371547[_0x1c6824(0x20f)] === "&"
        ) {
          _0x4a8db5 = _0x1c6824(0xf8);
          const _0x3e73e8 = {
            visitorId: _0x569455,
            sessionId: _0x47ff20,
            webMain: {
              eventName: _0x1c6824(0x24e),
              event: "Special\x20character",
              keyType: _0x4a8db5,
              keyName: _0x371547["key"],
              keyAction: _0x371547[_0x1c6824(0x1ce)],
              keyCode: _0x371547[_0x1c6824(0x20f)],
              pageName: window[_0x1c6824(0x204)][_0x1c6824(0x222)],
              timestamp: Date[_0x1c6824(0x267)](),
            },
          };
          addDataToEvents(_0x3e73e8, _0x15de22);
        } else {
          _0x4a8db5 = _0x1c6824(0x241);
          const _0x2fd333 = {
            visitorId: _0x569455,
            sessionId: _0x47ff20,
            webMain: {
              eventName: _0x1c6824(0x24e),
              event: "Key\x20combination",
              keyType: _0x4a8db5,
              keyName: _0x371547[_0x1c6824(0x20f)],
              keyAction: _0x371547[_0x1c6824(0x1ce)],
              keyCode: _0x39d1d6 + _0x371547[_0x1c6824(0x20f)],
              pageName: window[_0x1c6824(0x204)]["href"],
              timestamp: Date[_0x1c6824(0x267)](),
            },
          };
          addDataToEvents(_0x2fd333, _0x15de22);
        }
      } else {
        _0x4a8db5 = "Combination";
        const _0x5a367b = {
          visitorId: _0x569455,
          sessionId: _0x47ff20,
          webMain: {
            eventName: _0x1c6824(0x24e),
            event: _0x1c6824(0x241),
            keyType: _0x4a8db5,
            keyName: _0x371547["key"],
            keyAction: _0x371547[_0x1c6824(0x1ce)],
            pageName: window[_0x1c6824(0x204)][_0x1c6824(0x222)],
            keyCode: _0x39d1d6 + _0x371547["key"],
            timestamp: Date["now"](),
          },
        };
        addDataToEvents(_0x5a367b, _0x15de22);
      }
    } else {
      if (!_0x371547[_0x1c6824(0x20f)]) return;
      if (
        _0x371547[_0x1c6824(0x20f)] !== _0x1c6824(0x25b) &&
        _0x371547[_0x1c6824(0x20f)] !== _0x1c6824(0x17f) &&
        _0x371547[_0x1c6824(0x20f)] !== _0x1c6824(0x265)
      ) {
        if (
          !_0x371547["key"][_0x1c6824(0x278)](_0x1c6824(0x294)) &&
          _0x371547[_0x1c6824(0x20f)] !== _0x1c6824(0x2c3) &&
          _0x371547["key"] !== "Delete" &&
          _0x371547[_0x1c6824(0x20f)] !== _0x1c6824(0x153)
        ) {
          if (_0x371547[_0x1c6824(0x1ce)] === _0x1c6824(0x28e))
            combo = combo ? ![] : combo;
          else {
            const _0x254213 = {
              visitorId: _0x569455,
              sessionId: _0x47ff20,
              webMain: {
                eventName: _0x1c6824(0x24e),
                event: "Key\x20event",
                keyType: _0x4a8db5,
                keyName:
                  _0x371547["key"] === "\x20"
                    ? _0x1c6824(0x206)
                    : _0x371547[_0x1c6824(0x20f)],
                keyAction: _0x371547[_0x1c6824(0x1ce)],
                keyCode: _0x371547[_0x1c6824(0x100)],
                pageName: window["location"][_0x1c6824(0x222)],
                timestamp: Date[_0x1c6824(0x267)](),
              },
            };
            addDataToEvents(_0x254213, _0x15de22);
          }
        }
      }
    }
  }
}
export function trackKeyEvents(_0x53acd2, _0x43a509, _0x1d6827) {
  const _0x3db959 = a2_0x3dad;
  window[_0x3db959(0x122)](_0x3db959(0x28e), function (_0xf8c4ee) {
    logKeyEvent(_0xf8c4ee, _0x53acd2, _0x43a509, _0x1d6827);
  }),
    window[_0x3db959(0x122)]("keydown", function (_0x44db5e) {
      logKeyEvent(_0x44db5e, _0x53acd2, _0x43a509, _0x1d6827);
    });
}
export function listAllElements(_0x85962d, _0x1653f7, _0x2a72b4) {
  function _0x947b93(_0x22e705) {
    const _0x1c157c = a2_0x3dad;
    var _0x30bf72 = document[_0x1c157c(0x26f)]("*");
    let _0x2479c9 = [],
      _0x117c9f = null;
    for (const _0x386772 of _0x30bf72) {
      try {
        _0x117c9f = _0x386772;
        const _0x36e6a2 = {
          tagName: _0x386772[_0x1c157c(0x26c)],
          id: _0x386772["id"],
          className: _0x386772[_0x1c157c(0x2a5)],
          src: _0x386772[_0x1c157c(0xee)] || null,
        };
        _0x2479c9[_0x1c157c(0x210)](_0x36e6a2);
      } catch (_0x495f8e) {
        console[_0x1c157c(0x130)](_0x495f8e);
      }
    }
    const _0x52ae33 = {
      visitorId: _0x85962d,
      sessionId: _0x1653f7,
      htmlElements: _0x2479c9,
      webMain: {
        eventName: _0x1c157c(0xcb),
        pageName: window[_0x1c157c(0x204)][_0x1c157c(0x222)],
        timestamp: Date[_0x1c157c(0x267)](),
      },
    };
    addDataToEvents(_0x52ae33, _0x22e705);
  }
  _0x947b93(_0x2a72b4);
}
export function trackMouseEvents(_0x17f59d, _0x3ab026, _0xbe925d) {
  const _0xa9639b = a2_0x3dad;
  function _0x3f399c(_0x10116b) {
    const _0x2f7a53 = a2_0x3dad,
      _0x5e52fd = {
        visitorId: _0x17f59d,
        sessionId: _0x3ab026,
        webMain: {
          eventName: _0x2f7a53(0x2a3),
          event: _0x10116b[_0x2f7a53(0x1ce)],
          elementId: _0x10116b["target"]["id"],
          tagName: _0x10116b[_0x2f7a53(0xb6)][_0x2f7a53(0x26c)],
          pageName: window[_0x2f7a53(0x204)][_0x2f7a53(0x222)],
          timestamp: Date[_0x2f7a53(0x267)](),
        },
      };
    addDataToEvents(_0x5e52fd, _0xbe925d);
  }
  document[_0xa9639b(0x122)]("click", _0x3f399c),
    document[_0xa9639b(0x122)](_0xa9639b(0x208), _0x3f399c);
}
function audioMain(_0x597a00, _0x1f50d5, _0x5f0622) {
  const _0x3cc699 = a2_0x3dad,
    _0x5a27e6 =
      window["AudioContext"] ||
      window[_0x3cc699(0x2d4)] ||
      window[_0x3cc699(0xdd)] ||
      window[_0x3cc699(0x2d1)],
    _0x3baddc = new _0x5a27e6(),
    _0x2adf41 = async () => {
      const _0x44a84f = _0x3cc699;
      try {
        const _0x88111b = await navigator[_0x44a84f(0x1c2)][_0x44a84f(0x23d)]({
          audio: !![],
        });
        _0x271554();
      } catch (_0x27cf7a) {
        const _0x36972c = {
          visitorId: _0x597a00,
          sessionId: _0x1f50d5,
          webMain: {
            eventName: _0x44a84f(0x134),
            audioDevices: "Permission\x20denied",
            pageName: window["location"][_0x44a84f(0x222)],
            timestamp: Date[_0x44a84f(0x267)](),
          },
        };
        addDataToEvents(_0x36972c, _0x5f0622),
          console["error"](_0x44a84f(0x291), _0x27cf7a),
          _0x271554();
      }
    },
    _0x271554 = async () => {
      const _0x3f70ca = _0x3cc699;
      try {
        const _0x11b12d = [],
          _0x44946d = await navigator[_0x3f70ca(0x1c2)]["enumerateDevices"](),
          _0x2b4a81 = _0x44946d["filter"](
            (_0x294ce7) =>
              _0x294ce7[_0x3f70ca(0x251)] === _0x3f70ca(0xb7) ||
              _0x294ce7[_0x3f70ca(0x251)] === _0x3f70ca(0x156),
          );
        _0x2b4a81[_0x3f70ca(0x1b2)]((_0x2cba2a, _0x496232) => {
          const _0x4b9ed2 = _0x3f70ca;
          if (_0x2cba2a[_0x4b9ed2(0x29a)]) {
            const _0x2e95b2 = {
              deviceId: _0x2cba2a[_0x4b9ed2(0x1ab)],
              label: _0x2cba2a["label"],
              groupId: _0x2cba2a["groupId"],
            };
            _0x11b12d["push"](_0x2e95b2);
          }
        });
        if (_0x11b12d[_0x3f70ca(0x213)] > 0x0) {
          const _0x3460b5 = {
            visitorId: _0x597a00,
            sessionId: _0x1f50d5,
            audioDevices: _0x11b12d,
            webMain: {
              eventName: _0x3f70ca(0x134),
              pageName: window[_0x3f70ca(0x204)][_0x3f70ca(0x222)],
              timestamp: Date[_0x3f70ca(0x267)](),
            },
          };
          addDataToEvents(_0x3460b5, _0x5f0622);
        }
      } catch (_0x15463d) {
        console[_0x3f70ca(0x235)](_0x3f70ca(0xe1), _0x15463d);
      }
    };
  navigator[_0x3cc699(0x1d6)] && navigator[_0x3cc699(0x1d6)]["query"]
    ? navigator[_0x3cc699(0x1d6)]
        [_0x3cc699(0x232)]({ name: _0x3cc699(0x1aa) })
        ["then"]((_0x53ded5) => {
          const _0x48a285 = _0x3cc699;
          if (_0x53ded5[_0x48a285(0x157)] === _0x48a285(0x1e6)) _0x271554();
          else
            (_0x53ded5[_0x48a285(0x157)] === _0x48a285(0x194) ||
              _0x53ded5["state"] === _0x48a285(0x23a)) &&
              _0x2adf41();
        })
        [_0x3cc699(0x144)]((_0x3ba118) => {
          _0x2adf41();
        })
    : _0x2adf41();
}
export function trackAudio(_0x107297, _0x141cd2, _0x13bf2d) {
  const _0x51330a = a2_0x3dad;
  if (
    "mediaDevices" in navigator &&
    (navigator[_0x51330a(0x1c2)]["getUserMedia"] ||
      navigator[_0x51330a(0x1c2)]["enumerateDevices"])
  )
    audioMain(_0x107297, _0x141cd2, _0x13bf2d);
  else
    (_0x51330a(0x1ae) in window || _0x51330a(0x2d4) in window) &&
    _0x51330a(0x1c2) in navigator
      ? audioMain(_0x107297, _0x141cd2, _0x13bf2d)
      : console[_0x51330a(0x130)](
          "Web\x20Audio\x20API\x20or\x20mediaDevices\x20is\x20not\x20supported\x20in\x20this\x20browser.",
        );
}
var isCanvasSupported = function () {
  const _0x2e4f8e = a2_0x3dad;
  var _0x37c78d = document[_0x2e4f8e(0x2b3)](_0x2e4f8e(0x272));
  return !!(_0x37c78d["getContext"] && _0x37c78d[_0x2e4f8e(0x22e)]("2d"));
};
export function trackCanvas(_0x238783, _0x2e05e5, _0x30c72b) {
  const _0x402542 = a2_0x3dad,
    _0x3bd67d = {
      visitorId: _0x238783,
      sessionId: _0x2e05e5,
      webMain: {
        eventName: _0x402542(0x176),
        canvasSupported: isCanvasSupported(),
        pageName: window["location"][_0x402542(0x222)],
        timestamp: Date["now"](),
      },
    };
  addDataToEvents(_0x3bd67d, _0x30c72b);
}
export function trackCookiesEnabled(_0x3037f3, _0x5191d3, _0x5a55df) {
  const _0x7caf00 = a2_0x3dad,
    _0x2bf13e = {
      visitorId: _0x3037f3,
      sessionId: _0x5191d3,
      webMain: {
        eventName: "cookiesEnabled",
        timestamp: Date[_0x7caf00(0x267)](),
        pageName: window[_0x7caf00(0x204)][_0x7caf00(0x222)],
        cookies: navigator[_0x7caf00(0x260)] ? "Enabled" : _0x7caf00(0x299),
      },
    };
  addDataToEvents(_0x2bf13e, _0x5a55df);
}
export function trackDeviceMemory(_0x43d5db, _0x524dbc, _0x33aef4) {
  function _0x36e169() {
    const _0x307f33 = a2_0x3dad,
      _0xe3e149 = navigator[_0x307f33(0x1ed)] || _0x307f33(0xc5),
      _0xbf479f = {
        visitorId: _0x43d5db,
        sessionId: _0x524dbc,
        webMain: {
          eventName: _0x307f33(0x20b),
          deviceMemory: _0xe3e149,
          pageName: window[_0x307f33(0x204)][_0x307f33(0x222)],
          timestamp: Date[_0x307f33(0x267)](),
        },
      };
    addDataToEvents(_0xbf479f, _0x33aef4);
  }
  _0x36e169();
}
export function trackDisplaySettings(_0x13b27f, _0x5dd7d9, _0x11e8bb) {
  function _0xb8132f() {
    const _0x516305 = a2_0x3dad,
      _0x1d87f2 = {
        visitorId: _0x13b27f,
        sessionId: _0x5dd7d9,
        webMain: {
          eventName: "displaySettings",
          displaySettingsResolution:
            window[_0x516305(0x290)][_0x516305(0x160)] +
            "x" +
            window[_0x516305(0x290)][_0x516305(0x220)],
          displaySettingsMaxTouchPoints: navigator[_0x516305(0x2bb)],
          displaySettingsColorDepth: window[_0x516305(0x290)][_0x516305(0x2b1)],
          pageName: window[_0x516305(0x204)][_0x516305(0x222)],
          timestamp: Date[_0x516305(0x267)](),
        },
      };
    addDataToEvents(_0x1d87f2, _0x11e8bb);
  }
  _0xb8132f();
}
export function trackDynamicScripts(_0x2b8f08, _0xa3e684, _0x3ae9a4) {
  function _0x38f778(_0x269264) {
    const _0x17ffa1 = a2_0x3dad;
    _0x269264[_0x17ffa1(0x1b2)]((_0x4f4b26) => {
      const _0x3484ff = _0x17ffa1;
      _0x4f4b26[_0x3484ff(0x1ce)] === "childList" &&
        _0x4f4b26[_0x3484ff(0xdf)][_0x3484ff(0x1b2)]((_0x23dbf8) => {
          const _0x11411e = _0x3484ff;
          if (_0x23dbf8[_0x11411e(0x26c)] === _0x11411e(0x219)) {
            const _0x5f389b = {
              visitorId: _0x2b8f08,
              sessionId: _0xa3e684,
              webMain: {
                eventName: "scriptLoaded",
                event: "Script\x20dynamically\x20loaded",
                src: _0x23dbf8[_0x11411e(0xee)],
                type: _0x23dbf8["type"],
                pageName: window[_0x11411e(0x204)][_0x11411e(0x222)],
                timestamp: Date[_0x11411e(0x267)](),
              },
            };
            addDataToEvents(_0x5f389b, _0x3ae9a4);
          }
        });
    });
  }
  const _0x36d46d = new MutationObserver(_0x38f778);
  _0x36d46d["observe"](document["documentElement"], {
    childList: !![],
    subtree: !![],
  });
}
export function trackFonts(_0x29a84e, _0x18f004, _0x247a9f) {
  const _0x129a76 = a2_0x3dad;
  function _0x4f5b54() {
    const _0x38966b = a2_0x3dad,
      _0x2c9522 = [];
    document[_0x38966b(0x174)]["forEach"]((_0x22a673) => {
      const _0x51fe0b = _0x38966b,
        _0x1a6586 = {
          name: _0x22a673[_0x51fe0b(0x18e)],
          style: _0x22a673["style"],
          weight: _0x22a673[_0x51fe0b(0x240)],
          stretch: _0x22a673[_0x51fe0b(0xbb)],
          unicodeRange: _0x22a673[_0x51fe0b(0x253)],
        };
      _0x2c9522[_0x51fe0b(0x210)](_0x1a6586);
    });
    const _0x34c865 = {
      visitorId: _0x29a84e,
      sessionId: _0x18f004,
      fonts: _0x2c9522,
      webMain: {
        eventName: "fonts",
        pageName: window[_0x38966b(0x204)][_0x38966b(0x222)],
        timestamp: Date["now"](),
      },
    };
    addDataToEvents(_0x34c865, _0x247a9f);
  }
  document[_0x129a76(0x174)] ? _0x4f5b54() : console["log"](_0x129a76(0x188));
}
const globalObservedForms = new WeakSet();
export function trackFormTime(_0xa4dce9, _0x43cb6d, _0x564486, _0x151b9d = {}) {
  const {
      submitId: _0x874c28,
      emailId: _0x453fb1,
      mobileId: _0x171449,
    } = _0x151b9d,
    _0x548885 = globalObservedForms,
    _0x2d499e = () => {
      const _0x502ba8 = a2_0x3dad,
        _0xa5661b = document[_0x502ba8(0x13b)](_0x874c28);
      if (!_0xa5661b) return;
      const _0x59dbae = _0xa5661b[_0x502ba8(0x1e1)](_0x502ba8(0x13c));
      if (!_0x59dbae) return;
      if (_0x548885["has"](_0x59dbae)) return;
      _0x548885[_0x502ba8(0x137)](_0x59dbae);
      let _0x4069f5, _0x122983;
      _0x59dbae[_0x502ba8(0x122)]("focusin", () => {
        !_0x4069f5 && (_0x4069f5 = new Date());
      }),
        _0xa5661b["addEventListener"](_0x502ba8(0xe0), () => {
          const _0x27b835 = _0x502ba8,
            _0x6af0e3 = document[_0x27b835(0x13b)](_0x453fb1),
            _0x48dd2a = _0x6af0e3 ? _0x6af0e3[_0x27b835(0x2b2)] : null,
            _0x42d7df = document["getElementById"](_0x171449),
            _0x5c9a67 = _0x42d7df
              ? _0x42d7df[_0x27b835(0x2b2)][_0x27b835(0x27f)](/\D/g, "")
              : null;
          _0x122983 = new Date();
          if (_0x4069f5 && _0x122983) {
            const _0x1fd5fd = (_0x122983 - _0x4069f5) / 0x3e8,
              _0x4dd649 = {
                visitorId: _0xa4dce9,
                sessionId: _0x43cb6d,
                webMain: {
                  eventName: _0x27b835(0x16e),
                  timeTaken: _0x1fd5fd,
                  pageName: window["location"][_0x27b835(0x222)],
                  timestamp: Date[_0x27b835(0x267)](),
                  email: _0x48dd2a,
                  ip: globalIp,
                  mobile: _0x5c9a67,
                },
              };
            addDataToEvents(_0x4dd649, _0x564486),
              (_0x4069f5 = null),
              (_0x122983 = null);
          }
        });
    },
    _0x444f21 = () => {
      const _0x2ea859 = a2_0x3dad,
        _0x1801c5 = new MutationObserver((_0x11e3b4) => {
          const _0x180aea = a2_0x3dad;
          for (const _0x516f81 of _0x11e3b4) {
            if (_0x516f81[_0x180aea(0x1ce)] === _0x180aea(0x1f6))
              for (const _0x5e3ad0 of _0x516f81[_0x180aea(0xdf)]) {
                if (_0x5e3ad0 instanceof HTMLElement) {
                  const _0x33ebe5 =
                    _0x5e3ad0[_0x180aea(0x236)]?.("#" + _0x874c28) ||
                    (_0x5e3ad0["id"] === _0x874c28 ? _0x5e3ad0 : null);
                  _0x33ebe5 && _0x2d499e();
                }
              }
          }
        });
      _0x1801c5[_0x2ea859(0x27a)](document[_0x2ea859(0x1ca)], {
        childList: !![],
        subtree: !![],
      });
    };
  _0x444f21(), _0x2d499e();
}
export function trackGraphicCard(_0x520fbc, _0x32c4ea, _0x5d7259) {
  const _0x37b548 = a2_0x3dad;
  var _0x16e39b = function () {
      const _0x32b3c7 = a2_0x3dad;
      var _0x4f159a = document[_0x32b3c7(0x2b3)](_0x32b3c7(0x272)),
        _0x51dca2 = null;
      try {
        _0x51dca2 =
          _0x4f159a[_0x32b3c7(0x22e)](_0x32b3c7(0x230)) ||
          _0x4f159a[_0x32b3c7(0x22e)](_0x32b3c7(0x2b9));
      } catch (_0x330d5d) {}
      return !_0x51dca2 && (_0x51dca2 = null), _0x51dca2;
    },
    _0x489728 = function (_0x47b7c4) {
      const _0x2518b8 = a2_0x3dad;
      var _0x101eaf = _0x47b7c4[_0x2518b8(0x255)](_0x2518b8(0x110));
      _0x101eaf != null && _0x101eaf[_0x2518b8(0x2c6)]();
    },
    _0xe879b3 = function () {
      const _0xe76e36 = a2_0x3dad;
      try {
        var _0x8efe4 = _0x16e39b(),
          _0x5c0ba1 = _0x8efe4["getExtension"]("WEBGL_debug_renderer_info"),
          _0xa682e2 =
            _0x8efe4["getParameter"](_0x5c0ba1[_0xe76e36(0x191)]) +
            "~" +
            _0x8efe4[_0xe76e36(0xc1)](_0x5c0ba1[_0xe76e36(0x1b6)]);
        return _0x489728(_0x8efe4), _0xa682e2;
      } catch (_0x25146f) {
        return null;
      }
    };
  function _0x2129f8(_0x4b371e) {
    const _0x34e9c7 = a2_0x3dad,
      _0x60f94 = {
        visitorId: _0x520fbc,
        sessionId: _0x32c4ea,
        webMain: {
          eventName: _0x34e9c7(0x173),
          graphicCardRenderer: _0x4b371e,
          webGLVendorAndRenderer: _0xe879b3(),
          pageName: window[_0x34e9c7(0x204)][_0x34e9c7(0x222)],
          timestamp: Date[_0x34e9c7(0x267)](),
        },
      };
    addDataToEvents(_0x60f94, _0x5d7259);
  }
  if (typeof WebGLRenderingContext !== _0x37b548(0x2a9)) {
    const _0x443477 = document[_0x37b548(0x2b3)]("canvas"),
      _0x5e06d0 =
        _0x443477[_0x37b548(0x22e)](_0x37b548(0x230)) ||
        _0x443477[_0x37b548(0x22e)](_0x37b548(0x2b9)),
      _0x3ad109 =
        _0x5e06d0 && _0x5e06d0[_0x37b548(0xc1)](_0x5e06d0["RENDERER"]);
    _0x3ad109 ? _0x2129f8(_0x3ad109) : console["log"](_0x37b548(0x20d));
  } else
    console[_0x37b548(0x130)](
      "WebGL\x20not\x20supported\x20by\x20this\x20browser.",
    );
}
async function getGlobalIPAddress() {
  const _0xc0f18d = a2_0x3dad;
  try {
    const _0xe867d6 = await fetch(_0xc0f18d(0xd8)),
      _0x34538e = await _0xe867d6[_0xc0f18d(0x202)]();
    return _0x34538e["ip"] || "";
  } catch (_0x2a5060) {
    return console[_0xc0f18d(0x235)](_0xc0f18d(0xd9), _0x2a5060), "";
  }
}
async function getIPAddresses(_0x3730e9, _0x451efd, _0x4e27e2) {
  const _0x2b5ede = a2_0x3dad,
    _0x5a245d = await getGlobalIPAddress();
  globalIp = _0x5a245d;
  const _0x2a0dc1 = {
    visitorId: _0x3730e9,
    sessionId: _0x451efd,
    webMain: {
      eventName: _0x2b5ede(0x1b1),
      globalIP: _0x5a245d,
      pageName: window[_0x2b5ede(0x204)][_0x2b5ede(0x222)],
      timestamp: Date[_0x2b5ede(0x267)](),
    },
  };
  addDataToEvents(_0x2a0dc1, _0x4e27e2);
}
export function trackIP(_0x8ffe65, _0x56954f, _0x45d618) {
  getIPAddresses(_0x8ffe65, _0x56954f, _0x45d618);
}
var langCodes = {
  af: a2_0x297a8d(0xc9),
  sq: a2_0x297a8d(0xc4),
  an: a2_0x297a8d(0x269),
  ar: a2_0x297a8d(0x1cf),
  "ar-dz": "Arabic\x20(Algeria)",
  "ar-bh": a2_0x297a8d(0x12b),
  "ar-eg": a2_0x297a8d(0x114),
  "ar-iq": a2_0x297a8d(0x226),
  "ar-jo": a2_0x297a8d(0x1bd),
  "ar-kw": a2_0x297a8d(0x23b),
  "ar-lb": a2_0x297a8d(0x179),
  "ar-ly": a2_0x297a8d(0x1c5),
  "ar-ma": "Arabic\x20(Morocco)",
  "ar-om": a2_0x297a8d(0x274),
  "ar-qa": "Arabic\x20(Qatar)",
  "ar-sa": a2_0x297a8d(0x116),
  "ar-sy": a2_0x297a8d(0x1e2),
  "ar-tn": a2_0x297a8d(0xde),
  "ar-ae": "Arabic\x20(U.A.E.)",
  "ar-ye": a2_0x297a8d(0x106),
  hy: a2_0x297a8d(0x252),
  as: a2_0x297a8d(0x1bc),
  ast: a2_0x297a8d(0x1d5),
  az: a2_0x297a8d(0x287),
  eu: a2_0x297a8d(0x26d),
  bg: a2_0x297a8d(0xcd),
  be: "Belarusian",
  bn: a2_0x297a8d(0x1a4),
  bs: a2_0x297a8d(0x2d0),
  br: a2_0x297a8d(0x24f),
  bg: a2_0x297a8d(0xcd),
  my: a2_0x297a8d(0x24c),
  ca: a2_0x297a8d(0x17b),
  ch: a2_0x297a8d(0xf2),
  ce: "Chechen",
  zh: a2_0x297a8d(0x286),
  "zh-hk": a2_0x297a8d(0x1ec),
  "zh-cn": "Chinese\x20(PRC)",
  "zh-sg": a2_0x297a8d(0x11b),
  "zh-tw": a2_0x297a8d(0x16c),
  cv: a2_0x297a8d(0x2a1),
  co: a2_0x297a8d(0x121),
  cr: a2_0x297a8d(0x1d8),
  hr: a2_0x297a8d(0x147),
  cs: "Czech",
  da: a2_0x297a8d(0xe6),
  nl: "Dutch\x20(Standard)",
  "nl-be": a2_0x297a8d(0x1f5),
  en: "English",
  "en-au": a2_0x297a8d(0x1b0),
  "en-bz": a2_0x297a8d(0x19c),
  "en-ca": a2_0x297a8d(0x10a),
  "en-ie": "English\x20(Ireland)",
  "en-jm": "English\x20(Jamaica)",
  "en-nz": a2_0x297a8d(0x225),
  "en-ph": a2_0x297a8d(0x22f),
  "en-za": a2_0x297a8d(0x105),
  "en-tt": a2_0x297a8d(0x2c8),
  "en-gb": a2_0x297a8d(0x12e),
  "en-us": a2_0x297a8d(0x23c),
  "en-zw": a2_0x297a8d(0x1f2),
  eo: a2_0x297a8d(0x279),
  et: a2_0x297a8d(0x138),
  fo: a2_0x297a8d(0x2b0),
  fa: a2_0x297a8d(0x2bf),
  fj: a2_0x297a8d(0x254),
  fi: a2_0x297a8d(0x17a),
  fr: "French\x20(Standard)",
  "fr-be": a2_0x297a8d(0x15e),
  "fr-ca": a2_0x297a8d(0x1c1),
  "fr-fr": "French\x20(France)",
  "fr-lu": a2_0x297a8d(0x2be),
  "fr-mc": a2_0x297a8d(0x12d),
  "fr-ch": a2_0x297a8d(0x238),
  fy: a2_0x297a8d(0x150),
  fur: a2_0x297a8d(0x277),
  gd: "Gaelic\x20(Scots)",
  "gd-ie": a2_0x297a8d(0x2c7),
  gl: a2_0x297a8d(0x283),
  ka: "Georgian",
  de: a2_0x297a8d(0x1cd),
  "de-at": a2_0x297a8d(0x103),
  "de-de": a2_0x297a8d(0x28a),
  "de-li": a2_0x297a8d(0x298),
  "de-lu": a2_0x297a8d(0x295),
  "de-ch": a2_0x297a8d(0x285),
  el: a2_0x297a8d(0x1ea),
  gu: a2_0x297a8d(0xb5),
  ht: a2_0x297a8d(0x10f),
  he: a2_0x297a8d(0xfb),
  hi: a2_0x297a8d(0xfe),
  hu: a2_0x297a8d(0x284),
  is: "Icelandic",
  id: "Indonesian",
  iu: a2_0x297a8d(0x20a),
  ga: "Irish",
  it: a2_0x297a8d(0x1c6),
  "it-ch": a2_0x297a8d(0x2cd),
  ja: a2_0x297a8d(0x24b),
  kn: a2_0x297a8d(0x1c4),
  ks: "Kashmiri",
  kk: a2_0x297a8d(0x101),
  km: a2_0x297a8d(0x1cc),
  ky: a2_0x297a8d(0xb9),
  tlh: a2_0x297a8d(0x1d2),
  ko: a2_0x297a8d(0x162),
  "ko-kp": a2_0x297a8d(0x2c4),
  "ko-kr": a2_0x297a8d(0x228),
  la: a2_0x297a8d(0x195),
  lv: a2_0x297a8d(0xed),
  lt: a2_0x297a8d(0xec),
  lb: "Luxembourgish",
  mk: a2_0x297a8d(0xcf),
  ms: "Malay",
  ml: "Malayalam",
  mt: "Maltese",
  mi: "Maori",
  mr: a2_0x297a8d(0x186),
  mo: a2_0x297a8d(0xf3),
  nv: a2_0x297a8d(0x211),
  ng: a2_0x297a8d(0x22c),
  ne: a2_0x297a8d(0x123),
  no: a2_0x297a8d(0x143),
  nb: a2_0x297a8d(0x151),
  nn: "Norwegian\x20(Nynorsk)",
  oc: a2_0x297a8d(0x2cf),
  or: a2_0x297a8d(0x26b),
  om: a2_0x297a8d(0x1fe),
  fa: a2_0x297a8d(0x14b),
  "fa-ir": a2_0x297a8d(0x2c0),
  pl: a2_0x297a8d(0x15c),
  pt: a2_0x297a8d(0x2a6),
  "pt-br": a2_0x297a8d(0x1fc),
  pa: a2_0x297a8d(0xc7),
  "pa-in": a2_0x297a8d(0x1a3),
  "pa-pk": "Punjabi\x20(Pakistan)",
  qu: "Quechua",
  rm: "Rhaeto-Romanic",
  ro: "Romanian",
  "ro-mo": a2_0x297a8d(0x132),
  ru: a2_0x297a8d(0x25f),
  "ru-mo": a2_0x297a8d(0x1e7),
  sz: a2_0x297a8d(0x1b5),
  sg: a2_0x297a8d(0x297),
  sa: a2_0x297a8d(0x262),
  sc: "Sardinian",
  gd: a2_0x297a8d(0x223),
  sd: a2_0x297a8d(0x1c0),
  si: "Singhalese",
  sr: a2_0x297a8d(0x11a),
  sk: "Slovak",
  sl: "Slovenian",
  so: a2_0x297a8d(0x282),
  sb: a2_0x297a8d(0xd2),
  es: a2_0x297a8d(0x2aa),
  "es-ar": a2_0x297a8d(0x1cb),
  "es-bo": "Spanish\x20(Bolivia)",
  "es-cl": a2_0x297a8d(0x155),
  "es-co": a2_0x297a8d(0x288),
  "es-cr": "Spanish\x20(Costa\x20Rica)",
  "es-do": a2_0x297a8d(0xfc),
  "es-ec": "Spanish\x20(Ecuador)",
  "es-sv": a2_0x297a8d(0x128),
  "es-gt": a2_0x297a8d(0x270),
  "es-hn": "Spanish\x20(Honduras)",
  "es-mx": a2_0x297a8d(0x239),
  "es-ni": a2_0x297a8d(0x1fa),
  "es-pa": a2_0x297a8d(0x172),
  "es-py": a2_0x297a8d(0x2ce),
  "es-pe": "Spanish\x20(Peru)",
  "es-pr": a2_0x297a8d(0x112),
  "es-es": a2_0x297a8d(0x19a),
  "es-uy": a2_0x297a8d(0x29c),
  "es-ve": a2_0x297a8d(0x218),
  sx: a2_0x297a8d(0x1da),
  sw: a2_0x297a8d(0x10e),
  sv: a2_0x297a8d(0x25d),
  "sv-fi": a2_0x297a8d(0x1b8),
  "sv-sv": a2_0x297a8d(0x180),
  ta: a2_0x297a8d(0x200),
  tt: a2_0x297a8d(0x11c),
  te: a2_0x297a8d(0x14a),
  th: a2_0x297a8d(0x2ac),
  tig: a2_0x297a8d(0x1a8),
  ts: a2_0x297a8d(0x1db),
  tn: "Tswana",
  tr: a2_0x297a8d(0x1ff),
  tk: "Turkmen",
  uk: a2_0x297a8d(0x2b6),
  hsb: a2_0x297a8d(0x292),
  ur: a2_0x297a8d(0x129),
  ve: a2_0x297a8d(0x2d3),
  vi: a2_0x297a8d(0x2cb),
  vo: a2_0x297a8d(0x1de),
  wa: a2_0x297a8d(0x2bd),
  cy: a2_0x297a8d(0xd5),
  xh: a2_0x297a8d(0x10d),
  ji: "Yiddish",
  zu: a2_0x297a8d(0x2ca),
};
export function trackBrowserLanguages(_0x3cf061, _0xee5965, _0x3085d3) {
  const _0x59bf80 = a2_0x297a8d,
    _0x1c8019 = navigator[_0x59bf80(0x250)] || [navigator[_0x59bf80(0xbe)]] || [
        "Unknown",
      ],
    _0x599142 = _0x1c8019["map"](
      (_0x11836e) => langCodes[_0x11836e["toLowerCase"]()] || _0x11836e,
    ),
    _0x4c7402 = {
      visitorId: _0x3cf061,
      sessionId: _0xee5965,
      webMain: {
        eventName: _0x59bf80(0xdc),
        timestamp: Date[_0x59bf80(0x267)](),
        pageName: window[_0x59bf80(0x204)][_0x59bf80(0x222)],
        languages: _0x599142,
      },
    };
  addDataToEvents(_0x4c7402, _0x3085d3);
}
function localStorageEvents(_0x4da633, _0x4a6e39) {
  const _0x451147 = a2_0x297a8d,
    _0x3633fa = {
      setItem: localStorage[_0x451147(0xd6)][_0x451147(0x1f1)](localStorage),
      getItem: localStorage[_0x451147(0xd4)][_0x451147(0x1f1)](localStorage),
      removeItem: localStorage["removeItem"][_0x451147(0x1f1)](localStorage),
      clear: localStorage[_0x451147(0x1e4)][_0x451147(0x1f1)](localStorage),
    };
  var _0x2492b6 = {};
  const _0x55662b = new Proxy(_0x3633fa["setItem"], {
      apply(_0x2eb8e9, _0x2e3707, _0x598b2e) {
        const _0x3d260e = _0x451147;
        if (_0x598b2e[0x0] !== "_grecaptcha") {
          const _0x11b4c3 = new CustomEvent(_0x3d260e(0x1bf), {
            detail: {
              visitorId: _0x4da633,
              sessionId: _0x4a6e39,
              webMain: {
                eventName: _0x3d260e(0x18c),
                event:
                  _0x3633fa[_0x3d260e(0xd4)](_0x598b2e[0x0]) === null
                    ? _0x3d260e(0x11f)
                    : _0x3d260e(0x28f),
                storageKey: _0x598b2e[0x0],
                storageEventOldValue: _0x3633fa["getItem"](_0x598b2e[0x0]),
                storageEventNewValue: _0x598b2e[0x1],
                pageName: window["location"][_0x3d260e(0x222)],
                timestamp: Date[_0x3d260e(0x267)](),
              },
            },
          });
          return (
            (_0x2492b6[_0x598b2e[0x0]] = _0x598b2e[0x1]),
            window["dispatchEvent"](_0x11b4c3),
            Reflect[_0x3d260e(0x28c)](_0x2eb8e9, _0x2e3707, _0x598b2e)
          );
        }
      },
    }),
    _0xf3cc18 = new Proxy(_0x3633fa[_0x451147(0x1ef)], {
      apply(_0x80075, _0x489f84, _0x3876ef) {
        const _0x5c4396 = _0x451147,
          _0x3382cf = _0x3876ef[0x0];
        delete _0x2492b6[_0x3382cf];
        const _0x3409dc = new CustomEvent(_0x5c4396(0x1bf), {
          detail: {
            visitorId: _0x4da633,
            sessionId: _0x4a6e39,
            webMain: {
              eventName: _0x5c4396(0x18c),
              event: _0x5c4396(0x2b8),
              storageKey: _0x3382cf,
              pageName: window[_0x5c4396(0x204)][_0x5c4396(0x222)],
              timestamp: Date[_0x5c4396(0x267)](),
            },
          },
        });
        return (
          window[_0x5c4396(0x243)](_0x3409dc),
          Reflect[_0x5c4396(0x28c)](_0x80075, _0x489f84, _0x3876ef)
        );
      },
    }),
    _0x2558c7 = new Proxy(_0x3633fa[_0x451147(0x1e4)], {
      apply(_0x5980bb, _0x4c93fd, _0x4c4667) {
        const _0x141c0d = _0x451147;
        Object[_0x141c0d(0x258)](_0x2492b6)[_0x141c0d(0x1b2)]((_0x4c59ab) => {
          const _0x138682 = _0x141c0d;
          _0x2492b6[_0x4c59ab] = localStorage[_0x138682(0xd4)](_0x4c59ab);
        });
        const _0x42f5de = new CustomEvent("localstorage", {
          detail: {
            visitorId: _0x4da633,
            sessionId: _0x4a6e39,
            webMain: {
              event: _0x141c0d(0x1d4),
              clearedKeys: _0x2492b6,
              pageName: window[_0x141c0d(0x204)][_0x141c0d(0x222)],
              timestamp: Date["now"](),
            },
          },
        });
        return (
          window[_0x141c0d(0x243)](_0x42f5de),
          (_0x2492b6 = {}),
          Reflect["apply"](_0x5980bb, _0x4c93fd, _0x4c4667)
        );
      },
    });
  Object[_0x451147(0xd0)](window, "localStorage", {
    value: Object[_0x451147(0xc6)]({}, _0x3633fa, {
      setItem: _0x55662b,
      removeItem: _0xf3cc18,
      clear: _0x2558c7,
    }),
  });
}
export function trackLocalStorageChanges(_0x3b2745, _0x55ba2a, _0x2fbc87) {
  const _0x2dac20 = a2_0x297a8d;
  localStorageEvents(_0x3b2745, _0x55ba2a, _0x2fbc87),
    window[_0x2dac20(0x122)]("localstorage", function (_0x1839a) {
      const _0x2c6df1 = _0x2dac20;
      addDataToEvents(_0x1839a[_0x2c6df1(0x21c)], _0x2fbc87);
    });
}
function sessionStorageEvents(_0x52a7cb, _0x44dc5c) {
  const _0x4be314 = a2_0x297a8d,
    _0x462f69 = {
      setItem:
        sessionStorage[_0x4be314(0xd6)][_0x4be314(0x1f1)](sessionStorage),
      getItem: sessionStorage["getItem"][_0x4be314(0x1f1)](sessionStorage),
      removeItem:
        sessionStorage[_0x4be314(0x1ef)][_0x4be314(0x1f1)](sessionStorage),
      clear: sessionStorage[_0x4be314(0x1e4)][_0x4be314(0x1f1)](sessionStorage),
    };
  var _0x2e438b = {};
  const _0xd48d3f = new Proxy(_0x462f69["setItem"], {
      apply(_0x201008, _0x25b3e4, _0x403512) {
        const _0x2272e4 = _0x4be314,
          _0x12d867 = new CustomEvent(_0x2272e4(0x1be), {
            detail: {
              visitorId: _0x52a7cb,
              sessionId: _0x44dc5c,
              webMain: {
                eventName: _0x2272e4(0x181),
                event:
                  _0x462f69[_0x2272e4(0xd4)](_0x403512[0x0]) === null
                    ? "Key\x20set"
                    : "Key\x20update",
                storageKey: _0x403512[0x0],
                storageEventOldValue: _0x462f69["getItem"](_0x403512[0x0]),
                storageEventNewValue: _0x403512[0x1],
                pageName: window["location"][_0x2272e4(0x222)],
                timestamp: Date["now"](),
              },
            },
          });
        return (
          (_0x2e438b[_0x403512[0x0]] = _0x403512[0x1]),
          window[_0x2272e4(0x243)](_0x12d867),
          Reflect["apply"](_0x201008, _0x25b3e4, _0x403512)
        );
      },
    }),
    _0x1917ef = new Proxy(_0x462f69[_0x4be314(0x1ef)], {
      apply(_0x51dec2, _0x2b624d, _0x3e4017) {
        const _0x5ab80a = _0x4be314,
          _0x4d4eab = _0x3e4017[0x0];
        delete _0x2e438b[_0x4d4eab];
        const _0x227dfb = new CustomEvent(_0x5ab80a(0x1be), {
          detail: {
            visitorId: _0x52a7cb,
            sessionId: _0x44dc5c,
            webMain: {
              eventName: _0x5ab80a(0x181),
              event: "Key\x20removed",
              pageName: window[_0x5ab80a(0x204)][_0x5ab80a(0x222)],
              storageKey: _0x4d4eab,
              timestamp: Date[_0x5ab80a(0x267)](),
            },
          },
        });
        return (
          window[_0x5ab80a(0x243)](_0x227dfb),
          Reflect[_0x5ab80a(0x28c)](_0x51dec2, _0x2b624d, _0x3e4017)
        );
      },
    }),
    _0x3b7c06 = new Proxy(_0x462f69[_0x4be314(0x1e4)], {
      apply(_0x454c29, _0x243939, _0x5c7216) {
        const _0x2caef4 = _0x4be314;
        Object[_0x2caef4(0x258)](_0x2e438b)[_0x2caef4(0x1b2)]((_0x2049e3) => {
          const _0x49ed9b = _0x2caef4;
          _0x2e438b[_0x2049e3] = sessionStorage[_0x49ed9b(0xd4)](_0x2049e3);
        });
        const _0x58ab40 = new CustomEvent(_0x2caef4(0x1be), {
          detail: {
            visitorId: _0x52a7cb,
            sessionId: _0x44dc5c,
            webMain: {
              event: _0x2caef4(0x1d4),
              eventName: _0x2caef4(0x181),
              pageName: window[_0x2caef4(0x204)][_0x2caef4(0x222)],
              storageKey: _0x2e438b,
              timestamp: Date[_0x2caef4(0x267)](),
            },
          },
        });
        return (
          window[_0x2caef4(0x243)](_0x58ab40),
          (_0x2e438b = {}),
          Reflect["apply"](_0x454c29, _0x243939, _0x5c7216)
        );
      },
    });
  Object[_0x4be314(0xd0)](window, _0x4be314(0x14e), {
    value: Object["assign"]({}, _0x462f69, {
      setItem: _0xd48d3f,
      removeItem: _0x1917ef,
      clear: _0x3b7c06,
    }),
  });
}
export function trackSessionStorageChanges(_0x1f61e1, _0x2ee4be, _0x57b1f0) {
  const _0x24b89d = a2_0x297a8d;
  sessionStorageEvents(_0x1f61e1, _0x2ee4be),
    window["addEventListener"](_0x24b89d(0x1be), function (_0x3e04db) {
      const _0x1d7cbc = _0x24b89d;
      console["log"](_0x1d7cbc(0x2ba), _0x3e04db["detail"]),
        addDataToEvents(_0x3e04db[_0x1d7cbc(0x21c)], _0x57b1f0);
    });
}
export function trackLocation(_0x13a3d0, _0x3b7f69, _0x506ca3) {
  const _0x1d320a = a2_0x297a8d;
  function _0x206f9f(_0x526eff) {
    const _0xee3658 = a2_0x3dad,
      { latitude: _0x5e615c, longitude: _0x1457d9 } = _0x526eff["coords"],
      _0x2acce2 = {
        visitorId: _0x13a3d0,
        sessionId: _0x3b7f69,
        webMain: {
          eventName: _0xee3658(0x2cc),
          pageName: window["location"][_0xee3658(0x222)],
          locationDataLatitude: _0x5e615c,
          locationDataLongitude: _0x1457d9,
          timestamp: Date[_0xee3658(0x267)](),
        },
      };
    addDataToEvents(_0x2acce2, _0x506ca3);
  }
  function _0x3bb872() {
    const _0x4e717e = a2_0x3dad,
      _0xf248da = {
        visitorId: _0x13a3d0,
        sessionId: _0x3b7f69,
        webMain: {
          pageName: window[_0x4e717e(0x204)][_0x4e717e(0x222)],
          locationDataPermission: _0x4e717e(0x215),
          timestamp: Date["now"](),
        },
      };
    addDataToEvents(_0xf248da, _0x506ca3);
  }
  if (navigator[_0x1d320a(0x1d6)] && navigator["permissions"][_0x1d320a(0x232)])
    navigator[_0x1d320a(0x1d6)]
      ["query"]({ name: _0x1d320a(0x2a7) })
      [_0x1d320a(0x2d5)]((_0x349e4f) => {
        const _0x1bc869 = _0x1d320a;
        if (_0x349e4f[_0x1bc869(0x157)] === _0x1bc869(0x1e6))
          navigator[_0x1bc869(0x2a7)]["getCurrentPosition"](_0x206f9f);
        else
          _0x349e4f["state"] === _0x1bc869(0x194)
            ? (navigator["geolocation"][_0x1bc869(0xea)](_0x206f9f),
              _0x349e4f[_0x1bc869(0x122)]("change", (_0x2e9cbb) => {
                const _0x23d004 = _0x1bc869;
                _0x2e9cbb[_0x23d004(0xb6)][_0x23d004(0x157)] ===
                  _0x23d004(0x23a) &&
                  (console[_0x23d004(0x130)](
                    "Location\x20permission\x20denied",
                  ),
                  _0x3bb872());
              }))
            : (_0x3bb872(), console["log"](_0x1bc869(0x229)));
      });
  else
    navigator["geolocation"]
      ? navigator[_0x1d320a(0x2a7)][_0x1d320a(0xea)](_0x206f9f)
      : console[_0x1d320a(0x130)](_0x1d320a(0x221));
}
var pressStartTime, pressIntervalId;
function handleLongPress(
  _0x57e210,
  _0x4bab6b,
  _0x26ba9a,
  _0x37a4ce,
  _0x249062,
  _0x468d90,
) {
  const _0x5ee226 = a2_0x297a8d;
  clearInterval(pressIntervalId);
  var _0x1e50c2 = Date[_0x5ee226(0x267)]() - pressStartTime;
  if (_0x1e50c2 > 0x1f4) {
    const _0x2c0169 = {
      visitorId: _0x37a4ce,
      sessionId: _0x249062,
      webMain: {
        eventName: "longPressEvents",
        pageName: window[_0x5ee226(0x204)][_0x5ee226(0x222)],
        event: _0x5ee226(0x201),
        targetId: _0x57e210["id"],
        duration: _0x1e50c2 / 0x3e8,
        screenX: _0x4bab6b,
        screenY: _0x26ba9a,
        timestamp: Date[_0x5ee226(0x267)](),
      },
    };
    addDataToEvents(_0x2c0169, _0x468d90);
  }
}
function handlePressStart(
  _0x1bf67c,
  _0x52d2c0,
  _0x1b5346,
  _0x4fcb71,
  _0x3a5769,
  _0x35f0b4,
) {
  const _0x448859 = a2_0x297a8d;
  (pressStartTime = Date[_0x448859(0x267)]()),
    (pressIntervalId = setInterval(function () {
      handleLongPress(
        _0x1bf67c,
        _0x52d2c0,
        _0x1b5346,
        _0x4fcb71,
        _0x3a5769,
        _0x35f0b4,
      );
    }, 0x64));
}
function handlePressEnd(_0x611726, _0x464f14, _0xda40ce, _0x1cf62d, _0x90d963) {
  handleLongPress(_0x611726, _0x464f14, _0xda40ce, _0x1cf62d, _0x90d963),
    clearInterval(pressIntervalId);
}
export function trackLongPressEvents(_0x5efb71, _0xc34382, _0x577d13) {
  const _0x1d3180 = a2_0x297a8d;
  var _0x193723 = document["querySelectorAll"]("*");
  for (
    var _0x39d255 = 0x0;
    _0x39d255 < _0x193723[_0x1d3180(0x213)];
    _0x39d255++
  ) {
    var _0x1d535b = _0x193723[_0x39d255];
    !hasChildren(_0x1d535b) &&
      (_0x1d535b[_0x1d3180(0x122)]("mousedown", function (_0x237226) {
        const _0x234ab1 = _0x1d3180;
        handlePressStart(
          _0x237226[_0x234ab1(0xb6)],
          _0x237226[_0x234ab1(0x217)],
          _0x237226[_0x234ab1(0x281)],
          _0x5efb71,
          _0xc34382,
        );
      }),
      _0x1d535b[_0x1d3180(0x122)]("mouseup", function (_0x40acfe) {
        const _0x2a8d7a = _0x1d3180;
        handlePressEnd(
          _0x40acfe[_0x2a8d7a(0xb6)],
          _0x40acfe[_0x2a8d7a(0x217)],
          _0x40acfe[_0x2a8d7a(0x281)],
          _0x5efb71,
          _0xc34382,
        );
      }));
  }
}
export function trackMediaDevices(_0x32a875, _0xe3be02, _0x33608d) {
  const _0x423937 = a2_0x297a8d;
  function _0x18df85(_0x49cbb2) {
    const _0xd33ac1 = a2_0x3dad,
      _0x1d6fdf = _0x49cbb2[_0xd33ac1(0x124)]((_0x415a60) => ({
        deviceId: _0x415a60[_0xd33ac1(0x1ab)],
        kind: _0x415a60["kind"],
        label: _0x415a60["label"],
      })),
      _0x2b72da = {
        visitorId: _0x32a875,
        sessionId: _0xe3be02,
        mediaDevices: _0x1d6fdf,
        webMain: {
          eventName: _0xd33ac1(0x1c2),
          pageName: window[_0xd33ac1(0x204)]["href"],
          timestamp: Date[_0xd33ac1(0x267)](),
        },
      };
    addDataToEvents(_0x2b72da, _0x33608d);
  }
  navigator[_0x423937(0x1c2)] && navigator[_0x423937(0x1c2)][_0x423937(0x113)]
    ? navigator[_0x423937(0x1c2)]
        ["enumerateDevices"]()
        [_0x423937(0x2d5)]((_0x403208) => {
          _0x18df85(_0x403208);
        })
        [_0x423937(0x144)]((_0x2ea2db) => {
          const _0x469fc6 = _0x423937;
          console[_0x469fc6(0x235)](_0x469fc6(0x2ab), _0x2ea2db);
        })
    : console[_0x423937(0x130)](
        "Media\x20devices\x20API\x20is\x20not\x20supported\x20by\x20this\x20browser.",
      );
}
export function trackNetInfo(_0x21e14c, _0x2a1b51, _0x33b4df) {
  function _0x163caf() {
    const _0x2deb63 = a2_0x3dad;
    let _0x3c6bf3 = _0x2deb63(0x196),
      _0x2793df = 0x0,
      _0x57d350 = _0x2deb63(0x196);
    if (navigator[_0x2deb63(0x14f)]) {
      if (navigator[_0x2deb63(0x14f)]["effectiveType"])
        _0x3c6bf3 = navigator["connection"][_0x2deb63(0x198)];
      else
        navigator[_0x2deb63(0x14f)][_0x2deb63(0x1ce)] &&
          (_0x3c6bf3 = navigator[_0x2deb63(0x14f)][_0x2deb63(0x1ce)]);
      navigator[_0x2deb63(0x14f)][_0x2deb63(0x108)] &&
        (_0x2793df = navigator["connection"]["downlink"]),
        navigator[_0x2deb63(0x14f)][_0x2deb63(0x20c)] &&
          (_0x57d350 = navigator[_0x2deb63(0x14f)][_0x2deb63(0x20c)]);
    }
    const _0x358349 = {
      visitorId: _0x21e14c,
      sessionId: _0x2a1b51,
      webMain: {
        eventName: "netInfoEvents",
        pageName: window[_0x2deb63(0x204)]["href"],
        connectionType: _0x3c6bf3,
        downlinkSpeed: _0x2793df,
        rtt: _0x57d350,
        timestamp: Date[_0x2deb63(0x267)](),
      },
    };
    addDataToEvents(_0x358349, _0x33b4df),
      navigator[_0x2deb63(0x14f)] &&
        navigator[_0x2deb63(0x14f)][_0x2deb63(0x122)] &&
        navigator["connection"][_0x2deb63(0x122)]("change", () => {
          const _0x5e2af0 = _0x2deb63;
          let _0x1f4cfc = _0x5e2af0(0x196),
            _0x32caed = _0x5e2af0(0x196);
          if (navigator["connection"]["effectiveType"])
            _0x1f4cfc = navigator[_0x5e2af0(0x14f)][_0x5e2af0(0x198)];
          else
            navigator[_0x5e2af0(0x14f)][_0x5e2af0(0x1ce)] &&
              (_0x1f4cfc = navigator[_0x5e2af0(0x14f)][_0x5e2af0(0x1ce)]);
          navigator[_0x5e2af0(0x14f)][_0x5e2af0(0x108)] &&
            (_0x32caed = navigator[_0x5e2af0(0x14f)][_0x5e2af0(0x108)]);
          const _0x1161b3 = {
            visitorId: _0x21e14c,
            sessionId: _0x2a1b51,
            webMain: {
              eventName: _0x5e2af0(0x246),
              pageName: window[_0x5e2af0(0x204)]["href"],
              connectionType: _0x1f4cfc,
              downlinkSpeed: _0x32caed,
              rtt: navigator["connection"][_0x5e2af0(0x20c)]
                ? navigator[_0x5e2af0(0x14f)][_0x5e2af0(0x20c)]
                : _0x5e2af0(0x196),
              timestamp: Date["now"](),
            },
          };
          addDataToEvents(_0x1161b3, _0x33b4df);
        });
  }
  _0x163caf();
}
export function trackNumberOfCores(_0xf5a6d, _0x54d325, _0x39cff8) {
  const _0x2b9f7c = a2_0x297a8d,
    _0x7f6d97 = {
      visitorId: _0xf5a6d,
      sessionId: _0x54d325,
      webMain: {
        eventName: _0x2b9f7c(0x22a),
        pageName: window[_0x2b9f7c(0x204)]["href"],
        timestamp: Date[_0x2b9f7c(0x267)](),
        numberOfCores: navigator[_0x2b9f7c(0x2af)] || "Unknown",
      },
    };
  addDataToEvents(_0x7f6d97, _0x39cff8);
}
export function trackOrientation(_0x5e7eec, _0x52a4b6, _0x3ffc5a) {
  const _0x446de3 = a2_0x297a8d;
  let _0x14c680;
  function _0x5d7da3() {
    const _0x30ffa5 = a2_0x3dad,
      _0x2f0636 =
        window["innerWidth"] > window[_0x30ffa5(0xce)]
          ? _0x30ffa5(0xf6)
          : _0x30ffa5(0x185);
    if (_0x14c680 !== _0x2f0636) {
      const _0x46abb9 = {
        visitorId: _0x5e7eec,
        sessionId: _0x52a4b6,
        webMain: {
          eventName: _0x30ffa5(0xc2),
          pageName: window[_0x30ffa5(0x204)][_0x30ffa5(0x222)],
          orientation: _0x2f0636,
          timestamp: Date[_0x30ffa5(0x267)](),
        },
      };
      addDataToEvents(_0x46abb9, _0x3ffc5a), (_0x14c680 = _0x2f0636);
    }
  }
  window[_0x446de3(0x122)](_0x446de3(0x10b), _0x5d7da3),
    window[_0x446de3(0x122)]("resize", _0x5d7da3);
}
export function trackOS(_0x2552e3, _0x30b44c, _0x2ee241) {
  function _0x230ef7() {
    const _0x1836e7 = a2_0x3dad,
      _0x365c43 = navigator[_0x1836e7(0x104)];
    let _0x296b02, _0x2a569a;
    if (_0x365c43[_0x1836e7(0x1e0)](_0x1836e7(0x146)) !== -0x1)
      (_0x296b02 = "Windows"),
        (_0x2a569a = _0x365c43[_0x1836e7(0x12c)](/Windows NT (\d+\.\d+)/)[0x1]);
    else {
      if (_0x365c43[_0x1836e7(0x1e0)]("Mac") !== -0x1)
        (_0x296b02 = "MacOS"),
          (_0x2a569a = _0x365c43["match"](/Mac OS X (\d+\_\d+)/)[0x1][
            "replace"
          ]("_", "."));
      else {
        if (_0x365c43["indexOf"](_0x1836e7(0x23f)) !== -0x1)
          (_0x296b02 = _0x1836e7(0x23f)), (_0x2a569a = "Unknown");
        else {
          if (_0x365c43[_0x1836e7(0x1e0)](_0x1836e7(0x26a)) !== -0x1)
            (_0x296b02 = _0x1836e7(0x26a)),
              (_0x2a569a =
                _0x365c43[_0x1836e7(0x12c)](/Android (\d+\.\d+)/)[0x1]);
          else
            _0x365c43["indexOf"](_0x1836e7(0xf0)) !== -0x1
              ? ((_0x296b02 = "iOS"),
                (_0x2a569a = _0x365c43[_0x1836e7(0x12c)](/OS (\d+_\d+)/)[0x1][
                  "replace"
                ]("_", ".")))
              : ((_0x296b02 = _0x1836e7(0xc5)), (_0x2a569a = "Unknown"));
        }
      }
    }
    const _0x10a134 = {
      visitorId: _0x2552e3,
      sessionId: _0x30b44c,
      webMain: {
        eventName: _0x1836e7(0xd3),
        osType: _0x296b02,
        osVersion: _0x2a569a,
        timestamp: Date[_0x1836e7(0x267)](),
      },
    };
    addDataToEvents(_0x10a134, _0x2ee241);
  }
  _0x230ef7();
}
const trackedElements = new Set(),
  trackerMap = new Map();
function trackAttempts(_0x3a3d71) {
  const _0x1fa151 = a2_0x297a8d,
    _0x5dfc11 = Array[_0x1fa151(0x22b)](_0x3a3d71)
      ? _0x3a3d71[_0x1fa151(0x124)]((_0x4669e7) =>
          document["getElementById"](_0x4669e7),
        )
      : [document[_0x1fa151(0x13b)](_0x3a3d71)],
    _0x576026 = Array(_0x5dfc11["length"])[_0x1fa151(0x17d)](0x0);
  _0x5dfc11[_0x1fa151(0x1b2)]((_0x30b133, _0x22b6d7) => {
    const _0x1cd4a3 = _0x1fa151;
    _0x30b133[_0x1cd4a3(0x122)](_0x1cd4a3(0xe0), function (_0x3898df) {
      _0x576026[_0x22b6d7]++;
    });
  });
  function _0x16903() {
    const _0x25ae06 = _0x1fa151;
    return Array[_0x25ae06(0x22b)](_0x3a3d71)
      ? _0x576026[_0x25ae06(0x1ee)]()
      : _0x576026[0x0];
  }
  function _0x497293() {
    _0x576026["fill"](0x0);
  }
  return { getAttemptCount: _0x16903, resetAttemptCount: _0x497293 };
}
function setupEventListeners(_0x293190) {
  const _0x235193 = a2_0x297a8d;
  _0x293190 && !Array[_0x235193(0x22b)](_0x293190) && (_0x293190 = [_0x293190]),
    _0x293190 &&
      _0x293190[_0x235193(0x1b2)]((_0x4d034d) => {
        const _0x36e571 = _0x235193,
          _0x4f6511 = document[_0x36e571(0x13b)](_0x4d034d);
        if (_0x4f6511 && !trackedElements[_0x36e571(0x140)](_0x4d034d)) {
          const _0x378b66 = trackAttempts(_0x4d034d);
          trackerMap[_0x36e571(0x13e)](_0x4d034d, _0x378b66),
            _0x4f6511[_0x36e571(0x122)](_0x36e571(0xe0), function (_0x178efc) {
              const _0xe689f3 = _0x36e571;
              console[_0xe689f3(0x130)](
                _0xe689f3(0x1f3),
                _0x4d034d,
                ":",
                _0x378b66["getAttemptCount"](),
              );
            }),
            trackedElements[_0x36e571(0x137)](_0x4d034d);
        }
      });
}
function observeOTPMutations(_0x244f98, _0x34768f, _0x5ed4c8, _0x2f17e1) {
  const _0x277aa2 = a2_0x297a8d;
  _0x2f17e1 && !Array[_0x277aa2(0x22b)](_0x2f17e1) && (_0x2f17e1 = [_0x2f17e1]);
  const _0x4cb9d9 = new MutationObserver(function (_0x1eb865) {
    const _0x4c7cc0 = _0x277aa2;
    for (let _0x1caee1 of _0x1eb865) {
      if (_0x1caee1["type"] === _0x4c7cc0(0x1f6)) {
        setupEventListeners(_0x2f17e1);
        const _0x187804 = [...trackedElements][_0x4c7cc0(0x165)](
          (_0x3a6a4c) => !document["getElementById"](_0x3a6a4c),
        );
        _0x187804[_0x4c7cc0(0x213)] > 0x0 &&
          _0x187804[_0x4c7cc0(0x1b2)]((_0x5df128) => {
            const _0x3a5df1 = _0x4c7cc0,
              _0x56a605 = trackerMap[_0x3a5df1(0x214)](_0x5df128),
              _0x173689 = {
                visitorId: _0x244f98,
                sessionId: _0x34768f,
                webMain: {
                  eventName: _0x3a5df1(0x175),
                  pageName: window[_0x3a5df1(0x204)][_0x3a5df1(0x222)],
                  submitId: _0x5df128,
                  otpAttempts: _0x56a605[_0x3a5df1(0xd1)]() + 0x1,
                  timestamp: Date["now"](),
                },
              };
            addDataToEvents(_0x173689, _0x5ed4c8),
              trackedElements["delete"](_0x5df128),
              trackerMap["delete"](_0x5df128);
          });
        break;
      }
    }
  });
  _0x4cb9d9["observe"](document["documentElement"], {
    childList: !![],
    subtree: !![],
  });
}
export function trackOTPAttempts(
  _0x3b2690,
  _0x1a6442,
  _0x19ce01,
  _0x15f46b = {},
) {
  const _0x353953 = a2_0x297a8d;
  setupEventListeners(_0x15f46b[_0x353953(0x13d)]),
    observeOTPMutations(
      _0x3b2690,
      _0x1a6442,
      _0x19ce01,
      _0x15f46b["otpAttempts"],
    );
}
export function trackPermissionsEnabled(_0x546629, _0x16d5b8, _0x53b6a8) {
  async function _0x3e0a2b() {
    const _0x3a5e06 = a2_0x3dad,
      _0x517f6a = {
        location: await _0xbc1491(_0x3a5e06(0x2a7)),
        audio: await _0x259bdd(),
        video: await _0xb7f805(),
        notifications: await _0xbc1491(_0x3a5e06(0x142)),
        storage: _0x5bb15f(),
      },
      _0x58f951 = {
        visitorId: _0x546629,
        sessionId: _0x16d5b8,
        webMain: {
          eventName: _0x3a5e06(0x1e9),
          pageName: window[_0x3a5e06(0x204)][_0x3a5e06(0x222)],
          timestamp: Date[_0x3a5e06(0x267)](),
          permissionsEnabledStorage: _0x5bb15f(),
          permissionsEnabledNotifications: await _0xbc1491(_0x3a5e06(0x142)),
          permissionsEnabledLocation: await _0xbc1491(_0x3a5e06(0x2a7)),
          permissionsEnabledVideo: await _0xb7f805(),
        },
      };
    addDataToEvents(_0x58f951, _0x53b6a8);
  }
  function _0xbc1491(_0x4d38ba) {
    return new Promise((_0x10163c, _0x59254e) => {
      const _0x41ab39 = a2_0x3dad;
      navigator["permissions"]
        ["query"]({ name: _0x4d38ba })
        [_0x41ab39(0x2d5)]((_0x1b7a2d) => {
          const _0x1cb40b = _0x41ab39;
          _0x10163c(_0x1b7a2d[_0x1cb40b(0x157)] === _0x1cb40b(0x1e6));
        })
        [_0x41ab39(0x144)]((_0x5e55bc) => {
          _0x59254e(_0x5e55bc);
        });
    });
  }
  function _0x259bdd() {
    return new Promise((_0x22a195, _0x2a50ae) => {
      const _0x7490d9 = a2_0x3dad;
      navigator[_0x7490d9(0x1c2)]
        [_0x7490d9(0x23d)]({ audio: !![], video: ![] })
        ["then"](
          (_0x2707f8) => {
            console["log"](_0x2707f8), _0x22a195(!![]);
          },
          (_0x447bc9) => {
            const _0x337038 = _0x7490d9;
            console[_0x337038(0x130)](_0x337038(0x235), _0x447bc9),
              _0x22a195(![]);
          },
        );
    });
  }
  function _0xb7f805() {
    return new Promise((_0x51ad55, _0x7144bc) => {
      const _0xbf7f37 = a2_0x3dad;
      navigator[_0xbf7f37(0x1c2)]
        [_0xbf7f37(0x23d)]({ audio: ![], video: !![] })
        [_0xbf7f37(0x2d5)](
          (_0x1b9ad2) => {
            const _0x236078 = _0xbf7f37;
            console[_0x236078(0x130)](_0x1b9ad2), _0x51ad55(!![]);
          },
          (_0x196efd) => {
            const _0x2e2670 = _0xbf7f37;
            console[_0x2e2670(0x130)](_0x2e2670(0x235), _0x196efd),
              _0x51ad55(![]);
          },
        );
    });
  }
  function _0x5bb15f() {
    const _0xdbe07b = a2_0x3dad;
    try {
      return (
        _0xdbe07b(0x205) in navigator &&
        _0xdbe07b(0x11e) in navigator[_0xdbe07b(0x205)]
      );
    } catch (_0x811ff9) {
      return ![];
    }
  }
  _0x3e0a2b();
}
export function trackPinchZoom(_0x2c683c, _0x54542f, _0x33b80b) {
  const _0x1f402e = a2_0x297a8d;
  var _0x5e54f5 = 0x1,
    _0x2283f5 = 0x1,
    _0x5cccc8 = 0x0,
    _0x511eec = 0x0,
    _0x12487d = ![],
    _0x193c15 = !![],
    _0x25cfbd,
    _0x3c2acd;
  let _0x3766d4 = 0x0,
    _0x16893e = ![],
    _0x2d6086 = null,
    _0x2c5f30 = null,
    _0x665e3b = null,
    _0x2e5eaf = null;
  function _0x45ab9f(_0x25a08b) {
    const _0x16c637 = a2_0x3dad,
      _0x621cb3 = _0x25a08b[0x1]["clientX"] - _0x25a08b[0x0][_0x16c637(0x231)],
      _0x24f85c =
        _0x25a08b[0x1][_0x16c637(0x1d0)] - _0x25a08b[0x0][_0x16c637(0x1d0)];
    return _0x621cb3;
  }
  function _0x1d14d4(_0x430007) {
    return { clientX: _0x430007["clientX"], clientY: _0x430007["clientY"] };
  }
  function _0x12d203(_0x5ef156) {
    const _0x273da2 = a2_0x3dad;
    _0x5ef156[_0x273da2(0x193)][_0x273da2(0x213)] === 0x2 &&
      ((_0x2c5f30 = _0x5ef156["touches"]),
      (_0x665e3b = _0x5ef156["touches"]),
      (_0x16893e = !![]),
      (_0x3766d4 = _0x45ab9f(_0x5ef156[_0x273da2(0x193)])));
  }
  function _0x5129e0(_0x1aeff1) {
    const _0x9d00a2 = a2_0x3dad;
    if (_0x1aeff1["touches"][_0x9d00a2(0x213)] === 0x2) {
      const _0x29ac78 = _0x45ab9f(_0x1aeff1[_0x9d00a2(0x193)]);
      _0x16893e &&
        ((_0x665e3b = _0x1aeff1["touches"]),
        (_0x2e5eaf = _0x29ac78 - _0x3766d4),
        (_0x2d6086 =
          Math[_0x9d00a2(0x2d7)](_0x2e5eaf) > 0xd
            ? _0x2e5eaf > 0x0
              ? _0x9d00a2(0x1d7)
              : _0x9d00a2(0x13a)
            : null));
    }
  }
  function _0x27f8ce(_0x146c16) {
    const _0x4471f8 = a2_0x3dad;
    if (_0x146c16[_0x4471f8(0x193)]["length"] < 0x2 && _0x16893e) {
      _0x16893e = ![];
      if (_0x2d6086) {
        const _0x46083a = {
          visitorId: _0x2c683c,
          sessionId: _0x54542f,
          webMain: {
            eventName: _0x4471f8(0x1c8),
            pageName: window["location"][_0x4471f8(0x222)],
            event: "Touch\x20pinch",
            timestamp: Date[_0x4471f8(0x267)](),
          },
          pinchZoomEvents: {
            zoomType: _0x2d6086,
            pinchStartX1: _0x2c5f30[0x0][_0x4471f8(0x231)],
            pinchStartX2: _0x2c5f30[0x1][_0x4471f8(0x231)],
            pinchStartY1: _0x2c5f30[0x0][_0x4471f8(0x1d0)],
            pinchStartY2: _0x2c5f30[0x1]["clientY"],
            pinchEndX1: _0x665e3b[0x0][_0x4471f8(0x231)],
            pinchEndX2: _0x665e3b[0x1]["clientX"],
            pinchEndY1: _0x665e3b[0x0][_0x4471f8(0x1d0)],
            pinchEndY2: _0x665e3b[0x1][_0x4471f8(0x1d0)],
            pinchDistance: _0x2e5eaf,
          },
        };
        addDataToEvents(_0x46083a, _0x33b80b);
      }
    }
  }
  function _0x27879e() {
    (_0x12487d = !![]), (_0x193c15 = ![]);
  }
  function _0x5aa1d2(_0x3c5e61) {
    const _0x264e6c = a2_0x3dad;
    _0x12487d &&
      !_0x193c15 &&
      !_0x3c5e61[_0x264e6c(0x190)] &&
      ((_0x12487d = ![]), (_0x193c15 = !![]));
  }
  function _0x5926c9(_0x11cc40) {
    const _0x159313 = a2_0x3dad;
    _0x11cc40["ctrlKey"]
      ? (!_0x12487d && ((_0x5e54f5 = _0x2283f5), _0x27879e()),
        clearTimeout(_0x25cfbd),
        (_0x25cfbd = setTimeout(function () {
          const _0x487330 = a2_0x3dad;
          _0x5e54f5 > 0x0
            ? _0x2283f5 / _0x5e54f5 > 0x1
              ? (_0x3c2acd = "Zoom\x20In")
              : (_0x3c2acd = _0x487330(0x13a))
            : (_0x3c2acd =
                _0x2283f5 / _0x5e54f5 < 0x1 ? "Zoom\x20In" : _0x487330(0x13a));
          (_0x193c15 = !![]), (_0x12487d = ![]), (_0x25cfbd = undefined);
          const _0x702992 = {
            visitorId: _0x2c683c,
            sessionId: _0x54542f,
            webMain: {
              eventName: _0x487330(0x1c8),
              event: "Trackpad\x20Pinch",
              pageName: window["location"]["href"],
              timestamp: Date[_0x487330(0x267)](),
            },
            pinchZoomEvents: {
              zoomType: _0x3c2acd,
              scale: Math["abs"](_0x2283f5),
              clientX: _0x11cc40[_0x487330(0x231)],
              clientY: _0x11cc40[_0x487330(0x1d0)],
            },
          };
          addDataToEvents(_0x702992, _0x33b80b),
            (_0x5e54f5 = 0x1),
            (_0x2283f5 = 0x1),
            (_0x5cccc8 = 0x0),
            (_0x511eec = 0x0);
        }, 0xfa)),
        (_0x2283f5 -= _0x11cc40[_0x159313(0x271)] * 0.01))
      : ((_0x5cccc8 -= _0x11cc40[_0x159313(0x227)] * 0x2),
        (_0x511eec -= _0x11cc40[_0x159313(0x271)] * 0x2));
  }
  function _0x4f94d4(_0x55ec04) {
    const _0x5c1acc = a2_0x3dad;
    if (_0x55ec04[_0x5c1acc(0x275)] !== 0x1) {
      const _0x429ff9 = {
        visitorId: _0x2c683c,
        sessionId: _0x54542f,
        webMain: {
          pageName: window[_0x5c1acc(0x204)]["href"],
          event: _0x5c1acc(0x197),
          timestamp: Date[_0x5c1acc(0x267)](),
        },
        pinchZoomEvents: {
          zoomType:
            _0x55ec04["scale"] > 0x1 ? _0x5c1acc(0x1d7) : _0x5c1acc(0x13a),
          scale: Math[_0x5c1acc(0x2d7)](_0x55ec04[_0x5c1acc(0x275)]),
          clientX: _0x55ec04[_0x5c1acc(0x231)],
          clientY: _0x55ec04[_0x5c1acc(0x1d0)],
        },
      };
      addDataToEvents(_0x429ff9, _0x33b80b);
    }
  }
  return (
    document[_0x1f402e(0x122)](_0x1f402e(0x289), _0x12d203),
    document["addEventListener"](_0x1f402e(0x164), _0x5129e0),
    document["addEventListener"](_0x1f402e(0x2ad), _0x27f8ce),
    document[_0x1f402e(0x122)]("wheel", _0x5926c9),
    () => {
      const _0x3d8d6e = _0x1f402e;
      document["removeEventListener"]("touchstart", _0x12d203),
        document[_0x3d8d6e(0x1bb)](_0x3d8d6e(0x164), _0x5129e0),
        document[_0x3d8d6e(0x1bb)](_0x3d8d6e(0x2ad), _0x27f8ce),
        document[_0x3d8d6e(0x1bb)]("wheel", _0x5926c9),
        navigator[_0x3d8d6e(0x104)]["includes"](_0x3d8d6e(0x27e)) &&
          document[_0x3d8d6e(0x1bb)](_0x3d8d6e(0x273), _0x4f94d4);
    }
  );
}
export function trackBrowserPlugins(_0x198483, _0x3c215b, _0x35e3e9) {
  const _0x3ed846 = a2_0x297a8d,
    _0x3dbc90 = [];
  if (navigator[_0x3ed846(0x152)])
    for (
      let _0x188e20 = 0x0;
      _0x188e20 < navigator[_0x3ed846(0x152)][_0x3ed846(0x213)];
      _0x188e20++
    ) {
      _0x3dbc90[_0x3ed846(0x210)](
        navigator[_0x3ed846(0x152)][_0x188e20][_0x3ed846(0x154)],
      );
    }
  else {
    if (
      navigator[_0x3ed846(0x184)] &&
      navigator[_0x3ed846(0x184)]["length"] > 0x0
    )
      for (
        let _0x9bdc47 = 0x0;
        _0x9bdc47 < navigator[_0x3ed846(0x184)][_0x3ed846(0x213)];
        _0x9bdc47++
      ) {
        _0x3dbc90["push"](
          navigator[_0x3ed846(0x184)][_0x9bdc47][_0x3ed846(0x1ce)],
        );
      }
  }
  const _0x580faf = {
    visitorId: _0x198483,
    sessionId: _0x3c215b,
    webMain: {
      eventName: _0x3ed846(0x139),
      pageName: window[_0x3ed846(0x204)][_0x3ed846(0x222)],
      timestamp: Date["now"](),
      plugins: _0x3dbc90,
    },
  };
  addDataToEvents(_0x580faf, _0x35e3e9);
}
export function trackPrintDialog(_0x4f6948, _0x423919, _0x367f30) {
  const _0x1eb6bc = a2_0x297a8d;
  let _0x54f05c = null;
  function _0xd33045() {
    _0x54f05c = Date["now"]();
  }
  function _0x2cf40f() {
    const _0x5f3d58 = a2_0x3dad,
      _0x27d5ad = {
        visitorId: _0x4f6948,
        sessionId: _0x423919,
        webMain: {
          eventName: _0x5f3d58(0xfa),
          pageName: window[_0x5f3d58(0x204)][_0x5f3d58(0x222)],
          event: _0x5f3d58(0x23e),
          opened: _0x54f05c,
          closed: Date[_0x5f3d58(0x267)](),
        },
      };
    addDataToEvents(_0x27d5ad, _0x367f30);
  }
  if (window[_0x1eb6bc(0x21b)]) {
    const _0x1f1986 = window[_0x1eb6bc(0x21b)](_0x1eb6bc(0xbf));
    _0x1f1986[_0x1eb6bc(0x2c9)]((_0x3d3720) => {
      const _0x3eae27 = _0x1eb6bc;
      _0x3d3720[_0x3eae27(0xfd)] ? _0xd33045() : _0x2cf40f();
    });
  } else
    window[_0x1eb6bc(0x122)](_0x1eb6bc(0x19d), _0xd33045),
      window["addEventListener"]("afterprint", _0x2cf40f);
}
const detectIncognito = function () {
  return new Promise(function (_0x133f08, _0xe04458) {
    const _0x1e0fd7 = a2_0x3dad;
    let _0x466877 = _0x1e0fd7(0xc5);
    function _0x27e08a(_0x3aa346) {
      _0x133f08({ isPrivate: _0x3aa346, browserName: _0x466877 });
    }
    function _0x5e972a() {
      const _0x30c91b = _0x1e0fd7,
        _0x3b7705 = navigator[_0x30c91b(0x104)];
      if (_0x3b7705[_0x30c91b(0x12c)](/Chrome/)) {
        if (navigator["brave"] !== undefined) return _0x30c91b(0xc8);
        else {
          if (_0x3b7705["match"](/Edg/)) return "Edge";
          else {
            if (_0x3b7705["match"](/OPR/)) return _0x30c91b(0x115);
          }
        }
        return "Chrome";
      } else return _0x30c91b(0xe3);
    }
    function _0xb4aa84(_0x309998) {
      const _0x2ecdcb = _0x1e0fd7;
      return _0x309998 === eval[_0x2ecdcb(0xf7)]()[_0x2ecdcb(0x213)];
    }
    function _0x33ff41() {
      const _0x32fc06 = _0x1e0fd7,
        _0x6dcbd6 = navigator[_0x32fc06(0x15b)];
      return (
        _0x6dcbd6 !== undefined &&
        _0x6dcbd6["indexOf"]("Apple") === 0x0 &&
        _0xb4aa84(0x25)
      );
    }
    function _0x48b24e() {
      const _0x5c9680 = _0x1e0fd7,
        _0x46c975 = navigator[_0x5c9680(0x15b)];
      return (
        _0x46c975 !== undefined &&
        _0x46c975[_0x5c9680(0x1e0)](_0x5c9680(0x1a0)) === 0x0 &&
        _0xb4aa84(0x21)
      );
    }
    function _0x4aef12() {
      const _0x519516 = _0x1e0fd7;
      return (
        document[_0x519516(0x17c)] !== undefined &&
        document[_0x519516(0x17c)][_0x519516(0x183)][_0x519516(0x1e5)] !==
          undefined &&
        _0xb4aa84(0x25)
      );
    }
    function _0x224f3c() {
      return navigator["msSaveBlob"] !== undefined && _0xb4aa84(0x27);
    }
    function _0x174293() {
      const _0x595e31 = _0x1e0fd7,
        _0x968b8f = String(Math[_0x595e31(0x2d2)]());
      try {
        const _0xd1e8a5 = window[_0x595e31(0x1af)][_0x595e31(0x118)](
          _0x968b8f,
          0x1,
        );
        _0xd1e8a5[_0x595e31(0x1a5)] = function (_0x2f88c9) {
          const _0x502e2f = _0x595e31,
            _0x5ebfff = _0x2f88c9[_0x502e2f(0xb6)]?.[_0x502e2f(0x2d8)];
          try {
            _0x5ebfff["createObjectStore"](_0x502e2f(0x14d), {
              autoIncrement: !![],
            })["put"](new Blob()),
              _0x27e08a(![]);
          } catch (_0x9897ea) {
            let _0x4c4788 = _0x9897ea;
            _0x9897ea instanceof Error &&
              (_0x4c4788 = _0x9897ea[_0x502e2f(0xe4)] ?? _0x9897ea);
            if (typeof _0x4c4788 !== _0x502e2f(0x1d1)) return _0x27e08a(![]);
            const _0x3188ff = /BlobURLs are not yet supported/[
              _0x502e2f(0x14d)
            ](_0x4c4788);
            return _0x27e08a(_0x3188ff);
          } finally {
            _0x5ebfff[_0x502e2f(0x20e)](),
              window[_0x502e2f(0x1af)][_0x502e2f(0xda)](_0x968b8f);
          }
        };
      } catch (_0x50ad39) {
        return _0x27e08a(![]);
      }
    }
    function _0x454f7d() {
      const _0x41d854 = _0x1e0fd7,
        _0xebbe6b = window[_0x41d854(0x13f)],
        _0x34b1d0 = window["localStorage"];
      try {
        _0xebbe6b(null, null, null, null);
      } catch (_0x1c792a) {
        return _0x27e08a(!![]);
      }
      try {
        _0x34b1d0[_0x41d854(0xd6)](_0x41d854(0x14d), "1"),
          _0x34b1d0["removeItem"](_0x41d854(0x14d));
      } catch (_0x4e314c) {
        return _0x27e08a(!![]);
      }
      return _0x27e08a(![]);
    }
    function _0x282664() {
      const _0x360ac3 = _0x1e0fd7;
      navigator[_0x360ac3(0x2bb)] !== undefined ? _0x174293() : _0x454f7d();
    }
    function _0x50a73a() {
      const _0x1ddfe0 = _0x1e0fd7,
        _0x273701 = window;
      if (
        _0x273701[_0x1ddfe0(0x1f9)] !== undefined &&
        _0x273701["performance"][_0x1ddfe0(0xef)] !== undefined &&
        _0x273701[_0x1ddfe0(0x1f9)][_0x1ddfe0(0xef)]["jsHeapSizeLimit"] !==
          undefined
      )
        return performance["memory"][_0x1ddfe0(0x1eb)];
      return 0x40000000;
    }
    function _0x5b945a() {
      const _0xa11f1 = _0x1e0fd7;
      navigator[_0xa11f1(0x1dc)][_0xa11f1(0x16b)](
        function (_0x294579, _0x450abe) {
          const _0x8a6c96 = _0xa11f1,
            _0x347456 = Math[_0x8a6c96(0x1f8)](_0x450abe / (0x400 * 0x400)),
            _0x21f95d =
              Math[_0x8a6c96(0x1f8)](_0x50a73a() / (0x400 * 0x400)) * 0x2;
          _0x27e08a(_0x347456 < _0x21f95d);
        },
        function (_0xd3b04c) {
          const _0x4d75a9 = _0xa11f1;
          _0xe04458(
            new Error(
              "detectIncognito\x20somehow\x20failed\x20to\x20query\x20storage\x20quota:\x20" +
                _0xd3b04c[_0x4d75a9(0xe4)],
            ),
          );
        },
      );
    }
    function _0x1fbabd() {
      const _0x2e2dbd = _0x1e0fd7,
        _0x4ca106 = window[_0x2e2dbd(0x27b)],
        _0x1a7fd7 = function () {
          _0x27e08a(![]);
        },
        _0x1d6e07 = function () {
          _0x27e08a(!![]);
        };
      _0x4ca106(0x0, 0x1, _0x1a7fd7, _0x1d6e07);
    }
    function _0x4ce068() {
      const _0x10f704 = _0x1e0fd7;
      self[_0x10f704(0x233)] !== undefined &&
      self[_0x10f704(0x233)][_0x10f704(0x120)] !== undefined
        ? _0x5b945a()
        : _0x1fbabd();
    }
    function _0x321e79() {
      _0x27e08a(navigator["serviceWorker"] === undefined);
    }
    function _0x1c2380() {
      const _0x2504ac = _0x1e0fd7;
      _0x27e08a(window[_0x2504ac(0x1af)] === undefined);
    }
    function _0x48fec8() {
      const _0x22d1a8 = _0x1e0fd7;
      if (_0x33ff41()) (_0x466877 = _0x22d1a8(0x27e)), _0x282664();
      else {
        if (_0x48b24e()) (_0x466877 = _0x5e972a()), _0x4ce068();
        else {
          if (_0x4aef12()) (_0x466877 = _0x22d1a8(0x1c3)), _0x321e79();
          else
            _0x224f3c()
              ? ((_0x466877 = _0x22d1a8(0x17e)), _0x1c2380())
              : _0xe04458(
                  new Error(
                    "detectIncognito\x20cannot\x20determine\x20the\x20browser",
                  ),
                );
        }
      }
    }
    _0x48fec8();
  });
};
export function trackPrivateBrowsing(_0x12fb17, _0x5329e8, _0x12834f) {
  const _0x59d79d = a2_0x297a8d;
  detectIncognito()
    [_0x59d79d(0x2d5)](function (_0x25d23c) {
      const _0x2f8ae9 = _0x59d79d,
        _0x2ce02d = {
          visitorId: _0x12fb17,
          sessionId: _0x5329e8,
          webMain: {
            eventName: _0x2f8ae9(0x1b7),
            pageName: window[_0x2f8ae9(0x204)]["href"],
            private: _0x25d23c[_0x2f8ae9(0x133)],
            browser: _0x25d23c["browserName"],
            timestamp: Date["now"](),
          },
        };
      addDataToEvents(_0x2ce02d, _0x12834f);
    })
    [_0x59d79d(0x144)](function (_0x2fe391) {
      const _0x2031ce = _0x59d79d;
      console[_0x2031ce(0x235)]("Error:", _0x2fe391);
    });
}
function logSpecialKeyEvent(_0x49069, _0xb5f025, _0x3764d3, _0x5ab0ef) {
  const _0x4eb581 = a2_0x297a8d,
    _0x1f856b = {
      visitorId: _0xb5f025,
      sessionId: _0x3764d3,
      webMain: {
        eventName: _0x4eb581(0x24d),
        pageName: window[_0x4eb581(0x204)][_0x4eb581(0x222)],
        event: _0x4eb581(0x25e),
        type: _0x4eb581(0xf8),
        keyName: _0x49069[_0x4eb581(0x20f)],
        keyCode: _0x49069["code"],
        timestamp: Date[_0x4eb581(0x267)](),
      },
    };
  addDataToEvents(_0x1f856b, _0x5ab0ef);
}
export function trackSpecialKeyEvents(_0x3c81eb, _0x466556, _0x474ca7) {
  const _0x243915 = a2_0x297a8d;
  window[_0x243915(0x122)](_0x243915(0x18a), function (_0x5bfd1d) {
    const _0x35156b = _0x243915;
    if (!_0x5bfd1d || !_0x5bfd1d["key"]) return;
    _0x5bfd1d["key"] &&
      typeof _0x5bfd1d["key"] === "string" &&
      _0x5bfd1d[_0x35156b(0x20f)][_0x35156b(0x278)](_0x35156b(0x294)) &&
      logSpecialKeyEvent(_0x5bfd1d, _0x3c81eb, _0x466556, _0x474ca7);
  }),
    window["addEventListener"]("keydown", function (_0x5098fb) {
      const _0x5815b1 = _0x243915;
      if (!_0x5098fb || !_0x5098fb[_0x5815b1(0x20f)]) return;
      _0x5098fb[_0x5815b1(0x20f)] === _0x5815b1(0x2c3) &&
        logSpecialKeyEvent(_0x5098fb, _0x3c81eb, _0x466556, _0x474ca7);
    }),
    window[_0x243915(0x122)](_0x243915(0x18a), function (_0x4c48c9) {
      const _0x55fc3c = _0x243915;
      if (!_0x4c48c9 || !_0x4c48c9[_0x55fc3c(0x20f)]) return;
      _0x4c48c9[_0x55fc3c(0x20f)] === "Delete" &&
        logSpecialKeyEvent(_0x4c48c9, _0x3c81eb, _0x466556, _0x474ca7);
    }),
    window[_0x243915(0x122)](_0x243915(0x18a), function (_0x348ad1) {
      const _0xc6db9d = _0x243915;
      if (!_0x348ad1 || !_0x348ad1[_0xc6db9d(0x20f)]) return;
      _0x348ad1[_0xc6db9d(0x20f)] === _0xc6db9d(0x153) &&
        logSpecialKeyEvent(_0x348ad1, _0x3c81eb, _0x466556, _0x474ca7);
    });
}
export function trackTabEvents(_0x3b77a2, _0x4b8ff1, _0x28b677) {
  const _0x3f128d = a2_0x297a8d;
  let _0x3a0ee3 = Date[_0x3f128d(0x267)]();
  function _0x1bc4c6() {
    const _0x5b03ca = _0x3f128d,
      _0x5e6172 = {
        visitorId: _0x3b77a2,
        sessionId: _0x4b8ff1,
        webMain: {
          eventName: "tabEvents",
          pageName: window["location"][_0x5b03ca(0x222)],
          timestamp: Date[_0x5b03ca(0x267)](),
          openTime: _0x3a0ee3,
          event: "close\x20tab",
        },
      };
    addDataToEvents(_0x5e6172, _0x28b677);
  }
  function _0x575ecc() {
    const _0x51ab71 = _0x3f128d,
      _0x23161a = {
        visitorId: _0x3b77a2,
        sessionId: _0x4b8ff1,
        webMain: {
          eventName: _0x51ab71(0x261),
          pageName: window[_0x51ab71(0x204)]["href"],
          timestamp: Date[_0x51ab71(0x267)](),
          event: _0x51ab71(0x1e8),
        },
      };
    addDataToEvents(_0x23161a, _0x28b677);
  }
  window[_0x3f128d(0x122)](_0x3f128d(0xb8), _0x1bc4c6),
    window[_0x3f128d(0x122)](_0x3f128d(0x159), _0x1bc4c6),
    window[_0x3f128d(0x122)](_0x3f128d(0x256), _0x575ecc);
  if (performance[_0x3f128d(0x171)][_0x3f128d(0x1ce)] === 0x1) {
    const _0x373de0 = {
      visitorId: _0x3b77a2,
      sessionId: _0x4b8ff1,
      webMain: {
        eventName: "tabEvents",
        pageName: window[_0x3f128d(0x204)][_0x3f128d(0x222)],
        timestamp: Date["now"](),
        event: _0x3f128d(0xe2),
        openTime: _0x3a0ee3,
      },
    };
    addDataToEvents(_0x373de0, _0x28b677);
  }
}
export function trackTimeOnAllPages(_0x1a5d28, _0x41da5b, _0x431710) {
  const _0x2247c8 = a2_0x297a8d;
  let _0xed3388 = {
    startStopTimes: {},
    idleTimeoutMs: 0x1e * 0x3e8,
    currentIdleTimeMs: 0x0,
    checkIdleStateRateMs: 0xfa,
    isUserCurrentlyOnPage: !![],
    isUserCurrentlyIdle: ![],
    currentPageName: "default-page-name",
    timeElapsedCallbacks: [],
    userLeftCallbacks: [],
    userReturnCallbacks: [],
    trackTimeOnElement: (_0x4652ce) => {
      const _0x53b502 = a2_0x3dad;
      let _0x26a4ad = document[_0x53b502(0x13b)](_0x4652ce);
      _0x26a4ad &&
        (_0x26a4ad[_0x53b502(0x122)]("mouseover", () => {
          const _0x1ea6e0 = _0x53b502;
          _0xed3388[_0x1ea6e0(0x257)](_0x4652ce);
        }),
        _0x26a4ad[_0x53b502(0x122)](_0x53b502(0x2d6), () => {
          _0xed3388["startTimer"](_0x4652ce);
        }),
        _0x26a4ad[_0x53b502(0x122)](_0x53b502(0x111), () => {
          const _0x38332c = _0x53b502;
          _0xed3388[_0x38332c(0x26e)](_0x4652ce);
        }),
        _0x26a4ad[_0x53b502(0x122)](_0x53b502(0x21a), () => {
          const _0x55c555 = _0x53b502;
          _0xed3388[_0x55c555(0x257)](_0x4652ce);
        }),
        _0x26a4ad[_0x53b502(0x122)](_0x53b502(0x256), () => {
          _0xed3388["startTimer"](_0x4652ce);
        }));
    },
    getTimeOnElementInSeconds: (_0x787c4) => {
      const _0x24b008 = a2_0x3dad;
      let _0x401ed4 = _0xed3388[_0x24b008(0x216)](_0x787c4);
      return _0x401ed4 ? _0x401ed4 : 0x0;
    },
    startTimer: (_0x4d0332, _0x4c9876) => {
      const _0x4ff851 = a2_0x3dad;
      !_0x4d0332 && (_0x4d0332 = _0xed3388[_0x4ff851(0x2a2)]);
      if (_0xed3388["startStopTimes"][_0x4d0332] === undefined)
        _0xed3388[_0x4ff851(0x1a7)][_0x4d0332] = [];
      else {
        let _0x5522a6 = _0xed3388["startStopTimes"][_0x4d0332],
          _0x304075 = _0x5522a6[_0x5522a6[_0x4ff851(0x213)] - 0x1];
        if (_0x304075 !== undefined && _0x304075[_0x4ff851(0xf1)] === undefined)
          return;
      }
      _0xed3388[_0x4ff851(0x1a7)][_0x4d0332]["push"]({
        startTime: _0x4c9876 || new Date(),
        stopTime: undefined,
      });
    },
    stopAllTimers: () => {
      const _0xfc169e = a2_0x3dad;
      let _0x2f16ba = Object[_0xfc169e(0x258)](_0xed3388[_0xfc169e(0x1a7)]);
      for (
        let _0x9dc853 = 0x0;
        _0x9dc853 < _0x2f16ba[_0xfc169e(0x213)];
        _0x9dc853++
      ) {
        _0xed3388[_0xfc169e(0x26e)](_0x2f16ba[_0x9dc853]);
      }
    },
    stopTimer: (_0x3f53a0, _0x5ef945) => {
      const _0x37b087 = a2_0x3dad;
      !_0x3f53a0 && (_0x3f53a0 = _0xed3388[_0x37b087(0x2a2)]);
      let _0xc165d3 = _0xed3388["startStopTimes"][_0x3f53a0];
      if (_0xc165d3 === undefined || _0xc165d3[_0x37b087(0x213)] === 0x0)
        return;
      _0xc165d3[_0xc165d3["length"] - 0x1][_0x37b087(0xf1)] === undefined &&
        (_0xc165d3[_0xc165d3[_0x37b087(0x213)] - 0x1]["stopTime"] =
          _0x5ef945 || new Date());
    },
    getTimeOnCurrentPageInSeconds: () => {
      const _0x202ce0 = a2_0x3dad;
      return _0xed3388[_0x202ce0(0x216)](_0xed3388[_0x202ce0(0x2a2)]);
    },
    getTimeOnPageInSeconds: (_0x259a96) => {
      const _0x3ffec4 = a2_0x3dad;
      let _0x32b985 = _0xed3388[_0x3ffec4(0x166)](_0x259a96);
      return _0x32b985 === undefined ? undefined : _0x32b985 / 0x3e8;
    },
    getTimeOnCurrentPageInMilliseconds: () => {
      const _0x2f81b2 = a2_0x3dad;
      return _0xed3388[_0x2f81b2(0x166)](_0xed3388["currentPageName"]);
    },
    getTimeOnPageInMilliseconds: (_0x111e23) => {
      const _0x2a9840 = a2_0x3dad;
      let _0x7893e8 = 0x0,
        _0x23bc32 = _0xed3388["startStopTimes"][_0x111e23];
      if (_0x23bc32 === undefined) return;
      let _0x446900 = 0x0;
      for (
        let _0x410680 = 0x0;
        _0x410680 < _0x23bc32[_0x2a9840(0x213)];
        _0x410680++
      ) {
        let _0x1b2d07 = _0x23bc32[_0x410680][_0x2a9840(0x107)],
          _0x4ade72 = _0x23bc32[_0x410680][_0x2a9840(0xf1)];
        _0x4ade72 === undefined && (_0x4ade72 = new Date());
        let _0x6fc94d = _0x4ade72 - _0x1b2d07;
        _0x446900 += _0x6fc94d;
      }
      return (_0x7893e8 = Number(_0x446900)), _0x7893e8;
    },
    getTimeOnAllPagesInSeconds: () => {
      const _0x109cd7 = a2_0x3dad;
      let _0x1bd492 = [],
        _0x540bcb = Object[_0x109cd7(0x258)](_0xed3388["startStopTimes"]);
      for (
        let _0x3dc81c = 0x0;
        _0x3dc81c < _0x540bcb[_0x109cd7(0x213)];
        _0x3dc81c++
      ) {
        let _0x31c808 = _0x540bcb[_0x3dc81c],
          _0x26fb89 = _0xed3388[_0x109cd7(0x216)](_0x31c808);
        _0x1bd492[_0x109cd7(0x210)]({
          pageName: _0x31c808,
          timeOnPage: _0x26fb89,
        });
      }
      return _0x1bd492;
    },
    setIdleDurationInSeconds: (_0x21f2ab) => {
      const _0x5889c4 = a2_0x3dad;
      let _0x210f11 = parseFloat(_0x21f2ab);
      if (isNaN(_0x210f11) === ![])
        _0xed3388[_0x5889c4(0x244)] = _0x21f2ab * 0x3e8;
      else
        throw {
          name: _0x5889c4(0xe9),
          message: _0x5889c4(0x237) + _0x21f2ab + ")\x20was\x20provided.",
        };
    },
    setCurrentPageName: (_0x9c1408) => {
      const _0x5889a8 = a2_0x3dad;
      _0xed3388[_0x5889a8(0x2a2)] = _0x9c1408;
    },
    userActivityDetected: () => {
      const _0x395df5 = a2_0x3dad;
      _0xed3388[_0x395df5(0x234)] && _0xed3388[_0x395df5(0x24a)](),
        _0xed3388["resetIdleCountdown"]();
    },
    resetIdleCountdown: () => {
      const _0xdaeb6c = a2_0x3dad;
      (_0xed3388[_0xdaeb6c(0x234)] = ![]), (_0xed3388[_0xdaeb6c(0x15a)] = 0x0);
    },
    callWhenUserLeaves: (_0x32a659, _0x584db6) => {
      const _0x248ace = a2_0x3dad;
      _0xed3388[_0x248ace(0x2a8)][_0x248ace(0x210)]({
        callback: _0x32a659,
        numberOfTimesToInvoke: _0x584db6,
      });
    },
    callWhenUserReturns: (_0x4a2eb7, _0x22fc9b) => {
      const _0x4bc470 = a2_0x3dad;
      _0xed3388[_0x4bc470(0x1f0)][_0x4bc470(0x210)]({
        callback: _0x4a2eb7,
        numberOfTimesToInvoke: _0x22fc9b,
      });
    },
    triggerUserHasReturned: () => {
      const _0xb3f538 = a2_0x3dad;
      if (!_0xed3388["isUserCurrentlyOnPage"]) {
        (_0xed3388[_0xb3f538(0x141)] = !![]), _0xed3388[_0xb3f538(0x268)]();
        for (
          let _0x478d54 = 0x0;
          _0x478d54 < _0xed3388[_0xb3f538(0x1f0)][_0xb3f538(0x213)];
          _0x478d54++
        ) {
          let _0x4399fb = _0xed3388["userReturnCallbacks"][_0x478d54],
            _0x5752e5 = _0x4399fb[_0xb3f538(0x266)];
          (isNaN(_0x5752e5) || _0x5752e5 === undefined || _0x5752e5 > 0x0) &&
            ((_0x4399fb[_0xb3f538(0x266)] -= 0x1), _0x4399fb["callback"]());
        }
      }
      _0xed3388[_0xb3f538(0x257)]();
    },
    triggerUserHasLeftPageOrGoneIdle: () => {
      const _0x4953f6 = a2_0x3dad;
      if (_0xed3388[_0x4953f6(0x141)]) {
        _0xed3388[_0x4953f6(0x141)] = ![];
        for (
          let _0x1c320b = 0x0;
          _0x1c320b < _0xed3388[_0x4953f6(0x2a8)][_0x4953f6(0x213)];
          _0x1c320b++
        ) {
          let _0x89fa7d = _0xed3388["userLeftCallbacks"][_0x1c320b],
            _0x18eb68 = _0x89fa7d[_0x4953f6(0x266)];
          (isNaN(_0x18eb68) || _0x18eb68 === undefined || _0x18eb68 > 0x0) &&
            ((_0x89fa7d[_0x4953f6(0x266)] -= 0x1),
            _0x89fa7d[_0x4953f6(0x127)]());
        }
      }
      _0xed3388[_0x4953f6(0x1a2)]();
    },
    callAfterTimeElapsedInSeconds: (_0xfcd068, _0x11d321) => {
      const _0x98f59f = a2_0x3dad;
      _0xed3388[_0x98f59f(0x263)]["push"]({
        timeInSeconds: _0xfcd068,
        callback: _0x11d321,
        pending: !![],
      });
    },
    checkIdleState: () => {
      const _0x336b43 = a2_0x3dad;
      for (
        let _0x88f1ff = 0x0;
        _0x88f1ff < _0xed3388["timeElapsedCallbacks"][_0x336b43(0x213)];
        _0x88f1ff++
      ) {
        _0xed3388[_0x336b43(0x263)][_0x88f1ff][_0x336b43(0x2b7)] &&
          _0xed3388["getTimeOnCurrentPageInSeconds"]() >
            _0xed3388[_0x336b43(0x263)][_0x88f1ff][_0x336b43(0xeb)] &&
          (_0xed3388[_0x336b43(0x263)][_0x88f1ff][_0x336b43(0x127)](),
          (_0xed3388[_0x336b43(0x263)][_0x88f1ff][_0x336b43(0x2b7)] = ![]));
      }
      _0xed3388[_0x336b43(0x234)] === ![] &&
      _0xed3388[_0x336b43(0x15a)] > _0xed3388[_0x336b43(0x244)]
        ? ((_0xed3388[_0x336b43(0x234)] = !![]), _0xed3388[_0x336b43(0x148)]())
        : (_0xed3388[_0x336b43(0x15a)] += _0xed3388[_0x336b43(0x203)]);
    },
    visibilityChangeEventName: undefined,
    hiddenPropName: undefined,
    listenForVisibilityEvents: (_0x156d11, _0xb5cd2f) => {
      _0x156d11 && _0xed3388["listenForUserLeavesOrReturnsEvents"](),
        _0xb5cd2f && _0xed3388["listForIdleEvents"]();
    },
    listenForUserLeavesOrReturnsEvents: () => {
      const _0x39d6c7 = a2_0x3dad;
      if (typeof document[_0x39d6c7(0x1dd)] !== _0x39d6c7(0x2a9))
        (_0xed3388[_0x39d6c7(0x28b)] = _0x39d6c7(0x1dd)),
          (_0xed3388[_0x39d6c7(0x16f)] = "visibilitychange");
      else {
        if (typeof document[_0x39d6c7(0x135)] !== "undefined")
          (_0xed3388["hiddenPropName"] = "mozHidden"),
            (_0xed3388[_0x39d6c7(0x16f)] = _0x39d6c7(0x1e3));
        else {
          if (typeof document[_0x39d6c7(0x29f)] !== _0x39d6c7(0x2a9))
            (_0xed3388[_0x39d6c7(0x28b)] = _0x39d6c7(0x29f)),
              (_0xed3388[_0x39d6c7(0x16f)] = _0x39d6c7(0x192));
          else
            typeof document[_0x39d6c7(0x15f)] !== _0x39d6c7(0x2a9) &&
              ((_0xed3388[_0x39d6c7(0x28b)] = _0x39d6c7(0x15f)),
              (_0xed3388[_0x39d6c7(0x16f)] = "webkitvisibilitychange"));
        }
      }
      document[_0x39d6c7(0x122)](
        _0xed3388[_0x39d6c7(0x16f)],
        () => {
          const _0x41d107 = _0x39d6c7;
          document[_0xed3388["hiddenPropName"]]
            ? _0xed3388["triggerUserHasLeftPageOrGoneIdle"]()
            : _0xed3388[_0x41d107(0x24a)]();
        },
        ![],
      ),
        window[_0x39d6c7(0x122)]("blur", () => {
          const _0x52ea3d = _0x39d6c7;
          _0xed3388[_0x52ea3d(0x148)]();
        }),
        window[_0x39d6c7(0x122)]("focus", () => {
          const _0x38360c = _0x39d6c7;
          _0xed3388[_0x38360c(0x24a)]();
        });
    },
    listForIdleEvents: () => {
      const _0x1db172 = a2_0x3dad;
      document[_0x1db172(0x122)](_0x1db172(0x2d6), () => {
        _0xed3388["userActivityDetected"]();
      }),
        document["addEventListener"](_0x1db172(0x28e), () => {
          _0xed3388["userActivityDetected"]();
        }),
        document[_0x1db172(0x122)]("touchstart", () => {
          const _0x4dffa0 = _0x1db172;
          _0xed3388[_0x4dffa0(0x18b)]();
        }),
        window["addEventListener"]("scroll", () => {
          const _0x5b47e8 = _0x1db172;
          _0xed3388[_0x5b47e8(0x18b)]();
        }),
        setInterval(() => {
          const _0x38f972 = _0x1db172;
          _0xed3388[_0x38f972(0x234)] !== !![] && _0xed3388[_0x38f972(0x27d)]();
        }, _0xed3388[_0x1db172(0x203)]);
    },
    websocket: undefined,
    websocketHost: undefined,
    setUpWebsocket: (_0x22a12a) => {
      const _0x4bf6e8 = a2_0x3dad;
      if (window[_0x4bf6e8(0x2c1)] && _0x22a12a) {
        let _0x4efecc = _0x22a12a[_0x4bf6e8(0x19b)];
        try {
          (_0xed3388[_0x4bf6e8(0xff)] = new WebSocket(_0x4efecc)),
            (window["onbeforeunload"] = () => {
              const _0xe38186 = _0x4bf6e8;
              _0xed3388[_0xe38186(0xca)](_0x22a12a[_0xe38186(0x18f)]);
            }),
            (_0xed3388[_0x4bf6e8(0xff)][_0x4bf6e8(0x1fd)] = () => {
              const _0x8d9293 = _0x4bf6e8;
              _0xed3388["sendInitWsRequest"](_0x22a12a[_0x8d9293(0x18f)]);
            }),
            (_0xed3388[_0x4bf6e8(0xff)][_0x4bf6e8(0x25a)] = (_0xee62a6) => {
              const _0x5d8d36 = _0x4bf6e8;
              console &&
                console[_0x5d8d36(0x130)](_0x5d8d36(0x212) + _0xee62a6);
            }),
            (_0xed3388["websocket"]["onmessage"] = (_0x1c96d8) => {
              const _0x592ef3 = _0x4bf6e8;
              console && console[_0x592ef3(0x130)](_0x1c96d8[_0x592ef3(0x1a6)]);
            });
        } catch (_0x35c0ee) {
          console && console[_0x4bf6e8(0x235)](_0x4bf6e8(0xe5) + _0x35c0ee);
        }
      }
    },
    websocketSend: (_0x382c6c) => {
      const _0x3a0c67 = a2_0x3dad;
      _0xed3388["websocket"][_0x3a0c67(0xba)](
        JSON[_0x3a0c67(0x11d)](_0x382c6c),
      );
    },
    sendCurrentTime: (_0x685a9) => {
      let _0xee51e0 = _0xed3388["getTimeOnCurrentPageInMilliseconds"](),
        _0x4980c4 = {
          type: "INSERT_TIME",
          appId: _0x685a9,
          timeOnPageMs: _0xee51e0,
          pageName: _0xed3388["currentPageName"],
        };
      _0xed3388["websocketSend"](_0x4980c4);
    },
    sendInitWsRequest: (_0x162303) => {
      const _0x4da597 = a2_0x3dad;
      let _0x194fd8 = { type: _0x4da597(0x12f), appId: _0x162303 };
      _0xed3388[_0x4da597(0x224)](_0x194fd8);
    },
    initialize: (_0x2db3d8) => {
      const _0xf7fbca = a2_0x3dad;
      let _0x55e7cc = _0xed3388[_0xf7fbca(0x244)] || 0x1e,
        _0x3b303a = _0xed3388[_0xf7fbca(0x2a2)] || "default-page-name",
        _0x507b60 = undefined,
        _0x5e034c = undefined,
        _0x190372 = !![],
        _0x5a43cb = !![];
      _0x2db3d8 &&
        ((_0x55e7cc = _0x2db3d8["idleTimeoutInSeconds"] || _0x55e7cc),
        (_0x3b303a = _0x2db3d8[_0xf7fbca(0x2a2)] || _0x3b303a),
        (_0x507b60 = _0x2db3d8[_0xf7fbca(0x21e)]),
        (_0x5e034c = _0x2db3d8[_0xf7fbca(0x27c)]),
        _0x2db3d8["trackWhenUserLeavesPage"] === ![] && (_0x190372 = ![]),
        _0x2db3d8[_0xf7fbca(0x12a)] === ![] && (_0x5a43cb = ![])),
        _0xed3388[_0xf7fbca(0xf9)](_0x55e7cc),
        _0xed3388[_0xf7fbca(0x131)](_0x3b303a),
        _0xed3388[_0xf7fbca(0x14c)](_0x507b60),
        _0xed3388["listenForVisibilityEvents"](_0x190372, _0x5a43cb),
        _0xed3388[_0xf7fbca(0x257)](undefined, _0x5e034c);
    },
  };
  _0xed3388[_0x2247c8(0x29e)]({
    currentPageName: window[_0x2247c8(0x204)]["href"],
    trackWhenUserLeavesPage: !![],
  }),
    _0xed3388[_0x2247c8(0x189)](_0x125eba);
  function _0x125eba() {
    const _0x3f30ab = _0x2247c8;
    let _0x430d6b = _0xed3388[_0x3f30ab(0xc3)]();
    var _0x1c9284 = _0xed3388[_0x3f30ab(0x2a2)],
      _0x3bc806 = _0xed3388[_0x3f30ab(0x1c7)]();
    const _0x1fb023 = {
      visitorId: _0x1a5d28,
      sessionId: _0x41da5b,
      webMain: {
        eventName: _0x3f30ab(0x276),
        pageName: window[_0x3f30ab(0x204)][_0x3f30ab(0x222)],
        timeSpentInSeconds: _0x3bc806,
        timestamp: Date["now"](),
      },
    };
    addDataToEvents(_0x1fb023, _0x431710);
  }
}
function a2_0x220a() {
  const _0x23f621 = [
    "reasons",
    "start",
    "timeSpentInSeconds",
    "Button\x20with\x20ID\x20",
    "queryUsageAndQuota",
    "Chinese\x20(Taiwan)",
    "Cut",
    "formTime",
    "visibilityChangeEventName",
    "_bargadHandlers",
    "navigation",
    "Spanish\x20(Panama)",
    "graphicCardData",
    "fonts",
    "otpAttempt",
    "canvasSupported",
    "timestamp",
    "\x20collection\x20with\x20ID:\x20",
    "Arabic\x20(Lebanon)",
    "Finnish",
    "Catalan",
    "documentElement",
    "fill",
    "Internet\x20Explorer",
    "Shift",
    "Swedish\x20(Sweden)",
    "sessionStorageEvents",
    "1481044VmaDRf",
    "style",
    "mimeTypes",
    "portrait",
    "Marathi",
    "clipboardData",
    "Font\x20tracking\x20is\x20not\x20supported\x20in\x20this\x20browser.",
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
    "Not\x20available",
    "Pinch\x20Zoom",
    "effectiveType",
    "script",
    "Spanish\x20(Spain)",
    "websocketHost",
    "English\x20(Belize)",
    "beforeprint",
    "Error:",
    "execute",
    "Google",
    "resolvedOptions",
    "stopAllTimers",
    "Punjabi\x20(India)",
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
    "English\x20(Australia)",
    "ipData",
    "forEach",
    "getData",
    "POST",
    "Sami\x20(Lappish)",
    "UNMASKED_RENDERER_WEBGL",
    "privateBrowsingInfo",
    "Swedish\x20(Finland)",
    "Non-zero\x20gyroscope\x20readings\x20in\x20this\x20session\x20for\x20visitorId\x20",
    "51950HGbgSU",
    "removeEventListener",
    "Assamese",
    "Arabic\x20(Jordan)",
    "sessionstorage",
    "localstorage",
    "Sindhi",
    "French\x20(Canada)",
    "mediaDevices",
    "Firefox",
    "Kannada",
    "Arabic\x20(Libya)",
    "Italian\x20(Standard)",
    "getTimeOnCurrentPageInSeconds",
    "pinchZoomEvents",
    "changedTouches",
    "body",
    "Spanish\x20(Argentina)",
    "Khmer",
    "German\x20(Standard)",
    "type",
    "Arabic\x20(Standard)",
    "clientY",
    "string",
    "Klingon",
    "No\x20ID",
    "Clear",
    "Asturian",
    "permissions",
    "Zoom\x20In",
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
    "Arabic\x20(Syria)",
    "mozvisibilitychange",
    "clear",
    "MozAppearance",
    "granted",
    "Russian\x20(Moldavia)",
    "switch\x20tab",
    "permissionsEnabled",
    "Greek",
    "jsHeapSizeLimit",
    "Chinese\x20(Hong\x20Kong)",
    "deviceMemory",
    "slice",
    "removeItem",
    "userReturnCallbacks",
    "bind",
    "English\x20(Zimbabwe)",
    "Attempt\x20count\x20for",
    "409830Ymoobr",
    "Dutch\x20(Belgian)",
    "childList",
    "LOGIN",
    "round",
    "performance",
    "Spanish\x20(Nicaragua)",
    "input",
    "Portuguese\x20(Brazil)",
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
    "WebGL\x20context\x20not\x20available.",
    "close",
    "key",
    "push",
    "Navajo",
    "Error\x20occurred\x20in\x20websocket\x20connection:\x20",
    "length",
    "get",
    "Permission\x20denied",
    "getTimeOnPageInSeconds",
    "screenX",
    "Spanish\x20(Venezuela)",
    "SCRIPT",
    "keypress",
    "matchMedia",
    "detail",
    "clipboardEvent",
    "websocketOptions",
    "heightFactor",
    "height",
    "Geolocation\x20is\x20not\x20supported\x20by\x20this\x20browser.",
    "href",
    "Scots\x20Gaelic",
    "websocketSend",
    "English\x20(New\x20Zealand)",
    "Arabic\x20(Iraq)",
    "deltaX",
    "Korean\x20(South\x20Korea)",
    "Location\x20permission\x20denied",
    "numberOfCores",
    "isArray",
    "Ndonga",
    "doNotTrack",
    "getContext",
    "English\x20(Philippines)",
    "webgl",
    "clientX",
    "query",
    "Promise",
    "isUserCurrentlyIdle",
    "error",
    "querySelector",
    "An\x20invalid\x20duration\x20time\x20(",
    "French\x20(Switzerland)",
    "Spanish\x20(Mexico)",
    "denied",
    "Arabic\x20(Kuwait)",
    "English\x20(United\x20States)",
    "getUserMedia",
    "Print\x20event",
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
    "Touch\x20event",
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
    "Spanish\x20(Guatemala)",
    "deltaY",
    "canvas",
    "gestureend",
    "Arabic\x20(Oman)",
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
    "Gyroscope\x20not\x20supported",
    "screenY",
    "Somani",
    "Galacian",
    "Hungarian",
    "German\x20(Switzerland)",
    "Chinese",
    "Azerbaijani",
    "Spanish\x20(Colombia)",
    "touchstart",
    "German\x20(Germany)",
    "hiddenPropName",
    "apply",
    "visitorId",
    "keyup",
    "Key\x20update",
    "screen",
    "Error\x20requesting\x20microphone\x20permission:",
    "Upper\x20Sorbian",
    "Character",
    "Arrow",
    "German\x20(Luxembourg)",
    "Gyroscope",
    "Sango",
    "German\x20(Liechtenstein)",
    "Disabled",
    "label",
    "\x20is\x20not\x20present\x20in\x20the\x20page",
    "Spanish\x20(Uruguay)",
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
    "Error\x20retrieving\x20media\x20devices:",
    "Thai",
    "touchend",
    "widthFactor",
    "hardwareConcurrency",
    "Faeroese",
    "colorDepth",
    "value",
    "createElement",
    "webMain",
    "Data\x20added\x20to\x20",
    "Ukrainian",
    "pending",
    "Key\x20removed",
    "experimental-webgl",
    "sessionStorage\x20event:",
    "maxTouchPoints",
    "5dKfecz",
    "Walloon",
    "French\x20(Luxembourg)",
    "Farsi",
    "Persian/Iran",
    "WebSocket",
    "windowEvents",
    "Backspace",
    "Korean\x20(North\x20Korea)",
    "children",
    "loseContext",
    "Gaelic\x20(Irish)",
    "English\x20(Trinidad\x20&\x20Tobago)",
    "addListener",
    "Zulu",
    "Vietnamese",
    "locationData",
    "Italian\x20(Switzerland)",
    "Spanish\x20(Paraguay)",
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
    "FYRO\x20Macedonian",
    "defineProperty",
    "getAttemptCount",
    "Sorbian",
    "operatingSystem",
    "getItem",
    "Welsh",
    "setItem",
    "DateTimeFormat",
    "https://api64.ipify.org/?format=json",
    "Error\x20retrieving\x20global\x20IP\x20address:",
    "deleteDatabase",
    "Linear\x20acceleration\x20sensor\x20error:",
    "browserLanguages",
    "mozAudioContext",
    "Arabic\x20(Tunisia)",
    "addedNodes",
    "click",
    "Error\x20retrieving\x20available\x20audio\x20devices:",
    "open\x20tab",
    "Chromium",
    "message",
    "Failed\x20to\x20connect\x20to\x20websocket\x20host.\x20\x20Error:",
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
    "Spanish\x20(Dominican\x20Republic)",
    "matches",
    "Hindi",
    "websocket",
    "code",
    "Kazakh",
    "getTimezoneOffset",
    "German\x20(Austria)",
    "userAgent",
    "English\x20(South\x20Africa)",
    "Arabic\x20(Yemen)",
    "startTime",
    "downlink",
    "blur",
    "English\x20(Canada)",
    "load",
    "enterprise",
    "Xhosa",
    "Swahili",
    "Haitian",
    "WEBGL_lose_context",
    "mouseleave",
    "Spanish\x20(Puerto\x20Rico)",
    "enumerateDevices",
    "Arabic\x20(Egypt)",
    "Opera",
    "Arabic\x20(Saudi\x20Arabia)",
    "timeZone",
    "open",
    "getSelection",
    "Serbian",
    "Chinese\x20(Singapore)",
    "Tatar",
    "stringify",
    "estimate",
    "Key\x20set",
    "allSettled",
    "Corsican",
    "addEventListener",
    "Nepali",
    "map",
    "Ctrl+",
    "onclick",
    "callback",
    "Spanish\x20(El\x20Salvador)",
    "Urdu",
    "trackWhenUserGoesIdle",
    "Arabic\x20(Bahrain)",
    "match",
    "French\x20(Monaco)",
    "English\x20(United\x20Kingdom)",
    "INIT",
    "log",
    "setCurrentPageName",
    "Romanian\x20(Moldavia)",
    "isPrivate",
    "audioDevices",
    "mozHidden",
    "scroll",
    "add",
    "Estonian",
    "browserPlugins",
    "Zoom\x20Out",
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
    "Norwegian\x20(Bokmal)",
    "plugins",
    "PrintScreen",
    "name",
    "Spanish\x20(Chile)",
    "audiooutput",
    "state",
    "Alt+",
    "unload",
    "currentIdleTimeMs",
    "vendor",
    "Polish",
    "appendChild",
    "French\x20(Belgium)",
    "webkitHidden",
    "width",
    "reading",
    "Korean",
    "force",
    "touchmove",
    "filter",
    "getTimeOnPageInMilliseconds",
  ];
  a2_0x220a = function () {
    return _0x23f621;
  };
  return a2_0x220a();
}
export function trackTouchEvents(_0x15a3b9, _0x5d14f7) {
  const _0x5227e4 = a2_0x297a8d;
  let _0x271ac7 = null,
    _0x22619f = null,
    _0x3d3898 = null,
    _0x4eba29 = null,
    _0x34fc65 = null,
    _0x5c00a9 = null;
  function _0xc29d4b(_0x34a18c) {
    const _0x4dd122 = a2_0x3dad,
      _0x3bb309 = _0x34a18c[_0x4dd122(0x1c9)],
      _0x27c066 = [];
    if (!_0x5c00a9 && _0x3bb309[_0x4dd122(0x213)] == 0x1) {
      _0x5c00a9 = _0x3bb309["length"];
      const _0x3600a3 = _0x3bb309[0x0];
      (_0x3d3898 = _0x3600a3[_0x4dd122(0x231)]),
        (_0x271ac7 = _0x3600a3[_0x4dd122(0x1d0)]),
        (_0x34fc65 =
          _0x3600a3[_0x4dd122(0x163)] || _0x3600a3["pressure"] || null);
    }
  }
  function _0x40d3ff(_0x4f5695) {
    const _0x49cd37 = a2_0x3dad,
      _0x3a097f = _0x4f5695["changedTouches"];
    if (_0x5c00a9 === 0x1) {
      const _0x1435bf = _0x3a097f[0x0];
      (_0x4eba29 = _0x1435bf[_0x49cd37(0x231)]),
        (_0x22619f = _0x1435bf[_0x49cd37(0x1d0)]),
        (_0x5c00a9 = null);
      const _0x44b73c = {
        visitorId: _0x15a3b9,
        sessionId: _0x5d14f7,
        webMain: {
          eventName: _0x49cd37(0x1ac),
          startX: _0x3d3898,
          startY: _0x271ac7,
          endX: _0x4eba29,
          endY: _0x22619f,
          pressure: _0x34fc65,
          event: _0x49cd37(0x249),
          timestamp: Date[_0x49cd37(0x267)](),
        },
      };
      addDataToEvents(_0x44b73c, apiKey);
    }
  }
  return (
    document[_0x5227e4(0x122)](_0x5227e4(0x289), _0xc29d4b),
    document[_0x5227e4(0x122)]("touchend", _0x40d3ff),
    () => {
      const _0x1ca740 = _0x5227e4;
      document[_0x1ca740(0x1bb)](_0x1ca740(0x289), _0xc29d4b),
        document[_0x1ca740(0x1bb)](_0x1ca740(0x2ad), _0x40d3ff);
    }
  );
}
export function trackTimezone(_0x2fd5e4, _0x2128de, _0x26dda8) {
  function _0x2829a3() {
    const _0x1d9f53 = a2_0x3dad,
      _0xba5a9c = Intl[_0x1d9f53(0xd7)]()[_0x1d9f53(0x1a1)]()[_0x1d9f53(0x117)],
      _0x17d6bd = {
        visitorId: _0x2fd5e4,
        sessionId: _0x2128de,
        webMain: {
          eventName: _0x1d9f53(0x117),
          timeZone: _0xba5a9c,
          timestamp: Date[_0x1d9f53(0x267)](),
          timeZoneOffset: (new Date()[_0x1d9f53(0x102)]() + 0x14a) * -0x1,
        },
      };
    addDataToEvents(_0x17d6bd, _0x26dda8);
  }
  _0x2829a3();
}
export function trackUserAgent(_0x22e964, _0x44e763, _0x5509db) {
  function _0x53c8fb() {
    const _0x10a1bf = a2_0x3dad,
      _0x178169 = navigator[_0x10a1bf(0x104)],
      _0x3405b0 = _0x5bee70(),
      _0x5b7e90 = {
        visitorId: _0x22e964,
        sessionId: _0x44e763,
        webMain: {
          eventName: "userAgent",
          pageName: window["location"][_0x10a1bf(0x222)],
          userAgent: _0x178169,
          platform: navigator["platform"],
          deviceType: _0x3405b0,
          timestamp: Date[_0x10a1bf(0x267)](),
        },
      };
    addDataToEvents(_0x5b7e90, _0x5509db);
  }
  function _0x5bee70() {
    const _0x16cda9 = a2_0x3dad,
      _0x2d494b =
        /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i[
          _0x16cda9(0x14d)
        ](navigator[_0x16cda9(0x104)]),
      _0x27be2a = /Tablet|iPad/i[_0x16cda9(0x14d)](navigator[_0x16cda9(0x104)]);
    if (_0x2d494b) return "mobile";
    else return _0x27be2a ? _0x16cda9(0x1a9) : _0x16cda9(0xbc);
  }
  _0x53c8fb();
}
export function trackWindowEvents(_0xed0580, _0x29d461, _0x186bcd) {
  const _0x3ae905 = a2_0x297a8d;
  let _0x36f0bd = window["innerWidth"],
    _0x20582c = window[_0x3ae905(0xce)],
    _0x26f2a7 = ![],
    _0x2e3f09 = !![],
    _0x56d47e,
    _0x41bd16,
    _0x236fee;
  function _0x314d13(_0x3234a0) {
    const _0x1a1c3a = _0x3ae905;
    if (_0x3234a0[_0x1a1c3a(0x1ce)] === "resize") {
      let _0x397717 = window[_0x1a1c3a(0x25c)],
        _0x2f20af = window[_0x1a1c3a(0xce)],
        _0x4ca6dd = {
          widthFactor: _0x397717 / _0x36f0bd,
          heightFactor: _0x2f20af / _0x20582c,
        };
      if (
        _0x4ca6dd[_0x1a1c3a(0x2ae)] > 1.25 ||
        _0x4ca6dd[_0x1a1c3a(0x2ae)] < 0.75 ||
        _0x4ca6dd[_0x1a1c3a(0x21f)] > 1.25 ||
        _0x4ca6dd[_0x1a1c3a(0x21f)] < 0.75
      ) {
        const _0x12faa0 = {
          visitorId: _0xed0580,
          sessionId: _0x29d461,
          webMain: {
            eventName: _0x1a1c3a(0x2c2),
            pageName: window[_0x1a1c3a(0x204)][_0x1a1c3a(0x222)],
            windowEventType: _0x3234a0[_0x1a1c3a(0x1ce)],
            resizingFactor: _0x4ca6dd,
            timestamp: Date["now"](),
          },
        };
        (_0x36f0bd = _0x397717),
          (_0x20582c = _0x2f20af),
          addDataToEvents(_0x12faa0, _0x186bcd);
      }
    } else {
      if (_0x3234a0["type"] === "scroll")
        !_0x26f2a7 &&
          ((_0x26f2a7 = !![]),
          clearTimeout(_0x236fee),
          (_0x236fee = setTimeout(function () {
            const _0x11cf6c = _0x1a1c3a;
            (_0x2e3f09 = !![]), (_0x26f2a7 = ![]), (_0x236fee = undefined);
            const _0x13c273 = {
              visitorId: _0xed0580,
              sessionId: _0x29d461,
              webMain: {
                eventName: "windowEvents",
                pageName: window[_0x11cf6c(0x204)][_0x11cf6c(0x222)],
                windowEventType: _0x3234a0[_0x11cf6c(0x1ce)],
                timestamp: Date[_0x11cf6c(0x267)](),
              },
            };
            addDataToEvents(_0x13c273, _0x186bcd);
          }, 0xfa)));
      else {
        const _0x142645 = {
          visitorId: _0xed0580,
          sessionId: _0x29d461,
          webMain: {
            eventName: _0x1a1c3a(0x2c2),
            pageName: window[_0x1a1c3a(0x204)][_0x1a1c3a(0x222)],
            windowEventType: _0x3234a0[_0x1a1c3a(0x1ce)],
            timestamp: Date[_0x1a1c3a(0x267)](),
          },
        };
        addDataToEvents(_0x142645, _0x186bcd);
      }
    }
  }
  return (
    window[_0x3ae905(0x122)](_0x3ae905(0x149), _0x314d13),
    window["addEventListener"]("focus", _0x314d13),
    window[_0x3ae905(0x122)](_0x3ae905(0x109), _0x314d13),
    window["addEventListener"](_0x3ae905(0x136), _0x314d13),
    () => {
      const _0x288176 = _0x3ae905;
      window[_0x288176(0x1bb)](_0x288176(0x149), _0x314d13),
        window[_0x288176(0x1bb)]("focus", _0x314d13),
        window["removeEventListener"](_0x288176(0x109), _0x314d13),
        window[_0x288176(0x1bb)]("scroll", _0x314d13);
    }
  );
}
export function trackLinearAcceleration(_0x1826c5, _0x2ca942, _0x42cf18) {
  const _0x5b175a = a2_0x297a8d;
  let _0x115b34 = 0x0;
  if ("LinearAccelerationSensor" in window) {
    const _0x31954b = new LinearAccelerationSensor({ frequency: 0x1 });
    (_0x31954b[_0x5b175a(0x25a)] = (_0x14d90b) =>
      console["error"](_0x5b175a(0xdb), _0x14d90b)),
      _0x31954b[_0x5b175a(0x122)](_0x5b175a(0x161), () => {
        _0x31954b["x"] !== null &&
          _0x31954b["y"] !== null &&
          _0x31954b["z"] !== null &&
          (_0x31954b["x"] !== 0x0 ||
            _0x31954b["y"] !== 0x0 ||
            _0x31954b["z"] !== 0x0) &&
          _0x115b34++;
      }),
      _0x31954b[_0x5b175a(0x168)](),
      window["addEventListener"](_0x5b175a(0xb8), () => {
        const _0x1627fb = _0x5b175a;
        console[_0x1627fb(0x130)](
          "Non-zero\x20linear\x20acceleration\x20readings\x20in\x20this\x20session\x20for\x20visitorId\x20" +
            _0x1826c5 +
            ":\x20" +
            _0x115b34,
        );
        const _0x5d7e84 = {
          visitorId: _0x1826c5,
          sessionId: _0x2ca942,
          webMain: {
            eventName: _0x1627fb(0xe7),
            nonZeroReadingCount: _0x115b34,
            timestamp: Date[_0x1627fb(0x267)](),
          },
        };
        addDataToEvents(_0x5d7e84, _0x42cf18);
      });
  } else
    console["warn"]("Linear\x20Acceleration\x20Sensor\x20not\x20supported");
}
export function trackGyroEvents(_0x4fdfd1, _0x18c4c5, _0xbbef69) {
  const _0x1b3a90 = a2_0x297a8d;
  let _0x2f717b = 0x0;
  if (_0x1b3a90(0x296) in window) {
    const _0x3dd72b = new Gyroscope({ frequency: 0x3c });
    (_0x3dd72b[_0x1b3a90(0x25a)] = (_0x450a54) =>
      console[_0x1b3a90(0x235)]("Gyroscope\x20sensor\x20error:", _0x450a54)),
      _0x3dd72b[_0x1b3a90(0x122)](_0x1b3a90(0x161), () => {
        (_0x3dd72b["x"] !== 0x0 ||
          _0x3dd72b["y"] !== 0x0 ||
          _0x3dd72b["z"] !== 0x0) &&
          _0x2f717b++;
      }),
      _0x3dd72b[_0x1b3a90(0x168)](),
      window[_0x1b3a90(0x122)](_0x1b3a90(0xb8), () => {
        const _0x2cab56 = _0x1b3a90;
        console[_0x2cab56(0x130)](
          _0x2cab56(0x1b9) + _0x4fdfd1 + ":\x20" + _0x2f717b,
        );
        const _0x4028fb = {
          visitorId: _0x4fdfd1,
          sessionId: _0x18c4c5,
          webMain: {
            eventName: "gyroData",
            nonZeroReadingCount: _0x2f717b,
            timestamp: Date[_0x2cab56(0x267)](),
          },
        };
        addDataToEvents(_0x4028fb, _0xbbef69);
      });
  } else console[_0x1b3a90(0x259)](_0x1b3a90(0x280));
}
