import {
  WebMainDTO,
  AndroidMainDTO,
  MediaDeviceDTO,
  FontDTO,
  HTMLElementDTO,
  AudioDeviceDTO,
  PinchZoomEventDTO,
  WifiInterfaceDTO,
} from './events.dto';

export interface CreateEventDto {
  visitorId: string;
  sessionId: string;
  uniqueId: string;

  // Web fields
  webMain?: WebMainDTO;
  audioDevices?: AudioDeviceDTO[];
  htmlElements?: HTMLElementDTO[];
  mediaDevices?: MediaDeviceDTO[];
  fonts?: FontDTO[];
  pinchZoomEvents?: PinchZoomEventDTO[];

  // Android fields
  androidMain?: AndroidMainDTO;
  wifiInterfaces?: WifiInterfaceDTO[];
}
