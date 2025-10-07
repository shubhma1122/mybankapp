import { load } from "@fingerprintjs/fingerprintjs";
import * as modules from "./modules.js";
// (()=>{
const functionMap = new Map();

class Bargad {
  constructor(apiKey, uniqueId) {
    // Initialize functionMap with function names and their initial true/false values

    this.visitorId = null;

    this.apiKey = apiKey;

    this.uniqueId = uniqueId;

    this.trackAllHTMLEvents = true;

    this.customClipboardEvents = true;

    this.trackDoNotTrack = true;

    this.trackKeyEvents = true;

    this.listAllElements = true;

    this.trackMouseEvents = true;

    this.trackAudio = true;

    this.trackBotRiskAnalysis = true;

    this.trackCanvas = true;

    this.trackCookiesEnabled = true;

    this.trackDeviceMemory = true;

    this.trackDisplaySettings = true;

    this.trackDynamicScripts = true;

    this.trackFonts = true;

    this.trackFormTime = {
      enabled: true,
      args: [],
    };

    this.trackGraphicCard = true;

    this.trackIP = true;

    this.trackBrowserLanguages = true;

    this.trackLocalStorageChanges = true;

    this.trackSessionStorageChanges = true;

    this.trackLocation = true;

    this.trackLongPressEvents = true;

    this.trackMediaDevices = true;

    this.trackNetInfo = true;

    this.trackNumberOfCores = true;

    this.trackOrientation = true;

    this.trackOS = true;

    this.trackOTPAttempts = {
      enabled: true,
      args: [],
    };

    this.trackPermissionsEnabled = true;

    this.trackPinchZoom = true;

    this.trackBrowserPlugins = true;

    this.trackPrintDialog = true;

    this.trackPrivateBrowsing = true;

    this.trackSpecialKeyEvents = true;

    this.trackTabEvents = true;

    this.trackTimeOnAllPages = true;

    this.trackTouchEvents = true;

    this.trackTimezone = true;

    this.trackUserAgent = true;

    this.trackWindowEvents = true;

    this.trackGyroEvents = true;

    this.trackLinearAcceleration = true;

    // this.trackLightLevel = true;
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
      this.trackSessionStorageChanges,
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
    console.log(sessionId);
    const apiKey = this.apiKey;
    if (visitorId) {
      this.visitorId = visitorId;
      for (const [name, value] of functionMap) {
        if (value === true) {
          modules[name](this.uniqueId, visitorId, sessionId, apiKey);
        } else if (typeof value === "object" && value.enabled === true) {
          const functionData = this[name];
          modules[name](
            this.uniqueId,
            visitorId,
            sessionId,
            apiKey,
            ...functionData.args,
          );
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
