export interface BargadSdkDto {
  mobileNumber: string;
  timeToFillForm: number;
  singleOtpAttempt: number;
  multipleOtpAttempts: number;
  timeSpentPerPage: number;
  mockSetting: string; //app
  routedDevice: string; //app
  remoteAccessDetected: string;
  accelerometerEvents: string; //app
  installedApplications: string; //app
  batteryStatus: string;
  callStatus: string; //app
  clipboardCopyEvents: number;
  clipboardPasteEvents: number;
  clipboardCutEvents: number;
  keyEvents: string[];
  backspaceCount: number; //no. of times backspace is used
  deleteKeyCount: number; //no. of times delete is used Key type (not key value): character or number.
  remoteAccessTrojanDetected: string;
  numericKeyTypeInfo: string; //information on where a user entered number key types.
  ambientLightLevel: string;
  deviceLocation: {
    latitude: number;
    longitude: number;
    accuracy: number;
    speed: number;
  };
  longPressEvents: string[];
  swipeEvents: string; //Fling events-# of Swipes by type
  gyroscopeData: string; //app
  orientation3D: string; //app
  screenResolutionInches: string; //app
  pinchEventsCount: number; //Pinch-# of instances pinch is performed
  proximitySensorData: string;
  screenOrientation: string; //landscape or portrait
  significantMotionEvents: string; //app
  tapEvents: string; //app
  wifiConnection: string; //app
  screenElements: string[];
  androidId: string; //app
  imeiNumber: string; //app
  appName: string; //app
  appVersion: string; //app
  bluetoothDevices: string[];
  coreCount: number;
  deviceFingerprint: string;
  deviceHardware: string;
  deviceHardwareValue: string;
  deviceManufacturer: string;
  deviceManufacturerName: string;
  deviceModel: string;
  deviceProduct: string;
  timeZoneOffset: string;
  isEmulator: string;
  botDetected: string;
  displaySettings: {
    displaySettingsResolution: string;
    displaySettingsColorDepth: string;
    displaySettingsMaxTouchPoints: number;
  };
  availableKeyboards: string;
  availableLanguages: string[];
  localIpAddress: string;
  globalIpAddress: string;
  macAddress: string;
  mainLanguage: string;
  deviceMemoryRam: number;
  networkInterfaces: string;
  osVersion: string;
  sensorList: string[]; //app
  simData: string; //app
  wifiHistory: string; //SSID values of configured Wi-fi networks
  tlsDetails: string;
  audioSettings: string;
  fontsInfo: {}[];
  domSettings: string;
}
