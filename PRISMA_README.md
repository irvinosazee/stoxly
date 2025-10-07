# Stoxly - SQLite with Prisma Setup

This project uses SQLite as the database with Prisma as the ORM.

## Database Setup

### 1. Schema

The database schema is defined in `prisma/schema.prisma` with the following model:

```prisma
model Investment {
  id            Int      @id @default(autoincrement())
  stockSymbol   String
  stockName     String
  buyPrice      Float
  quantity      Float
  investedAt    DateTime @default(now())
}
```

### 2. Available Scripts

- `pnpm run db:generate` - Generate Prisma client
- `pnpm run db:migrate` - Run database migrations
- `pnpm run db:studio` - Open Prisma Studio (database GUI)
- `pnpm run db:push` - Push schema changes to database
- `pnpm run db:seed` - Seed database with sample data

### 3. Usage Examples

#### Server Components (App Router)

```tsx
import { prisma } from "@/lib/prisma";

export default async function InvestmentsPage() {
  const investments = await prisma.investment.findMany();

  return (
    <div>
      {investments.map((investment) => (
        <div key={investment.id}>
          {investment.stockSymbol} - {investment.stockName}
        </div>
      ))}
    </div>
  );
}
```

#### API Routes

```tsx
// app/api/investments/route.ts
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  const investments = await prisma.investment.findMany();
  return NextResponse.json(investments);
}

export async function POST(request: Request) {
  const data = await request.json();
  const investment = await prisma.investment.create({ data });
  return NextResponse.json(investment);
}
```

#### Client Components (using API routes)

```tsx
"use client";
import { useEffect, useState } from "react";

export default function InvestmentsList() {
  const [investments, setInvestments] = useState([]);

  useEffect(() => {
    fetch("/api/investments")
      .then((res) => res.json())
      .then(setInvestments);
  }, []);

  return (
    <div>
      {investments.map((investment) => (
        <div key={investment.id}>...</div>
      ))}
    </div>
  );
}
```

### 4. Database File Location

- SQLite database: `prisma/dev.db`
- Migrations: `prisma/migrations/`

### 5. Prisma Studio

To view and edit your database visually:

```bash
pnpm run db:studio
```

This will open Prisma Studio in your browser at `http://localhost:5555`
