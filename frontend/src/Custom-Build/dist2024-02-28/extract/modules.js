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

export async function addDataToEvents(data, apiKey) {
  await new Promise((resolve) => setTimeout(resolve, 1000));

  fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
    },
    body: JSON.stringify(data),
  })
    .then((response) => response.json())
    .catch((error) => {
      // Handle any errors
      console.error("Error:", error);
    });
}

export async function trackBotRiskAnalysis(
  uniqueId,
  visitorId,
  sessionId,
  apiKey,
  buttonId,
) {
  var scriptElement = document.createElement("script");
  scriptElement.src = RECAPTCHA_SERVICE_URL;

  document.head.appendChild(scriptElement);
  var token;
  scriptElement.onload = function () {
    const button = document.getElementById(buttonId);
    if (button) {
      button.onclick = function () {
        grecaptcha.enterprise.ready(async () => {
          token = await grecaptcha.enterprise.execute(RECAPTCHA_SITE_KEY, {
            action: "LOGIN",
          });
          fetch(GOOGLE_RECAPTCHA_API_URL, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              event: {
                token: token,
                siteKey: RECAPTCHA_SITE_KEY,
                expectedAction: "LOGIN",
              },
            }),
          })
            .then((response) => response.json())
            .then((data) => {
              // Handle the response data
              console.log("BotRisk", data);
              const eventData = {
                uniqueId: uniqueId,
                visitorId: visitorId,
                sessionId: sessionId,
                webMain: {
                  eventName: "botRiskAnalysis",
                  riskAnalysisScore: data.riskAnalysis.score,
                  reasons: data.riskAnalysis.reasons,
                  pageName: window.location.href,
                  timestamp: Date.now(),
                },
              };
              addDataToEvents(eventData, apiKey);
              // Access the assessment result from data, such as data.tokenProperties.score
            })
            .catch((error) => {
              // Handle any errors
              console.error("Error:", error);
            });
        });
      };
    } else {
      console.error(`Button with ID ${buttonId} is not present in the page`);
    }
  };
}

export async function addTimeData(collectionName, data) {
  const db = getFirestore();
  const eventsCollection = collection(db, collectionName);

  const currentTime = Date.now();
  const startTime = currentTime - 10000 - data.timeSpentInSeconds * 1000;

  const q = query(
    eventsCollection,
    where("visitorId", "==", data.visitorId),
    where("pageName", "==", data.pageName),
    where("timestamp", ">=", startTime),
    where("timestamp", "<=", currentTime),
  );
  const querySnapshot = await getDocs(q);

  if (querySnapshot.size > 0) {
    const existingDoc = querySnapshot.docs[0];

    const docRef = doc(db, collectionName, existingDoc.id);
    if (data.timeSpentInSeconds <= existingDoc.data().timeSpentInSeconds) {
      await updateDoc(docRef, {
        timestamp: currentTime,
        timeSpentInSeconds:
          data.timeSpentInSeconds + existingDoc.data().timeSpentInSeconds,
      });
    } else {
      await updateDoc(docRef, {
        timestamp: currentTime,
        timeSpentInSeconds: data.timeSpentInSeconds,
      });
    }
    console.log(`Time updated for document with ID: ${existingDoc.id}`);
  } else {
    const newDocRef = await addDoc(eventsCollection, { ...data });
    console.log(
      `Data added to ${collectionName} collection with ID: ${newDocRef.id}`,
    );
  }
}

function logEvent(event, uniqueId, visitorId, sessionId, apiKey) {
  var elementId = event.target.id || "No ID";
  // console.log('Event:', event.type, 'Element ID:', elementId);

  const eventData = {
    uniqueId: uniqueId,
    visitorId: visitorId,
    sessionId: sessionId,
    webMain: {
      eventName: "htmlElements",
      event: event.type,
      tagName: event.target.tagName,
      targetId: elementId,
      pageName: window.location.href,
      timestamp: Date.now(),
    },
  };
  addDataToEvents(eventData, apiKey);
}

// Function to check if an element has any children
function hasChildren(element) {
  return element.children.length > 0;
}

function attachEventListeners(element, uniqueId, visitorId, sessionId, apiKey) {
  if (!hasChildren(element)) {
    element.addEventListener("input", function (event) {
      logEvent(event, uniqueId, visitorId, sessionId, apiKey);
    });

    element.addEventListener("focus", function (event) {
      logEvent(event, uniqueId, visitorId, sessionId, apiKey);
    });

    element.addEventListener("click", function (event) {
      logEvent(event, uniqueId, visitorId, sessionId, apiKey);
    });
  } else {
    var children = element.children;
    for (var i = 0; i < children.length; i++) {
      attachEventListeners(children[i], uniqueId, visitorId, sessionId, apiKey);
    }
  }
}

export function trackAllHTMLEvents(uniqueId, visitorId, sessionId, apiKey) {
  var body = document.body;
  attachEventListeners(body, uniqueId, visitorId, sessionId, apiKey);
}

export function customClipboardEvents(uniqueId, visitorId, sessionId, apiKey) {
  // Copy event
  window.addEventListener("copy", function (event) {
    var clipboardData = event.clipboardData || window.clipboardData;
    var selectedText = window.getSelection().toString();
    clipboardData.setData("text/plain", selectedText);

    var copiedValue = clipboardData.getData("text/plain");
    const obj = {
      uniqueId: uniqueId,
      visitorId: visitorId,
      sessionId: sessionId,
      webMain: {
        eventName: "clipboardEvent",
        event: "Copy",
        value: copiedValue,
        pageName: window.location.href,
        timestamp: Date.now(),
      },
    };
    addDataToEvents(obj, apiKey);
  });

  // Paste event
  window.addEventListener("paste", function (event) {
    var clipboardData = event.clipboardData || window.clipboardData;
    var pastedData = clipboardData.getData("text/plain");
    const obj = {
      uniqueId: uniqueId,
      visitorId: visitorId,
      sessionId: sessionId,
      webMain: {
        eventName: "clipboardEvent",
        event: "Paste",
        value: pastedData,
        pageName: window.location.href,
        timestamp: Date.now(),
      },
    };
    addDataToEvents(obj, apiKey);
  });

  // Cut event
  window.addEventListener("cut", function (event) {
    var clipboardData = event.clipboardData || window.clipboardData;
    var selectedText = window.getSelection().toString();
    clipboardData.setData("text/plain", selectedText);

    var cutValue = clipboardData.getData("text/plain");
    const obj = {
      uniqueId: uniqueId,
      visitorId: visitorId,
      sessionId: sessionId,
      webMain: {
        eventName: "clipboardEvent",
        event: "Cut",
        value: cutValue,
        pageName: window.location.href,
        timestamp: Date.now(),
      },
    };
    addDataToEvents(obj, apiKey);
  });
}

export function trackDoNotTrack(uniqueId, visitorId, sessionId, apiKey) {
  const doNotTrack = navigator.doNotTrack ? navigator.doNotTrack : false;

  const eventData = {
    uniqueId: uniqueId,
    visitorId: visitorId,
    sessionId: sessionId,
    webMain: {
      eventName: "doNotTrack",
      timestamp: Date.now(),
      pageName: window.location.href,
      doNotTrack: doNotTrack,
    },
  };
  // console.log(eventData, navigator)
  addDataToEvents(eventData, apiKey);
}

let ctrlPressed = false;
let altPressed = false;
let shiftPressed = false;
let combo = false;

function isNumber(character) {
  return !isNaN(parseFloat(character)) && isFinite(character);
}

// Function to log the key event
function logKeyEvent(event, uniqueId, visitorId, sessionId, apiKey) {
  // Exclude individual modifier key events from logging
  if (event.key === "Control") {
    ctrlPressed = event.type === "keydown";
  } else if (event.key === "Alt") {
    altPressed = event.type === "keydown";
  } else if (event.key === "Shift") {
    shiftPressed = event.type === "keydown";
  }
  if (event.type === "keyup") {
    if (event.key === "Control") {
      ctrlPressed = false;
    }
    if (event.key === "Shift") {
      shiftPressed = false;
    }
    if (event.key === "Alt") {
      altPressed = false;
    }
  } else {
    let type = isNumber(event.key) ? "Number" : "Character";
    // Check for key combinations/shortcuts
    if (
      (ctrlPressed || altPressed || shiftPressed || event.metaKey) &&
      event.key !== "Control" &&
      event.key !== "Shift" &&
      event.key !== "Alt"
    ) {
      let msg = "";
      if (ctrlPressed) {
        msg += "Ctrl+";
      }
      if (shiftPressed) {
        msg += "Shift+";
      }
      if (altPressed) {
        msg += "Alt+";
      }
      combo = true;
      if (shiftPressed) {
        if (event.key === "$" || event.key === "&") {
          type = "Special";
          // console.log('Special Character:', 'Type:', type, 'Key:', event.key, 'Code:',event.key)
          // return 'Special Character:'+'Type:'+ type+ 'Key:'+ event.key, 'Code:',event.key
          const eventData = {
            uniqueId: uniqueId,
            visitorId: visitorId,
            sessionId: sessionId,
            webMain: {
              eventName: "keyEvents",
              event: "Special character",
              keyType: type,
              keyName: event.key,
              keyAction: event.type,
              keyCode: event.key,
              pageName: window.location.href,
              timestamp: Date.now(),
            },
          };
          addDataToEvents(eventData, apiKey);
        } else {
          type = "Combination";
          // console.log('Key Combination:', 'Type:', type, 'Key:', event.key, 'Code:',msg+ event.key);
          const eventData = {
            uniqueId: uniqueId,
            visitorId: visitorId,
            sessionId: sessionId,
            webMain: {
              eventName: "keyEvents",
              event: "Key combination",
              keyType: type,
              keyName: event.key,
              keyAction: event.type,
              keyCode: msg + event.key,
              pageName: window.location.href,
              timestamp: Date.now(),
            },
          };
          addDataToEvents(eventData, apiKey);
        }
      } else {
        type = "Combination";
        // console.log('Key Combination:', 'Type:', type, 'Key:', event.key, 'Code:',msg+ event.key);
        const eventData = {
          uniqueId: uniqueId,
          visitorId: visitorId,
          sessionId: sessionId,
          webMain: {
            eventName: "keyEvents",
            event: "Combination",
            keyType: type,
            keyName: event.key,
            keyAction: event.type,
            pageName: window.location.href,
            keyCode: msg + event.key,
            timestamp: Date.now(),
          },
        };
        addDataToEvents(eventData, apiKey);
      }
    } else {
      if (
        event.key !== "Control" &&
        event.key !== "Shift" &&
        event.key !== "Alt"
      ) {
        if (
          !event.key.startsWith("Arrow") &&
          event.key !== "Backspace" &&
          event.key !== "Delete" &&
          event.key !== "PrintScreen"
        ) {
          if (event.type === "keyup") {
            combo = combo ? false : combo;
          } else {
            // console.log('Key Event:', 'Type:', type, 'Key:', event.key, 'Code:', event.code);
            const eventData = {
              uniqueId: uniqueId,
              visitorId: visitorId,
              sessionId: sessionId,
              webMain: {
                eventName: "keyEvents",
                event: "Key event",
                keyType: type,
                keyName: event.key === " " ? "Spacebar" : event.key,
                keyAction: event.type,
                keyCode: event.code,
                pageName: window.location.href,
                timestamp: Date.now(),
              },
            };
            addDataToEvents(eventData, apiKey);
          }
        }
      }
    }
  }
}

// Function to track key events
export function trackKeyEvents(uniqueId, visitorId, sessionId, apiKey) {
  // Attach keyup event listener
  window.addEventListener("keyup", function (event) {
    logKeyEvent(event, uniqueId, visitorId, sessionId, apiKey);
  });

  // Attach keydown event listener
  window.addEventListener("keydown", function (event) {
    logKeyEvent(event, uniqueId, visitorId, sessionId, apiKey);
  });

  // Attach keypress event listener
  // window.addEventListener('keypress', logKeyEvent);
}

