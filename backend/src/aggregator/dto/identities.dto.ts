export interface IdentitiesEmailDTO {
  email_addresses_amount: number;
  email_disposable: boolean;
  email_first_name: string;
  email_phone_numbers: string;
  email_generic: boolean;
  email_common: boolean;
  email_first_seen_human: string;
  email_first_seen_iso: string;
  email_user_activity: boolean;
  email_spam_trap_score: string | boolean;
  email_frequent_complainer: false;
  email_suspect: boolean;
  email_recent_abuse: boolean;
  email_fraud_score: number;
  email_domain_age: {
    human: string;
    timestamp: number;
    iso: string;
  };
  email_domain_velocity: string;
  email_domain_trust: string;
  email_suggested_domain: string;
  email_smtp_score: number;
  email_overall_score: number;
  email_risky_tld: boolean;
  email_spf_record: boolean;
  email_dmarc_record: boolean;
  email_mx_records: string;
}

export interface IdentitiesPhoneDTO {
  phone_numbers_amount: number;
  phone_numbers_list: string;
  phone_valid: boolean;
  phone_associated_emails: string | null;
  phone_name: string;
  phone_line_type: string;
  phone_fraud_score: number;
  phone_recent_abuse: boolean;
  phone_spammer: boolean;
  phone_voip: string | null;
  phone_prepaid: boolean;
  phone_risky: boolean;
}

export interface IdentitiesIpDTO {
  ip_country: string;
  ip_city: string;
  ip_region: string;
  ip_time_zone: string;
  ip_hostname: string;
  ip_isp: string;
  ip_organization: string;
  ip_asn: number;
  ip_proxy: boolean;
  ip_vpn: boolean;
  ip_tor: boolean;
  ip_fraud_score: number;
  ip_recent_fraud: boolean;
  ip_bot_activity: boolean;
  ip_frequent_fraud: boolean;
  ip_high_risk_attacks: boolean;
  ip_connection_type: string;
  ip_shared_connection: boolean;
  ip_dynamic_connection: boolean;
  ip_security_scanner: string | null;
  ip_trusted_network: boolean;
  ip_latitude: number;
  ip_longitude: number;
}

//change name IdentitiesCategoryDto
export interface IdentitiesCategoryDto {
  email: IdentitiesEmailDTO;
  phone: IdentitiesPhoneDTO;
  ip: IdentitiesIpDTO;
}
