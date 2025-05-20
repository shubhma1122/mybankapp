import { int } from 'drizzle-orm/mysql-core';
import {
  pgTable,
  varchar,
  integer,
  serial,
  boolean,
  text,
  date,
  timestamp,
  index,
  real,
  jsonb,
} from 'drizzle-orm/pg-core';

//
// TABLE: web_main
//
export const event = pgTable(
  'event',
  {
    id: serial('id').primaryKey(),
    uniqueId: varchar('uniqueid', { length: 255 }),
    visitorId: varchar('visitorid', { length: 255 }),
    sessionId: varchar('sessionid', { length: 255 }),
    name: varchar('name', { length: 255 }),
    datapoints: jsonb('datapoints'),
    timestamp: timestamp('createdat'),
  },
  table => ({
    userSessionIndex: index('idx_user_event').on(table.uniqueId, table.visitorId, table.sessionId),
  }),
);

//
// TABLE: web_data_aggregation
//
export const webDataAggregation = pgTable('web_data_aggregation', {
  uniqueId: varchar('uniqueid', { length: 50 }).primaryKey(),
  timestamp: timestamp('createdat'),
  visitorId: varchar('visitorid', { length: 100 }),
  sessionId: varchar('sessionid', { length: 100 }),
  identities: jsonb('identitiesjson'),
  socialmedia: jsonb('socialmediajson'),
  bargadData: jsonb('bargadDatajson'),
});

//
// TABLE: all_rules
//
export const allRules = pgTable('all_rules', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 100 }),
  description: text('description'),
  category: varchar('category', { length: 100 }),
  isCustom: varchar('iscustom', { length: 100 }).default('default'), // change to isCustom as boolean value
  weightage: integer('weightage'), //check small int data type
  blocker: boolean('blocker'),
  isEditable: boolean('isEditable'), //can be removed
  isDeleteable: boolean('isDeleteable'), // can be removed
  isEnabled: boolean('isEnabled'), // can be removed
  rulesJson: jsonb('rulesJson'), // rules json
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
});

//also see for customrules

//
// TABLE: whitelisted_host
//
export const whitelistedHost = pgTable('whitelistedhost', {
  id: serial('id').primaryKey(),
  uniqueId: varchar('uniqueid', { length: 255 }),
  host: varchar('host', { length: 255 }),
});

//
// TABLE: case_table
//
export const caseTable = pgTable('case', {
  id: serial('id').primaryKey(),
  assignee: varchar('assignee', { length: 255 }),
  riskCategory: varchar('riskcategory', { length: 100 }),
  leadId: varchar('leadid', { length: 255 }), // change to leadID or lead No
  lastAction: varchar('lastaction', { length: 255 }), // change to lastAction
  overAllScore: integer('overallscore'),
  status: varchar('status', { length: 255 }).default('New'),
  createdAt: date('createdate').defaultNow(),
  updatedAt: date('updatedat'),
  caseNote: text('casenote'), // change to caseNote
  endTime: date('endtime'),
  closedTime: date('closedtime'),
});

//
// TABLE: case_rules
//
export const caseRules = pgTable('caserules', {
  id: serial('id').primaryKey(),
  caseId: integer('caseid')
    .notNull()
    .references(() => caseTable.id),
  ruleId: integer('ruleid')
    .notNull()
    .references(() => allRules.id),
  score: real('score'), // ✅ Replaced float4 with real
});

//
// TABLE: case_summary_info
//
export const caseSummaryInfo = pgTable('case_summary_info', {
  id: serial('id').primaryKey(),

  darkRedNew: integer('darkrednew').default(0),
  darkRedOpened: integer('darkredopened').default(0),
  darkRedInProgress: integer('darkredinprogress').default(0),
  darkRedClosed: integer('darkredclosed').default(0),

  redNew: integer('rednew').default(0),
  redOpened: integer('redopened').default(0),
  redInProgress: integer('redinprogress').default(0),
  redClosed: integer('redclosed').default(0),

  amberNew: integer('ambernew').default(0),
  amberOpened: integer('amberopened').default(0),
  amberInProgress: integer('amberinprogress').default(0),
  amberClosed: integer('amberclosed').default(0),

  greenNew: integer('greennew').default(0),
  greenOpened: integer('greenopened').default(0),
  greenInProgress: integer('greeninprogress').default(0),
  greenClosed: integer('greenclosed').default(0),

  lightGreenNew: integer('lightgreennew').default(0),
  lightGreenOpened: integer('lightgreenopened').default(0),
  lightGreenInProgress: integer('lightgreeninprogress').default(0),
  lightGreenClosed: integer('lightgreenclosed').default(0),

  totalNewCase: integer('totalnewcase').default(0),
  totalOpenedCase: integer('totalopenedcase').default(0),
  totalInProgressCase: integer('totalinprogresscase').default(0),
  totalClosedCase: integer('totalclosedcase').default(0),
});

//
// TABLE: assignee
//
export const assigneeTable = pgTable('assignee', {
  id: serial('id').primaryKey(),
  assignee: varchar('assignee', { length: 255 }),
});

//
// TABLE: user
//
export const users = pgTable('user', {
  id: serial('id').primaryKey(),

  username: varchar('username', { length: 255 }).notNull().unique(),

  email: varchar('email', { length: 255 }).unique(),

  password: varchar('password', { length: 255 }).notNull(),

  // role: varchar('role', { length: 50 }).notNull().default('user'),

  isActive: boolean('isActive').notNull().default(true),

  lastLogin: timestamp('lastLogin', { withTimezone: true }),

  createdAt: timestamp('createdAt', { withTimezone: true }).notNull().defaultNow(),

  updatedAt: timestamp('updatedAt', { withTimezone: true }).notNull().defaultNow(),
});