export function listAllElements(uniqueId, visitorId, sessionId, apiKey) {
  function logElements(apiKey) {
    var htmlElements = document.querySelectorAll("*");
    let elements = [];
    let errEle = null;

    for (const element of htmlElements) {
      try {
        errEle = element;
        const elementData = {
          tagName: element.tagName,
          id: element.id,
          className: element.className,
          src: element.src || null, // Include the src attribute if it exists, otherwise set it to null
        };
        elements.push(elementData);
      } catch (error) {
        console.log(error);
      }
    }

    const eventData = {
      uniqueId: uniqueId,
      visitorId: visitorId,
      sessionId: sessionId,
      htmlElements: elements,
      webMain: {
        eventName: "htmlElements",
        pageName: window.location.href,
        timestamp: Date.now(),
      },
    };

    addDataToEvents(eventData, apiKey);
  }

  logElements(apiKey);
}

export function trackMouseEvents(uniqueId, visitorId, sessionId, apiKey) {
  function logMouseEvent(event) {
    //   console.log('Mouse Event:', 'Element:', event.target, 'Type:', event.type);

    const eventData = {
      uniqueId: uniqueId,
      visitorId: visitorId,
      sessionId: sessionId,
      webMain: {
        eventName: "mouseEvents",
        event: event.type,
        elementId: event.target.id,
        tagName: event.target.tagName,
        pageName: window.location.href,
        timestamp: Date.now(),
      },
    };

    addDataToEvents(eventData, apiKey);
  }

  document.addEventListener("click", logMouseEvent);
  document.addEventListener("contextmenu", logMouseEvent);
}
function audioMain(uniqueId, visitorId, sessionId, apiKey) {
  // Create an audio context
  const AudioContext =
    window.AudioContext ||
    window.webkitAudioContext ||
    window.mozAudioContext ||
    window.oAudioContext;
  const audioContext = new AudioContext();

  // Function to handle microphone permission request
  const requestMicrophonePermission = async () => {
    try {
      // Request microphone permission
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

      console.log(stream);

      // Permission granted, get the available audio devices
      getAvailableAudioDevices();
    } catch (error) {
      const eventData = {
        uniqueId: uniqueId,
        visitorId: visitorId,
        sessionId: sessionId,
        webMain: {
          eventName: "audioDevices",
          audioDevices: "Permission denied",
          pageName: window.location.href,
          timestamp: Date.now(),
        },
      };
      addDataToEvents(eventData, apiKey);
      console.error("Error requesting microphone permission:", error);
      getAvailableAudioDevices(); // Call getAvailableAudioDevices directly
    }
  };

  // Function to get the list of available audio devices
  const getAvailableAudioDevices = async () => {
    try {
      const deviceObjects = [];
      const devices = await navigator.mediaDevices.enumerateDevices();
      const audioDevices = devices.filter(
        (device) =>
          device.kind === "audioinput" || device.kind === "audiooutput",
      );

      audioDevices.forEach((device, index) => {
        if (device.label) {
          const deviceObject = {
            deviceId: device.deviceId,
            label: device.label,
            groupId: device.groupId,
          };
          deviceObjects.push(deviceObject);
        }
      });
      if (deviceObjects.length > 0) {
        const eventData = {
          uniqueId: uniqueId,
          visitorId: visitorId,
          sessionId: sessionId,
          audioDevices: deviceObjects,
          webMain: {
            eventName: "audioDevices",
            pageName: window.location.href,
            timestamp: Date.now(),
          },
        };
        addDataToEvents(eventData, apiKey);
      }
    } catch (error) {
      console.error("Error retrieving available audio devices:", error);
    }
  };

  // Check if microphone permission is granted or denied
  if (navigator.permissions && navigator.permissions.query) {
    navigator.permissions
      .query({ name: "microphone" })
      .then((result) => {
        if (result.state === "granted") {
          // Microphone permission already granted, get the available audio devices
          getAvailableAudioDevices();
        } else if (result.state === "prompt" || result.state === "denied") {
          requestMicrophonePermission();
        }
      })
      .catch((error) => {
        requestMicrophonePermission();
        // getAvailableAudioDevices(); // Call getAvailableAudioDevices directly
      });
  } else {
    // If permissions API is not available, directly request microphone permission
    requestMicrophonePermission();
  }
}
export function trackAudio(uniqueId, visitorId, sessionId, apiKey) {
  // Check if the Web Audio API and mediaDevices are supported in the browser
  if (
    "mediaDevices" in navigator &&
    (navigator.mediaDevices.getUserMedia ||
      navigator.mediaDevices.enumerateDevices)
  ) {
    audioMain(uniqueId, visitorId, sessionId, apiKey);
  } else if (
    ("AudioContext" in window || "webkitAudioContext" in window) &&
    "mediaDevices" in navigator
  ) {
    audioMain(uniqueId, visitorId, sessionId, apiKey);
  } else {
    console.log(
      "Web Audio API or mediaDevices is not supported in this browser.",
    );
  }
}
var isCanvasSupported = function () {
  var elem = document.createElement("canvas");
  return !!(elem.getContext && elem.getContext("2d"));
};

export function trackCanvas(uniqueId, visitorId, sessionId, apiKey) {
  const eventData = {
    uniqueId: uniqueId,
    visitorId: visitorId,
    sessionId: sessionId,
    webMain: {
      eventName: "canvasSupported",
      canvasSupported: isCanvasSupported(),
      pageName: window.location.href,
      timestamp: Date.now(),
    },
  };
  addDataToEvents(eventData, apiKey);
}

export function trackCookiesEnabled(uniqueId, visitorId, sessionId, apiKey) {
  const eventData = {
    uniqueId: uniqueId,
    visitorId: visitorId,
    sessionId: sessionId,
    webMain: {
      eventName: "cookiesEnabled",
      timestamp: Date.now(),
      pageName: window.location.href,
      cookies: navigator.cookieEnabled ? "Enabled" : "Disabled",
    },
  };
  addDataToEvents(eventData, apiKey);
}

export function trackDeviceMemory(uniqueId, visitorId, sessionId, apiKey) {
  function logDeviceMemory() {
    const deviceMemory = navigator.deviceMemory || "Unknown";
    const eventData = {
      uniqueId: uniqueId,
      visitorId: visitorId,
      sessionId: sessionId,
      webMain: {
        eventName: "deviceMemoryEvents",
        deviceMemory: deviceMemory,
        pageName: window.location.href,
        timestamp: Date.now(),
      },
    };

    addDataToEvents(eventData, apiKey);
  }

  logDeviceMemory();
}

export function trackDisplaySettings(uniqueId, visitorId, sessionId, apiKey) {
  function logDisplaySettings() {
    const eventData = {
      uniqueId: uniqueId,
      visitorId: visitorId,
      sessionId: sessionId,
      webMain: {
        eventName: "displaySettings",
        displaySettingsResolution: `${window.screen.width}x${window.screen.height}`,
        displaySettingsMaxTouchPoints: navigator.maxTouchPoints,
        displaySettingsColorDepth: window.screen.colorDepth,
        pageName: window.location.href,
        timestamp: Date.now(),
      },
    };
    addDataToEvents(eventData, apiKey);
  }

  logDisplaySettings();
}

export function trackDynamicScripts(uniqueId, visitorId, sessionId, apiKey) {
  // Function to log details about dynamically loaded scripts
  function logDynamicScripts(mutationsList) {
    mutationsList.forEach((mutation) => {
      if (mutation.type === "childList") {
        mutation.addedNodes.forEach((node) => {
          if (node.tagName === "SCRIPT") {
            const data = {
              uniqueId: uniqueId,
              visitorId: visitorId,
              sessionId: sessionId,
              webMain: {
                eventName: "scriptLoaded",
                event: "Script dynamically loaded",
                src: node.src,
                type: node.type,
                pageName: window.location.href,
                timestamp: Date.now(),
              },
            };
            addDataToEvents(data, apiKey);
          }
        });
      }
    });
  }

  // Create a new MutationObserver instance
  const observer = new MutationObserver(logDynamicScripts);

  // Start observing mutations in the HTML
  observer.observe(document.documentElement, {
    childList: true,
    subtree: true,
  });
}

export function trackFonts(uniqueId, visitorId, sessionId, apiKey) {
  function logFonts() {
    const fontSettings = [];

    document.fonts.forEach((font) => {
      const fontSetting = {
        name: font.family,
        style: font.style,
        weight: font.weight,
        stretch: font.stretch,
        unicodeRange: font.unicodeRange,
      };
      fontSettings.push(fontSetting);
    });

    const eventData = {
      uniqueId: uniqueId,
      visitorId: visitorId,
      sessionId: sessionId,
      fonts: fontSettings,
      webMain: {
        eventName: "fonts",
        pageName: window.location.href,
        timestamp: Date.now(),
      },
    };

    addDataToEvents(eventData, apiKey);
  }

  if (document.fonts) {
    logFonts();
  } else {
    console.log("Font tracking is not supported in this browser.");
  }
}

export function trackFormTime(
  uniqueId,
  visitorId,
  sessionId,
  apiKey,
  formIds,
  submitIds,
) {
  const formIdArray = Array.isArray(formIds) ? formIds : [formIds];
  const submitIdArray = Array.isArray(submitIds) ? submitIds : [submitIds];

  formIdArray.forEach((formId, index) => {
    const submitId = submitIdArray[index];

    const observeForm = (form) => {
      let startTime;
      let endTime;

      // Start the timer when the form is focused
      form.addEventListener("focusin", function () {
        if (!startTime) {
          console.log("Starting form timer");
          startTime = new Date();
        }
      });

      // Check if submitId is provided
      if (submitId) {
        const submit = document.getElementById(submitId);
        if (!submit) {
          console.error(
            `Submit id ${submitId} not found for form id ${formId}`,
          );
          return;
        }

        submit.addEventListener("click", function () {
          endTime = new Date();
          if (startTime && endTime) {
            const time = (endTime - startTime) / 1000;
            startTime = null;
            endTime = null;
            console.log("Time taken to fill out the form:", time, "seconds");
            const eventData = {
              uniqueId: uniqueId,
              visitorId: visitorId,
              sessionId: sessionId,
              webMain: {
                eventName: "formTime",
                timeTaken: time,
                formId: formId,
                pageName: window.location.href,
                timestamp: Date.now(),
              },
            };
            addDataToEvents(eventData, apiKey);
          }
        });
      } else {
        // Stop the timer when the form is submitted
        form.addEventListener("submit", function () {
          endTime = new Date();
          const time = (endTime - startTime) / 1000;
          startTime = null;
          endTime = null;
          console.log("Time taken to fill out the form:", time, "seconds");
          const eventData = {
            uniqueId: uniqueId,
            visitorId: visitorId,
            sessionId: sessionId,
            webMain: {
              eventName: "formTime",
              event: "Form Submit",
              timeTaken: time,
              formId: formId,
              pageName: window.location.href,
              timestamp: Date.now(),
            },
          };
          addDataToEvents(eventData, apiKey);
        });
      }
    };

    const observeMutations = () => {
      const observer = new MutationObserver((mutationsList) => {
        for (const mutation of mutationsList) {
          if (mutation.type === "childList") {
            for (const addedNode of mutation.addedNodes) {
              if (addedNode instanceof HTMLElement) {
                const form = document.querySelector(`form#${formId}`);
                if (form) {
                  observeForm(form);
                }
              }
            }
          }
        }
      });

      observer.observe(document.body, { childList: true, subtree: true });
    };

    observeMutations();
    const form = document.querySelector(`#${formId}`);
    if (form) {
      observeForm(form);
    }
  });
}

