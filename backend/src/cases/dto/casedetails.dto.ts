import { CaseDto } from './case.dto';

export interface CaseDetailsDto {
  caseData: CaseDto;
  caseRules: CaseRules[];
}

interface CaseRules {
  category?: string | null;
  isCustom?: boolean | null;
  name?: string | null;
  score?: number | null;
  isBlocker?: boolean | null;
  description?: string | null;
}
