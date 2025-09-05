export interface UserData {
  leadId: string;
  visitorId: string;
  sessionId: string;
  caseId?: string | null;
  graphCaseId?: string | null;
  ip: string;
  email: string;
  mobile: string;
  imei?: number | null;
  truecaller_pincode?: number | null;
  riskCategory?: string | null;
  disposable?: boolean | null;
  prepaid?: boolean | null;
  wifiHistory?: string | null;
  trueCallerPincode?: string | null;
}

export interface Path {
  path: any;
  edgeWeights: number[];
  totalWeight: number;
  pathLength: number;
  efrScore: number;
}

export interface RelationshipNetworkDto {
  EFR_Score: number | null;
  Mobile_Score: number | null;
  Email_Score: number | null;
  Device_Score: number | null;
  Ip_Score: number | null;
}
