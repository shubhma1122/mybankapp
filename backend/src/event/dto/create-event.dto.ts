import { dataPointsDTO } from './datapoints.dto';
import {
  AudioDeviceDTO,
  FontDTO,
  HtmlElementDTO,
  MediaDeviceDTO,
  PinchZoomEvent,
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

  @IsOptional()
  pinchZoomEvents?: PinchZoomEvent[];

  @IsOptional()
  htmlElements?: HtmlElementDTO[];
}
