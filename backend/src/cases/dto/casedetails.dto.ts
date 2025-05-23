import { CaseDto } from './case.dto';

export interface CaseDetailsDto {
  caseData: CaseDto;
  caseRules: CaseRules[];
}

interface CaseRules {
  category: string;
  isCustom: boolean;
  name: string;
  score: number;
  isBlocker: boolean;
  description: string;
}
