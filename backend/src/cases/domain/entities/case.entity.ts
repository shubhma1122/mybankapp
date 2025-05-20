import { InferInsertModel, InferSelectModel } from 'drizzle-orm';
import { caseRules, caseTable } from 'src/db/schema';

export type CaseEntity = InferSelectModel<typeof caseTable>;
export type CreateCase = InferInsertModel<typeof caseTable>;
export type CreateCaseRules = InferInsertModel<typeof caseRules>;
