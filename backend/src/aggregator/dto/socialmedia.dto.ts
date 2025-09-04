// export interface ExtendedDataDto {
//   alias: string | null;
//   nickname: string | null;
//   mother_name: string | null;
//   brand: string | null;
//   device_serial_number: number | null;
//   profile_youtube: string | null;
//   profile_facebook: string | null;
//   profile_twitter: string | null;
//   profile_yahoo: string | null;
//   profile_telegram: string | null;
//   profile_skype: string | null;
//   profile_paypal: string | null;
//   profile_linkedin: string | null;
//   profile_instagram: string | null;
//   profile_google: string | null;
//   profile_github: string | null;
//   profile_amazon: string | null;
// }

export interface SocialAppsDto {
  Facebook_Account_URL?: string | null;
  Facebook_Followers_Count?: string | null;
  Facebook_Fullname?: string | null;
  Facebook_Created_At?: string | null;
  Facebook_Location?: string | null;
  Facebook_Location_From?: string | null;
  Facebook_Photo?: string | null;
  Facebook_Probability?: string | null;
  Facebook_Username?: string | null;

  Github_Id?: string | null;
  Github_Account_URL?: string | null;
  Github_Created_At?: string | null;
  Github_Fullname?: string | null;
  Github_Photo?: string | null;
  Github_Username?: string | null;
  Github_Gravatar_Id?: string | null;
  Github_Type?: string | null;
  Github_Site_Admin?: string | null;
  Github_Company?: string | null;
  Github_Blog?: string | null;
  Github_Location?: string | null;
  Github_Email?: string | null;
  Github_Hireable?: string | null;
  Github_Bio?: string | null;
  Github_Twitter_Username?: string | null;
  Github_Public_Repos?: string | null;
  Github_Public_Gists?: string | null;
  Github_Follower?: string | null;
  Github_Following?: string | null;
  Github_Updated_At?: string | null;

  Google_Id?: string | null;
  Google_Fullname?: string | null;
  Google_Maps_Actions?: string | null;
  Google_Maps_Actions_Address?: string | null;
  Google_Maps_Actions_Name?: string | null;
  Google_Maps_Actions_URL?: string | null;
  Google_Maps_Stats?: string | null;
  Google_Photo?: string | null;
  Google_Gender?: string | null;
  Google_Created_At?: string | null;

  Gravater_Account_URL?: string | null;
  Gravater_Fullname?: string | null;
  Gravater_Photo?: string | null;
  Gravatar_Username?: string | null;

  Instagram_Fullname?: string | null;
  Instagram_Account_URL?: string | null;
  Instagram_Followers_Count?: string | null;
  Instagram_Following_Count?: string | null;
  Instagram_Latest_Reel_Media?: string | null;
  Instagram_Photo?: string | null;
  Instagram_Posts?: string | null;
  Instagram_Username?: string | null;
  Instagram_Is_Verified?: string | null;
  Instagram_Probability?: string | null;
  Instagram_Fbid?: string | null;
  Instagram_Business_Contact_Method?: string | null;
  Instagram_Is_Business_Account?: string | null;

  Telegram_Id?: string | null;
  Telegram_Username?: string | null;
  Telegram_Fullname?: string | null;
  Telegram_Photo?: string | null;
  Telegram_Bio?: string | null;
  Telegram_Description?: string | null;
  Telegram_Is_Verified?: string | null;
  Telegram_Is_Scam?: string | null;
  Telegram_Is_Fake?: string | null;
  Telegram_Status?: string | null;
  Telegram_Premium?: string | null;
  Telegram_Can_Be_Called?: string | null;
  Telegram_Support_Video_Calls?: string | null;
  Telegram_Has_Private_Calls?: string | null;
  Telegram_Is_Blocked?: string | null;
  Telegram_Last_Seen?: string | null;

  True_Caller_Comments_Count?: string | null;
  True_Caller_Fullname?: string | null;
  True_Caller_Photo?: string | null;
  True_Caller_Birthday?: string | null;
  True_Caller_Gender?: string | null;
  True_Caller_Country_Code?: string | null;
  True_Caller_Timezone?: string | null;
  True_Caller_Address?: string | null;
  True_Caller_City?: string | null;
  True_Caller_Street?: string | null;
  True_Caller_Zipcode?: string | null;
  True_Caller_Internet_Addresses?: string | null;
  True_Caller_Company?: string | null;
  True_Caller_Position?: string | null;
  True_Caller_Operator?: string | null;
  True_Caller_Top_Spammed_Countries?: string | null;
  True_Caller_Spam_Categories?: string | null;
  True_Caller_Links?: string | null;

  Twitter_Id?: string | null;
  Twitter_Account_URL?: string | null;
  Twitter_Created_At?: string | null;
  Twitter_Followers_Count?: string | null;
  Twitter_Following_Count?: string | null;
  Twitter_Fullname?: string | null;
  Twitter_Is_Verified?: string | null;
  Twitter_Location?: string | null;
  Twitter_Photo?: string | null;
  Twitter_Probability?: string | null;
  Twitter_Username?: string | null;
  Twitter_Tweet_Count?: string | null;
  Twitter_Media_Count?: string | null;
  Twitter_Favorite_Count?: string | null;
  Twitter_List_Count?: string | null;
  Twitter_Birthday?: string | null;
  Twitter_Is_Blue_Verified?: string | null;
  Twitter_Verified_Type?: string | null;
  Twitter_Is_Default?: string | null;
  Twitter_Is_Protected?: string | null;

  Youtube_Alias?: string | null;
  Youtube_Fullname?: string | null;
  Youtube_Account_URL?: string | null;
  Youtube_Created_At?: string | null;
  Youtube_Followers_Count?: string | null;
  Youtube_Photo?: string | null;
  Youtube_Probability?: string | null;

  Paypal_Name?: string | null;
  Paypal_Currency?: string | null;
  Paypal_Location?: string | null;
}

export interface LinkedInDto {
  Lindedin_Email: string | null;
  Linkedin_Account_URL: string | null;
  Lindedin_Created_At: string | null;
  Linkedin_Followers_Count: number | null;
  Linkedin_Friends_Count: number | null;
  Linkedin_Fullname: string | null;
  Linkedin_Username: string | null;
  Linkedin_Photo: string | null;
  Lindedin_Occupation: string | null;
  Lindedin_Industry: string | null;
  Linkedin_Company: string | null;
  Linkedin_Position: string | null;
  Linkedin_Experience_Count: number | null;
  Lindedin_Education_Title: string | null;
  Linkedin_Education_Count: number | null;
  Linkedin_Location: string | null;
  Linkedin_Description: string | null;
  Linkedin_Probability: string | null;
}

export interface SocialMediaDto {
  SocialApps?: SocialAppsDto;
  Linkedin?: LinkedInDto;
}