export function trackGraphicCard(uniqueId, visitorId, sessionId, apiKey) {
  var getWebglCanvas = function () {
    var canvas = document.createElement("canvas");
    var gl = null;
    try {
      gl =
        canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
    } catch (e) {
      /* squelch */
    }
    if (!gl) {
      gl = null;
    }
    return gl;
  };
  var loseWebglContext = function (context) {
    var loseContextExtension = context.getExtension("WEBGL_lose_context");
    if (loseContextExtension != null) {
      loseContextExtension.loseContext();
    }
  };
  var getWebglVendorAndRenderer = function () {
    /* This a subset of the WebGL fingerprint with a lot of entropy, while being reasonably browser-independent */
    try {
      var glContext = getWebglCanvas();

      var extensionDebugRendererInfo = glContext.getExtension(
        "WEBGL_debug_renderer_info",
      );
      var params =
        glContext.getParameter(
          extensionDebugRendererInfo.UNMASKED_VENDOR_WEBGL,
        ) +
        "~" +
        glContext.getParameter(
          extensionDebugRendererInfo.UNMASKED_RENDERER_WEBGL,
        );
      loseWebglContext(glContext);

      return params;
    } catch (e) {
      return null;
    }
  };
  function logGraphicCardInfo(renderer) {
    const eventData = {
      uniqueId: uniqueId,
      visitorId: visitorId,
      sessionId: sessionId,
      webMain: {
        eventName: "graphicCardData",
        graphicCardRenderer: renderer,
        webGLVendorAndRenderer: getWebglVendorAndRenderer(),
        pageName: window.location.href,
        timestamp: Date.now(),
      },
    };

    addDataToEvents(eventData, apiKey);
  }

  // Check if the WebGL context is available
  if (typeof WebGLRenderingContext !== "undefined") {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
    const renderer = gl && gl.getParameter(gl.RENDERER);

    if (renderer) {
      logGraphicCardInfo(renderer);
    } else {
      console.log("WebGL context not available.");
    }
  } else {
    console.log("WebGL not supported by this browser.");
  }
}

async function getGlobalIPAddress() {
  try {
    const response = await fetch("https://api64.ipify.org/?format=json");
    const data = await response.json();
    return data.ip || "";
  } catch (error) {
    console.error("Error retrieving global IP address:", error);
    return "";
  }
}

async function getIPAddresses(uniqueId, visitorId, sessionId, apiKey) {
  const globalIPAddress = await getGlobalIPAddress();
  const ipData = {
    uniqueId: uniqueId,
    visitorId: visitorId,
    sessionId: sessionId,
    webMain: {
      eventName: "ipData",
      globalIP: globalIPAddress,
      pageName: window.location.href,
      timestamp: Date.now(),
    },
  };
  addDataToEvents(ipData, apiKey);
}

export function trackIP(uniqueId, visitorId, sessionId, apiKey) {
  getIPAddresses(uniqueId, visitorId, sessionId, apiKey);
}

var langCodes = {
  af: "Afrikaans",
  sq: "Albanian",
  an: "Aragonese",
  ar: "Arabic (Standard)",
  "ar-dz": "Arabic (Algeria)",
  "ar-bh": "Arabic (Bahrain)",
  "ar-eg": "Arabic (Egypt)",
  "ar-iq": "Arabic (Iraq)",
  "ar-jo": "Arabic (Jordan)",
  "ar-kw": "Arabic (Kuwait)",
  "ar-lb": "Arabic (Lebanon)",
  "ar-ly": "Arabic (Libya)",
  "ar-ma": "Arabic (Morocco)",
  "ar-om": "Arabic (Oman)",
  "ar-qa": "Arabic (Qatar)",
  "ar-sa": "Arabic (Saudi Arabia)",
  "ar-sy": "Arabic (Syria)",
  "ar-tn": "Arabic (Tunisia)",
  "ar-ae": "Arabic (U.A.E.)",
  "ar-ye": "Arabic (Yemen)",
  hy: "Armenian",
  as: "Assamese",
  ast: "Asturian",
  az: "Azerbaijani",
  eu: "Basque",
  bg: "Bulgarian",
  be: "Belarusian",
  bn: "Bengali",
  bs: "Bosnian",
  br: "Breton",
  bg: "Bulgarian",
  my: "Burmese",
  ca: "Catalan",
  ch: "Chamorro",
  ce: "Chechen",
  zh: "Chinese",
  "zh-hk": "Chinese (Hong Kong)",
  "zh-cn": "Chinese (PRC)",
  "zh-sg": "Chinese (Singapore)",
  "zh-tw": "Chinese (Taiwan)",
  cv: "Chuvash",
  co: "Corsican",
  cr: "Cree",
  hr: "Croatian",
  cs: "Czech",
  da: "Danish",
  nl: "Dutch (Standard)",
  "nl-be": "Dutch (Belgian)",
  en: "English",
  "en-au": "English (Australia)",
  "en-bz": "English (Belize)",
  "en-ca": "English (Canada)",
  "en-ie": "English (Ireland)",
  "en-jm": "English (Jamaica)",
  "en-nz": "English (New Zealand)",
  "en-ph": "English (Philippines)",
  "en-za": "English (South Africa)",
  "en-tt": "English (Trinidad & Tobago)",
  "en-gb": "English (United Kingdom)",
  "en-us": "English (United States)",
  "en-zw": "English (Zimbabwe)",
  eo: "Esperanto",
  et: "Estonian",
  fo: "Faeroese",
  fa: "Farsi",
  fj: "Fijian",
  fi: "Finnish",
  fr: "French (Standard)",
  "fr-be": "French (Belgium)",
  "fr-ca": "French (Canada)",
  "fr-fr": "French (France)",
  "fr-lu": "French (Luxembourg)",
  "fr-mc": "French (Monaco)",
  "fr-ch": "French (Switzerland)",
  fy: "Frisian",
  fur: "Friulian",
  gd: "Gaelic (Scots)",
  "gd-ie": "Gaelic (Irish)",
  gl: "Galacian",
  ka: "Georgian",
  de: "German (Standard)",
  "de-at": "German (Austria)",
  "de-de": "German (Germany)",
  "de-li": "German (Liechtenstein)",
  "de-lu": "German (Luxembourg)",
  "de-ch": "German (Switzerland)",
  el: "Greek",
  gu: "Gujurati",
  ht: "Haitian",
  he: "Hebrew",
  hi: "Hindi",
  hu: "Hungarian",
  is: "Icelandic",
  id: "Indonesian",
  iu: "Inuktitut",
  ga: "Irish",
  it: "Italian (Standard)",
  "it-ch": "Italian (Switzerland)",
  ja: "Japanese",
  kn: "Kannada",
  ks: "Kashmiri",
  kk: "Kazakh",
  km: "Khmer",
  ky: "Kirghiz",
  tlh: "Klingon",
  ko: "Korean",
  "ko-kp": "Korean (North Korea)",
  "ko-kr": "Korean (South Korea)",
  la: "Latin",
  lv: "Latvian",
  lt: "Lithuanian",
  lb: "Luxembourgish",
  mk: "FYRO Macedonian",
  ms: "Malay",
  ml: "Malayalam",
  mt: "Maltese",
  mi: "Maori",
  mr: "Marathi",
  mo: "Moldavian",
  nv: "Navajo",
  ng: "Ndonga",
  ne: "Nepali",
  no: "Norwegian",
  nb: "Norwegian (Bokmal)",
  nn: "Norwegian (Nynorsk)",
  oc: "Occitan",
  or: "Oriya",
  om: "Oromo",
  fa: "Persian",
  "fa-ir": "Persian/Iran",
  pl: "Polish",
  pt: "Portuguese",
  "pt-br": "Portuguese (Brazil)",
  pa: "Punjabi",
  "pa-in": "Punjabi (India)",
  "pa-pk": "Punjabi (Pakistan)",
  qu: "Quechua",
  rm: "Rhaeto-Romanic",
  ro: "Romanian",
  "ro-mo": "Romanian (Moldavia)",
  ru: "Russian",
  "ru-mo": "Russian (Moldavia)",
  sz: "Sami (Lappish)",
  sg: "Sango",
  sa: "Sanskrit",
  sc: "Sardinian",
  gd: "Scots Gaelic",
  sd: "Sindhi",
  si: "Singhalese",
  sr: "Serbian",
  sk: "Slovak",
  sl: "Slovenian",
  so: "Somani",
  sb: "Sorbian",
  es: "Spanish",
  "es-ar": "Spanish (Argentina)",
  "es-bo": "Spanish (Bolivia)",
  "es-cl": "Spanish (Chile)",
  "es-co": "Spanish (Colombia)",
  "es-cr": "Spanish (Costa Rica)",
  "es-do": "Spanish (Dominican Republic)",
  "es-ec": "Spanish (Ecuador)",
  "es-sv": "Spanish (El Salvador)",
  "es-gt": "Spanish (Guatemala)",
  "es-hn": "Spanish (Honduras)",
  "es-mx": "Spanish (Mexico)",
  "es-ni": "Spanish (Nicaragua)",
  "es-pa": "Spanish (Panama)",
  "es-py": "Spanish (Paraguay)",
  "es-pe": "Spanish (Peru)",
  "es-pr": "Spanish (Puerto Rico)",
  "es-es": "Spanish (Spain)",
  "es-uy": "Spanish (Uruguay)",
  "es-ve": "Spanish (Venezuela)",
  sx: "Sutu",
  sw: "Swahili",
  sv: "Swedish",
  "sv-fi": "Swedish (Finland)",
  "sv-sv": "Swedish (Sweden)",
  ta: "Tamil",
  tt: "Tatar",
  te: "Teluga",
  th: "Thai",
  tig: "Tigre",
  ts: "Tsonga",
  tn: "Tswana",
  tr: "Turkish",
  tk: "Turkmen",
  uk: "Ukrainian",
  hsb: "Upper Sorbian",
  ur: "Urdu",
  ve: "Venda",
  vi: "Vietnamese",
  vo: "Volapuk",
  wa: "Walloon",
  cy: "Welsh",
  xh: "Xhosa",
  ji: "Yiddish",
  zu: "Zulu",
};
export function trackBrowserLanguages(uniqueId, visitorId, sessionId, apiKey) {
  const languages = navigator.languages || [navigator.language] || ["Unknown"];
  const languageNames = languages.map(
    (language) => langCodes[language.toLowerCase()] || language,
  );

  const eventData = {
    uniqueId: uniqueId,
    visitorId: visitorId,
    sessionId: sessionId,
    webMain: {
      eventName: "browserLanguages",
      timestamp: Date.now(),
      pageName: window.location.href,
      languages: languageNames,
    },
  };
  // .join(',')
  // console.log(eventData);
  addDataToEvents(eventData, apiKey);
}

