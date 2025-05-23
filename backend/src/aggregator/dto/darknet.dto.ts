export interface DarknetDto {
  data_leaks_first_seen?: String;
  data_leaks_last_seen?: String;
  data_leaks_count?: Number;
  data_leaks_phone_list?: [
    {
      name: String;
      title: String;
      breach_date: String;
      pwn_count: String;
      logo_path: String;
    },
  ];
  data_leaks_email_list?: [
    {
      name: String;
      title: String;
      breach_date: String;
      pwn_count: String;
      logo_path: String;
    },
  ];
}
