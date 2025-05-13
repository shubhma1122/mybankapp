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

export class BaseEventDto {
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

export class BotRiskAnalysisDto extends BaseEventDto {
  @IsString()
  declare eventName: 'botRiskAnalysis';

  @IsNumber()
  riskAnalysisScore: number;

  @IsArray()
  @IsString({ each: true })
  reasons: string[];
}

export class ScriptLoadedDto extends BaseEventDto {
  @IsString()
  declare eventName: 'scriptLoaded';

  @IsString()
  src: string;

  @IsString()
  type: string;
}

export class GyroDataDto extends BaseEventDto {
  @IsString()
  declare eventName: 'gyroData';

  @IsNumber()
  nonZeroReadingCount: number;
}

export class LinearAccelerationDataDto extends BaseEventDto {
  @IsString()
  declare eventName: 'linearAccelerationData';

  @IsNumber()
  nonZeroReadingCount: number;
}

export class WindowEventsDto extends BaseEventDto {
  @IsString()
  declare eventName: 'windowEvents';

  @IsString()
  windowEventType: string;
}

export class UserAgentDto extends BaseEventDto {
  @IsString()
  declare eventName: 'userAgent';

  @IsString()
  userAgent: string;

  @IsString()
  platform: string;

  @IsString()
  deviceType: string;
}

export class TimeZoneDto extends BaseEventDto {
  @IsString()
  declare eventName: 'timeZone';

  @IsString()
  timeZone: string;

  @IsNumber()
  timeZoneOffset: number;
}

export class TouchEventsDto extends BaseEventDto {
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

export class TimeSpentReportDto extends BaseEventDto {
  @IsString()
  declare eventName: 'timeSpentReport';

  @IsNumber()
  timeSpentInSeconds: number;
}

export class TabEventsDto extends BaseEventDto {
  @IsString()
  declare eventName: 'tabEvents';

  @IsOptional()
  @IsDate()
  openTime?: Date;
}

export class SpecialKeyEventsDto extends BaseEventDto {
  @IsString()
  declare eventName: 'specialKeyEvents';

  @IsString()
  type: string;

  @IsString()
  keyName: string;

  @IsString()
  keyCode: string;
}

export class PrivateBrowsingInfoDto extends BaseEventDto {
  @IsString()
  declare eventName: 'privateBrowsingInfo';

  @IsBoolean()
  private: boolean;

  @IsString()
  browser: string;
}

export class PrintDialogEventsDto extends BaseEventDto {
  @IsString()
  declare eventName: 'printDialogEvents';

  @IsDate()
  opened: Date;

  @IsDate()
  closed: Date;
}

export class BrowserPluginsDto extends BaseEventDto {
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

export class PinchZoomEventsDto extends BaseEventDto {
  @IsString()
  declare eventName: 'pinchZoomEvents';

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => PinchZoomEvent)
  pinchZoomEvent: PinchZoomEvent[];
}

export class permissionsEnabledDto extends BaseEventDto {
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

export class otpAttemptDto extends BaseEventDto {
  @IsString()
  declare eventName: 'otpAttempt';

  @IsString()
  submitId: string;

  @IsNumber()
  otpAttempts: number;
}

export class MediaDeviceDto {
  @IsString()
  deviceId: string;

  @IsString()
  kind: string;

  @IsString()
  label: string;
}

export class MediaDevicesDto extends BaseEventDto {
  @IsString()
  declare eventName: 'mediaDevices';

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => MediaDeviceDto)
  mediaDevices: MediaDeviceDto[];
}

export class OperatingSystemDto extends BaseEventDto {
  @IsString()
  declare eventName: 'operatingSystem';

  @IsString()
  osType: string;

  @IsString()
  osVersion: string;
}

export class ScreenOrientationDto extends BaseEventDto {
  @IsString()
  declare eventName: 'screenOrientation';

  @IsString()
  orientation: string;
}

export class NumberOfCoresDto extends BaseEventDto {
  @IsString()
  declare eventName: 'numberOfCores';

