// Common DTO parts
// interface BaseEventDTO {
//   uniqueId: string;
//   visitorId: string;
//   sessionId: string;
//   eventName: string;
//   timestamp: string;
//   globalIP: string;
// }

// Web Main Block
// export interface WebMainDTO extends BaseEventDTO {
// export interface WebMainDTO {
//   eventName: string;
//   timestamp: string;
//   globalIP?: string;
//   pageName?: string;
//   reasons?: string;
//   riskAnalysisScore?: number;
//   languages?: string;
//   plugins?: string;
//   canvasSupported?: boolean;
//   value?: string;
//   cookies?: string;
//   deviceMemory?: string;
//   displaySettingsResolution?: string;
//   displaySettingsMaxTouchPoints?: string;
//   displaySettingsColorDepth?: string;
//   doNotTrack?: string;
//   fonts?: FontDTO[];
//   formId?: string;
//   timeTaken?: number;
//   webGLVendorAndRenderer?: string;
//   graphicCardDataRenderer?: string;
//   htmlElements?: HTMLElementDTO[];
//   locationDataPermission?: string;
//   locationDataLatitude?: number;
//   locationDataLongitude?: number;
//   mediaDevices?: MediaDeviceDTO[];
//   elmentId?: string;
//   downlinkSpeed?: number;
//   rtt?: string;
//   connectionType?: string;
//   numberOfCores?: string;
//   osVersion?: string;
//   osType?: string;
//   permissionsEnabledStorage?: string;
//   permissionsEnabledNotifications?: string;
//   permissionsEnabledLocation?: string;
//   permissionsEnabledVideo?: string;
//   permissionsEnabledAudio?: string;
//   browser?: string;
//   private?: boolean;
//   orientation?: string;
//   event?: string;
//   src?: string;
//   type?: string;
//   storageKey?: string;
//   storageEventOldValue?: string;
//   storageEventNewValue?: string;
//   clearedKeys?: string;
//   timeSpentInSeconds?: number;
//   timeZone?: string;
//   timeZoneOffset?: string;
//   startY?: number;
//   startX?: number;
//   endX?: number;
//   endY?: number;
//   pressure?: string;
//   deviceType?: string;
//   userAgent?: string;
//   platform?: string;
//   windowEventType?: string;
//   resizingFactor?: string;
//   screenX?: number;
//   scrrenY?: number;
//   duration?: number;
//   submitId?: string;
//   otpAttempts?: number;
//   tabOpenTime?: string;
//   nonZeroReadingCount?: number;
//   opened?: number;
//   closed?: number;
// }

export interface WebMainDTO {
  eventName: string;
  timestamp: string;
  globalIP?: string;
  pageName?: string;
  reasons?: string;
  riskAnalysisScore?: number;
  languages?: string;
  plugins?: string;
  canvasSupported?: boolean;
  value?: string;
  cookies?: string;
  deviceMemory?: string;
  displaySettingsResolution?: string;
  displaySettingsMaxTouchPoints?: string;
  displaySettingsColorDepth?: string;
  doNotTrack?: string;
  fonts?: FontDTO[];
  formId?: string;
  timeTaken?: number;
  webGLVendorAndRenderer?: string;
  graphicCardDataRenderer?: string;
  htmlElements?: HTMLElementDTO[];
  locationDataPermission?: string;
  locationDataLatitude?: number;
  locationDataLongitude?: number;
  mediaDevices?: MediaDeviceDTO[];
  elmentId?: string;
  downlinkSpeed?: number;
  rtt?: string;
  connectionType?: string;
  numberOfCores?: string;
  osVersion?: string;
  osType?: string;
  permissionsEnabledStorage?: string;
  permissionsEnabledNotifications?: string;
  permissionsEnabledLocation?: string;
  permissionsEnabledVideo?: string;
  permissionsEnabledAudio?: string;
  browser?: string;
  private?: boolean;
  orientation?: string;
  event?: string;
  src?: string;
  type?: string;
  storageKey?: string;
  storageEventOldValue?: string;
  storageEventNewValue?: string;
  clearedKeys?: string;
  timeSpentInSeconds?: number;
  timeZone?: string;
  timeZoneOffset?: string;
  startY?: number;
  startX?: number;
  endX?: number;
  endY?: number;
  pressure?: string;
  deviceType?: string;
  userAgent?: string;
  platform?: string;
  windowEventType?: string;
  resizingFactor?: string;
  screenX?: number;
  scrrenY?: number;
  duration?: number;
  submitId?: string;
  otpAttempts?: number;
  tabOpenTime?: string;
  nonZeroReadingCount?: number;
  opened?: number;
  closed?: number;
}

