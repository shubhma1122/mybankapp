import { dataMapperInterface } from '../domain/datamapper.interface';
import { DeviceIntelligenceDTO } from '../dto/deviceintelligence.dto';

export class deviceIntelligence implements dataMapperInterface {
  constructor() {}
  categoryName = 'deviceIntell';

  mapData(data: Map<string, any[]>): DeviceIntelligenceDTO {
    let privatebrowserinfo: boolean[] = [];
    let rttvalue: number[] = [];
    let osversion: number[] = [];
    let ostype: string[] = [];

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

    const doNotTrack = data.get('doNotTrack') || [];
    for (let i = 0; i < operatingSystem.length; i++) {
      osversion.push(operatingSystem[i].osVersion);
      ostype.push(operatingSystem[i].type);
    }

    return {
      private_session_enabled: privatebrowserinfo,
      rtt: rttvalue,
      os_version: osversion,
      os_type: ostype,
      font_unicode_range_invalid: true,
      font_weight_low: true,
      font_weight_high: true,
      font_weight_invalid: true,
      font_stretch_invalid: true,
      font_style_invalid: true,
      font_name_invalid: true,
      audio_device_label_invalid: true,
      audio_device_id_invalid: true,
      audio_device_count_high: true,
      html_element_src_invalid: true,
      html_classname_id_invalid: true,
      media_device_kind_invalid: true,
      media_device_uuid_invalid: true,
      media_device_label_invalid: true,
      do_not_track_enabled: true,
      do_not_track_unknown: true,
    };
  }
}
