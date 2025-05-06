import { dataPointsDTO } from './datapoints.dto';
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

import { IsOptional, IsString, ValidateNested } from 'class-validator';

export class CreateEventDTO {
  @IsString()
  visitorId: string;

  @IsString()
  sessionId: string;

  @IsString()
  uniqueId: string;

  // Web fields
  @IsOptional()
  webMain?: dataPointsDTO;

  @IsOptional()
  mediaDevices?: MediaDeviceDTO[];

  @IsOptional()
  fonts?: FontDTO[];

  @IsOptional()
  audioDevices?: AudioDeviceDTO[];
}
