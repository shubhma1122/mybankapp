import { ConfigService } from '@nestjs/config';
import { DataCollectorInterface } from '../domain/datacollector.interface';
import { Injectable } from '@nestjs/common';
import { Logger } from 'nestjs-pino';
import { AggregateDto } from '../dto/aggregate.dto';
import axios from 'axios';

@Injectable()
export class SocialLinksCollector implements DataCollectorInterface {
  constructor(
    private readonly configService: ConfigService,
    private readonly logger: Logger, // Inject the logger
  ) {}

  private sleep(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  async getdata(aggregateData: AggregateDto): Promise<any> {
    try {
      this.logger.log('Inside Social Link Data Collecter');
      const apiKey = this.configService.get<string>('SOCIAL_LINKS_API_KEY');
      const baseUrl = 'https://api.scoreplex.io/api/v1';

      const { uniqueId, email, ip } = aggregateData.onboardingUser;
      const requestBody = {
        phone: `91${uniqueId}`,
        email: email,
        ip: ip,
        exclude_social_search: true,
        first_name: '',
        last_name: '',
      };

      // First API call
      let SocialLinksPostResponseData: any;
      try {
        const response = await axios.post(
          `${baseUrl}/search/?api_key=${apiKey}&report=false&exclude_social_search=true`,
          requestBody,
          {
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json',
              Host: 'api.scoreplex.io',
            },
            timeout: 10000,
          },
        );
        SocialLinksPostResponseData = response.data;
      } catch (error) {
        this.logger.error(
          'Error in initial social link request',
          error?.response?.data || error.message,
        );
        throw new Error('Initial Social Link API call failed');
      }

      const { id } = SocialLinksPostResponseData;
      if (!id) throw new Error('No ID returned from initial API call');

      // Second API call (with retry)
      let attempts = 0;
      const maxAttempts = 15;
      let socialLinkData: any;

      const startTime = process.hrtime.bigint();
      while (attempts < maxAttempts) {
        this.logger.debug('attempts', attempts);
        try {
          const resultResponse = await axios.get(
            `${baseUrl}/search/task/${id}?api_key=${apiKey}&report=false`,
            {
              headers: {
                'Content-Type': 'application/json',
                Accept: 'application/json',
                Host: 'api.scoreplex.io',
              },
              timeout: 10000,
            },
          );

          socialLinkData = resultResponse.data.report;
          // console.log('socialLinkData', socialLinkData);
          this.logger.debug('STATUS===>', socialLinkData.status);

          if (socialLinkData.status === 'COMPLETE') {
            const endTime = process.hrtime.bigint();
            const timeTakenMs = Number(endTime - startTime) / 1_000_000;
            this.logger.debug(`Time Taken: ${timeTakenMs.toFixed(3)} ms`);
            const data = socialLinkData;

            // Map data to aggregateData
            this.logger.log('Started mapping Social Links Data');
            aggregateData.identities = {
              email: {
                email: data?.email,
                disposable: data?.email_disposable,
                first_name: data?.email_first_name,
                suspect: data?.email_suspect,
                smtp_score: data?.email_smtp_score,
                overall_score: data?.email_overall_score,
                common: data?.email_common,
                spam_trap_score: data?.email_spam_trap_score,
                recent_abuse: data?.email_recent_abuse,
                fraud_score: data?.email_fraud_score,
                frequent_complainer: data?.email_frequent_complainer,
                suggested_domain: data?.email_suggested_domain,
                domain_velocity: data?.email_domain_velocity,
                domain_trust: data?.email_domain_trust,
                user_activity: data?.email_user_activity,
                phone_numbers: data?.email_phone_numbers,
                first_seen_human: data?.email_first_seen_human,
                domain_age_human: data?.email_domain_age.human,
                domain_age_timestamp: data?.email_domain_age.timestamp,
                domain_age_iso: data?.email_domain_age.iso,
                risky_tld: data?.email_risky_tld,
                spf_record: data?.email_spf_record,
                dmarc_record: data?.email_dmarc_record,
                mx_records: data?.email_mx_records,
                generic: data?.email_generic,
                first_seen_iso: data?.email_first_seen_iso,
                addresses_amount: data?.email_addresses_amount,
                first_seen_date: data?.email_first_seen_date,
              },

              phone: {
                valid: data?.phone_valid,
                fraud_score: data?.phone_fraud_score,
                recent_abuse: data?.phone_recent_abuse,
                voip: data?.phone_voip,
                prepaid: data?.phone_prepaid,
                risky: data?.phone_risky,
                name: data?.phone_name,
                true_caller_operator: data?.profiles?.true_caller?.[0]?.operator,
                line_type: data?.phone_line_type,
                true_caller_address: data?.profiles?.true_caller?.[0]?.address,
                true_caller_city: data?.profiles?.true_caller?.[0]?.city,
                true_caller_country_code: data?.profiles?.true_caller?.[0]?.country_code,
                true_caller_zipcode: data?.profiles?.true_caller?.[0]?.zipcode, //key missing in reposne
                true_caller_timezone: data?.profiles?.true_caller?.[0]?.timezone,
                spammer: data?.phone_spammer,
                telegram_status: data?.profiles?.telegram?.[0]?.status,
                associated_emails: data?.phone_associated_emails,
              },

              ip: {
                proxy: data?.ip_proxy,
                country: data?.ip_country,
                city: data?.ip_city,
                region: data?.ip_region,
                time_zone: data?.ip_time_zone,
                hostname: data?.ip_hostname,
                isp: data?.ip_isp,
                organization: data?.ip_organization,
                asn: data?.ip_asn,
                vpn: data?.ip_vpn,
                tor: data?.ip_tor,
                fraud_score: data?.ip_fraud_score,
                recent_fraud: data?.ip_recent_fraud,
                bot_activity: data?.ip_bot_activity,
                frequent_fraud: data?.ip_frequent_fraud,
                high_risk_attacks: data?.ip_high_risk_attacks,
                connection_type: data?.ip_connection_type,
                shared_connection: data?.ip_shared_connection,
                dynamic_connection: data?.ip_dynamic_connection,
                security_scanner: data?.ip_security_scanner,
                trusted_network: data?.ip_trusted_network,
                latitude: data?.ip_latitude,
                longitude: data?.ip_longitude,
              },
            };

            aggregateData.darknet = {
              data_leaks_first_seen: data?.data_leaks_first_seen,
              data_leaks_last_seen: data?.data_leaks_last_seen,
              data_leaks_count: data?.data_leaks_count,
              data_leaks_phone_list: data?.data_leaks_phone_list,
              data_leaks_email_list: data?.data_leaks_email_list,
            };
            this.logger.log('Completed Mapping social links data');
            return;
          } else {
            this.logger.debug(
              `Status is IN_PROGRESS. Retrying in 10 seconds... (${attempts + 1}/${maxAttempts})`,
            );
            await this.sleep(10000);
          }
        } catch (error) {
          this.logger.error(
            'Error in follow-up social link request',
            error?.response?.data || error.message,
          );
          throw new Error('Follow-up Social Link API call failed');
        }

        attempts++;
      }

      throw new Error('Max retries reached. Social link data still in progress.');
    } catch (err) {
      this.logger.error('SocialLinksCollector error:', err.message);
      throw err;
    }
  }
}
