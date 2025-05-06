import { dataMapperInterface } from '../domain/datamapper.interface';
import { DeviceIntelligenceDTO } from '../dto/deviceintelligence.dto';

export class deviceIntelligence implements dataMapperInterface {
  constructor() {}
  dataMapper = 'deviceIntell';

  mapData(data: any): DeviceIntelligenceDTO {
    return {
      private_session_enabled: true,
      rtt: 10,
      os_version: true,
      os_type: true,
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
