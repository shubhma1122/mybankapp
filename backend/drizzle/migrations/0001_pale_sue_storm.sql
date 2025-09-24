ALTER TABLE "web_data_aggregation" RENAME COLUMN "enricherjson" TO "relationshipnetworkjson";--> statement-breakpoint
DROP INDEX "idx_user_event";--> statement-breakpoint
ALTER TABLE "case" ADD COLUMN "graphCaseId" varchar(100);--> statement-breakpoint
CREATE INDEX "idx_user_event" ON "event" USING btree ("visitorid","sessionid");--> statement-breakpoint
ALTER TABLE "event" DROP COLUMN "uniqueid";