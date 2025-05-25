
import { InferInsertModel, InferSelectModel } from 'drizzle-orm';
import { caseSummaryInfo } from 'src/db/schema';

export type GetCaseSummaryInfoEntity = InferSelectModel<typeof caseSummaryInfo>;
export type UpdateCaseSummaryEntity = InferInsertModel<typeof caseSummaryInfo>;
