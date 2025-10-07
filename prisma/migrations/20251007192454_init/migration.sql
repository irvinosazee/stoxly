-- CreateTable
CREATE TABLE "Investment" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "stockSymbol" TEXT NOT NULL,
    "stockName" TEXT NOT NULL,
    "buyPrice" REAL NOT NULL,
    "quantity" REAL NOT NULL,
    "investedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
