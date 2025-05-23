import { InferInsertModel, InferSelectModel } from 'drizzle-orm';
import { caseRules } from 'src/db/schema';

export type CaseRulesEntity = InferSelectModel<typeof caseRules>;
export type CreateCaseRulesEntity = InferInsertModel<typeof caseRules>;