function localStorageEvents(uniqueId, visitorId, sessionId) {
  const localStorageMethods = {
    setItem: localStorage.setItem.bind(localStorage),
    getItem: localStorage.getItem.bind(localStorage),
    removeItem: localStorage.removeItem.bind(localStorage),
    clear: localStorage.clear.bind(localStorage),
  };

  var clearedKeys = {};

  const setItemProxy = new Proxy(localStorageMethods.setItem, {
    apply(target, thisArg, argumentList) {
      if (argumentList[0] !== "_grecaptcha") {
        const event = new CustomEvent("localstorage", {
          detail: {
            uniqueId: uniqueId,
            visitorId: visitorId,
            sessionId: sessionId,
            webMain: {
              eventName: "localStorageEvents",
              event:
                localStorageMethods.getItem(argumentList[0]) === null
                  ? "Key set"
                  : "Key update",
              storageKey: argumentList[0],
              storageEventOldValue: localStorageMethods.getItem(
                argumentList[0],
              ),
              storageEventNewValue: argumentList[1],
              pageName: window.location.href,
              timestamp: Date.now(),
            },
          },
        });
        clearedKeys[argumentList[0]] = argumentList[1];
        window.dispatchEvent(event);
        return Reflect.apply(target, thisArg, argumentList);
      }
    },
  });

  const removeItemProxy = new Proxy(localStorageMethods.removeItem, {
    apply(target, thisArg, argumentList) {
      const key = argumentList[0];
      delete clearedKeys[key];
      const event = new CustomEvent("localstorage", {
        detail: {
          uniqueId: uniqueId,
          visitorId: visitorId,
          sessionId: sessionId,
          webMain: {
            eventName: "localStorageEvents",
            event: "Key removed",
            storageKey: key,
            pageName: window.location.href,
            timestamp: Date.now(),
          },
        },
      });
      window.dispatchEvent(event);
      return Reflect.apply(target, thisArg, argumentList);
    },
  });

  const clearProxy = new Proxy(localStorageMethods.clear, {
    apply(target, thisArg, argumentList) {
      Object.keys(clearedKeys).forEach((key) => {
        clearedKeys[key] = localStorage.getItem(key);
      });
      const event = new CustomEvent("localstorage", {
        detail: {
          uniqueId: uniqueId,
          visitorId: visitorId,
          sessionId: sessionId,
          webMain: {
            event: "Clear",
            clearedKeys: clearedKeys,
            pageName: window.location.href,
            timestamp: Date.now(),
          },
        },
      });
      window.dispatchEvent(event);
      clearedKeys = {};
      return Reflect.apply(target, thisArg, argumentList);
    },
  });

  Object.defineProperty(window, "localStorage", {
    value: Object.assign({}, localStorageMethods, {
      setItem: setItemProxy,
      removeItem: removeItemProxy,
      clear: clearProxy,
    }),
  });
}

export function trackLocalStorageChanges(
  uniqueId,
  visitorId,
  sessionId,
  apiKey,
) {
  localStorageEvents(uniqueId, visitorId, sessionId, apiKey);
  window.addEventListener("localstorage", function (event) {
    addDataToEvents(event.detail, apiKey);
  });
}
function sessionStorageEvents(uniqueId, visitorId, sessionId) {
  const sessionStorageMethods = {
    setItem: sessionStorage.setItem.bind(sessionStorage),
    getItem: sessionStorage.getItem.bind(sessionStorage),
    removeItem: sessionStorage.removeItem.bind(sessionStorage),
    clear: sessionStorage.clear.bind(sessionStorage),
  };

  var clearedKeys = {};

  const setItemProxy = new Proxy(sessionStorageMethods.setItem, {
    apply(target, thisArg, argumentList) {
      const event = new CustomEvent("sessionstorage", {
        detail: {
          uniqueId: uniqueId,
          visitorId: visitorId,
          sessionId: sessionId,
          webMain: {
            eventName: "sessionStorageEvents",
            event:
              sessionStorageMethods.getItem(argumentList[0]) === null
                ? "Key set"
                : "Key update",
            storageKey: argumentList[0],
            storageEventOldValue: sessionStorageMethods.getItem(
              argumentList[0],
            ),
            storageEventNewValue: argumentList[1],
            pageName: window.location.href,
            timestamp: Date.now(),
          },
        },
      });
      clearedKeys[argumentList[0]] = argumentList[1];
      window.dispatchEvent(event);
      return Reflect.apply(target, thisArg, argumentList);
    },
  });

  const removeItemProxy = new Proxy(sessionStorageMethods.removeItem, {
    apply(target, thisArg, argumentList) {
      const key = argumentList[0];
      delete clearedKeys[key];
      const event = new CustomEvent("sessionstorage", {
        detail: {
          uniqueId: uniqueId,
          visitorId: visitorId,
          sessionId: sessionId,
          webMain: {
            eventName: "sessionStorageEvents",
            event: "Key removed",
            pageName: window.location.href,
            storageKey: key,
            timestamp: Date.now(),
          },
        },
      });
      window.dispatchEvent(event);
      return Reflect.apply(target, thisArg, argumentList);
    },
  });

  const clearProxy = new Proxy(sessionStorageMethods.clear, {
    apply(target, thisArg, argumentList) {
      Object.keys(clearedKeys).forEach((key) => {
        clearedKeys[key] = sessionStorage.getItem(key);
      });
      const event = new CustomEvent("sessionstorage", {
        detail: {
          uniqueId: uniqueId,
          visitorId: visitorId,
          sessionId: sessionId,
          webMain: {
            event: "Clear",
            eventName: "sessionStorageEvents",
            pageName: window.location.href,
            storageKey: clearedKeys,
            timestamp: Date.now(),
          },
        },
      });
      window.dispatchEvent(event);
      clearedKeys = {};
      return Reflect.apply(target, thisArg, argumentList);
    },
  });

  Object.defineProperty(window, "sessionStorage", {
    value: Object.assign({}, sessionStorageMethods, {
      setItem: setItemProxy,
      removeItem: removeItemProxy,
      clear: clearProxy,
    }),
  });
}

export function trackSessionStorageChanges(
  uniqueId,
  visitorId,
  sessionId,
  apiKey,
) {
  sessionStorageEvents(uniqueId, visitorId, sessionId);
  window.addEventListener("sessionstorage", function (event) {
    console.log("sessionStorage event:", event.detail);
    addDataToEvents(event.detail, apiKey);
  });
}

export function trackLocation(uniqueId, visitorId, sessionId, apiKey) {
  function logLocation(position) {
    const { latitude, longitude } = position.coords;

    const eventData = {
      uniqueId: uniqueId,
      visitorId: visitorId,
      sessionId: sessionId,
      webMain: {
        eventName: "locationData",
        pageName: window.location.href,
        locationDataLatitude: latitude,
        locationDataLongitude: longitude,
        timestamp: Date.now(),
      },
    };

    addDataToEvents(eventData, apiKey);
  }

  function handleDenied() {
    const eventData = {
      uniqueId: uniqueId,
      visitorId: visitorId,
      sessionId: sessionId,
      webMain: {
        pageName: window.location.href,
        locationDataPermission: "Permission denied",
        timestamp: Date.now(),
      },
    };

    addDataToEvents(eventData, apiKey);
  }
  // Request location permission from the user
  if (navigator.permissions && navigator.permissions.query) {
    navigator.permissions.query({ name: "geolocation" }).then((permission) => {
      if (permission.state === "granted") {
        navigator.geolocation.getCurrentPosition(logLocation);
      } else if (permission.state === "prompt") {
        navigator.geolocation.getCurrentPosition(logLocation);
        permission.addEventListener("change", (event) => {
          if (event.target.state === "denied") {
            console.log("Location permission denied");
            handleDenied();
          }
        });
      } else {
        handleDenied();
        console.log("Location permission denied");
      }
    });
  } else if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(logLocation);
  } else {
    console.log("Geolocation is not supported by this browser.");
  }
}
var pressStartTime;
var pressIntervalId;

function handleLongPress(
  element,
  screenX,
  screenY,
  uniqueId,
  visitorId,
  sessionId,
  apiKey,
) {
  clearInterval(pressIntervalId);
  var pressDuration = Date.now() - pressStartTime;

  if (pressDuration > 500) {
    const eventData = {
      uniqueId: uniqueId,
      visitorId: visitorId,
      sessionId: sessionId,
      webMain: {
        eventName: "longPressEvents",
        pageName: window.location.href,
        event: "longPress",
        targetId: element.id,
        duration: pressDuration / 1000,
        screenX: screenX,
        screenY: screenY,
        timestamp: Date.now(),
      },
    };

    addDataToEvents(eventData, apiKey);
  }
}

function handlePressStart(
  element,
  screenX,
  screenY,
  uniqueId,
  visitorId,
  sessionId,
  apiKey,
) {
  pressStartTime = Date.now();

  pressIntervalId = setInterval(function () {
    handleLongPress(
      element,
      screenX,
      screenY,
      uniqueId,
      visitorId,
      sessionId,
      apiKey,
    );
  }, 100);
}

function handlePressEnd(
  element,
  screenX,
  screenY,
  uniqueId,
  visitorId,
  sessionId,
) {
  handleLongPress(element, screenX, screenY, uniqueId, visitorId, sessionId);
  clearInterval(pressIntervalId);
}

export function trackLongPressEvents(uniqueId, visitorId, sessionId, apiKey) {
  var elements = document.querySelectorAll("*");

  for (var i = 0; i < elements.length; i++) {
    var element = elements[i];
    if (!hasChildren(element)) {
      element.addEventListener("mousedown", function (event) {
        handlePressStart(
          event.target,
          event.screenX,
          event.screenY,
          uniqueId,
          visitorId,
          sessionId,
        );
      });

      element.addEventListener("mouseup", function (event) {
        handlePressEnd(
          event.target,
          event.screenX,
          event.screenY,
          uniqueId,
          visitorId,
          sessionId,
        );
      });
    }
  }
}

export function trackMediaDevices(uniqueId, visitorId, sessionId, apiKey) {
  function logMediaDevices(devices) {
    const mediaDevices = devices.map((device) => ({
      deviceId: device.deviceId,
      kind: device.kind,
      label: device.label,
    }));

    const eventData = {
      uniqueId: uniqueId,
      visitorId: visitorId,
      sessionId: sessionId,
      mediaDevices: mediaDevices,
      webMain: {
        eventName: "mediaDevices",
        pageName: window.location.href,
        timestamp: Date.now(),
      },
    };

    addDataToEvents(eventData, apiKey);
  }

  // Check if mediaDevices API is supported
  if (navigator.mediaDevices && navigator.mediaDevices.enumerateDevices) {
    // Enumerate the available media devices
    navigator.mediaDevices
      .enumerateDevices()
      .then((devices) => {
        logMediaDevices(devices);
      })
      .catch((error) => {
        console.error("Error retrieving media devices:", error);
      });
  } else {
    console.log("Media devices API is not supported by this browser.");
  }
}

export function trackNetInfo(uniqueId, visitorId, sessionId, apiKey) {
  function logNetInfo() {
    let connectionType = "Not available";
    // let downlinkSpeed = 'Not available';
    let downlinkSpeed = 0;
    let rtt = "Not available";

    if (navigator.connection) {
      if (navigator.connection.effectiveType) {
        connectionType = navigator.connection.effectiveType;
      } else if (navigator.connection.type) {
        connectionType = navigator.connection.type;
      }

      if (navigator.connection.downlink) {
        downlinkSpeed = navigator.connection.downlink;
      }

      if (navigator.connection.rtt) {
        rtt = navigator.connection.rtt;
      }
    }

    const eventData = {
      uniqueId: uniqueId,
      visitorId: visitorId,
      sessionId: sessionId,
      webMain: {
        eventName: "netInfoEvents",
        pageName: window.location.href,
        connectionType: connectionType,
        downlinkSpeed: downlinkSpeed,
        rtt: rtt,
        timestamp: Date.now(),
      },
    };

    addDataToEvents(eventData, apiKey);

    // Add event listener for network change events
    if (navigator.connection && navigator.connection.addEventListener) {
      navigator.connection.addEventListener("change", () => {
        let updatedConnectionType = "Not available";
        let updatedDownlinkSpeed = "Not available";

        if (navigator.connection.effectiveType) {
          updatedConnectionType = navigator.connection.effectiveType;
        } else if (navigator.connection.type) {
          updatedConnectionType = navigator.connection.type;
        }

        if (navigator.connection.downlink) {
          updatedDownlinkSpeed = navigator.connection.downlink;
        }

        const eventData = {
          uniqueId: uniqueId,
          visitorId: visitorId,
          sessionId: sessionId,
          webMain: {
            eventName: "netInfoEvents",
            pageName: window.location.href,
            connectionType: updatedConnectionType,
            downlinkSpeed: updatedDownlinkSpeed,
            rtt: navigator.connection.rtt
              ? navigator.connection.rtt
              : "Not available",
            timestamp: Date.now(),
          },
        };

        addDataToEvents(eventData, apiKey);
      });
    }
  }

  logNetInfo();
}

