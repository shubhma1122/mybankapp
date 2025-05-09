import { Inject, Injectable } from '@nestjs/common';
import { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { DrizzleService } from '../../db/drizzle.service';
import * as schema from '../../db/schema';

import {
  BadRequestException,
  InternalServerErrorException,
} from '@nestjs/common';
import {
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
} from '../dto/event.dto';
import { CreateEventDTO } from '../dto/create-event.dto';
import { AggregatorService } from '../../aggregator/service/aggregator.service';
import { onboardingUserDTO } from '../../aggregator/dto/onboardinguser.dto';
import { CreateEventEntity, EventEntity } from '../domain/events.entity';
import { EventRepositoryInterface } from '../domain/events.repository.interface';

const eventTypeHandlers = {
  botRiskAnalysis: (data: any) => data as BotRiskAnalysisDTO,
  scriptLoaded: (data: any) => data as ScriptLoadedDTO,
  gyroData: (data: any) => data as GyroDataDTO,
  linearAccelerationData: (data: any) => data as LinearAccelerationDataDTO,
  windowEvents: (data: any) => data as WindowEventsDTO,
  userAgent: (data: any) => data as UserAgentDTO,
  timeZone: (data: any) => data as TimeZoneDTO,
  touchEvents: (data: any) => data as TouchEventsDTO,
  timeSpentReport: (data: any) => data as TimeSpentReportDTO,
  tabEvents: (data: any) => data as TabEventsDTO,
  specialKeyEvents: (data: any) => data as SpecialKeyEventsDTO,
  privateBrowsingInfo: (data: any) => data as PrivateBrowsingInfoDTO,
  printDialogEvents: (data: any) => data as PrintDialogEventsDTO,
  browserPlugins: (data: any) => data as BrowserPluginsDTO,
  pinchZoomEvents: (data: any) => data as PinchZoomEventsDTO,
  permissionsEnabled: (data: any) => data as permissionsEnabledDTO,
  otpAttempt: (data: any) => data as otpAttemptDTO,
  mediaDevices: (data: any) => data as MediaDevicesDTO,
  operatingSystem: (data: any) => data as OperatingSystemDTO,
  screenOrientation: (data: any) => data as ScreenOrientationDTO,
  numberOfCores: (data: any) => data as NumberOfCoresDTO,
  netInfoEvents: (data: any) => data as NetInfoEventsDTO,
  longPressEvents: (data: any) => data as LongPressEventsDTO,
  locationData: (data: any) => data as LocationDataDTO,
  sessionStorageEvents: (data: any) => data as SessionStorageEventsDTO,
  localStorageEvents: (data: any) => data as LocalStorageEventsDTO,
  browserLanguages: (data: any) => data as BrowserLanguagesDTO,
  ipData: (data: any) => data as IpDataDTO,
  graphicCardData: (data: any) => data as GraphicCardDataDTO,
  formTime: (data: any) => data as FormTimeDTO,
  fonts: (data: any) => data as FontsDTO,
  displaySettings: (data: any) => data as DisplaySettingsDTO,
  deviceMemoryEvents: (data: any) => data as DeviceMemoryEventsDTO,
  cookiesEnabled: (data: any) => data as CookiesEnabledDTO,
  canvasSupported: (data: any) => data as CanvasSupportedDTO,
  mouseEvents: (data: any) => data as MouseEventsDTO,
  keyEvents: (data: any) => data as KeyEventsDTO,
  doNotTrack: (data: any) => data as DoNotTrackDTO,
  clipboardEvent: (data: any) => data as ClipboardEventsDTO,
  htmlElements: (data: any) => data as HtmlElementsDTO,
  audioDevices: (data: any) => data as AudioDevicesDTO,
};

@Injectable()
export class EventService {
  private readonly db: NodePgDatabase<typeof schema>;

  constructor(
    private readonly AggregatorService: AggregatorService,
    private readonly drizzleService: DrizzleService,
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

  async createEvent(createEventDto: CreateEventDTO): Promise<boolean> {
    let event: boolean = false;
    // Validate required fields
    if (
      !createEventDto.uniqueId ||
      !createEventDto.visitorId ||
      !createEventDto.sessionId
    ) {
      throw new BadRequestException(
        'Missing required fields: uniqueId, visitorId, or sessionId',
      );
    }

    try {
      if (createEventDto.webMain) {
        // 1. First, process the webMain object
        const processedWebMain = this.mapToCorrectDTO(createEventDto.webMain);

        // 2. Fix timestamp if needed
        if (typeof processedWebMain.timestamp === 'number') {
          processedWebMain.timestamp = new Date(processedWebMain.timestamp);
        }

        // 3. Handle mediaDevices if present
        if (
          processedWebMain.eventName === 'mediaDevices' &&
          createEventDto.mediaDevices
        ) {
          processedWebMain.mediaDevices = createEventDto.mediaDevices;
        }

        if (processedWebMain.eventName === 'fonts' && createEventDto.fonts) {
          processedWebMain.fonts = createEventDto.fonts;
        }

        if (
          processedWebMain.eventName === 'pinchZoomEvents' &&
          createEventDto.pinchZoomEvents
        ) {
          processedWebMain.pinchZoomEvents = createEventDto.pinchZoomEvents;
        }

        if (
          processedWebMain.eventName === 'htmlElements' &&
          createEventDto.htmlElements
        ) {
          processedWebMain.htmlElements = createEventDto.htmlElements;
        }

        if (
          processedWebMain.eventName === 'audioDevices' &&
          createEventDto.audioDevices
        ) {
          processedWebMain.audioDevices = createEventDto.audioDevices;
        }

        // 4. Destructure the webMain object safely
        const { eventName, timestamp, ...webMainWithoutInfo } =
          processedWebMain;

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
          let data: onboardingUserDTO = {
            visitorId: createEventDto.visitorId,
            sessionId: createEventDto.sessionId,
            uniqueId: createEventDto.uniqueId,
            email: webMainWithoutInfo.email,
            ip: '',
          };
          try {
            this.AggregatorService.aggregate(data);
          } catch (error) {
            console.error('Error fetching event data:', error);
            throw error;
          }
        }
      }
      return event;
    } catch (error) {
      console.error('Error processing event:', error);
      throw new InternalServerErrorException('Error in processing the request');
    }
  }

  async getAllEventsByUniqueId(
    data: onboardingUserDTO,
  ): Promise<EventEntity[] | null> {
    return await this.eventRepository.getEventDataByUniqueId(data);
  }
}
