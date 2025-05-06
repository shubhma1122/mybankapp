import {
  IsString,
  IsOptional,
  IsDate,
  IsNumber,
  IsNumberString,
  IsBoolean,
  IsArray,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';

export class BaseEventDTO {
  @IsString()
  declare eventName: string;

  @IsOptional()
  @IsString()
  event?: string;

  @IsOptional()
  @IsString()
  pageName?: string;

  @IsDate()
  timestamp: Date;
}

export class BotRiskAnalysisDTO extends BaseEventDTO {
  @IsString()
  declare eventName: 'botRiskAnalysis';

  @IsNumber()
  riskAnalysisScore: number;

  @IsArray()
  @IsString({ each: true })
  reasons: string[];
}

export class ScriptLoadedDTO extends BaseEventDTO {
  @IsString()
  declare eventName: 'scriptLoaded';

  @IsString()
  src: string;

  @IsString()
  type: string;
}

export class GyroDataDTO extends BaseEventDTO {
  @IsString()
  declare eventName: 'gyroData';

  @IsNumber()
  nonZeroReadingCount: number;
}

export class LinearAccelerationDataDTO extends BaseEventDTO {
  @IsString()
  declare eventName: 'linearAccelerationData';

  @IsNumber()
  nonZeroReadingCount: number;
}

export class WindowEventsDTO extends BaseEventDTO {
  @IsString()
  declare eventName: 'windowEvents';

  @IsString()
  windowEventType: string;
}

export class UserAgentDTO extends BaseEventDTO {
  @IsString()
  declare eventName: 'userAgent';

  @IsString()
  userAgent: string;

  @IsString()
  platform: string;

  @IsString()
  deviceType: string;
}

export class TimeZoneDTO extends BaseEventDTO {
  @IsString()
  declare eventName: 'timeZone';

  @IsString()
  timeZone: string;

  @IsNumber()
  timeZoneOffset: number;
}

export class TouchEventsDTO extends BaseEventDTO {
  @IsString()
  declare eventName: 'touchEvents';

  @IsNumber()
  startX: number;

  @IsNumber()
  startY: number;

  @IsNumber()
  endX: number;

  @IsNumber()
  endY: number;

  @IsNumber()
  pressure: number;
}

export class TimeSpentReportDTO extends BaseEventDTO {
  @IsString()
  declare eventName: 'timeSpentReport';

  @IsNumber()
  timeSpentInSeconds: number;
}

export class TabEventsDTO extends BaseEventDTO {
  @IsString()
  declare eventName: 'tabEvents';

  @IsOptional()
  @IsDate()
  openTime?: Date;
}

export class SpecialKeyEventsDTO extends BaseEventDTO {
  @IsString()
  declare eventName: 'specialKeyEvents';

  @IsString()
  type: string;

  @IsString()
  keyName: string;

  @IsString()
  keyCode: string;
}

export class PrivateBrowsingInfoDTO extends BaseEventDTO {
  @IsString()
  declare eventName: 'privateBrowsingInfo';

  @IsBoolean()
  private: boolean;

  @IsString()
  browser: string;
}

export class PrintDialogEventsDTO extends BaseEventDTO {
  @IsString()
  declare eventName: 'printDialogEvents';

  @IsDate()
  opened: Date;

  @IsDate()
  closed: Date;
}

export class BrowserPluginsDTO extends BaseEventDTO {
  @IsString()
  declare eventName: 'browserPlugins';

  @IsString()
  plugins: string;
}

export class PinchZoomEvent {
  @IsString()
  zoomType: string;

  @IsNumber()
  scale: number;

  @IsNumber()
  clientX: number;

  @IsNumber()
  clientY: number;

  @IsNumber()
  pinchStartX1: number;

  @IsNumber()
  pinchStartX2: number;

  @IsNumber()
  pinchStartY1: number;

  @IsNumber()
  pinchStartY2: number;

  @IsNumber()
  pinchEndX1: number;

  @IsNumber()
  pinchEndX2: number;

  @IsNumber()
  pinchEndY1: number;

  @IsNumber()
  pinchEndY2: number;

  @IsNumber()
  pinchDistance: number;
}

export class PinchZoomEventsDTO extends BaseEventDTO {
  @IsString()
  declare eventName: 'pinchZoomEvents';

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => PinchZoomEvent)
  pinchZoomEvent: PinchZoomEvent[];
}

export class permissionsEnabledDTO extends BaseEventDTO {
  @IsString()
  declare eventName: 'permissionsEnabled';

  @IsString()
  permissionsEnabledStorage: string;

  @IsString()
  permissionsEnabledNotifications: string;

  @IsString()
  permissionsEnabledLocation: string;

  @IsString()
  permissionsEnabledVideo: string;
}

export class otpAttemptDTO extends BaseEventDTO {
  @IsString()
  declare eventName: 'otpAttempt';

  @IsString()
  submitId: string;

  @IsNumber()
  otpAttempts: number;
}

export class MediaDeviceDTO {
  @IsString()
  deviceId: string;

  @IsString()
  kind: string;

  @IsString()
  label: string;
}

export class MediaDevicesDTO extends BaseEventDTO {
  @IsString()
  declare eventName: 'mediaDevices';

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => MediaDeviceDTO)
  mediaDevices: MediaDeviceDTO[];
}

export class OperatingSystemDTO extends BaseEventDTO {
  @IsString()
  declare eventName: 'operatingSystem';

