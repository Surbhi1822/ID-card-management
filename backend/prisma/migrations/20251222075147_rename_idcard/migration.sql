/*
  Warnings:

  - You are about to drop the `IDCardRequest` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "IDCardRequest" DROP CONSTRAINT "IDCardRequest_userId_fkey";

-- DropTable
DROP TABLE "IDCardRequest";

-- CreateTable
CREATE TABLE "IdCardRequest" (
    "id" TEXT NOT NULL,
    "patientName" TEXT NOT NULL,
    "patientId" TEXT NOT NULL,
    "phoneNumber" TEXT NOT NULL,
    "address" TEXT NOT NULL,
    "wardNo" TEXT NOT NULL,
    "medicalOfficer" TEXT NOT NULL,
    "status" "Status" NOT NULL DEFAULT 'PENDING',
    "userId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "IdCardRequest_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "IdCardRequest" ADD CONSTRAINT "IdCardRequest_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
