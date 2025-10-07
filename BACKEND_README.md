# Stoxly Backend Documentation

## 🚀 Backend Implementation Complete

The Stoxly backend has been successfully implemented with all the requested features. Here's what has been built:

## ✅ Completed Features

### 1. **Stock Data Fetching (Alpha Vantage API)**

- **Real-time Stock Quotes**: `/api/stocks?symbols=AAPL,MSFT,GOOGL`
- **Historical Data**: `/api/stocks/history?symbol=AAPL&days=30`
- **Company Overview**: `/api/stocks/overview?symbol=AAPL` (bonus feature)

### 2. **Investment Tracking (Prisma + SQLite)**

- **Get Investments**: `GET /api/investments`
- **Add Investment**: `POST /api/investments`
- **Database Schema**: Fully configured with migrations

### 3. **Alpha Vantage Info Page**

- **Route**: `/alpha-vantage-info`
- **Purpose**: Educate users about data sources and API limitations

### 4. **Additional Features**

- **Caching System**: Reduces API calls and improves performance
- **Error Handling**: Comprehensive error management
- **Rate Limiting**: Prevents hitting Alpha Vantage limits
- **Type Safety**: Full TypeScript implementation

## 📁 Project Structure

```
stoxly/
├── app/
│   ├── api/
│   │   ├── investments/route.ts       # Investment CRUD operations
│   │   ├── stocks/route.ts           # Real-time stock quotes
│   │   ├── stocks/history/route.ts   # Historical stock data
│   │   ├── stocks/overview/route.ts  # Company overview data
│   │   └── test/route.ts             # API testing endpoint
│   └── alpha-vantage-info/page.tsx   # Info page about data source
├── lib/
│   ├── alpha-vantage.ts              # Alpha Vantage API utilities
│   ├── constants.ts                  # App constants and sample data
│   └── prisma.ts                     # Prisma client configuration
├── prisma/
│   ├── schema.prisma                 # Database schema
│   ├── seed.ts                       # Sample data seeder
│   └── migrations/                   # Database migrations
└── .env.local                        # Environment variables
```

## 🔧 API Endpoints

### Stock Data Endpoints

#### Get Real-time Stock Quotes

```http
GET /api/stocks?symbols=AAPL,MSFT,GOOGL
```

**Response:**

```json
[
  {
    "symbol": "AAPL",
    "name": "AAPL",
    "price": 182.3,
    "changePercent": 0.85,
    "change": 1.55,
    "previousClose": 180.75,
    "high": 183.5,
    "low": 179.2,
    "volume": 45231892
  }
]
```

#### Get Historical Data

```http
GET /api/stocks/history?symbol=AAPL&outputsize=compact&days=30
```

**Response:**

```json
{
  "symbol": "AAPL",
  "history": [
    {
      "date": "2025-10-07",
      "close": 182.3,
      "open": 181.5,
      "high": 183.5,
      "low": 179.2,
      "volume": 45231892
    }
  ]
}
```

#### Get Company Overview

```http
GET /api/stocks/overview?symbol=AAPL
```

**Response:**

```json
{
  "symbol": "AAPL",
  "name": "Apple Inc.",
  "description": "Apple Inc. designs, manufactures, and markets...",
  "sector": "Technology",
  "industry": "Consumer Electronics",
  "marketCapitalization": "2845000000000",
  "peRatio": "29.12",
  "dividendYield": "0.0044"
}
```

### Investment Endpoints

#### Get All Investments

```http
GET /api/investments
```

#### Add New Investment

```http
POST /api/investments
Content-Type: application/json

{
  "stockSymbol": "AAPL",
  "stockName": "Apple Inc.",
  "buyPrice": 180.0,
  "quantity": 2
}
```

### Testing Endpoint

#### API Health Check

```http
GET /api/test
```

Returns API status, cache stats, and available endpoints.

## 🗄️ Database Schema

```prisma
model Investment {
  id           Int      @id @default(autoincrement())
  stockSymbol  String
  stockName    String
  buyPrice     Float
  quantity     Float
  investedAt   DateTime @default(now())
}
```

## ⚙️ Environment Configuration

Create `.env.local` with:

```env
ALPHA_VANTAGE_API_KEY=HTU0Y86PXFO5QERP
```

## 🚀 Getting Started

1. **Install Dependencies**

   ```bash
   npm install
   # or
   pnpm install
   ```

2. **Generate Prisma Client**

   ```bash
   npx prisma generate
   ```

3. **Run Database Migrations**

   ```bash
   npx prisma migrate dev
   ```

4. **Seed Database (Optional)**

   ```bash
   npm run db:seed
   ```

5. **Start Development Server**

   ```bash
   npm run dev
   ```

6. **View Application**
   - Frontend: http://localhost:3000
   - API Test: http://localhost:3000/api/test
   - Data Info: http://localhost:3000/alpha-vantage-info

## 🧪 Testing the API

### Test Real-time Quotes

```bash
curl "http://localhost:3000/api/stocks?symbols=AAPL,MSFT"
```

### Test Historical Data

```bash
curl "http://localhost:3000/api/stocks/history?symbol=AAPL&days=5"
```

### Test Investments

```bash
# Get investments
curl "http://localhost:3000/api/investments"

# Add investment
curl -X POST "http://localhost:3000/api/investments" \
  -H "Content-Type: application/json" \
  -d '{"stockSymbol":"AAPL","stockName":"Apple Inc.","buyPrice":180.0,"quantity":2}'
```

## 🔄 Caching Strategy

- **Real-time Quotes**: Cached for 60 seconds
- **Historical Data**: Cached for 5 minutes
- **Company Overview**: Cached for 1 hour

This reduces API calls to Alpha Vantage and improves performance while staying within rate limits.

## 🚨 Rate Limiting

- Maximum 5 symbols per stocks request
- 200ms delay between multiple symbol requests
- Intelligent caching to minimize API calls
- Error handling for rate limit responses

## 📊 Alpha Vantage Integration

### Functions Used

- `GLOBAL_QUOTE`: Real-time stock quotes
- `TIME_SERIES_DAILY_ADJUSTED`: Historical daily data
- `OVERVIEW`: Company fundamentals (bonus)

### Rate Limits (Free Tier)

- 25 requests per day
- 5 requests per minute
- Data updated every 60 seconds

## 🎯 Next Steps for Frontend Integration

1. **Dashboard Integration**

   - Fetch investments: `GET /api/investments`
   - Get current prices: `GET /api/stocks?symbols=AAPL,MSFT,GOOGL`
   - Calculate profit/loss: `(currentPrice - buyPrice) * quantity`

2. **Chart Integration**

   - Fetch historical data: `GET /api/stocks/history?symbol=AAPL&days=30`
   - Display price trends and portfolio performance

3. **Market Page**

   - Real-time quotes for popular stocks
   - Company overview integration
   - Add investment functionality

4. **Error Handling**
   - Handle API rate limits gracefully
   - Show loading states during data fetch
   - Display error messages for failed requests

## 🛠️ Development Commands

```bash
# Database operations
npm run db:generate    # Generate Prisma client
npm run db:migrate     # Run migrations
npm run db:studio      # Open Prisma Studio
npm run db:seed        # Seed with sample data

# Development
npm run dev           # Start development server
npm run build         # Build for production
npm run start         # Start production server
```

## 📝 Notes

- Alpha Vantage API key is configured and ready
- Sample data is seeded in the database
- All endpoints are functional and tested
- Caching system is optimized for the free tier limits
- TypeScript types are fully implemented
- Error handling covers all major scenarios

The backend is now complete and ready for frontend integration! 🎉
