/*
  Warnings:

  - The values [CANCEL] on the enum `statusOrder` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "statusOrder_new" AS ENUM ('Receive', 'Outofstock', 'Inprogress', 'Cancel');
ALTER TABLE "public"."Order" ALTER COLUMN "status" DROP DEFAULT;
ALTER TABLE "Order" ALTER COLUMN "status" TYPE "statusOrder_new" USING ("status"::text::"statusOrder_new");
ALTER TYPE "statusOrder" RENAME TO "statusOrder_old";
ALTER TYPE "statusOrder_new" RENAME TO "statusOrder";
DROP TYPE "public"."statusOrder_old";
ALTER TABLE "Order" ALTER COLUMN "status" SET DEFAULT 'Inprogress';
COMMIT;
