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

      const { uniqueId, email, ip } = aggregateData.OnboardingUser;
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
            aggregateData.Identities = {
              Email: {
                Email_First_Seen_Date: data?.email_first_seen_date,
                Email_Linked_To_This_ID: data?.email_addresses_amount,
                Email_Temporary: data?.email_disposable,
                Email_User_Name: data?.email_first_name,
                Email_Linked_To_Phone_Nos: data?.email_phone_numbers,
                Email_Generic: data?.email_generic,
                Email_Popular_Domain: data?.email_common,
                Email_Human_First_Seen: data?.email_first_seen_human,
                Email_First_Seen: data?.email_first_seen_iso,
                Email_Activity: data?.email_user_activity,
                Email_Spam_Trap_Score: data?.email_spam_trap_score,
                Email_Frequent_Complaint_History: data?.email_frequent_complainer,
                Email_Suspicious: data?.email_suspect,
                Email_Recent_Abuse_Activity: data?.email_recent_abuse,
                Email_Fraud_Score: data?.email_fraud_score,
                Email_Domain_Activity: data?.email_domain_velocity,
                Email_Domain_Trust: data?.email_domain_trust,
                Email_Domain_Corrected: data?.email_suggested_domain,
                Email_Reachable_Score: data?.email_smtp_score,
                Email_Overall_Risk_Score: data?.email_overall_score,
                Email_Risky_Extension: data?.email_risky_tld,
                Email_Sender_Validation: data?.email_spf_record,
                Email_Phishing: data?.email_dmarc_record,
                Email_Mail_Exchange: data?.email_mx_records,
                Email_Valid: data?.email_valid,
                Email_Be_Delivered: data?.email_deliverability,
                Email_Domain_Age: data?.email_domain_age,
              },

              Phone: {
                Phone_No_Linked: data?.phone_numbers_amount,
                Phone_No_Valid: data?.phone_valid,
                Phone_No_Linked_To_Email: data?.phone_associated_emails,
                Phone_No_User_Name: data?.phone_name,
                Phone_No_Line_Type: data?.phone_line_type,
                Phone_No_Fraud_Score: data?.phone_fraud_score,
                Phone_No_Recent_Abuse_Activity: data?.phone_recent_abuse,
                Phone_No_Spammer: data?.phone_spammer,
                Phone_No_Internet_Based: data?.phone_voip,
                Phone_No_Prepaid: data?.phone_prepaid,
                Phone_No_Risky_Activity: data?.phone_risky,
                Phone_No_Active: data?.phone_active,
                Phone_No_Country: data?.phone_country,
                Phone_No_City: data?.phone_city,
                Phone_No_Region: data?.phone_region,
                Phone_No_Zip_Code: data?.phone_zip_code,
                Phone_No_Timezone: data?.phone_timezone,
              },

              Ip: {
                IP_Hostname: data?.ip_hostname,
                IP_Country: data?.ip_country,
                IP_City: data?.ip_city,
                IP_Region: data?.ip_region,
                IP_Time_zone: data?.ip_time_zone,
                IP_Connection_Type: data?.ip_connection_type,
                IP_Latitude: data?.ip_latitude,
                IP_Longitude: data?.ip_longitude,
                IP_Internet_Service_Provider: data?.ip_isp,
                IP_Organization: data?.ip_organization,
                IP_ASN: data?.ip_asn,
                IP_Proxy: data?.ip_proxy,
                IP_Virtual_Private_Network: data?.ip_vpn,
                IP_TOR_Network: data?.ip_tor,
                IP_Recent_Fraud: data?.ip_recent_fraud,
                IP_Recent_Bot_Activity: data?.ip_bot_activity,
                IP_Crawler_Activity: data?.ip_is_crawler,
                IP_Frequent_Fraud_History: data?.ip_frequent_fraud,
                IP_High_Risk_Attack_Record: data?.ip_high_risk_attacks,
                IP_Shared_By_Many_Users: data?.ip_shared_connection,
                IP_Dynamic_Connection: data?.ip_dynamic_connection,
                IP_Trusted: data?.ip_trusted_network,
                IP_Quality: data?.ip_fraud_score,
              },
            };

            aggregateData.Darknet = {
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
