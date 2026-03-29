/*
  Warnings:

  - The primary key for the `room_pricing` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `price` on the `room_pricing` table. All the data in the column will be lost.
  - Added the required column `doubleOccupancy` to the `room_pricing` table without a default value. This is not possible if the table is not empty.
  - Added the required column `singleOccupancy` to the `room_pricing` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `room_pricing` DROP PRIMARY KEY,
    DROP COLUMN `price`,
    ADD COLUMN `blockReason` TEXT NULL,
    ADD COLUMN `doubleOccupancy` DECIMAL(10, 2) NOT NULL,
    ADD COLUMN `isAvailable` BOOLEAN NOT NULL DEFAULT true,
    ADD COLUMN `isBlocked` BOOLEAN NOT NULL DEFAULT false,
    ADD COLUMN `minimumStay` INTEGER NULL DEFAULT 1,
    ADD COLUMN `singleOccupancy` DECIMAL(10, 2) NOT NULL,
    MODIFY `id` VARCHAR(191) NOT NULL,
    ADD PRIMARY KEY (`id`);

-- AlterTable
ALTER TABLE `rooms` ADD COLUMN `singleOccupancyPrice` DECIMAL(10, 2) NULL;
