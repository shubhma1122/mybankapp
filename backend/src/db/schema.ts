// import { primaryKey } from 'drizzle-orm/gel-core';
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
  primaryKey,
} from 'drizzle-orm/pg-core';

//
// TABLE: web_main
//
export const event = pgTable(
  'event',
  {
    id: serial('id').primaryKey(),
    visitorId: varchar('visitorid', { length: 255 }).notNull(),
    sessionId: varchar('sessionid', { length: 255 }).notNull(),
    name: varchar('name', { length: 255 }),
    datapoints: jsonb('datapoints'),
    timestamp: timestamp('createdat'),
  },
  table => ({
    userSessionIndex: index('idx_user_event').on(table.visitorId, table.sessionId),
  }),
);

//
// TABLE: web_data_aggregation
//
export const webDataAggregation = pgTable(
  'web_data_aggregation',
  {
    uniqueId: varchar('uniqueid', { length: 50 }).notNull(),
    timestamp: timestamp('createdat'),
    visitorId: varchar('visitorid', { length: 100 }).notNull(),
    sessionId: varchar('sessionid', { length: 100 }).notNull(),
    identities: jsonb('identitiesjson'),
    darknet: jsonb('darknetjson'),
    bargadData: jsonb('bargadDatajson'),
    relationshipNetwork: jsonb('relationshipnetworkjson'),
    socialMedia: jsonb('socialmediajson'),
  },
  table => ({
    // ✅ Composite PRIMARY KEY with modern syntaxk
    pk: primaryKey({ columns: [table.uniqueId, table.sessionId, table.visitorId] }),

    // ✅ Composite INDEX
    uniqueVisitorSessionIdx: index('unique_visitor_session_idx').on(
      table.uniqueId,
      table.visitorId,
      table.sessionId,
    ),
  }),
);

//
// TABLE: all_rules
//
export const allRules = pgTable('all_rules', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 100 }),
  description: text('description'),
  category: varchar('category', { length: 100 }),
  weightage: integer('weightage').default(0), //check small int data type
  isCustom: boolean('isCustom').default(false),
  blocker: boolean('blocker').default(false),
  rulesJson: jsonb('rulesJson'),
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
  sessionId: varchar('sessionId', { length: 100 }),
  visitorId: varchar('visitorId', { length: 100 }),
  graphCaseId: varchar('graphCaseId', { length: 100 }),
  assignee: varchar('assignee', { length: 255 }),
  riskCategory: varchar('riskcategory', { length: 100 }),
  leadId: varchar('leadid', { length: 255 }), // change to leadID or lead No
  lastAction: varchar('lastaction', { length: 255 }), // change to lastAction
  overAllScore: integer('overallscore'),
  status: varchar('status', { length: 255 }).default('New'),
  createdAt: date('createdat').defaultNow(),
  createdTime: varchar('createdTime'),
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

  darkRedNew: integer('darkrednew').default(0).notNull(),
  darkRedOpened: integer('darkredopened').default(0).notNull(),
  darkRedInProgress: integer('darkredinprogress').default(0).notNull(),
  darkRedClosed: integer('darkredclosed').default(0).notNull(),

  redNew: integer('rednew').default(0).notNull(),
  redOpened: integer('redopened').default(0).notNull(),
  redInProgress: integer('redinprogress').default(0).notNull(),
  redClosed: integer('redclosed').default(0).notNull(),

  amberNew: integer('ambernew').default(0).notNull(),
  amberOpened: integer('amberopened').default(0).notNull(),
  amberInProgress: integer('amberinprogress').default(0).notNull(),
  amberClosed: integer('amberclosed').default(0).notNull(),

  greenNew: integer('greennew').default(0).notNull(),
  greenOpened: integer('greenopened').default(0).notNull(),
  greenInProgress: integer('greeninprogress').default(0).notNull(),
  greenClosed: integer('greenclosed').default(0).notNull(),

  darkGreenNew: integer('darkgreennew').default(0).notNull(),
  darkGreenOpened: integer('darkgreenopened').default(0).notNull(),
  darkGreenInProgress: integer('darkgreeninprogress').default(0).notNull(),
  darkGreenClosed: integer('darkgreenclosed').default(0).notNull(),

  totalNewCase: integer('totalnewcase').default(0).notNull(),
  totalOpenedCase: integer('totalopenedcase').default(0).notNull(),
  totalInProgressCase: integer('totalinprogresscase').default(0).notNull(),
  totalClosedCase: integer('totalclosedcase').default(0).notNull(),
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

// tenant table
export const tenant = pgTable('tenant', {
  id: serial('id').primaryKey(), // Auto-incrementing tenant ID

  tenantName: varchar('tenantName', { length: 255 }).notNull().unique(), // Required tenant name

  ruleUpdationTime: timestamp('ruleUpdationTime', { withTimezone: true }).defaultNow(), // Last rule update timestamp

  isActive: boolean('isActive').notNull().default(true), // Optional: Enable/disable tenant

  createdAt: timestamp('createdAt', { withTimezone: true }).notNull().defaultNow(),

  updatedAt: timestamp('updatedAt', { withTimezone: true }).notNull().defaultNow(),
});
