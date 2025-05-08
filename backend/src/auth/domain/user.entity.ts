import { InferInsertModel, InferSelectModel } from 'drizzle-orm';
import { users } from '../../db/schema'; // Assuming you have a `users` table exported from a schema file

export type User = InferSelectModel<typeof users>;
export type newUser = InferInsertModel<typeof users>;
