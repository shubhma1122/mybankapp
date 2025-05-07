import { dataMapperInterface } from '../domain/datamapper.interface';
import { Catergoty1DTO } from '../dto/category1.dto';

export class Category1 implements dataMapperInterface {
  categoryName = 'category1';

  constructor() {}

  mapData(data: Map<string, any[]>) {
    const socialLinkData = data.get('sociallinks') as any;
    console.log('socialLinkData', socialLinkData);

    const emailFields = [
      'email_addresses_amount',
      'email_disposable',
      'email_first_name',
      'email_phone_numbers',
      'email_generic',
      'email_common',
      'email_first_seen_human',
      'email_first_seen_iso',
      'email_user_activity',
      'email_spam_trap_score',
      'email_frequent_complainer',
      'email_suspect',
      'email_recent_abuse',
      'email_fraud_score',
      'email_domain_age',
      'email_domain_velocity',
      'email_domain_trust',
      'email_suggested_domain',
      'email_smtp_score',
      'email_overall_score',
      'email_risky_tld',
      'email_spf_record',
      'email_dmarc_record',
      'email_mx_records',
    ];

    const phoneFields = [
      'phone_numbers_amount',
      'phone_numbers_list',
      'phone_valid',
      'phone_associated_emails',
      'phone_name',
      'phone_line_type',
      'phone_fraud_score',
      'phone_recent_abuse',
      'phone_spammer',
      'phone_voip',
      'phone_prepaid',
      'phone_risky',
    ];

    const ipFields = [
      'ip_country',
      'ip_city',
      'ip_region',
      'ip_time_zone',
      'ip_hostname',
      'ip_isp',
      'ip_organization',
      'ip_asn',
      'ip_proxy',
      'ip_vpn',
      'ip_tor',
      'ip_fraud_score',
      'ip_recent_fraud',
      'ip_bot_activity',
      'ip_frequent_fraud',
      'ip_high_risk_attacks',
      'ip_connection_type',
      'ip_shared_connection',
      'ip_dynamic_connection',
      'ip_security_scanner',
      'ip_trusted_network',
      'ip_latitude',
      'ip_longitude',
    ];

    const extractFields = (fields: string[]) =>
      Object.fromEntries(fields.map((key) => [key, socialLinkData[key]]));

    console.log('extractFields', extractFields);

    return {
      email: extractFields(emailFields),
      phone: extractFields(phoneFields),
      ip: extractFields(ipFields),
    };
  }
}
