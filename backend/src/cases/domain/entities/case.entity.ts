import { InferSelectModel } from 'drizzle-orm';
import { caseTable } from 'src/db/schema';

export type CaseEntity = InferSelectModel<typeof caseTable>;
