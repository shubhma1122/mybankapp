export interface OnboardingUserDto {
  visitorId: string;
  sessionId: string;
  uniqueId: string;
  email: string;
  ip: string;
  graphCaseId?:string;
}