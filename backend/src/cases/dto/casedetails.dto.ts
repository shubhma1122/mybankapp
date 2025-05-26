import { AggregateEntity } from 'src/aggregator/domain/aggregate.entity';
import { CaseDto } from './case.dto';

export interface CaseDetailsDto {
  caseData: CaseDto;
  caseRules: CaseRules[];
  aggregatedData: any;
}

interface CaseRules {
  category?: string | null;
  isCustom?: boolean | null;
  name?: string | null;
  score?: number | null;
  isBlocker?: boolean | null;
  description?: string | null;
}

export interface AggDataDto {
  uniqueId: string | null;
  timestamp: Date | null;
  visitorId: string | null;
  sessionId: string | null;
  identities?: {
    ip?: {
      asn?: number | null;
      isp?: string | null;
      tor?: boolean | null;
      vpn?: boolean | null;
      city?: string | null;
      proxy?: boolean | null;
      region?: string | null;
      country?: string | null;
      hostname?: string | null;
      latitude?: number | null;
      longitude?: number | null;
      time_zone?: string | null;
      fraud_score?: number | null;
      bot_activity?: boolean | null;
      organization?: string | null;
      recent_fraud?: boolean | null;
      frequent_fraud?: boolean | null;
      connection_type?: string | null;
      trusted_network?: boolean | null;
      high_risk_attacks?: boolean | null;
      shared_connection?: boolean | null;
      dynamic_connection?: boolean | null;
    };
    email?: {
      email?: string | null;
      common?: boolean | null;
      generic?: boolean | null;
      suspect?: boolean | null;
      risky_tld?: boolean | null;
      disposable?: boolean | null;
      domain_age?: {
        iso?: string | null;
        human?: string | null;
        timestamp?: number | null;
      };
      first_name?: string | null;
      mx_records?: string[] | null;
      smtp_score?: number | null;
      spf_record?: boolean | null;
      fraud_score?: number | null;
      dmarc_record?: boolean | null;
      domain_trust?: string | null;
      recent_abuse?: boolean | null;
      overall_score?: number | null;
      phone_numbers?: string | null;
      user_activity?: boolean | null;
      first_seen_iso?: string | null;
      domain_velocity?: string | null;
      first_seen_date?: string | null;
      spam_trap_score?: string | null;
      addresses_amount?: number | null;
      first_seen_human?: string | null;
      suggested_domain?: string | null;
      frequent_complainer?: boolean | null;
    };
    phone?: {
      name?: string | null;
      voip?: boolean | null;
      risky?: boolean | null;
      valid?: boolean | null;
      prepaid?: boolean | null;
      spammer?: boolean | null;
      line_type?: string | null;
      fraud_score?: number | null;
      recent_abuse?: boolean | null;
      associated_emails?: string[] | null;
      true_caller_country_code?: string | null;
    };
  };
  darknet?: {
    data_leaks_count?: number | null;
    data_leaks_last_seen?: string | null;
    data_leaks_email_list?: string[] | null;
    data_leaks_first_seen?: string | null;
    data_leaks_phone_list?: string[] | null;
  };
  bargadData?: {
    appName?: string | null;
    simData?: string | null;
    androidId?: string | null;
    coreCount?: number | null;
    fontsInfo?:
      | {
          name?: string | null;
          style?: string | null;
          weight?: string | null;
          stretch?: string | null;
          unicodeRange?: string | null;
        }[]
      | null;
    keyEvents?: any[] | null;
    osVersion?: string | null;
    tapEvents?: string | null;
    appVersion?: string | null;
    callStatus?: string | null;
    imeiNumber?: string | null;
    isEmulator?: string | null;
    macAddress?: string | null;
    sensorList?: any[] | null;
    tlsDetails?: string | null;
    botDetected?: string | null;
    deviceModel?: string | null;
    domSettings?: string | null;
    mockSetting?: string | null;
    swipeEvents?: string | null;
    wifiHistory?: string | null;
    mainLanguage?: string | null;
    mobileNumber?: string | null;
    routedDevice?: string | null;
    audioSettings?: string | null;
    batteryStatus?: string | null;
    deviceProduct?: string | null;
    gyroscopeData?: string | null;
    orientation3D?: string | null;
    backspaceCount?: number | null;
    deleteKeyCount?: number | null;
    deviceHardware?: string | null;
    deviceLocation?: {
      speed?: number | null;
      accuracy?: number | null;
      latitude?: number | null;
      longitude?: number | null;
    };
    localIpAddress?: string | null;
    screenElements?: any[] | null;
    timeToFillForm?: number | null;
    timeZoneOffset?: string | null;
    wifiConnection?: string | null;
    deviceMemoryRam?: number | null;
    displaySettings?: {
      displaySettingsColorDepth?: number | null;
      displaySettingsResolution?: string | null;
      displaySettingsMaxTouchPoints?: number | null;
    };
    globalIpAddress?: string | null;
    longPressEvents?: any[] | null;
    bluetoothDevices?: any[] | null;
    pinchEventsCount?: number | null;
    singleOtpAttempt?: number | null;
    timeSpentPerPage?: number | null;
    ambientLightLevel?: string | null;
    deviceFingerprint?: string | null;
    networkInterfaces?: string | null;
    screenOrientation?: string | null;
    availableKeyboards?: string | null;
    availableLanguages?: string[] | null;
    clipboardCutEvents?: number | null;
    deviceManufacturer?: string | null;
    numericKeyTypeInfo?: string | null;
    accelerometerEvents?: string | null;
    clipboardCopyEvents?: number | null;
    deviceHardwareValue?: string | null;
    multipleOtpAttempts?: number | null;
    proximitySensorData?: string | null;
    clipboardPasteEvents?: number | null;
    remoteAccessDetected?: string | null;
    installedApplications?: string | null;
    deviceManufacturerName?: string | null;
    screenResolutionInches?: string | null;
    significantMotionEvents?: string | null;
    remoteAccessTrojanDetected?: string | null;
  };
}
