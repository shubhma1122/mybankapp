export interface IdentitiesEmailDto {
  Email_First_Seen_Date?: string;
  Email_Linked_To_This_ID?: number;
  Email_Temporary?: boolean;
  Email_User_Name?: string;
  Email_Linked_To_Phone_Nos?: string;
  Email_Generic?: boolean;
  Email_Popular_Domain?: boolean;
  Email_Human_First_Seen?: string;
  Email_First_Seen?: string; //need to change
  Email_Activity?: string;
  Email_Spam_Trap_Score?: string;
  Email_Frequent_Complaint_History?: boolean;
  Email_Suspicious?: boolean;
  Email_Recent_Abuse_Activity?: boolean;
  Email_Fraud_Score?: number;
  Email_Domain_Activity?: string;
  Email_Domain_Trust?: string;
  Email_Domain_Corrected?: string;
  Email_Reachable_Score?: number;
  Email_Overall_Risk_Score?: number;
  Email_Risky_Extension?: boolean;
  Email_Sender_Validation?: boolean;
  Email_Phishing?: boolean;
  Email_Mail_Exchange?: string;
  Email_Valid?: boolean;
  Email_Be_Delivered?: string;
  Email_Domain_Age?: number;
}

export interface IdentitiesPhoneDto {
  Phone_No_Linked?: number;
  Phone_No_Valid?: boolean;
  Phone_No_Linked_To_Email?: string | null;
  Phone_No_User_Name?: string;
  Phone_No_Line_Type?: string;
  Phone_No_Fraud_Score?: number;
  Phone_No_Recent_Abuse_Activity?: boolean;
  Phone_No_Spammer?: boolean;
  Phone_No_Internet_Based?: string | null;
  Phone_No_Prepaid?: boolean;
  Phone_No_Risky_Activity?: boolean;
  Phone_No_Active?: boolean;
  Phone_No_Country?: string;
  Phone_No_City?: string;
  Phone_No_Region?: string;
  Phone_No_Zip_Code?: string;
  Phone_No_Timezone?: string;
}

export interface IdentitiesIpDto {
  IP_Hostname?: string;
  IP_Country?: string;
  IP_City?: string;
  IP_Region?: string;
  IP_Time_zone?: string;
  IP_Connection_Type?: string;
  IP_Latitude?: number;
  IP_Longitude?: number;
  IP_Internet_Service_Provider?: string;
  IP_Organization?: string;
  IP_ASN?: number;
  IP_Proxy?: boolean;
  IP_Virtual_Private_Network?: boolean;
  IP_TOR_Network?: boolean;
  IP_Recent_Fraud?: boolean;
  IP_Recent_Bot_Activity?: boolean;
  IP_Crawler_Activity?: boolean;
  IP_Frequent_Fraud_History?: boolean;
  IP_High_Risk_Attack_Record?: boolean;
  IP_Shared_By_Many_Users?: boolean;
  IP_Dynamic_Connection?: boolean;
  IP_Trusted?: boolean;
  IP_Quality?: number;
}

//change name IdentitiesCategoryDto
export interface IdentitiesCategoryDto {
  Email: IdentitiesEmailDto;
  Phone: IdentitiesPhoneDto;
  Ip: IdentitiesIpDto;
}
