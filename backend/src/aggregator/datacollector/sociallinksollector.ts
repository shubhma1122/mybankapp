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

  async getdata(aggregateData: AggregateDto): Promise<void> {
    try {
      this.logger.log('Inside Social Link Data Collecter');
      const apiKey = this.configService.get<string>('SOCIAL_LINKS_API_KEY');
      const baseUrl = 'https://api.scoreplex.io/api/v1';

      const { uniqueId, email, ip } = aggregateData.OnboardingUser;
      const requestBody = {
        phone: uniqueId,
        email: email,
        ip: ip,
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
        this.logger.error(error, 'Error in initial social link request');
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
            console.log('xxxxxxxxxxxxxxxxyyyyyyyyyyyyyyyyyyy', socialLinkData.profiles.true_caller);
            const endTime = process.hrtime.bigint();
            const timeTakenMs = Number(endTime - startTime) / 1_000_000;
            this.logger.debug(`Time Taken: ${timeTakenMs.toFixed(3)} ms`);
            const data = socialLinkData;

            // Map data to aggregateData
            this.logger.log('Started mapping Social Links Data');
            aggregateData.Identities = {
              Email: {
                Email_Linked_To_This_ID: data?.email_addresses_amount ?? null,
                Email_Temporary: data?.email_disposable ?? null,
                Email_User_Name: data?.email_first_name ?? null,
                Email_Linked_To_Phone_Nos: data?.email_phone_numbers ?? null,
                Email_Generic: data?.email_generic ?? null,
                Email_Popular_Domain: data?.email_common ?? null,
                Email_Activity: data?.email_user_activity ?? null,
                Email_Spam_Trap_Score: data?.email_spam_trap_score ?? null,
                Email_Frequent_Complaint_History: data?.email_frequent_complainer ?? null,
                Email_Suspicious: data?.email_suspect ?? null,
                Email_Recent_Abuse_Activity: data?.email_recent_abuse ?? null,
                Email_Risk_Score: data?.scoring?.email_score ?? null,
                Email_Domain_Activity: data?.email_domain_velocity ?? null,
                Email_Domain_Trust: data?.email_domain_trust ?? null,
                Email_Domain_Corrected: data?.email_suggested_domain ?? null,
                Email_Sender_Reputation_Score: data?.email_smtp_score ?? null,
                Email_Overall_Risk_Score: data?.email_overall_score ?? null,
                Email_Risky_Extension: data?.email_risky_tld ?? null,
                Email_Sender_Validation: data?.email_spf_record ?? null,
                Email_Phishing: data?.email_dmarc_record ?? null,
                Email_Mail_Exchange: data?.email_mx_records ?? null,
                Email_Valid: data?.email_valid ?? null,
                Email_Be_Delivered: data?.email_deliverability ?? null,
                Email_Domain_Age: data?.email_domain_age ?? null,
                Email_Match_Internal: data?.email_match_internal ?? null,
                Email_Google_Name_Valid: data?.email_google_name_valid ?? null,
                Email_Format: data?.email_format_is_bad ?? null,
                Email_Contains_Only_One_Digit: data?.email_has_only_one_digit ?? null,
                Email_Contains_Stop_Words: data?.email_has_stop_words ?? null,
                Email_Name_Risk_Type: data?.email_name_risk_type ?? null,
                Email_Vowels_Counts: data?.email_account_vowels_count ?? null,
                Email_Consonants_Counts: data?.email_account_consonants_count ?? null,
                Email_Username_Length: data?.email_account_length ?? null,
                Email_Digit_Count: data?.email_account_digit_count ?? null,
                Email_Social_Profile_Picture: data?.email_social_has_profile_picture ?? null,
                Email_Linked_to_this_ID: data?.email_addresses ?? null,
              },

              Phone: {
                Phone_No_Linked: data?.phone_numbers_amount ?? null,
                Phone_No_Valid: data?.phone_valid ?? null,
                Phone_No_Linked_To_Email: data?.phone_associated_emails ?? null,
                Phone_No_User_Name: data?.phone_name ?? null,
                Phone_No_Line_Type: data?.phone_line_type ?? null,
                Phone_No_Risk_Score: data?.scoring?.phone_score ?? null,
                Phone_No_Recent_Abuse_Activity: data?.phone_recent_abuse ?? null,
                Phone_No_Spam: data?.phone_spammer ?? null,
                Phone_No_Internet_Based: data?.phone_voip ?? null,
                Phone_No_Prepaid: data?.phone_prepaid ?? null,
                Phone_No_Risky_Activity: data?.phone_risky ?? null,
                Phone_No_Active: data?.phone_active ?? null,
                Phone_No_Country: data?.phone_country ?? null,
                Phone_No_City: data?.phone_city ?? null,
                Phone_No_Region: data?.phone_region ?? null,
                Phone_No_Zip_Code: data?.phone_zip_code ?? null,
                Phone_No_Timezone: data?.phone_timezone ?? null,
                Phone_No_Matches: data?.phone_match_internal ?? null,
                Phone_No_Social_Media_Profile_Picture:
                  data?.phone_social_has_profile_picture ?? null,
                Phone_No_Leaks_count: data?.phone_data_leaks_count ?? null,
                Phone_No_Network_Carrier: data?.phone_carrier ?? null,
                Phone_No_Activity: data?.phone_user_activity ?? null,
                Phone_No_List_Of_Linked_Phone_Numbers: data?.phone_numbers_list ?? null,
              },

              Ip: {
                IP: data?.ip_hostname ?? null,
                IP_Country: data?.ip_country ?? null,
                IP_City: data?.ip_city ?? null,
                IP_Region: data?.ip_region ?? null,
                IP_Timezone: data?.ip_time_zone ?? null,
                IP_Connection_Type: data?.ip_connection_type ?? null,
                IP_Latitude: data?.ip_latitude ?? null,
                IP_Longitude: data?.ip_longitude ?? null,
                IP_Internet_Service_Provider: data?.ip_isp ?? null,
                IP_Organization: data?.ip_organization ?? null,
                IP_ASN: data?.ip_asn ?? null,
                IP_Proxy: data?.ip_proxy ?? null,
                IP_Virtual_Private_Network: data?.ip_vpn ?? null,
                IP_TOR_Network: data?.ip_tor ?? null,
                IP_Recent_Fraud: data?.ip_recent_fraud ?? null,
                IP_Recent_Bot_Activity: data?.ip_bot_activity ?? null,
                IP_Crawler_Activity: data?.ip_is_crawler ?? null,
                IP_Frequent_Fraud_History: data?.ip_frequent_fraud ?? null,
                IP_High_Risk_Attack_Record: data?.ip_high_risk_attacks ?? null,
                IP_Shared_By_Many_Users: data?.ip_shared_connection ?? null,
                IP_Dynamic_Connection: data?.ip_dynamic_connection ?? null,
                IP_Trusted: data?.ip_trusted_network ?? null,
                IP_Risk_Score: data?.scoring?.ip_score ?? null,
              },
            };

            aggregateData.Darknet = {
              Data_Leak_First_Seen_Date: data?.data_leaks_first_seen ?? null,
              Data_Leak_Last_Seen_Date: data?.data_leaks_last_seen ?? null,
              Data_Leak_Number_of_Breaches: data?.data_leaks_count ?? null,
              Email_Data_Leaks_Count: data?.email_data_leaks_count ?? null,
              Email_Data_Leaks_List: data?.email_data_leaks_list ?? null,
              Email_Leaks_First_Seen: data?.email_data_leaks_first_seen ?? null,
              Email_Leaks_Last_Seen: data?.email_data_leaks_last_seen ?? null,
              Phone_No_List_of_Data_Leaks: data?.phone_data_leaks_list ?? null,
              Phone_No_First_Seen_Data_Leaks: data?.phone_data_leaks_first_seen ?? null,
              Phone_No_Last_Seen_Data_Leaks: data?.phone_data_leaks_last_seen ?? null,
              Data_Leak_Phone_Numbers: data?.sl_data?.phones ?? null,
              Data_Leak_Emails: data?.sl_data?.emails ?? null,
              Data_Leak_Full_Names: data?.sl_data?.full_names ?? null,
              Data_Leak_Aliases_or_Alternate_Names: data?.sl_data?.aliases ?? null,
              Data_Leak_Compromised_Accounts: data?.sl_data?.accounts ?? null,
              Data_Leak_Physical_Addresses: data?.sl_data?.addresses ?? null,
              Data_Leak_Gender_Information: data?.sl_data?.genders ?? null,
              Data_Leak_Date_of_Birth: data?.sl_data?.birthdays ?? null,
            };

            aggregateData.SocialMedia = {
              SocialApps: {
                // Facebook
                Facebook_Account_URL: data?.profiles?.facebook?.[0]?.account_url ?? null,
                Facebook_Followers_Count:
                  data?.profiles?.facebook?.[0]?.followers_count?.toString() ?? null,
                Facebook_Fullname: data?.profiles?.facebook?.[0]?.fullname ?? null,
                Facebook_Created_At: data?.profiles?.facebook?.[0]?.created_at ?? null, // not in response
                Facebook_Location: data?.profiles?.facebook?.[0]?.location ?? null,
                Facebook_Location_From: data?.profiles?.facebook?.[0]?.location_from ?? null,
                Facebook_Photo: data?.profiles?.facebook?.[0]?.photo ?? null,
                Facebook_Probability: data?.profiles?.facebook?.[0]?.probability ?? null,
                Facebook_Username: data?.profiles?.facebook?.[0]?.username ?? null,

                // Github
                Github_Id: data?.profiles?.github?.[0]?.id ?? null,
                Github_Account_URL: data?.profiles?.github?.[0]?.account_url ?? null,
                Github_Created_At: data?.profiles?.github?.[0]?.created_at ?? null,
                Github_Fullname: data?.profiles?.github?.[0]?.fullname ?? null,
                Github_Photo: data?.profiles?.github?.[0]?.photo ?? null,
                Github_Username: data?.profiles?.github?.[0]?.username ?? null,
                Github_Gravatar_Id: data?.profiles?.github?.[0]?.gravatar_id ?? null,
                Github_Type: data?.profiles?.github?.[0]?.github_type ?? null,
                Github_Site_Admin: data?.profiles?.github?.[0]?.site_admin ?? null,
                Github_Company: data?.profiles?.github?.[0]?.company ?? null,
                Github_Blog: data?.profiles?.github?.[0]?.blog ?? null,
                Github_Location: data?.profiles?.github?.[0]?.location ?? null,
                Github_Email: data?.profiles?.github?.[0]?.email ?? null,
                Github_Hireable: data?.profiles?.github?.[0]?.hireable ?? null,
                Github_Bio: data?.profiles?.github?.[0]?.bio ?? null,
                Github_Twitter_Username: data?.profiles?.github?.[0]?.twitter_username ?? null,
                Github_Public_Repos: data?.profiles?.github?.[0]?.public_repos ?? null,
                Github_Public_Gists: data?.profiles?.github?.[0]?.public_gists ?? null,
                Github_Follower: data?.profiles?.github?.[0]?.follower ?? null,
                Github_Following: data?.profiles?.github?.[0]?.following ?? null,
                Github_Updated_At: data?.profiles?.github?.[0]?.updated_at ?? null,

                // Google
                Google_Id: data?.profiles?.google?.[0]?.id ?? null,
                Google_Fullname: data?.profiles?.google?.[0]?.fullname ?? null,
                Google_Maps_Actions: data?.profiles?.google?.[0]?.maps_actions ?? null,
                Google_Maps_Actions_Address:
                  data?.profiles?.google?.[0]?.maps_action_address ?? null,
                Google_Maps_Actions_Name: data?.profiles?.google?.[0]?.maps_action_name ?? null,
                Google_Maps_Actions_URL: data?.profiles?.google?.[0]?.maps_action_url ?? null,
                Google_Maps_Stats: data?.profiles?.google?.[0]?.maps_stats ?? null,
                Google_Photo: data?.profiles?.google?.[0]?.photo ?? null,
                Google_Gender: data?.profiles?.google?.[0]?.gender ?? null,
                Google_Created_At: data?.profiles?.google?.[0]?.created_at ?? null,

                // Gravatar
                Gravater_Account_URL: data?.profiles?.gravater?.[0]?.account_url ?? null,
                Gravater_Fullname: data?.profiles?.gravater?.[0]?.fullname ?? null,
                Gravater_Photo: data?.profiles?.gravatar?.[0]?.photo ?? null,
                Gravatar_Username: data?.profiles?.gravater?.[0]?.username ?? null,

                // Instagram
                Instagram_Fullname: data?.profiles?.instagram?.[0]?.fullname ?? null,
                Instagram_Account_URL: data?.profiles?.instagram?.[0]?.account_url ?? null,
                Instagram_Followers_Count:
                  data?.profiles?.instagram?.[0]?.followers_count?.toString() ?? null,
                Instagram_Following_Count:
                  data?.profiles?.instagram?.[0]?.following_count?.toString() ?? null,
                Instagram_Latest_Reel_Media: null,
                Instagram_Photo: data?.profiles?.instagram?.[0]?.photo ?? null,
                Instagram_Posts: data?.profiles?.instagram?.[0]?.posts?.toString() ?? null,
                Instagram_Username: data?.profiles?.instagram?.[0]?.username ?? null,
                Instagram_Is_Verified: null,
                Instagram_Probability:
                  data?.profiles?.instagram?.[0]?.probability?.toString() ?? null,
                Instagram_Fbid: data?.profiles?.instagram?.[0]?.fbid ?? null,
                Instagram_Business_Contact_Method: null,
                Instagram_Is_Business_Account:
                  data?.profiles?.instagram?.[0]?.is_business_account?.toString() ?? null,

                // Telegram
                Telegram_Id: data?.profiles?.telegram?.[0]?.id ?? null,
                Telegram_Username: data?.profiles?.telegram?.[0]?.username ?? null,
                Telegram_Fullname: data?.profiles?.telegram?.[0]?.fullname ?? null,
                Telegram_Photo: data?.profiles?.telegram?.[0]?.photo ?? null,
                Telegram_Bio: data?.profiles?.telegram?.[0]?.bio ?? null,
                Telegram_Description: data?.profiles?.telegram?.[0]?.description ?? null,
                Telegram_Is_Verified: data?.profiles?.telegram?.[0]?.is_verified ?? null,
                Telegram_Is_Scam: data?.profiles?.telegram?.[0]?.is_scam ?? null,
                Telegram_Is_Fake: data?.profiles?.telegram?.[0]?.is_fake ?? null,
                Telegram_Status: data?.profiles?.telegram?.[0]?.status ?? null,
                Telegram_Premium: data?.profiles?.telegram?.[0]?.premium ?? null,
                Telegram_Can_Be_Called: data?.profiles?.telegram?.[0]?.can_be_called ?? null,
                Telegram_Support_Video_Calls:
                  data?.profiles?.telegram?.[0]?.support_video_call ?? null,
                Telegram_Has_Private_Calls:
                  data?.profiles?.telegram?.[0]?.has_private_calls ?? null,
                Telegram_Is_Blocked: data?.profiles?.telegram?.[0]?.is_blockeds ?? null,
                Telegram_Last_Seen: data?.profiles?.telegram?.[0]?.last_seen ?? null,

                // TrueCaller
                True_Caller_Comments_Count:
                  data?.profiles?.true_caller?.[0]?.comments_count ?? null,
                True_Caller_Fullname: data?.profiles?.true_caller?.[0]?.fullname ?? null,
                True_Caller_Photo: data?.profiles?.true_caller?.[0]?.photo ?? null,
                True_Caller_Birthday: data?.profiles?.true_caller?.[0]?.birthday ?? null,
                True_Caller_Gender: data?.profiles?.true_caller?.[0]?.gender ?? null,
                True_Caller_Country_Code: data?.profiles?.true_caller?.[0]?.country_code ?? null,
                True_Caller_Timezone: data?.profiles?.true_caller?.[0]?.timezone ?? null,
                True_Caller_Address: data?.profiles?.true_caller?.[0]?.address ?? null,
                True_Caller_City: data?.profiles?.true_caller?.[0]?.city ?? null,
                True_Caller_Street: data?.profiles?.true_caller?.[0]?.street ?? null,
                True_Caller_Zipcode: data?.profiles?.true_caller?.[0]?.zipcode ?? null,
                True_Caller_Internet_Addresses:
                  data?.profiles?.true_caller?.[0]?.internet_addresses ?? null,
                True_Caller_Company: data?.profiles?.true_caller?.[0]?.company ?? null,
                True_Caller_Position: data?.profiles?.true_caller?.[0]?.position ?? null,
                True_Caller_Operator: data?.profiles?.true_caller?.[0]?.operator ?? null,
                True_Caller_Top_Spammed_Countries:
                  data?.profiles?.true_caller?.[0]?.top_spammed_countries ?? null,
                True_Caller_Spam_Categories:
                  data?.profiles?.true_caller?.[0]?.spam_categories ?? null,
                True_Caller_Links: data?.profiles?.true_caller?.[0]?.links ?? null,

                // Twitter
                Twitter_Id: data?.profiles?.twitter?.[0]?.id ?? null,
                Twitter_Account_URL: data?.profiles?.twitter?.[0]?.account_url ?? null,
                Twitter_Created_At: data?.profiles?.twitter?.[0]?.created_at ?? null,
                Twitter_Followers_Count: data?.profiles?.twitter?.[0]?.followers_count ?? null,
                Twitter_Following_Count: data?.profiles?.twitter?.[0]?.following_count ?? null,
                Twitter_Fullname: data?.profiles?.twitter?.[0]?.fullname ?? null,
                Twitter_Is_Verified: data?.profiles?.twitter?.[0]?.is_verified ?? null,
                Twitter_Location: data?.profiles?.twitter?.[0]?.location ?? null,
                Twitter_Photo: data?.profiles?.twitter?.[0]?.photo ?? null,
                Twitter_Probability: data?.profiles?.twitter?.[0]?.probability ?? null,
                Twitter_Username: data?.profiles?.twitter?.[0]?.username ?? null,
                Twitter_Tweet_Count: data?.profiles?.twitter?.[0]?.tweet_count ?? null,
                Twitter_Media_Count: data?.profiles?.twitter?.[0]?.media_count ?? null,
                Twitter_Favorite_Count: data?.profiles?.twitter?.[0]?.favorite_count ?? null,
                Twitter_List_Count: data?.profiles?.twitter?.[0]?.list_count ?? null,
                Twitter_Birthday: data?.profiles?.twitter?.[0]?.birthday ?? null,
                Twitter_Is_Blue_Verified: data?.profiles?.twitter?.[0]?.is_blue_verifies ?? null,
                Twitter_Verified_Type: data?.profiles?.twitter?.[0]?.verifies_type ?? null,
                Twitter_Is_Default: data?.profiles?.twitter?.[0]?.is_default ?? null,
                Twitter_Is_Protected: data?.profiles?.twitter?.[0]?.is_protected ?? null,

                // Youtube
                Youtube_Alias: data?.profiles?.youtube?.[0]?.alias ?? null,
                Youtube_Fullname: data?.profiles?.youtube?.[0]?.fullname ?? null,
                Youtube_Account_URL: data?.profiles?.youtube?.[0]?.account_url ?? null,
                Youtube_Created_At: data?.profiles?.youtube?.[0]?.created_at?.toString() ?? null,
                Youtube_Followers_Count:
                  data?.profiles?.youtube?.[0]?.followers_count?.toString() ?? null,
                Youtube_Photo: data?.profiles?.youtube?.[0]?.photo ?? null,
                Youtube_Probability: data?.profiles?.youtube?.[0]?.probability?.toString() ?? null,

                // Paypal
                Paypal_Name: data?.profiles?.paypal?.[0]?.name ?? null,
                Paypal_Currency: data?.profiles?.paypal?.[0]?.currency ?? null,
                Paypal_Location: data?.profiles?.paypal?.[0]?.location ?? null,
              },

              Linkedin: {
                Lindedin_Email: data?.profiles?.lindedin?.[0]?.email ?? null, // not in response
                Linkedin_Account_URL: data?.profiles?.linkedin?.[0]?.account_url ?? null,
                Lindedin_Created_At: data?.profiles?.linkedin?.[0]?.created_at?.toString() ?? null,
                Linkedin_Followers_Count: data?.profiles?.linkedin?.[0]?.followers_count ?? null,
                Linkedin_Friends_Count: Number.isNaN(
                  Number(data?.profiles?.linkedin?.[0]?.friends_count),
                )
                  ? null
                  : Number(data?.profiles?.linkedin?.[0]?.friends_count),
                Linkedin_Fullname: data?.profiles?.linkedin?.[0]?.fullname ?? null,
                Linkedin_Username: data?.profiles?.linkedin?.[0]?.username ?? null,
                Linkedin_Photo: data?.profiles?.linkedin?.[0]?.photo ?? null,
                Lindedin_Occupation: data?.profiles?.linkedin?.[0]?.occupation ?? null,
                Lindedin_Industry: data?.profiles?.linkedin?.[0]?.industry ?? null,
                Linkedin_Company: data?.profiles?.linkedin?.[0]?.company ?? null,
                Linkedin_Position: data?.profiles?.linkedin?.[0]?.position ?? null,
                Linkedin_Experience_Count:
                  data?.profiles?.linkedin?.[0]?.experience?.length ?? null,
                Lindedin_Education_Title: data?.profiles?.linkedin?.[0]?.education_title ?? null,
                Linkedin_Education_Count: data?.profiles?.linkedin?.[0]?.education?.length ?? null,
                Linkedin_Location: data?.profiles?.linkedin?.[0]?.location ?? null,
                Linkedin_Description: data?.profiles?.linkedin?.[0]?.description ?? null, // not present in response
                Linkedin_Probability: data?.profiles?.linkedin?.[0]?.probability ?? null,
              },
            };
            console.log('xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx', aggregateData);
            this.logger.log('Completed Mapping social links data');
            return;
          } else {
            this.logger.debug(
              `Status is IN_PROGRESS. Retrying in 10 seconds... (${attempts + 1}/${maxAttempts})`,
            );
            await this.sleep(10000);
          }
        } catch (error) {
          this.logger.error(error, 'Error in follow-up social link request');
          throw new Error('Follow-up Social Link API call failed');
        }

        attempts++;
      }

      throw new Error('Max retries reached. Social link data still in progress.');
    } catch (err) {
      this.logger.error(err, 'Error in SocialLinksCollector');
      throw err;
    }
  }
}
