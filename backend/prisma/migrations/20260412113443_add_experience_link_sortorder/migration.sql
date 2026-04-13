-- AlterTable
ALTER TABLE "experiences" ADD COLUMN     "link" TEXT,
ADD COLUMN     "sortOrder" INTEGER NOT NULL DEFAULT 0;