// Android Main Block
export interface AndroidMainDTO {
  availableSensors?: string[];
  accelerationX?: number;
  accelerationY?: number;
  accelerationZ?: number;
  rotationalVelocityX?: number;
  rotationalVelocityY?: number;
  rotationalVelocityZ?: number;
  deviceType?: string;
  installedApps?: string[];
  systemApps?: string[];
  globalIp?: string;
  localIp?: string;
  mockEnabled?: boolean;
  rooted?: boolean;
  imei?: string;
  mcc?: string;
  mnc?: string;
  simCountry?: string;
  spn?: string;
  uuid?: string;
  applicationName?: string;
  versionCode?: string;
  versionName?: string;
  ipAddress?: string;
  linkSpeed?: number;
  ssid?: string;
  deviceFingerprint?: string;
  deviceHardware?: string;
  deviceHardwareValue?: string;
  deviceManufacturer?: string;
  deviceManufacturerName?: string;
  deviceModelValue?: string;
  deviceProductValue?: string;
  wifiHistory?: string[];
  osVersion?: string;
  totalram?: number;
  cores?: number;
  oslanguage?: string;
  defaultTimeZone?: string;
  availableLanguages?: string[];
  bluetoothPairedDevices?: string[];
  wifiMacAddress?: string;
  availableKeyboards?: string[];
  currentKeyboard?: string;
  batteryPercentage?: number;
  isCharging?: boolean;
  callStatusText?: string;
  widthPixel?: number;
  heightPixel?: number;
  density?: number;
  densityDPI?: number;
  scaledDensity?: number;
  XDPI?: number;
  YDPI?: number;
  widthInches?: number;
  heightInches?: number;
  DPI?: number;
  screenSize?: string;
  lightLevel?: number;
  accuracy?: number;
  latitude?: number;
  longitude?: number;
  speed?: number;
  longPress?: string;
  motion?: string;
  phoneNumberSIM1?: string;
  phoneNumberSIM2?: string;
  orientationText?: string;
  orientationTextAzimuth?: number;
  orientationTextPitch?: number;
  orientationTextRoll?: number;
  timeSpentonScreen?: number;
  otpAttempt?: number;
  currentAppDetails?: string;
  ringerMode?: string;
  mediaVolume?: number;
  tlsVersion?: string;
  certificateAuthority?: string;
  expiryDate?: string;
  subject?: string;
  keyLength?: number;
  encryptAlgo?: string;
  perfectForwardSecrecy?: boolean;
  tapEvent: string;
  macAddress: string;
  pinchEffect: string;
  specicalCharacter: string;
  numericCharacter: string;
  swipe: string;
  deleteAction: string;
  formControl: string[];
  remoteDetection: string;
  botDetection: string;
  trips: string[];
  insights: string[];
  places: string[];
  cities: string[];
  world: string[];
}

// Supporting DTOs
export interface MediaDeviceDTO {
  kind: string;
  deviceId: string;
  label: string;
}

export interface FontDTO {
  unicodeRange: string;
  weight: string;
  stretch: string;
  style: string;
  fontName: string;
}

export interface HTMLElementDTO {
  tagName: string;
  src?: string;
  className?: string;
  htmlId?: string;
}

// Audio Device DTO (could be reused if needed)
export interface AudioDeviceDTO {
  groupId: string;
  audioDeviceId: string;
  AudioLabel: string;
}

// Pinch Zoom DTO
export interface PinchZoomEventDTO {
  zoomType: string;
  pinchStartX1: number;
  pinchStartX2: number;
  pinchStartY1: number;
  pinchStartY2: number;
  pinchEndX1: number;
  pinchEndX2: number;
  pinchEndY1: number;
  pinchEndY2: number;
  pinchDistance: number;
  scale: number;
  clientX: number;
  clientY: number;
}

// Wi-Fi Interface DTO
export interface WifiInterfaceDTO {
  wifiInterface: string;
  WifiHardwareAddress: string;
}
