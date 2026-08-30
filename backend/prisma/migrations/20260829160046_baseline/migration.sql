/*
  Warnings:

  - You are about to drop the column `galleryImage1` on the `experiences` table. All the data in the column will be lost.
  - You are about to drop the column `galleryImage2` on the `experiences` table. All the data in the column will be lost.
  - You are about to drop the column `galleryImage3` on the `experiences` table. All the data in the column will be lost.
  - You are about to drop the column `inclusionsTitle` on the `experiences` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "experiences" DROP COLUMN "galleryImage1",
DROP COLUMN "galleryImage2",
DROP COLUMN "galleryImage3",
DROP COLUMN "inclusionsTitle",
ADD COLUMN     "sections" JSONB DEFAULT '[]';
