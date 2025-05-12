import { EventService } from 'src/event/service/event.service';
import { DataCollectorInterface } from './datacollector.interface';
import { OnboardingUserDto } from '../dto/onboardinguser.dto';
import { forwardRef, Inject, Injectable } from '@nestjs/common';
import { AggregateDto } from '../dto/aggregate.dto';
import { EventEntity } from 'src/event/domain/events.entity';
import { BargadSdkDto } from '../dto/bargadSDK.dto';

@Injectable()
//EventData=>EventDataCollector // done
export class EventData implements DataCollectorInterface {
  constructor(
    @Inject(forwardRef(() => EventService))
    private readonly eventService: EventService,
  ) {}
  async getdata(aggregateData: AggregateDto): Promise<void> {
    //Change this to return DTO // done - its a void function
    let data = aggregateData.onboardingUser.uniqueId;
    let eventData = await this.eventService.getAllEventsByUniqueId(data);
    let formattedData = this.dataFormatter(eventData!);
    this.mapBargadSDKData(formattedData, aggregateData);
  }

  private mapBargadSDKData(data: any, aggregateData: AggregateDto): void {
    let privatebrowserinfo: boolean[] = [];
    let rttvalue: number[] = [];
    let osversion: number[] = [];
    let ostype: string[] = [];
    let fontsdata: {}[] = [];
    let audioData: {}[] = [];
    let htmlEle: {}[] = [];
    let pinchZoom: {}[] = [];
    let mediaDevice: {}[] = [];

    const privateBrowsingInfo = data.privateBrowsingInfo || [];
    console.log('privateBrowsingInfo', privateBrowsingInfo);
    for (let i = 0; i < privateBrowsingInfo.length; i++) {
      privatebrowserinfo.push(privateBrowsingInfo[i].private);
    }

    const netInfoEvents = data.netInfoEvents || [];
    for (let i = 0; i < netInfoEvents.length; i++) {
      rttvalue.push(netInfoEvents[i].rtt);
    }

    const operatingSystem = data.operatingSystem || [];
    for (let i = 0; i < operatingSystem.length; i++) {
      osversion.push(operatingSystem[i].osVersion);
      ostype.push(operatingSystem[i].type);
    }

    let font = data.fonts || [];
    for (let i = 0; i < font.length; i++) {
      fontsdata.push(...font[i].fonts);
    }

    let audio = data.audioDevices || [];
    for (let i = 0; i < audio.length; i++) {
      audioData.push(...audio[i].audioDevices);
    }

    let html = data.htmlElements || [];
    for (let i = 0; i < html.length; i++) {
      htmlEle.push(html[i].htmlElements);
    }

    let zoomData = data.pinchZoomEvents || [];
    for (let i = 0; i < zoomData.length; i++) {
      pinchZoom.push(zoomData[i].pinchZoomEvents);
    }

    let mediaDevices = data.mediaDevices || [];
    for (let i = 0; i < mediaDevices.length; i++) {
      mediaDevice.push(...mediaDevices[i].mediaDevices);
    }
    let bargadSDKData: BargadSdkDto = {
      private: privatebrowserinfo,
      pinchZoomData: pinchZoom,
      screenResolution: data.displaySettings[0].displaySettingsResolution,
      total_no_pinch_zoom_event: zoomData.length,
      rtt: rttvalue,
      osVersion: osversion,
      osType: ostype,
      fonts: fontsdata,
      audioDevices: audioData,
      htmlElemnts: htmlEle,
      mediaDevices: mediaDevice,
      doNotTrack: data.doNotTrack[0].doNotTrack,
    };

    aggregateData.bargadData = bargadSDKData;
  }

  private dataFormatter(data: {}[]): { [key: string]: any[] } {
    const formattedData: { [key: string]: any[] } = {};

    data.forEach((item: any) => {
      if (!formattedData[item.name]) {
        formattedData[item.name] = [];
      }
      formattedData[item.name].push(item.datapoints);
    });
    return formattedData;
  }
}
