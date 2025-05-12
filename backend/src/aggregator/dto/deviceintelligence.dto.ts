export interface DeviceIntelligenceDto {
  private_session_enabled: boolean[]; // Yes = true
  rtt: number[];
  os_version: number[]; // Android <= 8.0
  os_type: string[]; // not Android or iOS
  font_unicode_range_invalid: boolean; // unicodeRange doesn't match regex
  font_weight_low: boolean; // weight < 100
  font_weight_high: boolean; // weight > 900
  font_weight_invalid: boolean; // empty, null, or non-standard
  font_stretch_invalid: boolean; // stretch not in allowed set
  font_style_invalid: boolean; // style not in ["normal", "italic", "oblique"]
  font_name_invalid: boolean; // name too long or contains special characters
  audio_device_label_invalid: boolean; // label too long/unreadable/generic
  audio_device_id_invalid: boolean; // invalid UUID, too short, or empty
  audio_device_count_high: boolean; // count > 5 for a uniqueId
  html_element_src_invalid: boolean; // invalid src for img/iframe/script/link
  html_classname_id_invalid: boolean; // className/id too long or special chars
  media_device_kind_invalid: boolean; // not in ["audioinput", "audiooutput", "videoinput"]
  media_device_uuid_invalid: boolean; // suspicious/invalid UUID
  media_device_label_invalid: boolean; // too long, invalid, or repeated
  do_not_track_enabled: boolean; // doNotTrack = 1 for Chrome/Edge/Firefox
  do_not_track_unknown: boolean; // doNotTrack = unknown
}
