export interface UpdateCaseStatusActionDto {
  currentStatus: string | null;
  updateStatus: string | null;
  updateAction: string | null;
  riskCategory: string;
  caseNote: string | null;
}
