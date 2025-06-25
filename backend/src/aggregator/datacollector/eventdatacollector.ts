import { EventService } from 'src/event/service/event.service';
import { DataCollectorInterface } from '../domain/datacollector.interface';
import { forwardRef, Inject, Injectable } from '@nestjs/common';
import { AggregateDto } from '../dto/aggregate.dto';
import { EventEntity } from 'src/event/domain/events.entity';

import {
  BrowserLanguagesDto,
  ClipboardEventsDto,
  DeviceMemoryEventsDto,
  DisplaySettingsDto,
  FontsDto,
  FormTimeDto,
  IpDataDto,
  OperatingSystemDto,
  SpecialKeyEventsDto,
  TimeSpentReportDto,
} from 'src/event/dto/event.dto';
import { Logger } from 'nestjs-pino';

@Injectable()
export class EventDataCollector implements DataCollectorInterface {
  constructor(
    @Inject(forwardRef(() => EventService))
    private readonly eventService: EventService,
    private readonly logger: Logger,
  ) {}
  async getdata(aggregateData: AggregateDto): Promise<void> {
    //Change this to return DTO // done - its a void function
    try {
      this.logger.log('Inside EventDataCollecter');
      let onboardingUser = aggregateData.OnboardingUser;
      let eventData = await this.eventService.getAllEvents(onboardingUser);
      this.logger.log('Event Data Collected successfully');

      if (!aggregateData.BargadData) {
        aggregateData.BargadData = {
          mobileNumber: '',
          timeToFillForm: 0,
          singleOtpAttempt: 0,
          multipleOtpAttempts: 0,
          timeSpentPerPage: 0,
          mockSetting: '',
          routedDevice: '',
          remoteAccessDetected: '',
          accelerometerEvents: '',
          installedApplications: '',
          batteryStatus: '',
          callStatus: '',
          clipboardCopyEvents: 0,
          clipboardPasteEvents: 0,
          clipboardCutEvents: 0,
          keyEvents: [],
          backspaceCount: 0,
          deleteKeyCount: 0,
          remoteAccessTrojanDetected: '',
          numericKeyTypeInfo: '',
          ambientLightLevel: '',
          deviceLocation: {
            latitude: 0,
            longitude: 0,
            accuracy: 0,
            speed: 0,
          },
          longPressEvents: [],
          swipeEvents: '',
          gyroscopeData: '',
          orientation3D: '',
          screenResolutionInches: '',
          pinchEventsCount: 0,
          proximitySensorData: '',
          screenOrientation: '',
          significantMotionEvents: '',
          tapEvents: '',
          wifiConnection: '',
          screenElements: [],
          androidId: '',
          imeiNumber: '',
          appName: '',
          appVersion: '',
          bluetoothDevices: [],
          coreCount: 0,
          deviceFingerprint: '',
          deviceHardware: '',
          deviceHardwareValue: '',
          deviceManufacturer: '',
          deviceManufacturerName: '',
          deviceModel: '',
          deviceProduct: '',
          timeZoneOffset: '',
          isEmulator: '',
          botDetected: '',
          displaySettings: {
            displaySettingsResolution: '',
            displaySettingsColorDepth: '',
            displaySettingsMaxTouchPoints: 0,
          },
          availableKeyboards: '',
          availableLanguages: [],
          localIpAddress: '',
          globalIpAddress: '',
          macAddress: '',
          mainLanguage: '',
          deviceMemoryRam: 0,
          networkInterfaces: '',
          osVersion: '',
          sensorList: [],
          simData: '',
          wifiHistory: '',
          tlsDetails: '',
          audioSettings: '',
          fontsInfo: [],
          domSettings: '',
        };
      }

      let clipboardCopyEventCount = 0;
      let clipboardPasteEventCount = 0;
      let clipboardCutEventCount = 0;
      let backspaceCount = 0;
      let deleteKeyCount = 0;

      this.logger.log('EventData mapping started');
      eventData?.forEach((event: EventEntity) => {
        if (event.name === 'formTime') {
          const datapoints = event.datapoints as FormTimeDto;
          if (datapoints.timeTaken) {
            aggregateData.BargadData.timeToFillForm = datapoints.timeTaken;
          }
        }

        if (event.name === 'timeSpentReport') {
          const datapoints = event.datapoints as TimeSpentReportDto;
          if (datapoints.timeSpentInSeconds) {
            aggregateData.BargadData.timeSpentPerPage = datapoints.timeSpentInSeconds;
          }
        }

        if (event.name === 'clipboardEvent') {
          const datapoints = event.datapoints as ClipboardEventsDto;
          const clipboardEvent = datapoints.event;

          if (clipboardEvent === 'Copy') {
            clipboardCopyEventCount++;
          } else if (clipboardEvent === 'Paste') {
            clipboardPasteEventCount++;
          } else if (clipboardEvent === 'Cut') {
            clipboardCutEventCount++;
          }
        }

        if (event.name === 'specialKeyEvents') {
          const datapoints = event.datapoints as SpecialKeyEventsDto;
          const keyEvent = datapoints.event;
          const keyCode = datapoints.keyCode;
          if (keyEvent === 'SpecialKeyEvent') {
            if (keyCode === 'Backspace') {
              backspaceCount++;
            } else if (keyCode === 'Delete') {
              deleteKeyCount++;
            }
          }
        }

        if (event.name === 'displaySettings') {
          const datapoints = event.datapoints as DisplaySettingsDto;

          aggregateData.BargadData.displaySettings.displaySettingsResolution =
            datapoints.displaySettingsResolution;

          aggregateData.BargadData.displaySettings.displaySettingsColorDepth =
            datapoints.displaySettingsColorDepth;

          aggregateData.BargadData.displaySettings.displaySettingsMaxTouchPoints =
            datapoints.displaySettingsMaxTouchPoints;
        }

        if (event.name === 'browserLanguages') {
          const datapoints = event.datapoints as BrowserLanguagesDto;

          aggregateData.BargadData.availableLanguages = datapoints.languages;
        }

        if (event.name === 'ipData') {
          const datapoints = event.datapoints as IpDataDto;

          aggregateData.BargadData.globalIpAddress = datapoints.globalIP;
        }

        if (event.name === 'deviceMemoryEvents') {
          const datapoints = event.datapoints as DeviceMemoryEventsDto;

          aggregateData.BargadData.deviceMemoryRam = datapoints.deviceMemory;
        }

        if (event.name === 'operatingSystem') {
          const datapoints = event.datapoints as OperatingSystemDto;

          aggregateData.BargadData.osVersion = datapoints.osVersion;
        }

        if (event.name === 'fonts') {
          const datapoints = event.datapoints as FontsDto;

          aggregateData.BargadData.fontsInfo = datapoints.fonts;
        }
      });

      aggregateData.BargadData.clipboardCopyEvents = clipboardCopyEventCount;
      aggregateData.BargadData.clipboardPasteEvents = clipboardPasteEventCount;
      aggregateData.BargadData.clipboardCutEvents = clipboardCutEventCount;

      aggregateData.BargadData.backspaceCount = backspaceCount;
      aggregateData.BargadData.deleteKeyCount = deleteKeyCount;
      this.logger.log('EventData mapping completed');
    } catch (error) {
      this.logger.error('Error while collecting eventData or mapping', error);
      throw new Error('Error while collecting eventData', error);
    }
  }
}
