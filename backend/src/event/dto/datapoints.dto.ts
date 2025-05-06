import {
  AudioDeviceDTO,
  AudioDevicesDTO,
  BotRiskAnalysisDTO,
  BrowserLanguagesDTO,
  BrowserPluginsDTO,
  CanvasSupportedDTO,
  ClipboardEventsDTO,
  CookiesEnabledDTO,
  DeviceMemoryEventsDTO,
  DisplaySettingsDTO,
  DoNotTrackDTO,
  FontDTO,
  FontsDTO,
  FormTimeDTO,
  GraphicCardDataDTO,
  GyroDataDTO,
  HtmlElementsDTO,
  IpDataDTO,
  KeyEventsDTO,
  LinearAccelerationDataDTO,
  LocalStorageEventsDTO,
  LocationDataDTO,
  LongPressEventsDTO,
  MediaDeviceDTO,
  MediaDevicesDTO,
  MouseEventsDTO,
  NetInfoEventsDTO,
  NumberOfCoresDTO,
  OperatingSystemDTO,
  otpAttemptDTO,
  permissionsEnabledDTO,
  PinchZoomEventsDTO,
  PrintDialogEventsDTO,
  PrivateBrowsingInfoDTO,
  ScreenOrientationDTO,
  ScriptLoadedDTO,
  SessionStorageEventsDTO,
  SpecialKeyEventsDTO,
  TabEventsDTO,
  TimeSpentReportDTO,
  TimeZoneDTO,
  TouchEventsDTO,
  UserAgentDTO,
  WindowEventsDTO,
} from './event.dto';

export type dataPointsDTO =
  | BotRiskAnalysisDTO
  | ScriptLoadedDTO
  | GyroDataDTO
  | LinearAccelerationDataDTO
  | WindowEventsDTO
  | UserAgentDTO
  | TimeZoneDTO
  | TouchEventsDTO
  | TimeSpentReportDTO
  | TabEventsDTO
  | SpecialKeyEventsDTO
  | PrivateBrowsingInfoDTO
  | PrintDialogEventsDTO
  | BrowserPluginsDTO
  | PinchZoomEventsDTO
  | permissionsEnabledDTO
  | otpAttemptDTO
  | MediaDevicesDTO
  | OperatingSystemDTO
  | ScreenOrientationDTO
  | NumberOfCoresDTO
  | NetInfoEventsDTO
  | LongPressEventsDTO
  | LocationDataDTO
  | SessionStorageEventsDTO
  | LocalStorageEventsDTO
  | BrowserLanguagesDTO
  | IpDataDTO
  | GraphicCardDataDTO
  | FormTimeDTO
  | FontsDTO
  | DisplaySettingsDTO
  | DeviceMemoryEventsDTO
  | CookiesEnabledDTO
  | CanvasSupportedDTO
  | MouseEventsDTO
  | KeyEventsDTO
  | DoNotTrackDTO
  | ClipboardEventsDTO
  | HtmlElementsDTO
  | AudioDevicesDTO;
