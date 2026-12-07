-- AlterTable
ALTER TABLE "BlockedSlot" ADD COLUMN "barber" TEXT;

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Appointment" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "customerName" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "email" TEXT,
    "serviceId" TEXT NOT NULL,
    "extraServices" TEXT,
    "date" DATETIME NOT NULL,
    "barber" TEXT NOT NULL DEFAULT 'ogulcan',
    "status" TEXT NOT NULL DEFAULT 'pending',
    "note" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "Appointment_serviceId_fkey" FOREIGN KEY ("serviceId") REFERENCES "Service" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_Appointment" ("createdAt", "customerName", "date", "email", "extraServices", "id", "note", "phone", "serviceId", "status", "updatedAt") SELECT "createdAt", "customerName", "date", "email", "extraServices", "id", "note", "phone", "serviceId", "status", "updatedAt" FROM "Appointment";
DROP TABLE "Appointment";
ALTER TABLE "new_Appointment" RENAME TO "Appointment";
CREATE INDEX "Appointment_date_idx" ON "Appointment"("date");
CREATE INDEX "Appointment_status_idx" ON "Appointment"("status");
CREATE INDEX "Appointment_barber_date_idx" ON "Appointment"("barber", "date");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
