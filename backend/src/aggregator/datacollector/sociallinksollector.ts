import { ConfigService } from '@nestjs/config';
import { DataCollectorInterface } from './datacollector.interface';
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
      const apiKey = this.configService.get<string>('SOCIAL_LINKS_API_KEY');
      const baseUrl = 'https://api.scoreplex.io/api/v1';

      const { uniqueId, email, ip } = aggregateData.onboardingUser;
      const requestBody = {
        phone: [`91${uniqueId}`],
        email: [email],
        ip: [`${ip || '202.189.251.191'}`],
        exclude_social_search: true,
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
      2;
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
            aggregateData.identities = {
              email: {
                email_addresses_amount: data?.email_addresses_amount,
                email_disposable: data?.email_disposable,
                email_first_name: data?.email_first_name,
                email_phone_numbers: data?.email_phone_numbers,
                email_generic: data?.email_generic,
                email_common: data?.email_common,
                email_first_seen_human: data?.email_first_seen_human,
                email_first_seen_iso: data?.email_first_seen_iso,
                email_user_activity: data?.email_user_activity,
                email_spam_trap_score: data?.email_spam_trap_score,
                email_frequent_complainer: data?.email_frequent_complainer,
                email_suspect: data?.email_suspect,
                email_recent_abuse: data?.email_recent_abuse,
                email_fraud_score: data?.email_fraud_score,
                email_domain_age: data?.email_domain_age,
                email_domain_velocity: data?.email_domain_velocity,
                email_domain_trust: data?.email_domain_trust,
                email_suggested_domain: data?.email_suggested_domain,
                email_smtp_score: data?.email_smtp_score,
                email_overall_score: data?.email_overall_score,
                email_risky_tld: data?.email_risky_tld,
                email_spf_record: data?.email_spf_record,
                email_dmarc_record: data?.email_dmarc_record,
                email_mx_records: data?.email_mx_records,
              },

              phone: {
                phone_numbers_amount: data?.phone_numbers_amount,
                phone_numbers_list: data?.phone_numbers_list,
                phone_valid: data?.phone_valid,
                // phone_valid: true,
                phone_associated_emails: data?.phone_associated_emails,
                phone_name: data?.phone_name,
                phone_line_type: data?.phone_line_type,
                phone_fraud_score: data?.phone_fraud_score,
                phone_recent_abuse: data?.phone_recent_abuse,
                phone_spammer: data?.phone_spammer,
                phone_voip: data?.phone_voip,
                phone_prepaid: data?.phone_prepaid,
                phone_risky: data?.phone_risky,
              },

              ip: {
                ip_country: data?.ip_country,
                ip_city: data?.ip_city,
                ip_region: data?.ip_region,
                ip_time_zone: data?.ip_time_zone,
                ip_hostname: data?.ip_hostname,
                ip_isp: data?.ip_isp,
                ip_organization: data?.ip_organization,
                ip_asn: data?.ip_asn,
                ip_proxy: data?.ip_proxy,
                ip_vpn: data?.ip_vpn,
                ip_tor: data?.ip_tor,
                ip_fraud_score: data?.ip_fraud_score,
                ip_recent_fraud: data?.ip_recent_fraud,
                ip_bot_activity: data?.ip_bot_activity,
                ip_frequent_fraud: data?.ip_frequent_fraud,
                ip_high_risk_attacks: data?.ip_high_risk_attacks,
                ip_connection_type: data?.ip_connection_type,
                ip_shared_connection: data?.ip_shared_connection,
                ip_dynamic_connection: data?.ip_dynamic_connection,
                ip_security_scanner: data?.ip_security_scanner,
                ip_trusted_network: data?.ip_trusted_network,
                ip_latitude: data?.ip_latitude,
                ip_longitude: data?.ip_longitude,
              },
            };

            aggregateData.socialMedia = {
              extendedData: {
                alias: data?.extended_data_alias,
                nickname: data?.extended_data_nickname,
                mother_name: data?.extended_data_mother_name,
                brand: data?.extended_data_brand,
                device_serial_number: data?.extended_data_device_serial_number,
                profile_youtube: data?.extended_data_profile_youtube,
                profile_facebook: data?.extended_data_profile_facebook,
                profile_twitter: data?.extended_data_profile_twitter,
                profile_yahoo: data?.extended_data_profile_yahoo,
                profile_telegram: data?.extended_data_profile_telegram,
                profile_skype: data?.extended_data_profile_skype,
                profile_paypal: data?.extended_data_profile_paypal,
                profile_linkedin: data?.extended_data_profile_linkedin,
                profile_instagram: data?.extended_data_profile_instagram,
                profile_google: data?.extended_data_profile_google,
                profile_github: data?.extended_data_profile_github,
                profile_amazon: data?.extended_data_profile_amazon,
              },

              socialApps: {
                facebook_account_url: data?.facebook_account_url,
                facebook_followers_count: data?.facebook_followers_count,
                facebook_fullname: data?.facebook_fullname,
                facebook_created_at: data?.facebook_created_at,
                facebook_location: data?.facebook_location,
                facebook_location_from: data?.facebook_location_from,
                facebook_photo: data?.facebook_photo,
                facebook_probability: data?.facebook_probability,
                facebook_username: data?.facebook_username,

                github_account_url: data?.github_account_url,
                github_created_at: data?.github_created_at,
                github_fullname: data?.github_fullname,
                github_photo: data?.github_photo,
                github_username: data?.github_username,

                google_id: data?.google_id,
                google_fullname: data?.google_fullname,
                google_maps_actions: data?.google_maps_actions,
                google_maps_stats: data?.google_maps_stats,
                google_photo: data?.google_photo,
                google_gender: data?.google_gender,
                google_created_at: data?.google_created_at,

                instagram_account_url: data?.instagram_account_url,
                instagram_followers_count: data?.instagram_followers_count,
                instagram_following_count: data?.instagram_following_count,
                instagram_latest_reel_media: data?.instagram_latest_reel_media,
                instagram_photo: data?.instagram_photo,
                instagram_posts: data?.instagram_posts,
                instagram_username: data?.instagram_username,
                instagram_is_verified: data?.instagram_is_verified,
                instagram_probability: data?.instagram_probability,
                instagram_fbid: data?.instagram_fbid,
                instagram_business_contact_method: data?.instagram_business_contact_method,
                instagram_is_business_account: data?.instagram_is_business_account,

                telegram_id: data?.telegram_id,
                telegram_username: data?.telegram_username,
                telegram_fullname: data?.telegram_fullname,
                telegram_photo: data?.telegram_photo,
                telegram_bio: data?.telegram_bio,
                telegram_description: data?.telegram_description,
                telegram_is_verified: data?.telegram_is_verified,
                telegram_is_scam: data?.telegram_is_scam,
                telegram_is_fake: data?.telegram_is_fake,
                telegram_status: data?.telegram_status,
                telegram_premium: data?.telegram_premium,
                telegram_can_be_called: data?.telegram_can_be_called,
                telegram_support_video_calls: data?.telegram_support_video_calls,
                telegram_has_private_calls: data?.telegram_has_private_calls,
                telegram_is_blocked: data?.telegram_is_blocked,
                telegram_last_seen: data?.telegram_last_seen,

                true_caller_comments_count: data?.true_caller_comments_count,
                true_caller_name: data?.true_caller_name,
                true_caller_photo: data?.true_caller_photo,
                true_caller_birthday: data?.true_caller_birthday,
                true_caller_gender: data?.true_caller_gender,
                true_caller_country_code: data?.true_caller_country_code,
                true_caller_timezone: data?.true_caller_timezone,
                true_caller_address: data?.true_caller_address,
                true_caller_city: data?.true_caller_city,
                true_caller_street: data?.true_caller_street,
                true_caller_zipcode: data?.true_caller_zipcode,
                true_caller_internet_addresses: data?.true_caller_internet_addresses,
                true_caller_company: data?.true_caller_company,
                true_caller_position: data?.true_caller_position,
                true_caller_operator: data?.true_caller_operator,
                true_caller_spam_score: data?.true_caller_spam_score,
                true_caller_spam_type: data?.true_caller_spam_type,
                true_caller_num_reports: data?.true_caller_num_reports,
                true_caller_num_reports_60_days: data?.true_caller_num_reports_60_days,
                true_caller_num_searches_60_days: data?.true_caller_num_searches_60_days,
                true_caller_num_calls_hourly: data?.true_caller_num_calls_hourly,
                true_caller_num_calls_60_days: data?.true_caller_num_calls_60_days,
                true_caller_num_calls_not_answered: data?.true_caller_num_calls_not_answered,
                true_caller_num_messages_60_days: data?.true_caller_num_messages_60_days,
                true_caller_top_spammed_countries: data?.true_caller_top_spammed_countries,
                true_caller_spam_categories: data?.true_caller_spam_categories,
                true_caller_links: data?.true_caller_links,

                twitter_id: data?.twitter_id,
                twitter_account_url: data?.twitter_account_url,
                twitter_created_at: data?.twitter_created_at,
                twitter_followers_count: data?.twitter_followers_count,
                twitter_following_count: data?.twitter_following_count,
                twitter_fullname: data?.twitter_fullname,
                twitter_is_verified: data?.twitter_is_verified,
                twitter_location: data?.twitter_location,
                twitter_photo: data?.twitter_photo,
                twitter_probability: data?.twitter_probability,
                twitter_username: data?.twitter_username,
                twitter_tweet_count: data?.twitter_tweet_count,
                twitter_media_count: data?.twitter_media_count,
                twitter_favorite_count: data?.twitter_favorite_count,
                twitter_list_count: data?.twitter_list_count,
                twitter_birthday: data?.twitter_birthday,
                twitter_is_blue_verified: data?.twitter_is_blue_verified,
                twitter_verified_type: data?.twitter_verified_type,
                twitter_is_default: data?.twitter_is_default,
                twitter_is_protected: data?.twitter_is_protected,

                youtube_fullname: data?.youtube_fullname,
                youtube_account_url: data?.youtube_account_url,
                youtube_created_at: data?.youtube_created_at,
                youtube_followers_count: data?.youtube_followers_count,
                youtube_photo: data?.youtube_photo,
                youtube_probability: data?.youtube_probability,
              },

              linkedin: {
                linkedin_account_url: data?.linkedin_account_url,
                linkedin_followers_count: data?.linkedin_followers_count,
                linkedin_friends_count: data?.linkedin_friends_count,
                linkedin_posts_count: data?.linkedin_posts_count,
                linkedin_publications_count: data?.linkedin_publications_count,
                linkedin_fullname: data?.linkedin_fullname,
                linkedin_username: data?.linkedin_username,
                linkedin_photo: data?.linkedin_photo,
                linkedin_birthdate: data?.linkedin_birthdate,
                linkedin_phone_numbers: data?.linkedin_phone_numbers,
                linkedin_company: data?.linkedin_company,
                linkedin_position: data?.linkedin_position,
                linkedin_experience: data?.linkedin_experience,
                linkedin_experience_count: data?.linkedin_experience_count,
                linkedin_education: data?.linkedin_education,
                linkedin_education_count: data?.linkedin_education_count,
                linkedin_location: data?.linkedin_location,
                linkedin_description: data?.linkedin_description,
                linkedin_about: data?.linkedin_about,
                linkedin_languages_count: data?.linkedin_languages_count,
                linkedin_languages: data?.linkedin_languages,
                linkedin_license_and_certificates_count:
                  data?.linkedin_license_and_certificates_count,
                linkedin_license_and_certificates: data?.linkedin_license_and_certificates,
                linkedin_awards_count: data?.linkedin_awards_count,
                linkedin_awards: data?.linkedin_awards,
                linkedin_skills_count: data?.linkedin_skills_count,
                linkedin_skills: data?.linkedin_skills,
                linkedin_skills_endorsements_count: data?.linkedin_skills_endorsements_count,
                linkedin_verifications: data?.linkedin_verifications,
                linkedin_verifications_count: data?.linkedin_verifications_count,
                linkedin_is_premium: data?.linkedin_is_premium,
                linkedin_is_influencer: data?.linkedin_is_influencer,
                linkedin_is_creator: data?.linkedin_is_creator,
                linkedin_probability: data?.linkedin_probability,
              },
            };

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
