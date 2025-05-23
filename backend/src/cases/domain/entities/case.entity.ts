import { InferInsertModel, InferSelectModel } from 'drizzle-orm';
import { caseRules, caseSummaryInfo, caseTable } from 'src/db/schema';

export type CaseEntity = InferSelectModel<typeof caseTable>;
export type CreateCaseEntity = InferInsertModel<typeof caseTable>;
