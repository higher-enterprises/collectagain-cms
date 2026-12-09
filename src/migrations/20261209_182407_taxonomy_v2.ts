import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "payload"."eras" ADD COLUMN "canonical_resource_id" varchar;
  ALTER TABLE "payload"."eras" ADD COLUMN "category_slug" varchar;
  ALTER TABLE "payload"."eras" ADD COLUMN "scheme" varchar;
  ALTER TABLE "payload"."eras" ADD COLUMN "approved" boolean DEFAULT false;
  CREATE UNIQUE INDEX "eras_canonical_resource_id_idx" ON "payload"."eras" USING btree ("canonical_resource_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP INDEX "payload"."eras_canonical_resource_id_idx";
  ALTER TABLE "payload"."eras" DROP COLUMN "canonical_resource_id";
  ALTER TABLE "payload"."eras" DROP COLUMN "category_slug";
  ALTER TABLE "payload"."eras" DROP COLUMN "scheme";
  ALTER TABLE "payload"."eras" DROP COLUMN "approved";`)
}
