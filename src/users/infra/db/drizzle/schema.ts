import { pgTable, text, uuid } from 'drizzle-orm/pg-core';

export const users = pgTable('tbl_users', {
  id: uuid('user_id').primaryKey(),
  email: text('email').unique('uq_user_email').notNull(),
  password: text('password').notNull(),
});
