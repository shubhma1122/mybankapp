import { InferInsertModel, InferSelectModel } from 'drizzle-orm';
import { allRules } from 'src/db/schema';

export type RuleEntity = InferSelectModel<typeof allRules>;
export type AddRuleEntity = InferInsertModel<typeof allRules>;
