import { DataPointsDto } from './datapoints.dto';
import {
  AudioDeviceDto,
  FontDto,
  HtmlElementDto,
  MediaDeviceDto,
  PinchZoomEvent,
} from './event.dto';

import { IsOptional, IsString, ValidateNested } from 'class-validator';

export class CreateEventDto {
  @IsString()
  visitorId: string;

  @IsString()
  sessionId: string;

  @IsString()
  uniqueId: string;

  // Web fields
  @IsOptional()
  webMain?: DataPointsDto;

  @IsOptional()
  mediaDevices?: MediaDeviceDto[];

  @IsOptional()
  fonts?: FontDto[];

  @IsOptional()
  audioDevices?: AudioDeviceDto[];

  @IsOptional()
  pinchZoomEvents?: PinchZoomEvent[];

  @IsOptional()
  htmlElements?: HtmlElementDto[];
}
