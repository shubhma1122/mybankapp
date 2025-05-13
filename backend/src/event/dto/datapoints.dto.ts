import {
  AudioDevicesDto,
  BotRiskAnalysisDto,
  BrowserLanguagesDto,
  BrowserPluginsDto,
  CanvasSupportedDto,
  ClipboardEventsDto,
  CookiesEnabledDto,
  DeviceMemoryEventsDto,
  DisplaySettingsDto,
  DoNotTrackDto,
  FontsDto,
  FormTimeDto,
  GraphicCardDataDto,
  GyroDataDto,
  HtmlElementsDto,
  IpDataDto,
  KeyEventsDto,
  LinearAccelerationDataDto,
  LocalStorageEventsDto,
  LocationDataDto,
  LongPressEventsDto,
  MediaDevicesDto,
  MouseEventsDto,
  NetInfoEventsDto,
  NumberOfCoresDto,
  OperatingSystemDto,
  OtpAttemptDto,
  PermissionsEnabledDto,
  PinchZoomEventsDto,
  PrintDialogEventsDto,
  PrivateBrowsingInfoDto,
  ScreenOrientationDto,
  ScriptLoadedDto,
  SessionStorageEventsDto,
  SpecialKeyEventsDto,
  TabEventsDto,
  TimeSpentReportDto,
  TimeZoneDto,
  TouchEventsDto,
  UserAgentDto,
  WindowEventsDto,
} from './event.dto';

export type DataPointsDto =
  | BotRiskAnalysisDto
  | ScriptLoadedDto
  | GyroDataDto
  | LinearAccelerationDataDto
  | WindowEventsDto
  | UserAgentDto
  | TimeZoneDto
  | TouchEventsDto
  | TimeSpentReportDto
  | TabEventsDto
  | SpecialKeyEventsDto
  | PrivateBrowsingInfoDto
  | PrintDialogEventsDto
  | BrowserPluginsDto
  | PinchZoomEventsDto
  | PermissionsEnabledDto
  | OtpAttemptDto
  | MediaDevicesDto
  | OperatingSystemDto
  | ScreenOrientationDto
  | NumberOfCoresDto
  | NetInfoEventsDto
  | LongPressEventsDto
  | LocationDataDto
  | SessionStorageEventsDto
  | LocalStorageEventsDto
  | BrowserLanguagesDto
  | IpDataDto
  | GraphicCardDataDto
  | FormTimeDto
  | FontsDto
  | DisplaySettingsDto
  | DeviceMemoryEventsDto
  | CookiesEnabledDto
  | CanvasSupportedDto
  | MouseEventsDto
  | KeyEventsDto
  | DoNotTrackDto
  | ClipboardEventsDto
  | HtmlElementsDto
  | AudioDevicesDto;