  @IsString()
  osType: string;

  @IsString()
  osVersion: string;
}

export class ScreenOrientationDTO extends BaseEventDTO {
  @IsString()
  declare eventName: 'screenOrientation';

  @IsString()
  orientation: string;
}

export class NumberOfCoresDTO extends BaseEventDTO {
  @IsString()
  declare eventName: 'numberOfCores';

  @IsNumberString()
  numberOfCores: number | string;
}

export class NetInfoEventsDTO extends BaseEventDTO {
  @IsString()
  declare eventName: 'netInfoEvents';

  @IsString()
  connectionType: string;

  @IsNumber()
  downlinkSpeed: number;

  @IsNumber()
  rtt: number;
}

export class LongPressEventsDTO extends BaseEventDTO {
  @IsString()
  declare eventName: 'longPressEvents';

  @IsString()
  targetId: string;

  @IsNumber()
  duration: number;

  @IsNumber()
  screenX: number;

  @IsNumber()
  screenY: number;
}

export class LocationDataDTO extends BaseEventDTO {
  @IsString()
  declare eventName: 'locationData';

  @IsOptional()
  @IsString()
  locationDataPermission?: string;

  @IsOptional()
  @IsNumber()
  locationDataLatitude?: number;

  @IsOptional()
  @IsNumber()
  locationDataLongitude?: number;
}

export class SessionStorageEventsDTO extends BaseEventDTO {
  @IsString()
  declare eventName: 'sessionStorageEvents';

  @IsString()
  storageKey: string;
}

export class LocalStorageEventsDTO extends BaseEventDTO {
  @IsString()
  declare eventName: 'localStorageEvents';

  @IsString()
  storageKey: string;
}

export class BrowserLanguagesDTO extends BaseEventDTO {
  @IsString()
  declare eventName: 'browserLanguages';

  @IsArray()
  @IsString({ each: true })
  languages: string[];
}

export class IpDataDTO extends BaseEventDTO {
  @IsString()
  declare eventName: 'ipData';

  @IsString()
  globalIP: string;
}

export class GraphicCardDataDTO extends BaseEventDTO {
  @IsString()
  declare eventName: 'graphicCardData';

  @IsString()
  graphicCardRenderer: string;

  @IsString()
  webGLVendorAndRenderer: string;
}

export class FormTimeDTO extends BaseEventDTO {
  @IsString()
  declare eventName: 'formTime';

  @IsNumber()
  timeTaken: number;

  @IsString()
  formId: string;
}

export class DisplaySettingsDTO extends BaseEventDTO {
  @IsString()
  declare eventName: 'displaySettings';

  @IsString()
  displaySettingsResolution: string;

  @IsNumber()
  displaySettingsMaxTouchPoints: number;

  @IsString()
  displaySettingsColorDepth: string;
}

export class DeviceMemoryEventsDTO extends BaseEventDTO {
  @IsString()
  declare eventName: 'deviceMemoryEvents';

  @IsNumber()
  deviceMemory: number;
}

export class CookiesEnabledDTO extends BaseEventDTO {
  @IsString()
  declare eventName: 'cookiesEnabled';

  @IsString()
  cookies: string;
}

export class CanvasSupportedDTO extends BaseEventDTO {
  @IsString()
  declare eventName: 'canvasSupported';

  @IsBoolean()
  canvasSupported: boolean;
}

export class MouseEventsDTO extends BaseEventDTO {
  @IsString()
  declare eventName: 'mouseEvents';

  @IsString()
  elementId: string;

  @IsString()
  tagName: string;
}

export class KeyEventsDTO extends BaseEventDTO {
  @IsString()
  declare eventName: 'keyEvents';

  @IsString()
  keyType: string;

  @IsString()
  keyName: string;

  @IsString()
  keyAction: string;

  @IsString()
  keyCode: string;
}

export class DoNotTrackDTO extends BaseEventDTO {
  @IsString()
  declare eventName: 'doNotTrack';

  @IsBoolean()
  doNotTrack: boolean;
}

export class ClipboardEventsDTO extends BaseEventDTO {
  @IsString()
  declare eventName: 'clipboardEvents';

  @IsString()
  value: string;
}

export class HtmlElementDTO {
  @IsString()
  tagName: string;

  @IsString()
  id: string;

  @IsString()
  className: string;

  @IsString()
  src: string;
}

export class HtmlElementsDTO extends BaseEventDTO {
  @IsString()
  declare eventName: 'htmlElements';

  @IsString()
  tagName: string;

  @IsString()
  targetId: string;

  htmlElements: HtmlElementDTO[];
}

export class AudioDeviceDTO {
  @IsString()
  deviceId: string;

  @IsString()
  label: string;

  @IsString()
  groupId: string;
}

export class AudioDevicesDTO extends BaseEventDTO {
  @IsString()
  declare eventName: 'audioDevices';

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => AudioDeviceDTO)
  audioDevices: AudioDeviceDTO[];
}

export class FontDTO {
  @IsString()
  name: string;

  @IsString()
  style: string;

  @IsString()
  weight: string;

  @IsString()
  stretch: string;

  @IsString()
  unicodeRange: string;
}

export class FontsDTO extends BaseEventDTO {
  @IsString()
  declare eventName: 'fonts';

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => FontDTO)
  fonts: FontDTO[];
}
