# Stoxly - Stock Portfolio Management Application

## Table of Contents

1. [Project Overview](#project-overview)
2. [Technology Stack](#technology-stack)
3. [Features](#features)
4. [Architecture](#architecture)
5. [Database Schema](#database-schema)
6. [API Documentation](#api-documentation)
7. [Components Documentation](#components-documentation)
8. [Installation & Setup](#installation--setup)
9. [Configuration](#configuration)
10. [Usage Guide](#usage-guide)
11. [Data Sources](#data-sources)
12. [Deployment](#deployment)
13. [Contributing](#contributing)
14. [Troubleshooting](#troubleshooting)

## Project Overview

Stoxly is a modern, full-stack stock portfolio management application built with Next.js 15. It provides users with the ability to track their stock investments, view real-time market data (with fallback to realistic demo data), and manage their portfolio with an intuitive user interface.

### Key Highlights

- **Real-time Stock Data Integration** via Alpha Vantage API
- **Smart Fallback System** for when API limits are reached
- **Multi-Currency Support** (USD/NGN with live conversion rates)
- **Responsive Dark Theme** design
- **Professional Delete Confirmations** with popover UI
- **Real-time Portfolio Analytics** with profit/loss tracking

## Technology Stack

### Frontend

- **Next.js 15.2.4** - React framework with App Router
- **React 19** - UI library with latest features
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Radix UI** - Accessible component primitives
- **Lucide React** - Beautiful icon library
- **Sonner** - Toast notifications

### Backend

- **Next.js API Routes** - Serverless API endpoints
- **Prisma ORM** - Database toolkit and ORM
- **SQLite** - Lightweight database for development

### External APIs

- **Alpha Vantage** - Real-time stock market data
- **Smart Rate Limiting** - Intelligent API usage management

### Development Tools

- **pnpm** - Fast package manager
- **ESLint** - Code linting
- **PostCSS** - CSS processing

## Features

### 1. Portfolio Management

- Add stocks to portfolio with quantity and purchase price
- View real-time profit/loss calculations
- Track portfolio performance over time
- Delete investments with confirmation popover
- Automatic data refresh functionality

### 2. Market Data

- Browse popular stocks with real-time pricing
- View detailed stock information in modal dialogs
- Search and filter market data
- Real-time price updates with fallback system

### 3. Multi-Currency Support

- Toggle between USD and Nigerian Naira (NGN)
- Real-time currency conversion at 1650 NGN/USD
- Formatted currency display with proper localization

### 4. User Interface

- Modern dark theme design
- Responsive layout for all devices
- Professional animations and transitions
- Accessible components with proper ARIA labels

### 5. Data Management

- Intelligent API rate limiting
- Automatic fallback to realistic demo data
- User-friendly data source indicators
- Toast notifications for user feedback

## Architecture

### Application Structure

```
stoxly/
├── app/                          # Next.js App Router
│   ├── api/                      # API routes
│   │   ├── investments/          # Portfolio CRUD operations
│   │   └── stocks/              # Stock data endpoints
│   ├── market/                   # Market browsing page
│   ├── portfolio/                # Portfolio management page
│   └── page.tsx                  # Home page
├── components/                   # React components
│   ├── ui/                       # Reusable UI components
│   ├── market/                   # Market-specific components
│   ├── portfolio/                # Portfolio-specific components
│   └── app-*.tsx                 # Layout components
├── lib/                          # Utilities and configurations
│   ├── alpha-vantage.ts         # API client for stock data
│   ├── api-client.ts            # General API utilities
│   ├── prisma.ts                # Database connection
│   └── utils.ts                 # Helper functions
├── prisma/                       # Database configuration
│   ├── schema.prisma            # Database schema
│   └── migrations/              # Database migrations
└── public/                       # Static assets
```

### Component Architecture

The application follows a modular component architecture with clear separation of concerns:

- **Layout Components**: Handle overall app structure
- **Feature Components**: Manage specific functionality (portfolio, market)
- **UI Components**: Reusable interface elements
- **API Layer**: Handles external data fetching and caching

## Database Schema

### Investment Table

```prisma
model Investment {
  id          Int      @id @default(autoincrement())
  stockSymbol String   // Stock ticker symbol (e.g., "AAPL")
  stockName   String   // Company name (e.g., "Apple Inc.")
  buyPrice    Float    // Purchase price per share
  quantity    Int      // Number of shares owned
  investedAt  DateTime @default(now()) // Purchase timestamp
}
```

### Key Relationships

- Each investment represents a stock holding
- Portfolio calculations are performed dynamically
- Real-time prices are fetched via API and cached

## API Documentation

### Investment Endpoints

#### GET /api/investments

Retrieves all investments in the user's portfolio.

**Response:**

```json
[
  {
    "id": 1,
    "stockSymbol": "AAPL",
    "stockName": "Apple Inc.",
    "buyPrice": 150.25,
    "quantity": 50,
    "investedAt": "2025-01-01T00:00:00Z"
  }
]
```

#### POST /api/investments

Creates a new investment in the portfolio.

**Request Body:**

```json
{
  "stockSymbol": "AAPL",
  "stockName": "Apple Inc.",
  "buyPrice": 150.25,
  "quantity": 50
}
```

#### DELETE /api/investments/[id]

Deletes a specific investment by ID.

**Parameters:**

- `id`: Investment ID to delete

### Stock Data Endpoints

#### GET /api/stocks/quotes?symbols=AAPL,MSFT,GOOGL

Retrieves real-time stock quotes with smart fallback.

**Query Parameters:**

- `symbols`: Comma-separated list of stock symbols

**Response:**

```json
{
  "AAPL": {
    "symbol": "AAPL",
    "price": 178.25,
    "change": 2.15,
    "changePercent": 1.22
  }
}
```

## Components Documentation

### Core Components

#### PortfolioTable

**Purpose**: Displays user's investment portfolio with real-time calculations

**Props:**

- `currency: 'USD' | 'NGN'` - Display currency preference

**Features:**

- Real-time price fetching
- Profit/loss calculations
- Delete confirmation popover
- Refresh functionality
- Currency formatting

#### MarketGrid

**Purpose**: Shows available stocks for investment

**Features:**

- Real-time stock data
- Search and filtering
- Stock detail modal
- Add to portfolio functionality

#### StockDetailDialog

**Purpose**: Displays detailed information about a selected stock

**Props:**

- `stockSymbol: string | null` - Stock symbol to display
- `open: boolean` - Modal visibility state
- `onOpenChange: (open: boolean) => void` - Close handler

### UI Components

#### DataSourceInfo

**Purpose**: Informs users about data sources (real-time vs. demo)

**Features:**

- Visual indicators for data types
- User-friendly explanations
- Responsive design

#### DeleteConfirmationPopover

**Purpose**: Professional confirmation dialog for delete actions

**Props:**

- `stockSymbol: string` - Stock being deleted
- `onConfirm: () => void` - Confirmation handler
- `onCancel: () => void` - Cancellation handler

## Installation & Setup

### Prerequisites

- Node.js 18+
- pnpm (recommended) or npm

### Step-by-Step Installation

1. **Clone the repository**

```bash
git clone <repository-url>
cd stoxly
```

2. **Install dependencies**

```bash
pnpm install
```

3. **Set up environment variables**

```bash
cp .env.example .env.local
```

4. **Configure environment variables**

```env
# Alpha Vantage API Configuration
ALPHA_VANTAGE_API_KEY=your_api_key_here

# Database
DATABASE_URL="file:./dev.db"
```

5. **Initialize the database**

```bash
npx prisma generate
npx prisma db push
npx prisma db seed
```

6. **Start the development server**

```bash
pnpm dev
```

7. **Open the application**
   Navigate to `http://localhost:3000`

## Configuration

### Environment Variables

#### Required Variables

- `ALPHA_VANTAGE_API_KEY`: Your Alpha Vantage API key for real-time stock data

#### Optional Variables

- `DATABASE_URL`: Database connection string (defaults to SQLite)
- `NODE_ENV`: Environment mode (development/production)

### Alpha Vantage API Setup

1. Visit [Alpha Vantage](https://www.alphavantage.co/support/#api-key)
2. Sign up for a free account
3. Get your API key
4. Add it to your `.env.local` file

**Note**: Free tier includes 25 requests per day. The app intelligently manages this limit with smart fallback to demo data.

### Currency Configuration

The app uses a fixed conversion rate of 1650 NGN per USD. This can be modified in:

- `components/portfolio/portfolio-table.tsx`
- `components/portfolio/portfolio-summary.tsx`

## Usage Guide

### Getting Started

1. **Home Page**: Overview and navigation to main features
2. **Market Page**: Browse available stocks and add to portfolio
3. **Portfolio Page**: Manage existing investments and track performance

### Adding Investments

1. Navigate to the Market page
2. Browse available stocks
3. Click "Add to Portfolio" on desired stock
4. Enter quantity and purchase price
5. Confirm addition

### Managing Portfolio

1. Navigate to the Portfolio page
2. View current holdings and performance
3. Toggle between USD/NGN currency display
4. Use refresh button for latest data
5. Delete investments with confirmation popover

### Understanding Data Sources

The app displays a data source indicator showing:

- 🟢 **Live data**: Real-time Alpha Vantage data
- 🟡 **Demo data**: Realistic fallback when API limits reached

## Data Sources

### Primary Data Source: Alpha Vantage API

- **Real-time stock quotes**
- **Professional financial data**
- **Rate limiting**: 25 requests/day (free tier)

### Smart Fallback System

When API limits are reached, the app automatically:

1. Uses realistic demo data with slight randomization
2. Maintains full functionality
3. Notifies users about data source
4. Continues normal operation

### Data Flow

1. **Portfolio Load**: Fetch investments from database
2. **Price Fetch**: Get real-time prices via Alpha Vantage API
3. **Fallback**: Use demo data if API unavailable
4. **Calculations**: Compute profit/loss with current prices
5. **Display**: Show formatted results with currency conversion

## Deployment

### Vercel (Recommended)

1. **Connect repository to Vercel**
2. **Set environment variables**:
   - `ALPHA_VANTAGE_API_KEY`
   - `DATABASE_URL` (for production database)
3. **Deploy automatically**

### Environment-Specific Settings

#### Production Database

For production, consider upgrading to PostgreSQL:

```prisma
// Update datasource in schema.prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}
```

#### Performance Optimizations

- Enable ISR (Incremental Static Regeneration) for stock data
- Implement Redis caching for frequently accessed data
- Use CDN for static assets

## Contributing

### Development Workflow

1. **Fork the repository**
2. **Create feature branch**

```bash
git checkout -b feature/your-feature-name
```

3. **Make changes with proper testing**
4. **Ensure code quality**

```bash
npm run lint
npm run type-check
```

5. **Submit pull request**

### Code Standards

- **TypeScript**: Strict mode enabled
- **ESLint**: Follow configured rules
- **Components**: Use functional components with hooks
- **Styling**: Tailwind CSS utility classes
- **Testing**: Add tests for new features

### Project Structure Guidelines

- Keep components small and focused
- Use proper TypeScript types
- Follow Next.js App Router conventions
- Maintain clear separation of concerns

## Troubleshooting

### Common Issues

#### API Rate Limit Exceeded

**Symptoms**: Demo data being used frequently
**Solution**:

- Monitor API usage in console logs
- Consider upgrading Alpha Vantage plan
- App automatically handles with fallback data

#### Database Connection Issues

**Symptoms**: Cannot read/write portfolio data
**Solution**:

```bash
# Reset database
npx prisma db push --force-reset
npx prisma generate
```

#### Build Errors

**Symptoms**: TypeScript or dependency errors
**Solution**:

```bash
# Clear cache and reinstall
rm -rf node_modules .next
pnpm install
pnpm build
```

#### Currency Conversion Issues

**Symptoms**: Incorrect NGN amounts
**Solution**: Update conversion rate in portfolio components

### Performance Issues

#### Slow API Responses

- Check Alpha Vantage API status
- Verify network connectivity
- Monitor console for API errors

#### Large Portfolio Loading

- Implement pagination for large portfolios
- Add loading states for better UX
- Consider data virtualization

### Debug Mode

Enable detailed logging by checking browser console:

- 📊 Stock data fetching logs
- ✅ Successful operations
- ⚠️ Warnings and fallback usage
- ❌ Error messages with context

### Getting Help

1. **Check console logs** for detailed error information
2. **Review API quotas** at Alpha Vantage dashboard
3. **Verify environment variables** are properly set
4. **Test with demo data** to isolate API issues

---

## License

This project is built for educational and portfolio demonstration purposes.

## Acknowledgments

- Alpha Vantage for financial data API
- Vercel for hosting platform
- Radix UI for accessible components
- Tailwind CSS for styling framework

---

_Last updated: October 8, 2025_
