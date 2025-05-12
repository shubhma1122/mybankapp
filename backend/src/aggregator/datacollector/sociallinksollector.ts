import { ConfigService } from '@nestjs/config';
import { DataCollectorInterface } from './datacollector.interface';
import { Injectable, Logger } from '@nestjs/common';
import { OnboardingUserDto } from '../dto/onboardinguser.dto';
import { AggregateDto } from '../dto/aggregate.dto';
import {
  IdentitiesEmailDto,
  IdentitiesIpDto,
  IdentitiesPhoneDto,
} from '../dto/identities.dto';
import {
  ExtendedDataDto,
  LinkedInDto,
  SocialAppsDto,
} from '../dto/socialmedia.dto';

@Injectable()
//dataCollectorInterface => DataCollectorInterface
export class SocialLinksCollector implements DataCollectorInterface {
  constructor(private readonly configService: ConfigService) {}

  async getdata(
    // data: onboardingUserDTO,
    aggregateData: AggregateDto,
  ): Promise<any> {
    try {
      const { uniqueId, email, ip } = aggregateData.onboardingUser;
      // use axios and timeout and retry
      const response = await fetch(
        `https://socialscore.sl-int.team/api/v1/search/?api_key=${this.configService.get<string>('SOCIAL_LINKS_API_KEY')}&report=false`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            phone: `+91${uniqueId}`,
            email,
            ip: ip || '202.189.251.191',
          }),
        },
      );

      if (!response.ok) {
        throw new Error(`API request failed with status ${response.status}`);
      }

      const responseData = await response.json();
      const { id } = responseData;
      // TODO: on failure: queue request
      const resultResponse = await fetch(
        `https://socialscore.sl-int.team/api/v1/search/task/${id}?api_key=${this.configService.get<string>('SOCIAL_LINKS_API_KEY')}`,
      );

      if (!resultResponse.ok) {
        throw new Error(
          `API request failed with status ${resultResponse.status}`,
        );
      }

      const socialLinkData: JSON = await resultResponse.json();
      //change to JSON
      this.mapIdentitiesCategoryData(socialLinkData, aggregateData);
      this.mapSocialMediaDataCategoryData(socialLinkData, aggregateData);

      return;
    } catch (error) {
      Logger.error('Error fetching Social Links Data', error);
    }
  }

  private mapIdentitiesCategoryData(
    socialLinkData: any,
    aggregateData: AggregateDto,
  ): void {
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
      Object.fromEntries(
        fields.map((key) => [key, socialLinkData.report[key]]),
      );

    const emailData = extractFields(emailFields) as IdentitiesEmailDto;
    const phoneData = extractFields(phoneFields) as IdentitiesPhoneDto;
    const ipData = extractFields(ipFields) as IdentitiesIpDto;

    aggregateData.identities = {
      email: emailData,
      phone: phoneData,
      ip: ipData,
    };
  }

  private mapSocialMediaDataCategoryData(
    socialLinkData: any,
    aggregateData: AggregateDto,
  ): void {
    const extendedDataFields = [
      'alias',
      'nickname',
      'mother_name',
      'brand',
      'device_serial_number',
      'profile_youtube',
      'profile_facebook',
      'profile_twitter',
      'profile_yahoo',
      'profile_telegram',
      'profile_skype',
      'profile_paypal',
      'profile_linkedin',
      'profile_instagram',
      'profile_google',
      'profile_github',
      'profile_amazon',
    ];

    const socialAppsFields = [
      'facebook_account_url',
      'facebook_followers_count',
      'facebook_fullname',
      'facebook_created_at',
      'facebook_location',
      'facebook_location_from',
      'facebook_photo',
      'facebook_probability',
      'facebook_username',
      'github_account_url',
      'github_created_at',
      'github_fullname',
      'github_photo',
      'github_username',
      'google_id',
      'google_fullname',
      'google_maps_actions',
      'google_maps_stats',
      'google_photo',
      'google_gender',
      'google_created_at',
      'instagram_account_url',
      'instagram_followers_count',
      'instagram_following_count',
      'instagram_latest_reel_media',
      'instagram_photo',
      'instagram_posts',
      'instagram_username',
      'instagram_is_verified',
      'instagram_probability',
      'instagram_fbid',
      'instagram_business_contact_method',
      'instagram_is_business_account',
      'telegram_id',
      'telegram_username',
      'telegram_fullname',
      'telegram_photo',
      'telegram_bio',
      'telegram_description',
      'telegram_is_verified',
      'telegram_is_scam',
      'telegram_is_fake',
      'telegram_status',
      'telegram_premium',
      'telegram_can_be_called',
      'telegram_support_video_calls',
      'telegram_has_private_calls',
      'telegram_is_blocked',
      'telegram_last_seen',
      'true_caller_comments_count',
      'true_caller_name',
      'true_caller_photo',
      'true_caller_birthday',
      'true_caller_gender',
      'true_caller_country_code',
      'true_caller_timezone',
      'true_caller_address',
      'true_caller_city',
      'true_caller_street',
      'true_caller_zipcode',
      'true_caller_internet_addresses',
      'true_caller_company',
      'true_caller_position',
      'true_caller_operator',
      'true_caller_spam_score',
      'true_caller_spam_type',
      'true_caller_num_reports',
      'true_caller_num_reports_60_days',
      'true_caller_num_searches_60_days',
      'true_caller_num_calls_hourly',
      'true_caller_num_calls_60_days',
      'true_caller_num_calls_not_answered',
      'true_caller_num_messages_60_days',
      'true_caller_top_spammed_countries',
      'true_caller_spam_categories',
      'true_caller_links',
      'twitter_id',
      'twitter_account_url',
      'twitter_created_at',
      'twitter_followers_count',
      'twitter_following_count',
      'twitter_fullname',
      'twitter_is_verified',
      'twitter_location',
      'twitter_photo',
      'twitter_probability',
      'twitter_username',
      'twitter_tweet_count',
      'twitter_media_count',
      'twitter_favorite_count',
      'twitter_list_count',
      'twitter_birthday',
      'twitter_is_blue_verified',
      'twitter_verified_type',
      'twitter_is_default',
      'twitter_is_protected',
      'youtube_fullname',
      'youtube_account_url',
      'youtube_created_at',
      'youtube_followers_count',
      'youtube_photo',
      'youtube_probability',
    ];

    const linkedInFields = [
      'linkedin_account_url',
      'linkedin_followers_count',
      'linkedin_friends_count',
      'linkedin_posts_count',
      'linkedin_publications_count',
      'linkedin_fullname',
      'linkedin_username',
      'linkedin_photo',
      'linkedin_birthdate',
      'linkedin_phone_numbers',
      'linkedin_company',
      'linkedin_position',
      'linkedin_experience',
      'linkedin_experience_count',
    ];

    const extractFields = (fields: string[]) =>
      Object.fromEntries(
        fields.map((key) => [key, socialLinkData.report[key]]),
      );

    const extractExtendedDataFields = (fields: string[]) =>
      Object.fromEntries(
        fields.map((key) => [
          key,
          socialLinkData.report[`extended_data_${key}`],
        ]),
      );

    const extendedData = extractExtendedDataFields(
      extendedDataFields,
    ) as ExtendedDataDto;
    const socialAppsData = extractFields(socialAppsFields) as SocialAppsDto;
    const linkedInData = extractFields(linkedInFields) as LinkedInDto;
    //typo
    aggregateData.socilMedia = {
      extendedData: extendedData,
      socialApps: socialAppsData,
      linkedin: linkedInData,
    };
  }
}