export function trackNumberOfCores(uniqueId, visitorId, sessionId, apiKey) {
  const eventData = {
    uniqueId: uniqueId,
    visitorId: visitorId,
    sessionId: sessionId,
    webMain: {
      eventName: "numberOfCores",
      pageName: window.location.href,
      timestamp: Date.now(),
      numberOfCores: navigator.hardwareConcurrency || "Unknown",
    },
  };
  // console.log(eventData);
  addDataToEvents(eventData, apiKey);
}

export function trackOrientation(uniqueId, visitorId, sessionId, apiKey) {
  let prevOrientation;
  function logScreenOrientation() {
    const currOrientation =
      window.innerWidth > window.innerHeight ? "landscape" : "portrait";

    if (prevOrientation !== currOrientation) {
      const eventData = {
        uniqueId: uniqueId,
        visitorId: visitorId,
        sessionId: sessionId,
        webMain: {
          eventName: "screenOrientation",
          pageName: window.location.href,
          orientation: currOrientation,
          timestamp: Date.now(),
        },
      };

      addDataToEvents(eventData, apiKey);
      // console.log(currOrientation)
      prevOrientation = currOrientation;
    }
  }
  window.addEventListener("load", logScreenOrientation);
  window.addEventListener("resize", logScreenOrientation);
}
export function trackOS(uniqueId, visitorId, sessionId, apiKey) {
  function logOperatingSystem() {
    const userAgent = navigator.userAgent;
    let osType;
    let osVersion;
    if (userAgent.indexOf("Win") !== -1) {
      osType = "Windows";
      osVersion = userAgent.match(/Windows NT (\d+\.\d+)/)[1];
    } else if (userAgent.indexOf("Mac") !== -1) {
      osType = "MacOS";
      osVersion = userAgent.match(/Mac OS X (\d+\_\d+)/)[1].replace("_", ".");
    } else if (userAgent.indexOf("Linux") !== -1) {
      osType = "Linux";
      osVersion = "Unknown";
    } else if (userAgent.indexOf("Android") !== -1) {
      osType = "Android";
      osVersion = userAgent.match(/Android (\d+\.\d+)/)[1];
    } else if (userAgent.indexOf("iOS") !== -1) {
      osType = "iOS";
      osVersion = userAgent.match(/OS (\d+_\d+)/)[1].replace("_", ".");
    } else {
      osType = "Unknown";
      osVersion = "Unknown";
    }

    const eventData = {
      uniqueId: uniqueId,
      visitorId: visitorId,
      sessionId: sessionId,
      webMain: {
        eventName: "operatingSystem",
        osType: osType,
        osVersion: osVersion,
        timestamp: Date.now(),
      },
    };

    addDataToEvents(eventData, apiKey);
  }

  logOperatingSystem();
}
const trackedElements = new Set();
const trackerMap = new Map();

function trackAttempts(submitId) {
  const submitBtns = Array.isArray(submitId)
    ? submitId.map((id) => document.getElementById(id))
    : [document.getElementById(submitId)];
  const attemptCounts = Array(submitBtns.length).fill(0);

  submitBtns.forEach((submitBtn, index) => {
    submitBtn.addEventListener("click", function (event) {
      attemptCounts[index]++;
    });
  });

  function getAttemptCount() {
    return Array.isArray(submitId) ? attemptCounts.slice() : attemptCounts[0];
  }

  function resetAttemptCount() {
    attemptCounts.fill(0);
  }

  return {
    getAttemptCount,
    resetAttemptCount,
  };
}

function setupEventListeners(otpList) {
  if (otpList) {
    otpList.forEach((element) => {
      const submitBtn = document.getElementById(element);

      if (submitBtn && !trackedElements.has(element)) {
        const tracker = trackAttempts(element);
        trackerMap.set(element, tracker);
        submitBtn.addEventListener("click", function (event) {
          console.log(
            "Attempt count for",
            element,
            ":",
            tracker.getAttemptCount(),
          );
        });
        trackedElements.add(element);
      }
    });
  }
}

function observeOTPMutations(uniqueId, visitorId, sessionId, apiKey, otpList) {
  const observer = new MutationObserver(function (mutationsList) {
    for (let mutation of mutationsList) {
      if (mutation.type === "childList") {
        setupEventListeners(otpList);

        // Check if any tracked element was removed
        const removedElements = [...trackedElements].filter(
          (element) => !document.getElementById(element),
        );
        if (removedElements.length > 0) {
          removedElements.forEach((element) => {
            const tracker = trackerMap.get(element);
            const eventData = {
              uniqueId: uniqueId,
              visitorId: visitorId,
              sessionId: sessionId,
              webMain: {
                eventName: "otpAttempt",
                pageName: window.location.href,
                submitId: element,
                otpAttempts: tracker.getAttemptCount() + 1,
                timestamp: Date.now(),
              },
            };
            addDataToEvents(eventData, apiKey);
            trackedElements.delete(element);
            trackerMap.delete(element);
          });
        }
        break;
      }
    }
  });

  observer.observe(document.documentElement, {
    childList: true,
    subtree: true,
  });
}

export function trackOTPAttempts(
  uniqueId,
  visitorId,
  sessionId,
  apiKey,
  otpList,
) {
  setupEventListeners(otpList);
  observeOTPMutations(uniqueId, visitorId, sessionId, apiKey, otpList);
}

export function trackPermissionsEnabled(
  uniqueId,
  visitorId,
  sessionId,
  apiKey,
) {
  async function logPermissionsEnabled() {
    const permissionsEnabled = {
      location: await checkPermission("geolocation"),
      audio: await checkAudioPermission(),
      video: await checkCameraPermission(),
      notifications: await checkPermission("notifications"),
      storage: checkStoragePermission(),
    };

    const eventData = {
      uniqueId: uniqueId,
      visitorId: visitorId,
      sessionId: sessionId,
      webMain: {
        eventName: "permissionsEnabled",
        pageName: window.location.href,
        timestamp: Date.now(),
        permissionsEnabledStorage: checkStoragePermission(),
        permissionsEnabledNotifications: await checkPermission("notifications"),
        permissionsEnabledLocation: await checkPermission("geolocation"),
        permissionsEnabledVideo: await checkCameraPermission(),
      },
    };

    addDataToEvents(eventData, apiKey);
  }
  function checkPermission(permission) {
    return new Promise((resolve, reject) => {
      navigator.permissions
        .query({ name: permission })
        .then((permissionStatus) => {
          resolve(permissionStatus.state === "granted");
        })
        .catch((error) => {
          reject(error);
        });
    });
  }
  function checkAudioPermission() {
    return new Promise((resolve, reject) => {
      navigator.mediaDevices.getUserMedia({ audio: true, video: false }).then(
        (stream) => {
          console.log(stream);
          resolve(true);
        },
        (e) => {
          console.log("error", e);
          resolve(false);
        },
      );
    });
  }
  function checkCameraPermission() {
    return new Promise((resolve, reject) => {
      navigator.mediaDevices.getUserMedia({ audio: false, video: true }).then(
        (stream) => {
          console.log(stream);
          resolve(true);
        },
        (e) => {
          console.log("error", e);
          resolve(false);
        },
      );
    });
  }

  function checkStoragePermission() {
    try {
      return "storage" in navigator && "estimate" in navigator.storage;
    } catch (error) {
      return false;
    }
  }

  logPermissionsEnabled();
}

export function trackPinchZoom(uniqueId, visitorId, sessionId, apiKey) {
  var prevScale = 1;
  var currScale = 1;
  var posX = 0;
  var posY = 0;

  var wheelStarted = false; // Flag to track if wheel event started
  var wheelStopped = true; // Flag to track if wheel event stopped
  var wheelTimeout;
  var zoom;

  let initialDistance = 0;
  let pinchInProgress = false;

  let zoomDirection = null;
  let touchStart = null;
  let touchEnd = null;
  let pinchDistance = null;

  function calculateDistance(touches) {
    const dx = touches[1].clientX - touches[0].clientX;
    const dy = touches[1].clientY - touches[0].clientY;
    return dx;
  }

  function getTouchCoordinates(touch) {
    return {
      clientX: touch.clientX,
      clientY: touch.clientY,
    };
  }

  function handleTouchStart(event) {
    if (event.touches.length === 2) {
      touchStart = event.touches;
      touchEnd = event.touches;
      pinchInProgress = true;
      initialDistance = calculateDistance(event.touches);
    }
  }

  function handleTouchMove(event) {
    if (event.touches.length === 2) {
      const currentDistance = calculateDistance(event.touches);

      if (pinchInProgress) {
        touchEnd = event.touches;
        // Compare initial distance with current distance to determine zoom direction
        pinchDistance = currentDistance - initialDistance;
        zoomDirection =
          Math.abs(pinchDistance) > 13
            ? pinchDistance > 0
              ? "Zoom In"
              : "Zoom Out"
            : null;
      }
    }
  }

  function handleTouchEnd(event) {
    if (event.touches.length < 2 && pinchInProgress) {
      pinchInProgress = false;
      if (zoomDirection) {
        const zoomEvent = {
          uniqueId: uniqueId,
          visitorId: visitorId,
          sessionId: sessionId,
          webMain: {
            eventName: "pinchZoomEvents",
            pageName: window.location.href,
            event: "Touch pinch",
            timestamp: Date.now(),
          },
          pinchZoomEvents: {
            zoomType: zoomDirection,
            pinchStartX1: touchStart[0].clientX,
            pinchStartX2: touchStart[1].clientX,
            pinchStartY1: touchStart[0].clientY,
            pinchStartY2: touchStart[1].clientY,
            pinchEndX1: touchEnd[0].clientX,
            pinchEndX2: touchEnd[1].clientX,
            pinchEndY1: touchEnd[0].clientY,
            pinchEndY2: touchEnd[1].clientY,
            pinchDistance: pinchDistance,
          },
        };
        addDataToEvents(zoomEvent, apiKey);
      }
    }
  }

  function handleWheelStart() {
    wheelStarted = true;
    wheelStopped = false;
  }

  function handleWheelStop(e) {
    if (wheelStarted && !wheelStopped && !e.ctrlKey) {
      wheelStarted = false;
      wheelStopped = true;
    }
  }

  function handleWheel(e) {
    if (e.ctrlKey) {
      if (!wheelStarted) {
        prevScale = currScale;
        handleWheelStart();
      }
      clearTimeout(wheelTimeout);
      wheelTimeout = setTimeout(function () {
        if (prevScale > 0) {
          if (currScale / prevScale > 1) {
            zoom = "Zoom In";
          } else {
            zoom = "Zoom Out";
          }
        } else {
          zoom = currScale / prevScale < 1 ? "Zoom In" : "Zoom Out";
        }
        // console.log('stop wheeling!', currScale,prevScale,Math.abs(currScale/prevScale), e.clientX, e.clientY, zoom);
        wheelStopped = true;
        wheelStarted = false;
        wheelTimeout = undefined;

        const eventData = {
          uniqueId: uniqueId,
          visitorId: visitorId,
          sessionId: sessionId,
          webMain: {
            eventName: "pinchZoomEvents",
            event: "Trackpad Pinch",
            pageName: window.location.href,
            timestamp: Date.now(),
          },
          pinchZoomEvents: {
            zoomType: zoom,
            scale: Math.abs(currScale),
            clientX: e.clientX,
            clientY: e.clientY,
          },
        };

        addDataToEvents(eventData, apiKey);

        prevScale = 1;
        currScale = 1;
        // reset wheeldelta
        posX = 0;
        posY = 0;
      }, 250);
      currScale -= e.deltaY * 0.01;
    } else {
      posX -= e.deltaX * 2;
      posY -= e.deltaY * 2;
    }

    // console.log(prevScale, currScale, posX, posY);
  }
  function handleGesture(event) {
    if (event.scale !== 1) {
      const gestureEvent = {
        uniqueId: uniqueId,
        visitorId: visitorId,
        sessionId: sessionId,
        webMain: {
          pageName: window.location.href,
          event: "Pinch Zoom",
          timestamp: Date.now(),
        },
        pinchZoomEvents: {
          zoomType: event.scale > 1 ? "Zoom In" : "Zoom Out",
          scale: Math.abs(event.scale),
          clientX: event.clientX,
          clientY: event.clientY,
        },
      };
      addDataToEvents(gestureEvent, apiKey);
    }
  }

  document.addEventListener("touchstart", handleTouchStart);
  document.addEventListener("touchmove", handleTouchMove);
  document.addEventListener("touchend", handleTouchEnd);
  document.addEventListener("wheel", handleWheel);

  return () => {
    document.removeEventListener("touchstart", handleTouchStart);
    document.removeEventListener("touchmove", handleTouchMove);
    document.removeEventListener("touchend", handleTouchEnd);
    document.removeEventListener("wheel", handleWheel);

    // Safari-specific touch events
    if (navigator.userAgent.includes("Safari")) {
      document.removeEventListener("gestureend", handleGesture);
    }
  };
}

