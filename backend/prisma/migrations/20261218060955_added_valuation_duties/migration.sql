-- CreateTable
CREATE TABLE "ValuationDuties" (
    "id" TEXT NOT NULL,
    "userId" INTEGER NOT NULL,
    "sem" "Sem" NOT NULL,
    "year" CHAR(4) NOT NULL,
    "dayCount" INTEGER NOT NULL,

    CONSTRAINT "ValuationDuties_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "ValuationDuties_userId_sem_year_key" ON "ValuationDuties"("userId", "sem", "year");

-- AddForeignKey
ALTER TABLE "ValuationDuties" ADD CONSTRAINT "ValuationDuties_userId_fkey" FOREIGN KEY ("userId") REFERENCES "TsUser"("userId") ON DELETE RESTRICT ON UPDATE CASCADE;