  @IsNumberString()
  numberOfCores: number;
}

export class NetInfoEventsDto extends BaseEventDto {
  @IsString()
  declare eventName: 'netInfoEvents';

  @IsString()
  connectionType: string;

  @IsNumber()
  downlinkSpeed: number;

  @IsNumber()
  rtt: number;
}

export class LongPressEventsDto extends BaseEventDto {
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

export class LocationDataDto extends BaseEventDto {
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

export class SessionStorageEventsDto extends BaseEventDto {
  @IsString()
  declare eventName: 'sessionStorageEvents';

  @IsString()
  storageKey: string;
}

export class LocalStorageEventsDto extends BaseEventDto {
  @IsString()
  declare eventName: 'localStorageEvents';

  @IsString()
  storageKey: string;
}

export class BrowserLanguagesDto extends BaseEventDto {
  @IsString()
  declare eventName: 'browserLanguages';

  @IsArray()
  @IsString({ each: true })
  languages: string[];
}

export class IpDataDto extends BaseEventDto {
  @IsString()
  declare eventName: 'ipData';

  @IsString()
  globalIP: string;
}

export class GraphicCardDataDto extends BaseEventDto {
  @IsString()
  declare eventName: 'graphicCardData';

  @IsString()
  graphicCardRenderer: string;

  @IsString()
  webGLVendorAndRenderer: string;
}

export class FormTimeDto extends BaseEventDto {
  @IsString()
  declare eventName: 'formTime';

  @IsNumber()
  timeTaken: number;

  @IsString()
  formId: string;
}

export class DisplaySettingsDto extends BaseEventDto {
  @IsString()
  declare eventName: 'displaySettings';

  @IsString()
  displaySettingsResolution: string;

  @IsNumber()
  displaySettingsMaxTouchPoints: number;

  @IsString()
  displaySettingsColorDepth: string;
}

export class DeviceMemoryEventsDto extends BaseEventDto {
  @IsString()
  declare eventName: 'deviceMemoryEvents';

  @IsNumber()
  deviceMemory: number;
}

export class CookiesEnabledDto extends BaseEventDto {
  @IsString()
  declare eventName: 'cookiesEnabled';

  @IsString()
  cookies: string;
}

export class CanvasSupportedDto extends BaseEventDto {
  @IsString()
  declare eventName: 'canvasSupported';

  @IsBoolean()
  canvasSupported: boolean;
}

export class MouseEventsDto extends BaseEventDto {
  @IsString()
  declare eventName: 'mouseEvents';

  @IsString()
  elementId: string;

  @IsString()
  tagName: string;
}

export class KeyEventsDto extends BaseEventDto {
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

export class DoNotTrackDto extends BaseEventDto {
  @IsString()
  declare eventName: 'doNotTrack';

  @IsBoolean()
  doNotTrack: boolean;
}

export class ClipboardEventsDto extends BaseEventDto {
  @IsString()
  declare eventName: 'clipboardEvent';

  @IsString()
  value: string;
}

export class HtmlElementDto {
  @IsString()
  tagName: string;

  @IsString()
  id: string;

  @IsString()
  className: string;

  @IsString()
  src: string;
}

export class HtmlElementsDto extends BaseEventDto {
  @IsString()
  declare eventName: 'htmlElements';

  @IsString()
  tagName: string;

  @IsString()
  targetId: string;

  htmlElements: HtmlElementDto[];
}

export class AudioDeviceDto {
  @IsString()
  deviceId: string;

  @IsString()
  label: string;

  @IsString()
  groupId: string;
}

export class AudioDevicesDto extends BaseEventDto {
  @IsString()
  declare eventName: 'audioDevices';

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => AudioDeviceDto)
  audioDevices: AudioDeviceDto[];
}

export class FontDto {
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

export class FontsDto extends BaseEventDto {
  @IsString()
  declare eventName: 'fonts';

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => FontDto)
  fonts: FontDto[];
}