export function trackBrowserPlugins(uniqueId, visitorId, sessionId, apiKey) {
  const pluginNames = [];

  if (navigator.plugins) {
    for (let i = 0; i < navigator.plugins.length; i++) {
      pluginNames.push(navigator.plugins[i].name);
    }
  } else if (navigator.mimeTypes && navigator.mimeTypes.length > 0) {
    for (let i = 0; i < navigator.mimeTypes.length; i++) {
      pluginNames.push(navigator.mimeTypes[i].type);
    }
  }

  const eventData = {
    uniqueId: uniqueId,
    visitorId: visitorId,
    sessionId: sessionId,
    webMain: {
      eventName: "browserPlugins",
      pageName: window.location.href,
      timestamp: Date.now(),
      plugins: pluginNames,
    },
  };
  //.join(","),
  addDataToEvents(eventData, apiKey);
}

export function trackPrintDialog(uniqueId, visitorId, sessionId, apiKey) {
  let openedTime = null;

  function handleBeforePrint() {
    openedTime = Date.now();
  }

  function handleAfterPrint() {
    const eventData = {
      uniqueId: uniqueId,
      visitorId: visitorId,
      sessionId: sessionId,
      webMain: {
        eventName: "printDialogEvents",
        pageName: window.location.href,
        event: "Print event",
        opened: openedTime,
        closed: Date.now(),
      },
    };

    addDataToEvents(eventData, apiKey);
  }

  // Check if window.matchMedia is available (for Safari)
  if (window.matchMedia) {
    const mediaQueryList = window.matchMedia("print");
    mediaQueryList.addListener((mql) => {
      if (mql.matches) {
        // Print dialog opened
        handleBeforePrint();
      } else {
        // Print dialog closed
        handleAfterPrint();
      }
    });
  } else {
    // Fallback to beforeprint and afterprint events (for other browsers)
    window.addEventListener("beforeprint", handleBeforePrint);
    window.addEventListener("afterprint", handleAfterPrint);
  }
}

const detectIncognito = function () {
  return new Promise(function (resolve, reject) {
    let browserName = "Unknown";

    function __callback(isPrivate) {
      resolve({
        isPrivate: isPrivate,
        browserName: browserName,
      });
    }

    function identifyChromium() {
      const ua = navigator.userAgent;
      if (ua.match(/Chrome/)) {
        if (navigator.brave !== undefined) {
          return "Brave";
        } else if (ua.match(/Edg/)) {
          return "Edge";
        } else if (ua.match(/OPR/)) {
          return "Opera";
        }
        return "Chrome";
      } else {
        return "Chromium";
      }
    }

    function assertEvalToString(value) {
      return value === eval.toString().length;
    }

    function isSafari() {
      const v = navigator.vendor;
      return (
        v !== undefined && v.indexOf("Apple") === 0 && assertEvalToString(37)
      );
    }

    function isChrome() {
      const v = navigator.vendor;
      return (
        v !== undefined && v.indexOf("Google") === 0 && assertEvalToString(33)
      );
    }

    function isFirefox() {
      return (
        document.documentElement !== undefined &&
        document.documentElement.style.MozAppearance !== undefined &&
        assertEvalToString(37)
      );
    }

    function isMSIE() {
      return navigator.msSaveBlob !== undefined && assertEvalToString(39);
    }

    /**
     * Safari (Safari for iOS & macOS)
     **/

    function newSafariTest() {
      const tmp_name = String(Math.random());

      try {
        const db = window.indexedDB.open(tmp_name, 1);

        db.onupgradeneeded = function (i) {
          const res = i.target?.result;

          try {
            res
              .createObjectStore("test", {
                autoIncrement: true,
              })
              .put(new Blob());

            __callback(false);
          } catch (e) {
            let message = e;

            if (e instanceof Error) {
              message = e.message ?? e;
            }

            if (typeof message !== "string") {
              return __callback(false);
            }

            const matchesExpectedError = /BlobURLs are not yet supported/.test(
              message,
            );

            return __callback(matchesExpectedError);
          } finally {
            res.close();
            window.indexedDB.deleteDatabase(tmp_name);
          }
        };
      } catch (e) {
        return __callback(false);
      }
    }

    function oldSafariTest() {
      const openDB = window.openDatabase;
      const storage = window.localStorage;
      try {
        openDB(null, null, null, null);
      } catch (e) {
        return __callback(true);
      }
      try {
        storage.setItem("test", "1");
        storage.removeItem("test");
      } catch (e) {
        return __callback(true);
      }
      return __callback(false);
    }

    function safariPrivateTest() {
      if (navigator.maxTouchPoints !== undefined) {
        newSafariTest();
      } else {
        oldSafariTest();
      }
    }

    /**
     * Chrome
     **/

    function getQuotaLimit() {
      const w = window;
      if (
        w.performance !== undefined &&
        w.performance.memory !== undefined &&
        w.performance.memory.jsHeapSizeLimit !== undefined
      ) {
        return performance.memory.jsHeapSizeLimit;
      }
      return 1073741824;
    }

    // >= 76
    function storageQuotaChromePrivateTest() {
      navigator.webkitTemporaryStorage.queryUsageAndQuota(
        function (_, quota) {
          const quotaInMib = Math.round(quota / (1024 * 1024));
          const quotaLimitInMib =
            Math.round(getQuotaLimit() / (1024 * 1024)) * 2;

          __callback(quotaInMib < quotaLimitInMib);
        },
        function (e) {
          reject(
            new Error(
              "detectIncognito somehow failed to query storage quota: " +
                e.message,
            ),
          );
        },
      );
    }

    // 50 to 75
    function oldChromePrivateTest() {
      const fs = window.webkitRequestFileSystem;
      const success = function () {
        __callback(false);
      };
      const error = function () {
        __callback(true);
      };
      fs(0, 1, success, error);
    }

    function chromePrivateTest() {
      if (self.Promise !== undefined && self.Promise.allSettled !== undefined) {
        storageQuotaChromePrivateTest();
      } else {
        oldChromePrivateTest();
      }
    }

    /**
     * Firefox
     **/

    function firefoxPrivateTest() {
      __callback(navigator.serviceWorker === undefined);
    }

    /**
     * MSIE
     **/

    function msiePrivateTest() {
      __callback(window.indexedDB === undefined);
    }

    function main() {
      if (isSafari()) {
        browserName = "Safari";
        safariPrivateTest();
      } else if (isChrome()) {
        browserName = identifyChromium();
        chromePrivateTest();
      } else if (isFirefox()) {
        browserName = "Firefox";
        firefoxPrivateTest();
      } else if (isMSIE()) {
        browserName = "Internet Explorer";
        msiePrivateTest();
      } else {
        reject(new Error("detectIncognito cannot determine the browser"));
      }
    }

    main();
  });
};
export function trackPrivateBrowsing(uniqueId, visitorId, sessionId, apiKey) {
  detectIncognito()
    .then(function (result) {
      const eventData = {
        uniqueId: uniqueId,
        visitorId: visitorId,
        sessionId: sessionId,
        webMain: {
          eventName: "privateBrowsingInfo",
          pageName: window.location.href,
          private: result.isPrivate,
          browser: result.browserName,
          timestamp: Date.now(),
        },
      };
      addDataToEvents(eventData, apiKey);
    })
    .catch(function (error) {
      console.error("Error:", error);
    });
}

function logSpecialKeyEvent(event, uniqueId, visitorId, sessionId, apiKey) {
  const eventData = {
    uniqueId: uniqueId,
    visitorId: visitorId,
    sessionId: sessionId,
    webMain: {
      eventName: "specialKeyEvents",
      pageName: window.location.href,
      event: "SpecialKeyEvent",
      type: "Special",
      keyName: event.key,
      keyCode: event.code,
      timestamp: Date.now(),
    },
  };

  addDataToEvents(eventData, apiKey);
}

// Function to track special key events
export function trackSpecialKeyEvents(uniqueId, visitorId, sessionId, apiKey) {
  // Attach keydown event listener for arrow keys
  window.addEventListener("keydown", function (event) {
    if (event.key.startsWith("Arrow")) {
      logSpecialKeyEvent(event, uniqueId, visitorId, sessionId, apiKey);
    }
  });

  // Attach keydown event listener for backspace key
  window.addEventListener("keydown", function (event) {
    if (event.key === "Backspace") {
      logSpecialKeyEvent(event, uniqueId, visitorId, sessionId, apiKey);
    }
  });

  // Attach keydown event listener for delete key
  window.addEventListener("keydown", function (event) {
    if (event.key === "Delete") {
      logSpecialKeyEvent(event, uniqueId, visitorId, sessionId, apiKey);
    }
  });

  // Attach keydown event listener for print screen key
  window.addEventListener("keydown", function (event) {
    if (event.key === "PrintScreen") {
      logSpecialKeyEvent(event, uniqueId, visitorId, sessionId, apiKey);
    }
  });
}

export function trackTabEvents(uniqueId, visitorId, sessionId, apiKey) {
  let tabOpenTime = Date.now();

  function handleTabClose() {
    const eventData = {
      uniqueId: uniqueId,
      visitorId: visitorId,
      sessionId: sessionId,
      webMain: {
        eventName: "tabEvents",
        pageName: window.location.href,
        timestamp: Date.now(),
        openTime: tabOpenTime,
        event: "close tab",
      },
    };
    addDataToEvents(eventData, apiKey);
  }

  function handleTabSwitch() {
    const eventData = {
      uniqueId: uniqueId,
      visitorId: visitorId,
      sessionId: sessionId,
      webMain: {
        eventName: "tabEvents",
        pageName: window.location.href,
        timestamp: Date.now(),
        event: "switch tab",
      },
    };
    addDataToEvents(eventData, apiKey);
  }

  window.addEventListener("beforeunload", handleTabClose);
  window.addEventListener("unload", handleTabClose);
  window.addEventListener("focus", handleTabSwitch);

  // Optional: Check if the page is loaded in a new tab
  if (performance.navigation.type === 1) {
    const eventData = {
      uniqueId: uniqueId,
      visitorId: visitorId,
      sessionId: sessionId,
      webMain: {
        eventName: "tabEvents",
        pageName: window.location.href,
        timestamp: Date.now(),
        event: "open tab",
        openTime: tabOpenTime,
      },
    };
    addDataToEvents(eventData, apiKey);
  }
}

