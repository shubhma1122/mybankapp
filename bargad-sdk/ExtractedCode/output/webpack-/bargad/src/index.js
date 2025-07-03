import { load } from "@fingerprintjs/fingerprintjs";
import * as modules from "./modules.js";
// (()=>{
const functionMap = new Map();

class Bargad {
  constructor(apiKey, isEnabled, args) {
    console.log("Bargad SDK initialized with API Key:", apiKey);
    // Initialize functionMap with function names and their initial true/false values

    this.visitorId = null;

    this.apiKey = apiKey;

    this.args = args;

    // this.uniqueId = uniqueId;

    this.trackAllHTMLEvents = isEnabled;

    this.customClipboardEvents = isEnabled;

    this.trackDoNotTrack = isEnabled;

    this.trackKeyEvents = isEnabled;

    this.listAllElements = isEnabled;

    this.trackMouseEvents = isEnabled;

    this.trackAudio = isEnabled;

    this.trackBotRiskAnalysis = isEnabled;

    this.trackCanvas = isEnabled;

    this.trackCookiesEnabled = isEnabled;

    this.trackDeviceMemory = isEnabled;

    this.trackDisplaySettings = isEnabled;

    this.trackDynamicScripts = isEnabled;

    this.trackFonts = isEnabled;

    this.trackFormTime = isEnabled;

    this.trackGraphicCard = isEnabled;

    this.trackIP = isEnabled;

    this.trackBrowserLanguages = isEnabled;

    this.trackLocalStorageChanges = isEnabled;

    this.trackSessionStorageChanges = isEnabled;

    this.trackLocation = isEnabled;

    this.trackLongPressEvents = isEnabled;

    this.trackMediaDevices = isEnabled;

    this.trackNetInfo = isEnabled;

    this.trackNumberOfCores = isEnabled;

    this.trackOrientation = isEnabled;

    this.trackOS = isEnabled;

    this.trackOTPAttempts = isEnabled;

    this.trackPermissionsEnabled = isEnabled;

    this.trackPinchZoom = isEnabled;

    this.trackBrowserPlugins = isEnabled;

    this.trackPrintDialog = isEnabled;

    this.trackPrivateBrowsing = isEnabled;

    this.trackSpecialKeyEvents = isEnabled;

    this.trackTabEvents = isEnabled;

    this.trackTimeOnAllPages = isEnabled;

    this.trackTouchEvents = isEnabled;

    this.trackTimezone = isEnabled;

    this.trackUserAgent = isEnabled;

    this.trackWindowEvents = isEnabled;

    this.trackGyroEvents = isEnabled;

    this.trackLinearAcceleration = isEnabled;

    this.trackLightLevel = isEnabled;

    this._cleanupFunctions = [];
  }

  async initialize() {
    functionMap.set("trackAllHTMLEvents", this.trackAllHTMLEvents);
    functionMap.set("customClipboardEvents", this.customClipboardEvents);
    functionMap.set("trackDoNotTrack", this.trackDoNotTrack);
    functionMap.set("trackKeyEvents", this.trackKeyEvents);
    functionMap.set("listAllElements", this.listAllElements);
    functionMap.set("trackMouseEvents", this.trackMouseEvents);
    functionMap.set("trackAudio", this.trackAudio);
    functionMap.set("trackBotRiskAnalysis", this.trackBotRiskAnalysis);
    functionMap.set("trackCanvas", this.trackCanvas);
    functionMap.set("trackCookiesEnabled", this.trackCookiesEnabled);
    functionMap.set("trackDeviceMemory", this.trackDeviceMemory);
    functionMap.set("trackDisplaySettings", this.trackDisplaySettings);
    functionMap.set("trackDynamicScripts", this.trackDynamicScripts);
    functionMap.set("trackFonts", this.trackFonts);
    functionMap.set("trackFormTime", this.trackFormTime);
    functionMap.set("trackGraphicCard", this.trackGraphicCard);
    functionMap.set("trackIP", this.trackIP);
    functionMap.set("trackBrowserLanguages", this.trackBrowserLanguages);
    functionMap.set("trackLocalStorageChanges", this.trackLocalStorageChanges);
    functionMap.set(
      "trackSessionStorageChanges",
      this.trackSessionStorageChanges
    );
    functionMap.set("trackLocation", this.trackLocation);
    functionMap.set("trackLongPressEvents", this.trackLongPressEvents);
    functionMap.set("trackMediaDevices", this.trackMediaDevices);
    functionMap.set("trackNetInfo", this.trackNetInfo);
    functionMap.set("trackNumberOfCores", this.trackNumberOfCores);
    functionMap.set("trackOrientation", this.trackOrientation);
    functionMap.set("trackOS", this.trackOS);
    functionMap.set("trackOTPAttempts", this.trackOTPAttempts);
    functionMap.set("trackPermissionsEnabled", this.trackPermissionsEnabled);
    functionMap.set("trackPinchZoom", this.trackPinchZoom);
    functionMap.set("trackBrowserPlugins", this.trackBrowserPlugins);
    functionMap.set("trackPrintDialog", this.trackPrintDialog);
    functionMap.set("trackPrivateBrowsing", this.trackPrivateBrowsing);
    functionMap.set("trackSpecialKeyEvents", this.trackSpecialKeyEvents);
    functionMap.set("trackTabEvents", this.trackTabEvents);
    functionMap.set("trackTimeOnAllPages", this.trackTimeOnAllPages);
    functionMap.set("trackTouchEvents", this.trackTouchEvents);
    functionMap.set("trackTimezone", this.trackTimezone);
    functionMap.set("trackUserAgent", this.trackUserAgent);
    functionMap.set("trackWindowEvents", this.trackWindowEvents);

    // Additional Firebase initialization code if needed
    this.fpPromise = await load();
    await this.startTracking();
  }

  async startTracking() {
    const visitorId = await this.getVisitorId();
    const sessionId = await this.generateSessionId();
    const apiKey = this.apiKey;
    let args = this.args;
    if (visitorId) {
      this.visitorId = visitorId;
      for (let [name, value] of functionMap) {
        // console.log("name")
        if (value === true) {
          modules[name](visitorId, sessionId, apiKey, args);
        } else if (typeof value === "object" && value.enabled === true) {
          const functionData = this[name];
          modules[name](visitorId, sessionId, apiKey, ...functionData.args);
        }

        if (name === "trackFormTime") {
          console.log(name, value);
          break;
        }
      }
    }
  }

  async getVisitorId() {
    try {
      const fp = await this.fpPromise;
      const result = await fp.get();
      const visitorId = result.visitorId;
      return visitorId;
    } catch (error) {
      console.error("Error retrieving visitor ID:", error);
      return null;
    }
  }

  async generateSessionId() {
    try {
      var ipAddress = await this.getGlobalIPAddress();
      const sessionId =
        ipAddress.replace(new RegExp(":", "g"), "-") +
        "-" +
        Date.now().toString();
      return sessionId;
    } catch (error) {
      console.error("Error retrieving visitor ID:", error);
      return null;
    }
  }

  async getGlobalIPAddress() {
    try {
      const response = await fetch("https://api64.ipify.org/?format=json");
      const data = await response.json();
      return data.ip || "";
    } catch (error) {
      console.error("Error retrieving global IP address:", error);
      return "";
    }
  }
}

export { Bargad };
