export interface DarknetDto {
  Data_Leak_First_Seen_Date?: string; // renamed (updated casing)
  Data_Leak_Last_Seen_Date?: string; // renamed (updated casing)
  Data_Leak_Number_of_Breaches?: number; // renamed
  Email_Data_Leaks_Count?: number; // added
  Email_Data_Leaks_List?: string[]; // added
  Email_Leaks_First_Seen?: string; // added
  Email_Leaks_Last_Seen?: string; // added
  Phone_No_List_of_Data_Leaks?: string[]; // added
  Phone_No_First_Seen_Data_Leaks?: string; // added
  Phone_No_Last_Seen_Data_Leaks?: string; // added
  Data_Leak_Phone_Numbers?: string[]; // added
  Data_Leak_Emails?: string[]; // added
  Data_Leak_Full_Names?: string[]; // added
  Data_Leak_Aliases_or_Alternate_Names?: string[]; // added
  Data_Leak_Compromised_Accounts?: string[]; // added
  Data_Leak_Physical_Addresses?: string[]; // added
  Data_Leak_Gender_Information?: string[]; // added
  Data_Leak_Date_of_Birth?: string[]; // added

  // Commented legacy fields if still needed
  // data_leaks_first_seen?: String; // removed
  // data_leaks_last_seen?: String; // removed
  // data_leaks_count?: Number; // removed
  // data_leaks_phone_list?: [ // removed
  //   {
  //     name: String;
  //     title: String;
  //     breach_date: String;
  //     pwn_count: String;
  //     logo_path: String;
  //   },
  // ];
  // data_leaks_email_list?: [ // removed
  //   {
  //     name: String;
  //     title: String;
  //     breach_date: String;
  //     pwn_count: String;
  //     logo_path: String;
  //   },
  // ];
}