export function trackTimeOnAllPages(uniqueId, visitorId, sessionId, apiKey) {
  let TimeMe = {
    startStopTimes: {},
    idleTimeoutMs: 30 * 1000,
    currentIdleTimeMs: 0,
    checkIdleStateRateMs: 250,
    isUserCurrentlyOnPage: true,
    isUserCurrentlyIdle: false,
    currentPageName: "default-page-name",
    timeElapsedCallbacks: [],
    userLeftCallbacks: [],
    userReturnCallbacks: [],

    trackTimeOnElement: (elementId) => {
      let element = document.getElementById(elementId);
      if (element) {
        element.addEventListener("mouseover", () => {
          TimeMe.startTimer(elementId);
        });
        element.addEventListener("mousemove", () => {
          TimeMe.startTimer(elementId);
        });
        element.addEventListener("mouseleave", () => {
          TimeMe.stopTimer(elementId);
        });
        element.addEventListener("keypress", () => {
          TimeMe.startTimer(elementId);
        });
        element.addEventListener("focus", () => {
          TimeMe.startTimer(elementId);
        });
      }
    },

    getTimeOnElementInSeconds: (elementId) => {
      let time = TimeMe.getTimeOnPageInSeconds(elementId);
      if (time) {
        return time;
      } else {
        return 0;
      }
    },

    // startTime is optional. If provided, must be of type Date(). By providing
    // startTime, you are overriding the internal timing mechanism and manually
    // indicating the start time.
    startTimer: (pageName, startTime) => {
      if (!pageName) {
        pageName = TimeMe.currentPageName;
      }

      if (TimeMe.startStopTimes[pageName] === undefined) {
        TimeMe.startStopTimes[pageName] = [];
      } else {
        let arrayOfTimes = TimeMe.startStopTimes[pageName];
        let latestStartStopEntry = arrayOfTimes[arrayOfTimes.length - 1];
        if (
          latestStartStopEntry !== undefined &&
          latestStartStopEntry.stopTime === undefined
        ) {
          // Can't start new timer until previous finishes.
          return;
        }
      }
      TimeMe.startStopTimes[pageName].push({
        startTime: startTime || new Date(),
        stopTime: undefined,
      });
    },

    stopAllTimers: () => {
      let pageNames = Object.keys(TimeMe.startStopTimes);
      for (let i = 0; i < pageNames.length; i++) {
        TimeMe.stopTimer(pageNames[i]);
      }
    },

    // stopTime is optional. If provided, must be of type Date(). By providing
    // stopTime, you are overriding the internal timing mechanism and manually
    // indicating the stop time.
    stopTimer: (pageName, stopTime) => {
      if (!pageName) {
        pageName = TimeMe.currentPageName;
      }
      let arrayOfTimes = TimeMe.startStopTimes[pageName];
      if (arrayOfTimes === undefined || arrayOfTimes.length === 0) {
        // Can't stop timer before you've started it.
        return;
      }
      if (arrayOfTimes[arrayOfTimes.length - 1].stopTime === undefined) {
        arrayOfTimes[arrayOfTimes.length - 1].stopTime = stopTime || new Date();
      }
    },

    getTimeOnCurrentPageInSeconds: () => {
      return TimeMe.getTimeOnPageInSeconds(TimeMe.currentPageName);
    },

    getTimeOnPageInSeconds: (pageName) => {
      let timeInMs = TimeMe.getTimeOnPageInMilliseconds(pageName);
      if (timeInMs === undefined) {
        return undefined;
      } else {
        return timeInMs / 1000;
      }
    },

    getTimeOnCurrentPageInMilliseconds: () => {
      return TimeMe.getTimeOnPageInMilliseconds(TimeMe.currentPageName);
    },

    getTimeOnPageInMilliseconds: (pageName) => {
      let totalTimeOnPage = 0;

      let arrayOfTimes = TimeMe.startStopTimes[pageName];
      if (arrayOfTimes === undefined) {
        // Can't get time on page before you've started the timer.
        return;
      }

      let timeSpentOnPageInSeconds = 0;
      for (let i = 0; i < arrayOfTimes.length; i++) {
        let startTime = arrayOfTimes[i].startTime;
        let stopTime = arrayOfTimes[i].stopTime;
        if (stopTime === undefined) {
          stopTime = new Date();
        }
        let difference = stopTime - startTime;
        timeSpentOnPageInSeconds += difference;
      }

      totalTimeOnPage = Number(timeSpentOnPageInSeconds);
      return totalTimeOnPage;
    },

    getTimeOnAllPagesInSeconds: () => {
      let allTimes = [];
      let pageNames = Object.keys(TimeMe.startStopTimes);
      for (let i = 0; i < pageNames.length; i++) {
        let pageName = pageNames[i];
        let timeOnPage = TimeMe.getTimeOnPageInSeconds(pageName);
        allTimes.push({
          pageName: pageName,
          timeOnPage: timeOnPage,
        });
      }
      return allTimes;
    },

    setIdleDurationInSeconds: (duration) => {
      let durationFloat = parseFloat(duration);
      if (isNaN(durationFloat) === false) {
        TimeMe.idleTimeoutMs = duration * 1000;
      } else {
        throw {
          name: "InvalidDurationException",
          message: "An invalid duration time (" + duration + ") was provided.",
        };
      }
    },

    setCurrentPageName: (pageName) => {
      TimeMe.currentPageName = pageName;
    },
    userActivityDetected: () => {
      if (TimeMe.isUserCurrentlyIdle) {
        TimeMe.triggerUserHasReturned();
      }
      TimeMe.resetIdleCountdown();
    },
    resetIdleCountdown: () => {
      TimeMe.isUserCurrentlyIdle = false;
      TimeMe.currentIdleTimeMs = 0;
    },

    callWhenUserLeaves: (callback, numberOfTimesToInvoke) => {
      TimeMe.userLeftCallbacks.push({
        callback: callback,
        numberOfTimesToInvoke: numberOfTimesToInvoke,
      });
    },

    callWhenUserReturns: (callback, numberOfTimesToInvoke) => {
      TimeMe.userReturnCallbacks.push({
        callback: callback,
        numberOfTimesToInvoke: numberOfTimesToInvoke,
      });
    },

    triggerUserHasReturned: () => {
      if (!TimeMe.isUserCurrentlyOnPage) {
        TimeMe.isUserCurrentlyOnPage = true;
        TimeMe.resetIdleCountdown();
        for (let i = 0; i < TimeMe.userReturnCallbacks.length; i++) {
          let userReturnedCallback = TimeMe.userReturnCallbacks[i];
          let numberTimes = userReturnedCallback.numberOfTimesToInvoke;
          if (
            isNaN(numberTimes) ||
            numberTimes === undefined ||
            numberTimes > 0
          ) {
            userReturnedCallback.numberOfTimesToInvoke -= 1;
            userReturnedCallback.callback();
          }
        }
      }
      TimeMe.startTimer();
    },
    // TODO - we are muddying the waters in between
    // 'user left page' and 'user gone idle'. Really should be
    // two separate concepts entirely. Need to break this into smaller  functions
    // for either scenario.
    triggerUserHasLeftPageOrGoneIdle: () => {
      if (TimeMe.isUserCurrentlyOnPage) {
        TimeMe.isUserCurrentlyOnPage = false;
        for (let i = 0; i < TimeMe.userLeftCallbacks.length; i++) {
          let userHasLeftCallback = TimeMe.userLeftCallbacks[i];
          let numberTimes = userHasLeftCallback.numberOfTimesToInvoke;
          if (
            isNaN(numberTimes) ||
            numberTimes === undefined ||
            numberTimes > 0
          ) {
            userHasLeftCallback.numberOfTimesToInvoke -= 1;
            userHasLeftCallback.callback();
          }
        }
      }
      TimeMe.stopAllTimers();
    },

    callAfterTimeElapsedInSeconds: (timeInSeconds, callback) => {
      TimeMe.timeElapsedCallbacks.push({
        timeInSeconds: timeInSeconds,
        callback: callback,
        pending: true,
      });
    },

    checkIdleState: () => {
      for (let i = 0; i < TimeMe.timeElapsedCallbacks.length; i++) {
        if (
          TimeMe.timeElapsedCallbacks[i].pending &&
          TimeMe.getTimeOnCurrentPageInSeconds() >
            TimeMe.timeElapsedCallbacks[i].timeInSeconds
        ) {
          TimeMe.timeElapsedCallbacks[i].callback();
          TimeMe.timeElapsedCallbacks[i].pending = false;
        }
      }
      if (
        TimeMe.isUserCurrentlyIdle === false &&
        TimeMe.currentIdleTimeMs > TimeMe.idleTimeoutMs
      ) {
        TimeMe.isUserCurrentlyIdle = true;
        TimeMe.triggerUserHasLeftPageOrGoneIdle();
      } else {
        TimeMe.currentIdleTimeMs += TimeMe.checkIdleStateRateMs;
      }
    },

    visibilityChangeEventName: undefined,
    hiddenPropName: undefined,

    listenForVisibilityEvents: (
      trackWhenUserLeavesPage,
      trackWhenUserGoesIdle,
    ) => {
      if (trackWhenUserLeavesPage) {
        TimeMe.listenForUserLeavesOrReturnsEvents();
      }

      if (trackWhenUserGoesIdle) {
        TimeMe.listForIdleEvents();
      }
    },

    listenForUserLeavesOrReturnsEvents: () => {
      if (typeof document.hidden !== "undefined") {
        TimeMe.hiddenPropName = "hidden";
        TimeMe.visibilityChangeEventName = "visibilitychange";
      } else if (typeof document.mozHidden !== "undefined") {
        TimeMe.hiddenPropName = "mozHidden";
        TimeMe.visibilityChangeEventName = "mozvisibilitychange";
      } else if (typeof document.msHidden !== "undefined") {
        TimeMe.hiddenPropName = "msHidden";
        TimeMe.visibilityChangeEventName = "msvisibilitychange";
      } else if (typeof document.webkitHidden !== "undefined") {
        TimeMe.hiddenPropName = "webkitHidden";
        TimeMe.visibilityChangeEventName = "webkitvisibilitychange";
      }

      document.addEventListener(
        TimeMe.visibilityChangeEventName,
        () => {
          if (document[TimeMe.hiddenPropName]) {
            TimeMe.triggerUserHasLeftPageOrGoneIdle();
          } else {
            TimeMe.triggerUserHasReturned();
          }
        },
        false,
      );

      window.addEventListener("blur", () => {
        TimeMe.triggerUserHasLeftPageOrGoneIdle();
      });

      window.addEventListener("focus", () => {
        TimeMe.triggerUserHasReturned();
      });
    },

    listForIdleEvents: () => {
      document.addEventListener("mousemove", () => {
        TimeMe.userActivityDetected();
      });
      document.addEventListener("keyup", () => {
        TimeMe.userActivityDetected();
      });
      document.addEventListener("touchstart", () => {
        TimeMe.userActivityDetected();
      });
      window.addEventListener("scroll", () => {
        TimeMe.userActivityDetected();
      });

      setInterval(() => {
        if (TimeMe.isUserCurrentlyIdle !== true) {
          TimeMe.checkIdleState();
        }
      }, TimeMe.checkIdleStateRateMs);
    },

    websocket: undefined,

    websocketHost: undefined,

    setUpWebsocket: (websocketOptions) => {
      if (window.WebSocket && websocketOptions) {
        let websocketHost = websocketOptions.websocketHost; // "ws://hostname:port"
        try {
          TimeMe.websocket = new WebSocket(websocketHost);
          window.onbeforeunload = () => {
            TimeMe.sendCurrentTime(websocketOptions.appId);
          };
          TimeMe.websocket.onopen = () => {
            TimeMe.sendInitWsRequest(websocketOptions.appId);
          };
          TimeMe.websocket.onerror = (error) => {
            if (console) {
              console.log("Error occurred in websocket connection: " + error);
            }
          };
          TimeMe.websocket.onmessage = (event) => {
            if (console) {
              console.log(event.data);
            }
          };
        } catch (error) {
          if (console) {
            console.error(
              "Failed to connect to websocket host.  Error:" + error,
            );
          }
        }
      }
    },

    websocketSend: (data) => {
      TimeMe.websocket.send(JSON.stringify(data));
    },

    sendCurrentTime: (appId) => {
      let timeSpentOnPage = TimeMe.getTimeOnCurrentPageInMilliseconds();
      let data = {
        type: "INSERT_TIME",
        appId: appId,
        timeOnPageMs: timeSpentOnPage,
        pageName: TimeMe.currentPageName,
      };
      TimeMe.websocketSend(data);
    },
    sendInitWsRequest: (appId) => {
      let data = {
        type: "INIT",
        appId: appId,
      };
      TimeMe.websocketSend(data);
    },

    initialize: (options) => {
      let idleTimeoutInSeconds = TimeMe.idleTimeoutMs || 30;
      let currentPageName = TimeMe.currentPageName || "default-page-name";
      let websocketOptions = undefined;
      let initialStartTime = undefined;
      let trackWhenUserLeavesPage = true;
      let trackWhenUserGoesIdle = true;

      if (options) {
        idleTimeoutInSeconds =
          options.idleTimeoutInSeconds || idleTimeoutInSeconds;
        currentPageName = options.currentPageName || currentPageName;
        websocketOptions = options.websocketOptions;
        initialStartTime = options.initialStartTime;

        if (options.trackWhenUserLeavesPage === false) {
          trackWhenUserLeavesPage = false;
        }
        if (options.trackWhenUserGoesIdle === false) {
          trackWhenUserGoesIdle = false;
        }
      }

      TimeMe.setIdleDurationInSeconds(idleTimeoutInSeconds);
      TimeMe.setCurrentPageName(currentPageName);
      TimeMe.setUpWebsocket(websocketOptions);
      TimeMe.listenForVisibilityEvents(
        trackWhenUserLeavesPage,
        trackWhenUserGoesIdle,
      );

      // TODO - only do this if page currently visible.

      TimeMe.startTimer(undefined, initialStartTime);
    },
  };

  TimeMe.initialize({
    currentPageName: window.location.href,
    trackWhenUserLeavesPage: true,
  });

  TimeMe.callWhenUserLeaves(logTimeSpentOnPage);

  function logTimeSpentOnPage() {
    let timeSpentReport = TimeMe.getTimeOnAllPagesInSeconds();
    var currentPageName = TimeMe.currentPageName;
    var timeSpentInSeconds = TimeMe.getTimeOnCurrentPageInSeconds();

    const obj = {
      uniqueId: uniqueId,
      visitorId: visitorId,
      sessionId: sessionId,
      webMain: {
        eventName: "timeSpentReport",
        pageName: window.location.href,
        timeSpentInSeconds: timeSpentInSeconds,
        timestamp: Date.now(),
      },
    };
    addDataToEvents(obj, apiKey);
  }
}
export function trackTouchEvents(uniqueId, visitorId, sessionId) {
  let startY = null;
  let endY = null;
  let startX = null;
  let endX = null;
  let pressure = null;
  let fingers = null;
  function handleTouchStart(event) {
    const touches = event.changedTouches;
    const touchEvents = [];

    if (!fingers && touches.length == 1) {
      fingers = touches.length;
      const touch = touches[0];
      startX = touch.clientX;
      startY = touch.clientY;
      pressure = touch.force || touch.pressure || null;
    }
  }

  function handleTouchEnd(event) {
    const touches = event.changedTouches;

    if (fingers === 1) {
      const touch = touches[0];
      endX = touch.clientX;
      endY = touch.clientY;
      fingers = null;
      const eventData = {
        uniqueId: uniqueId,
        visitorId: visitorId,
        sessionId: sessionId,
        webMain: {
          eventName: "touchEvents",
          startX: startX,
          startY: startY,
          endX: endX,
          endY: endY,
          pressure: pressure,
          event: "Touch event",
          timestamp: Date.now(),
        },
      };
      addDataToEvents(eventData, apiKey);
    }
  }

  document.addEventListener("touchstart", handleTouchStart);
  document.addEventListener("touchend", handleTouchEnd);

  return () => {
    document.removeEventListener("touchstart", handleTouchStart);
    document.removeEventListener("touchend", handleTouchEnd);
  };
}
export function trackTimezone(uniqueId, visitorId, sessionId, apiKey) {
  function logTimeZone() {
    const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;

    const eventData = {
      uniqueId: uniqueId,
      visitorId: visitorId,
      sessionId: sessionId,
      webMain: {
        eventName: "timeZone",
        timeZone: timeZone,
        timestamp: Date.now(),
        timeZoneOffset: (new Date().getTimezoneOffset() + 330) * -1,
      },
    };

    addDataToEvents(eventData, apiKey);
  }

  logTimeZone();
}

