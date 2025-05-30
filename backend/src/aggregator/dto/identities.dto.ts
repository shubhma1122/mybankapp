export interface IdentitiesEmailDto {
  email: string;
  disposable?: boolean;
  first_name?: string;
  suspect?: boolean;
  smtp_score?: number;
  overall_score?: number;
  common?: boolean;
  spam_trap_score?: string | boolean;
  recent_abuse?: boolean;
  fraud_score?: number;
  frequent_complainer?: false;
  suggested_domain?: string;
  domain_velocity?: string;
  domain_trust?: string;
  user_activity?: boolean;
  phone_numbers?: string;
  first_seen_human?: string;
  domain_age_human?: string;
  domain_age_timestamp?: number;
  domain_age_iso?: string;
  risky_tld?: boolean;
  spf_record?: boolean;
  dmarc_record?: boolean;
  mx_records?: string;
  generic?: boolean;
  first_seen_iso?: string;
  addresses_amount?: number;
  first_seen_date?: string;
}

export interface IdentitiesPhoneDto {
  valid?: boolean;
  fraud_score?: number;
  recent_abuse?: boolean;
  voip?: string | null;
  prepaid?: boolean;
  risky?: boolean;
  name?: string;
  true_caller_operator?: string;
  line_type?: string;
  true_caller_address?: string;
  true_caller_city?: string;
  true_caller_country_code?: string;
  true_caller_zipcode?: string;
  true_caller_timezone?: string;
  spammer?: boolean;
  telegram_status?: string;
  associated_emails?: string | null;
}

export interface IdentitiesIpDto {
  country?: string;
  city?: string;
  region?: string;
  time_zone?: string;
  hostname?: string;
  isp?: string;
  organization?: string;
  asn?: number;
  proxy?: boolean;
  vpn?: boolean;
  tor?: boolean;
  fraud_score?: number;
  recent_fraud?: boolean;
  bot_activity?: boolean;
  frequent_fraud?: boolean;
  high_risk_attacks?: boolean;
  connection_type?: string;
  shared_connection?: boolean;
  dynamic_connection?: boolean;
  security_scanner?: string | null;
  trusted_network?: boolean;
  latitude?: number;
  longitude?: number;
}

//change name IdentitiesCategoryDto
export interface IdentitiesCategoryDto {
  email: IdentitiesEmailDto;
  phone: IdentitiesPhoneDto;
  ip: IdentitiesIpDto;
}
