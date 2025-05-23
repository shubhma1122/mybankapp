import { InferSelectModel } from 'drizzle-orm';
import { caseSummaryInfo } from 'src/db/schema';

export type GetCaseSummaryInfoEntity = InferSelectModel<typeof caseSummaryInfo>;