export function trackUserAgent(uniqueId, visitorId, sessionId, apiKey) {
  function logUserAgent() {
    const userAgent = navigator.userAgent;
    const deviceType = getDeviceType();
    const eventData = {
      uniqueId: uniqueId,
      visitorId: visitorId,
      sessionId: sessionId,
      webMain: {
        eventName: "userAgent",
        pageName: window.location.href,
        userAgent: userAgent,
        platform: navigator.platform,
        deviceType: deviceType,
        timestamp: Date.now(),
      },
    };
    addDataToEvents(eventData, apiKey);
  }

  function getDeviceType() {
    const isMobile =
      /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
        navigator.userAgent,
      );
    const isTablet = /Tablet|iPad/i.test(navigator.userAgent);

    if (isMobile) {
      return "mobile";
    } else if (isTablet) {
      return "tablet";
    } else {
      return "desktop";
    }
  }

  logUserAgent();
}

export function trackWindowEvents(uniqueId, visitorId, sessionId, apiKey) {
  let previousWidth = window.innerWidth;
  let previousHeight = window.innerHeight;
  let scrollStarted = false;
  let scrollStopped = true;
  let prevY;
  let endY;
  let scrollTimeout;
  function handleWindowEvent(event) {
    if (event.type === "resize") {
      let currentWidth = window.innerWidth;
      let currentHeight = window.innerHeight;

      let resizingFactor = {
        widthFactor: currentWidth / previousWidth,
        heightFactor: currentHeight / previousHeight,
      };
      if (
        resizingFactor.widthFactor > 1.25 ||
        resizingFactor.widthFactor < 0.75 ||
        resizingFactor.heightFactor > 1.25 ||
        resizingFactor.heightFactor < 0.75
      ) {
        const eventData = {
          uniqueId: uniqueId,
          visitorId: visitorId,
          sessionId: sessionId,
          webMain: {
            eventName: "windowEvents",
            pageName: window.location.href,
            windowEventType: event.type,
            resizingFactor: resizingFactor,
            timestamp: Date.now(),
          },
        };
        previousWidth = currentWidth;
        previousHeight = currentHeight;

        addDataToEvents(eventData, apiKey);
      }
    } else if (event.type === "scroll") {
      if (!scrollStarted) {
        scrollStarted = true;

        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(function () {
          scrollStopped = true;
          scrollStarted = false;
          scrollTimeout = undefined;

          const eventData = {
            uniqueId: uniqueId,
            visitorId: visitorId,
            sessionId: sessionId,
            webMain: {
              eventName: "windowEvents",
              pageName: window.location.href,
              windowEventType: event.type,
              timestamp: Date.now(),
            },
          };
          addDataToEvents(eventData, apiKey);
        }, 250);
      }
    } else {
      const eventData = {
        uniqueId: uniqueId,
        visitorId: visitorId,
        sessionId: sessionId,
        webMain: {
          eventName: "windowEvents",
          pageName: window.location.href,
          windowEventType: event.type,
          timestamp: Date.now(),
        },
      };
      addDataToEvents(eventData, apiKey);
    }
  }

  window.addEventListener("resize", handleWindowEvent);
  window.addEventListener("focus", handleWindowEvent);
  window.addEventListener("blur", handleWindowEvent);
  window.addEventListener("scroll", handleWindowEvent);

  return () => {
    window.removeEventListener("resize", handleWindowEvent);
    window.removeEventListener("focus", handleWindowEvent);
    window.removeEventListener("blur", handleWindowEvent);
    window.removeEventListener("scroll", handleWindowEvent);
  };
}

export function trackLinearAcceleration(
  uniqueId,
  visitorId,
  sessionId,
  apiKey,
) {
  let linearAccelerationCount = 0; // Variable to keep track of non-zero linear acceleration readings

  if ("LinearAccelerationSensor" in window) {
    const laSensor = new LinearAccelerationSensor({ frequency: 1 });

    laSensor.onerror = (error) =>
      console.error("Linear acceleration sensor error:", error);

    laSensor.addEventListener("reading", () => {
      if (
        laSensor.x !== null &&
        laSensor.y !== null &&
        laSensor.z !== null &&
        (laSensor.x !== 0 || laSensor.y !== 0 || laSensor.z !== 0)
      ) {
        linearAccelerationCount++; // Increment the linearAccelerationCount only if any reading is non-zero
      }
    });

    laSensor.start();

    window.addEventListener("beforeunload", () => {
      console.log(
        `Non-zero linear acceleration readings in this session for visitorId ${visitorId}: ${linearAccelerationCount}`,
      );
      const eventData = {
        uniqueId: uniqueId,
        visitorId: visitorId,
        sessionId: sessionId,
        webMain: {
          eventName: "linearAccelerationData",
          nonZeroReadingCount: linearAccelerationCount,
          timestamp: Date.now(),
        },
      };
      addDataToEvents(eventData, apiKey);
    });
  } else {
    console.warn("Linear Acceleration Sensor not supported");
  }
}

export function trackGyroEvents(uniqueId, visitorId, sessionId, apiKey) {
  let gyroReadingCount = 0; // Variable to keep track of non-zero gyroscope readings

  if ("Gyroscope" in window) {
    const gyroSensor = new Gyroscope({ frequency: 60 });

    gyroSensor.onerror = (error) =>
      console.error("Gyroscope sensor error:", error);

    gyroSensor.addEventListener("reading", () => {
      if (gyroSensor.x !== 0 || gyroSensor.y !== 0 || gyroSensor.z !== 0) {
        gyroReadingCount++; // Increment the gyroReadingCount only if any reading is non-zero
      }
    });

    gyroSensor.start();

    window.addEventListener("beforeunload", () => {
      console.log(
        `Non-zero gyroscope readings in this session for visitorId ${visitorId}: ${gyroReadingCount}`,
      );
      const eventData = {
        uniqueId: uniqueId,
        visitorId: visitorId,
        sessionId: sessionId,
        webMain: {
          eventName: "gyroData",
          nonZeroReadingCount: gyroReadingCount,
          timestamp: Date.now(),
        },
      };
      addDataToEvents(eventData, apiKey);
    });
  } else {
    console.warn("Gyroscope not supported");
  }
}

// export function trackLightLevel(visitorId) {
//   function handleLightSensorReading(event) {
//     const lightLevel = event.value;

//     const eventData = {
//        uniqueId: uniqueId,
//       visitorId: visitorId,
//       pageName : window.location.href,
//       lightLevel: lightLevel,
//       timestamp: Date.now(),
//     };

//     addDataToEvents('lightSensors', eventData);
//     console.log(eventData)
//   }
//   if ('AmbientLightSensor' in window) {
//     const sensor = new AmbientLightSensor();
//     sensor.onreading = handleLightSensorReading;
//     sensor.onerror = error => console.error('Light sensor error: ', error);
//     sensor.start();
//   } else {
//     console.warn('Ambient Light Sensor not supported');
//   }
// }
