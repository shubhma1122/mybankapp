CREATE TABLE "all_rules" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" varchar(100),
	"description" text,
	"category" varchar(100),
	"weightage" integer DEFAULT 0,
	"isCustom" boolean DEFAULT false,
	"blocker" boolean DEFAULT false,
	"rulesJson" jsonb
);
--> statement-breakpoint
CREATE TABLE "assignee" (
	"id" serial PRIMARY KEY NOT NULL,
	"assignee" varchar(255)
);
--> statement-breakpoint
CREATE TABLE "caserules" (
	"id" serial PRIMARY KEY NOT NULL,
	"caseid" integer NOT NULL,
	"ruleid" integer NOT NULL,
	"score" real
);
--> statement-breakpoint
CREATE TABLE "case_summary_info" (
	"id" serial PRIMARY KEY NOT NULL,
	"darkrednew" integer DEFAULT 0 NOT NULL,
	"darkredopened" integer DEFAULT 0 NOT NULL,
	"darkredinprogress" integer DEFAULT 0 NOT NULL,
	"darkredclosed" integer DEFAULT 0 NOT NULL,
	"rednew" integer DEFAULT 0 NOT NULL,
	"redopened" integer DEFAULT 0 NOT NULL,
	"redinprogress" integer DEFAULT 0 NOT NULL,
	"redclosed" integer DEFAULT 0 NOT NULL,
	"ambernew" integer DEFAULT 0 NOT NULL,
	"amberopened" integer DEFAULT 0 NOT NULL,
	"amberinprogress" integer DEFAULT 0 NOT NULL,
	"amberclosed" integer DEFAULT 0 NOT NULL,
	"greennew" integer DEFAULT 0 NOT NULL,
	"greenopened" integer DEFAULT 0 NOT NULL,
	"greeninprogress" integer DEFAULT 0 NOT NULL,
	"greenclosed" integer DEFAULT 0 NOT NULL,
	"darkgreennew" integer DEFAULT 0 NOT NULL,
	"darkgreenopened" integer DEFAULT 0 NOT NULL,
	"darkgreeninprogress" integer DEFAULT 0 NOT NULL,
	"darkgreenclosed" integer DEFAULT 0 NOT NULL,
	"totalnewcase" integer DEFAULT 0 NOT NULL,
	"totalopenedcase" integer DEFAULT 0 NOT NULL,
	"totalinprogresscase" integer DEFAULT 0 NOT NULL,
	"totalclosedcase" integer DEFAULT 0 NOT NULL
);
--> statement-breakpoint
CREATE TABLE "case" (
	"id" serial PRIMARY KEY NOT NULL,
	"sessionId" varchar(100),
	"visitorId" varchar(100),
	"assignee" varchar(255),
	"riskcategory" varchar(100),
	"leadid" varchar(255),
	"lastaction" varchar(255),
	"overallscore" integer,
	"status" varchar(255) DEFAULT 'New',
	"createdat" date DEFAULT now(),
	"createdTime" varchar,
	"updatedat" date,
	"casenote" text,
	"endtime" date,
	"closedtime" date
);
--> statement-breakpoint
CREATE TABLE "event" (
	"id" serial PRIMARY KEY NOT NULL,
	"uniqueid" varchar(255) NOT NULL,
	"visitorid" varchar(255) NOT NULL,
	"sessionid" varchar(255) NOT NULL,
	"name" varchar(255),
	"datapoints" jsonb,
	"createdat" timestamp
);
--> statement-breakpoint
CREATE TABLE "tenant" (
	"id" serial PRIMARY KEY NOT NULL,
	"tenantName" varchar(255) NOT NULL,
	"ruleUpdationTime" timestamp with time zone DEFAULT now(),
	"isActive" boolean DEFAULT true NOT NULL,
	"createdAt" timestamp with time zone DEFAULT now() NOT NULL,
	"updatedAt" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "tenant_tenantName_unique" UNIQUE("tenantName")
);
--> statement-breakpoint
CREATE TABLE "user" (
	"id" serial PRIMARY KEY NOT NULL,
	"username" varchar(255) NOT NULL,
	"email" varchar(255),
	"password" varchar(255) NOT NULL,
	"isActive" boolean DEFAULT true NOT NULL,
	"lastLogin" timestamp with time zone,
	"createdAt" timestamp with time zone DEFAULT now() NOT NULL,
	"updatedAt" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "user_username_unique" UNIQUE("username"),
	CONSTRAINT "user_email_unique" UNIQUE("email")
);
--> statement-breakpoint
CREATE TABLE "web_data_aggregation" (
	"uniqueid" varchar(50) NOT NULL,
	"createdat" timestamp,
	"visitorid" varchar(100) NOT NULL,
	"sessionid" varchar(100) NOT NULL,
	"identitiesjson" jsonb,
	"darknetjson" jsonb,
	"bargadDatajson" jsonb,
	"enricherjson" jsonb,
	CONSTRAINT "web_data_aggregation_uniqueid_sessionid_visitorid_pk" PRIMARY KEY("uniqueid","sessionid","visitorid")
);
--> statement-breakpoint
CREATE TABLE "whitelistedhost" (
	"id" serial PRIMARY KEY NOT NULL,
	"uniqueid" varchar(255),
	"host" varchar(255)
);
--> statement-breakpoint
ALTER TABLE "caserules" ADD CONSTRAINT "caserules_caseid_case_id_fk" FOREIGN KEY ("caseid") REFERENCES "public"."case"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "caserules" ADD CONSTRAINT "caserules_ruleid_all_rules_id_fk" FOREIGN KEY ("ruleid") REFERENCES "public"."all_rules"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "idx_user_event" ON "event" USING btree ("uniqueid","visitorid","sessionid");--> statement-breakpoint
CREATE INDEX "unique_visitor_session_idx" ON "web_data_aggregation" USING btree ("uniqueid","visitorid","sessionid");