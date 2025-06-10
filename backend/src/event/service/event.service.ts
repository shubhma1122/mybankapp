import { Inject, Injectable } from '@nestjs/common';
import { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { DrizzleService } from '../../db/drizzle.service';
import * as schema from '../../db/schema';

import { BadRequestException, InternalServerErrorException } from '@nestjs/common';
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
} from '../dto/event.dto';
import { CreateEventDto } from '../dto/create-event.dto';
import { AggregatorService } from '../../aggregator/service/aggregator.service';
import { OnboardingUserDto } from '../../aggregator/dto/onboardinguser.dto';
import { CreateEventEntity, EventEntity } from '../domain/events.entity';
import { EventRepositoryInterface } from '../domain/events.repository.interface';
import { Logger } from 'nestjs-pino';

const eventTypeHandlers = {
  botRiskAnalysis: (data: any) => data as BotRiskAnalysisDto,
  scriptLoaded: (data: any) => data as ScriptLoadedDto,
  gyroData: (data: any) => data as GyroDataDto,
  linearAccelerationData: (data: any) => data as LinearAccelerationDataDto,
  windowEvents: (data: any) => data as WindowEventsDto,
  userAgent: (data: any) => data as UserAgentDto,
  timeZone: (data: any) => data as TimeZoneDto,
  touchEvents: (data: any) => data as TouchEventsDto,
  timeSpentReport: (data: any) => data as TimeSpentReportDto,
  tabEvents: (data: any) => data as TabEventsDto,
  specialKeyEvents: (data: any) => data as SpecialKeyEventsDto,
  privateBrowsingInfo: (data: any) => data as PrivateBrowsingInfoDto,
  printDialogEvents: (data: any) => data as PrintDialogEventsDto,
  browserPlugins: (data: any) => data as BrowserPluginsDto,
  pinchZoomEvents: (data: any) => data as PinchZoomEventsDto,
  permissionsEnabled: (data: any) => data as PermissionsEnabledDto,
  otpAttempt: (data: any) => data as OtpAttemptDto,
  mediaDevices: (data: any) => data as MediaDevicesDto,
  operatingSystem: (data: any) => data as OperatingSystemDto,
  screenOrientation: (data: any) => data as ScreenOrientationDto,
  numberOfCores: (data: any) => data as NumberOfCoresDto,
  netInfoEvents: (data: any) => data as NetInfoEventsDto,
  longPressEvents: (data: any) => data as LongPressEventsDto,
  locationData: (data: any) => data as LocationDataDto,
  sessionStorageEvents: (data: any) => data as SessionStorageEventsDto,
  localStorageEvents: (data: any) => data as LocalStorageEventsDto,
  browserLanguages: (data: any) => data as BrowserLanguagesDto,
  ipData: (data: any) => data as IpDataDto,
  graphicCardData: (data: any) => data as GraphicCardDataDto,
  formTime: (data: any) => data as FormTimeDto,
  fonts: (data: any) => data as FontsDto,
  displaySettings: (data: any) => data as DisplaySettingsDto,
  deviceMemoryEvents: (data: any) => data as DeviceMemoryEventsDto,
  cookiesEnabled: (data: any) => data as CookiesEnabledDto,
  canvasSupported: (data: any) => data as CanvasSupportedDto,
  mouseEvents: (data: any) => data as MouseEventsDto,
  keyEvents: (data: any) => data as KeyEventsDto,
  doNotTrack: (data: any) => data as DoNotTrackDto,
  clipboardEvent: (data: any) => data as ClipboardEventsDto,
  htmlElements: (data: any) => data as HtmlElementsDto,
  audioDevices: (data: any) => data as AudioDevicesDto,
};

@Injectable()
export class EventService {
  private readonly db: NodePgDatabase<typeof schema>;

  constructor(
    private readonly AggregatorService: AggregatorService,
    private readonly logger: Logger,
    @Inject('IEventsRepository')
    private readonly eventRepository: EventRepositoryInterface,
  ) {}

  mapToCorrectDTO(webMain: any) {
    const handler = eventTypeHandlers[webMain.eventName];
    if (handler) {
      return handler(webMain);
    } else {
      throw new Error(`Unknown eventName: ${webMain.eventName}`);
    }
  }

  async createEvent(createEventDto: CreateEventDto): Promise<boolean> {
    let event: boolean = false;
    // Validate required fields
    if (!createEventDto.uniqueId || !createEventDto.visitorId || !createEventDto.sessionId) {
      throw new BadRequestException('Missing required fields: uniqueId, visitorId, or sessionId');
    }

    this.logger.debug('Processing events for uniqueId', createEventDto.uniqueId);

    try {
      if (createEventDto.webMain) {
        // 1. First, process the webMain object
        const processedWebMain = this.mapToCorrectDTO(createEventDto.webMain);

        // 2. Fix timestamp if needed
        if (typeof processedWebMain.timestamp === 'number') {
          processedWebMain.timestamp = new Date(processedWebMain.timestamp);
        }

        // 3. Handle mediaDevices if present
        if (processedWebMain.eventName === 'mediaDevices' && createEventDto.mediaDevices) {
          processedWebMain.mediaDevices = createEventDto.mediaDevices;
        }

        if (processedWebMain.eventName === 'fonts' && createEventDto.fonts) {
          processedWebMain.fonts = createEventDto.fonts;
        }

        if (processedWebMain.eventName === 'pinchZoomEvents' && createEventDto.pinchZoomEvents) {
          processedWebMain.pinchZoomEvents = createEventDto.pinchZoomEvents;
        }

        if (processedWebMain.eventName === 'htmlElements' && createEventDto.htmlElements) {
          processedWebMain.htmlElements = createEventDto.htmlElements;
        }

        if (processedWebMain.eventName === 'audioDevices' && createEventDto.audioDevices) {
          processedWebMain.audioDevices = createEventDto.audioDevices;
        }

        // 4. Destructure the webMain object safely
        const { eventName, timestamp, ...webMainWithoutInfo } = processedWebMain;

        const data: CreateEventEntity = {
          uniqueId: createEventDto.uniqueId,
          visitorId: createEventDto.visitorId,
          sessionId: createEventDto.sessionId,
          name: eventName,
          datapoints: webMainWithoutInfo,
          timestamp: timestamp,
        };

        event = await this.eventRepository.postEventData(data);
        //send ip from formtime event
        //SDK-Comment ::--
        if (eventName == 'formTime') {
          this.logger.log('FormTime event triggred, Starting aggregation');
          let data: OnboardingUserDto = {
            visitorId: createEventDto.visitorId,
            sessionId: createEventDto.sessionId,
            uniqueId: createEventDto.uniqueId,
            email: webMainWithoutInfo.email,
            ip: webMainWithoutInfo.ip,
          };
          try {
            await this.AggregatorService.aggregate(data);
          } catch (error) {
            this.logger.error('Error while aggregating', error);
            throw new Error('Error while aggregation', error);
          }
        }
      }
      return event;
    } catch (error) {
      this.logger.error('Error processing event:', error);
      throw new InternalServerErrorException('Error in processing the request');
    }
  }

  async getAllEvents(onboardingUser: OnboardingUserDto): Promise<EventEntity[] | null> {
    try {
      this.logger.log('Getting Events Data');
      const events = await this.eventRepository.getEventData(onboardingUser);
      return events;
    } catch (error) {
      this.logger.error('Error fetching events:', error);
      return null;
    }
  }
}
