import { Injectable } from '@nestjs/common';
import { dataMapperInterface } from '../datamapper/datamapper.interface';
import { bargadSdkDTO } from '../dto/bargadSDK.dto';

@Injectable()
export class BargadSDK implements dataMapperInterface {
  constructor() {}
  categoryName = 'bargadSDK';
  mapData(data: any): bargadSdkDTO {
    let privatebrowserinfo: boolean[] = [];
    let rttvalue: number[] = [];
    let osversion: number[] = [];
    let ostype: string[] = [];
    let fontsdata: {}[] = [];
    let audioData: {}[] = [];
    let htmlEle: {}[] = [];
    let pinchZoom: {}[] = [];
    let mediaDevice: {}[] = [];

    const privateBrowsingInfo = data.get('privateBrowsingInfo') || [];
    for (let i = 0; i < privateBrowsingInfo.length; i++) {
      privatebrowserinfo.push(privateBrowsingInfo[i].private);
    }

    const netInfoEvents = data.get('netInfoEvents') || [];
    for (let i = 0; i < netInfoEvents.length; i++) {
      rttvalue.push(netInfoEvents[i].rtt);
    }

    const operatingSystem = data.get('operatingSystem') || [];
    for (let i = 0; i < operatingSystem.length; i++) {
      osversion.push(operatingSystem[i].osVersion);
      ostype.push(operatingSystem[i].type);
    }

    let font = data.get('fonts') || [];
    for (let i = 0; i < font.length; i++) {
      fontsdata.push(font[i].fonts);
    }

    let audio = data.get('audioDevices') || [];
    for (let i = 0; i < audio.length; i++) {
      audioData.push(audio[i].audioDevices);
    }

    let html = data.get('htmlElements') || [];
    for (let i = 0; i < html.length; i++) {
      htmlEle.push(html[i].htmlElements);
    }

    let zoomData = data.get('pinchZoomEvents') || [];
    for (let i = 0; i < zoomData.length; i++) {
      pinchZoom.push(zoomData[i].pinchZoom);
    }

    let mediaDevices = data.get('mediaDevices') || [];
    for (let i = 0; i < mediaDevices.length; i++) {
      mediaDevice.push(mediaDevices[i].mediaDevices);
    }
    return {
      private: privatebrowserinfo,
      pinchZoomData: pinchZoom,
      screenResolution:
        data.get('displaySettings')[0].displaySettingsResolution,
      total_no_pinch_zoom_event: zoomData.length,
      rtt: rttvalue,
      osVersion: osversion,
      osType: ostype,
      fonts: fontsdata,
      audioDevices: audioData,
      htmlElemnts: htmlEle,
      mediaDevices: mediaDevice,
      doNotTrack: data.get('doNotTrack')[0].doNotTrack,
    };
  }
}
