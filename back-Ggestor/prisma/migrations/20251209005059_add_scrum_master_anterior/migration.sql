-- AlterTable
ALTER TABLE "change_requests" ADD COLUMN     "scrumMasterAnteriorId" TEXT;

-- AddForeignKey
ALTER TABLE "change_requests" ADD CONSTRAINT "change_requests_scrumMasterAnteriorId_fkey" FOREIGN KEY ("scrumMasterAnteriorId") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;
