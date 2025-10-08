# 🚀 Stoxly - Stock Portfolio Management App

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js-15.2.4-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.0-38B2AC?style=for-the-badge&logo=tailwind-css)
![Prisma](https://img.shields.io/badge/Prisma-5.0-2D3748?style=for-the-badge&logo=prisma)

**A modern, full-stack stock portfolio management application with real-time market data integration**

[🎮 Live Demo](#) | [📖 Documentation](./DOCUMENTATION.md) | [🐛 Report Bug](#) | [✨ Request Feature](#)

</div>

## ✨ Features

- 📊 **Real-time Stock Data** - Alpha Vantage API integration with smart fallback
- 💰 **Multi-Currency Support** - USD/NGN conversion with live rates
- 📱 **Responsive Design** - Works perfectly on all devices
- 🔄 **Smart Data Management** - Automatic fallback when API limits reached
- 🎯 **Professional UI** - Modern dark theme with smooth animations
- 🛡️ **Type Safety** - Full TypeScript implementation
- 🚀 **Fast Performance** - Next.js 15 with App Router

## 🚀 Quick Start

### Prerequisites

Make sure you have these installed:

- **Node.js 18+** ([Download](https://nodejs.org/))
- **pnpm** (recommended) or npm

```bash
# Install pnpm globally if you don't have it
npm install -g pnpm
```

### 🏃‍♂️ Get Running in 2 Minutes

1. **Clone the repository**

```bash
git clone https://github.com/yourusername/stoxly.git
cd stoxly
```

2. **Install dependencies**

```bash
pnpm install
```

3. **Set up environment variables**

```bash
# Copy the environment template
cp .env.example .env.local

# Edit .env.local and add your Alpha Vantage API key
# ALPHA_VANTAGE_API_KEY=your_api_key_here
```

4. **Initialize the database**

```bash
# Generate Prisma client
npx prisma generate

# Create and seed the database
npx prisma db push
npx prisma db seed
```

5. **Start the development server**

```bash
pnpm dev
```

6. **Open your browser**

```bash
# App will be running at:
http://localhost:3000
```

🎉 **You're ready to go!** The app will work with demo data even without an API key.

## 🔧 Full Project Control

### 🌟 Get Your Free API Key (Optional but Recommended)

1. Visit [Alpha Vantage](https://www.alphavantage.co/support/#api-key)
2. Sign up for a free account (no credit card required)
3. Copy your API key
4. Add it to `.env.local`:

```env
ALPHA_VANTAGE_API_KEY=HTU0Y86PXFO5QERP
```

**Note**: Free tier gives you 25 requests/day. The app automatically falls back to realistic demo data when limits are reached.

### 📁 Project Structure

```
stoxly/
├── 📱 app/                    # Next.js App Router
│   ├── 🌐 api/               # API endpoints
│   ├── 📊 market/            # Stock browsing page
│   ├── 💼 portfolio/         # Portfolio management
│   └── 🏠 page.tsx           # Home page
├── 🧩 components/            # React components
│   ├── 🎨 ui/               # Reusable UI components
│   ├── 📈 market/           # Market components
│   └── 💰 portfolio/        # Portfolio components
├── 🛠️ lib/                  # Utilities & config
├── 🗄️ prisma/              # Database schema
└── 🎯 public/              # Static assets
```

### 🎛️ Customization Guide

#### 💱 Change Currency Conversion Rate

Edit the USD to NGN rate in:

```typescript
// components/portfolio/portfolio-table.tsx
const USD_TO_NGN = 1650; // Change this value

// components/portfolio/portfolio-summary.tsx
const USD_TO_NGN = 1650; // Change this value
```

#### 🎨 Customize Theme Colors

Edit Tailwind config or update colors in:

```css
/* app/globals.css */
:root {
  --background: 222.2 84% 4.9%;
  --foreground: 210 40% 98%;
  /* Add your custom colors */
}
```

#### 📊 Add New Stock Symbols

Update the stock list in:

```typescript
// components/market/market-grid.tsx
const stocksList = [
  { symbol: "AAPL", name: "Apple Inc.", sector: "Technology" },
  { symbol: "YOUR_STOCK", name: "Your Company", sector: "Your Sector" },
  // Add more stocks here
];
```

#### 🗄️ Switch Database (Production Ready)

**For PostgreSQL:**

```bash
# 1. Update schema.prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

# 2. Update environment variable
DATABASE_URL="postgresql://user:password@localhost:5432/stoxly"

# 3. Run migration
npx prisma db push
```

**For MySQL:**

```bash
# 1. Update schema.prisma
datasource db {
  provider = "mysql"
  url      = env("DATABASE_URL")
}

# 2. Update environment variable
DATABASE_URL="mysql://user:password@localhost:3306/stoxly"
```

### 🛠️ Development Commands

```bash
# Development
pnpm dev              # Start dev server
pnpm build            # Build for production
pnpm start            # Start production server
pnpm lint             # Run ESLint
pnpm type-check       # TypeScript type checking

# Database
npx prisma studio     # Open database GUI
npx prisma generate   # Generate Prisma client
npx prisma db push    # Push schema to database
npx prisma db seed    # Seed database with sample data
npx prisma reset      # Reset database (destructive)

# Deployment
pnpm build && pnpm start  # Test production build locally
```

### 🚀 Deployment Options

#### Vercel (Recommended - Free Tier Available)

```bash
# 1. Install Vercel CLI
npm i -g vercel

# 2. Deploy
vercel

# 3. Set environment variables in Vercel dashboard
# ALPHA_VANTAGE_API_KEY=your_key_here
```

#### Netlify

```bash
# 1. Build the project
pnpm build

# 2. Deploy the .next folder
# Note: May need serverless function setup for API routes
```

#### Docker

```dockerfile
# Create Dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## 🎯 Usage Guide

### 📊 Adding Stocks to Portfolio

1. Navigate to **Market** page
2. Browse available stocks
3. Click **"Add to Portfolio"** on desired stock
4. Enter **quantity** and **purchase price**
5. Click **"Add Investment"**

### 💰 Managing Your Portfolio

1. Go to **Portfolio** page
2. View your investments with real-time profit/loss
3. Toggle between **USD/NGN** currencies
4. Use **refresh button** for latest data
5. **Delete investments** with confirmation popup

### 🔍 Viewing Stock Details

1. On **Market** page, click **"View Details"**
2. See real-time price, changes, and market info
3. Use **refresh button** in modal for latest data

## 🧪 Data Sources & API Management

### 📡 How Data Works

- **Real-time Data**: First 3 API calls use live Alpha Vantage data
- **Demo Data**: Realistic fallback when API limits reached
- **Smart Notifications**: App tells you which data type you're seeing
- **Seamless Experience**: No interruption when switching between data types

### 🔄 API Rate Limiting

```typescript
// lib/alpha-vantage.ts - Customize rate limiting
const realDataLimit = Math.min(symbols.length, 3); // Change this number
```

### 📊 Adding Custom Data Sources

```typescript
// lib/alpha-vantage.ts - Add new data provider
async getQuoteFromAlternativeAPI(symbol: string) {
  // Your custom API logic here
}
```

## 🤝 Contributing

We welcome contributions! Here's how to get started:

1. **Fork the repository**
2. **Create your feature branch**

```bash
git checkout -b feature/amazing-feature
```

3. **Make your changes**
4. **Test thoroughly**

```bash
pnpm lint
pnpm type-check
pnpm build
```

5. **Commit your changes**

```bash
git commit -m 'Add some amazing feature'
```

6. **Push to the branch**

```bash
git push origin feature/amazing-feature
```

7. **Open a Pull Request**

### 📋 Development Guidelines

- Use **TypeScript** for all new code
- Follow **ESLint** rules
- Add **proper types** for new components
- Test on **mobile devices**
- Update **documentation** for new features

## 🔧 Troubleshooting

### Common Issues & Solutions

#### ❌ "Cannot connect to database"

```bash
# Solution: Reset and regenerate database
npx prisma generate
npx prisma db push
```

#### ❌ "API rate limit exceeded"

- **Normal behavior!** App automatically uses demo data
- Check console for friendly messages
- Consider upgrading Alpha Vantage plan for more requests

#### ❌ Build errors

```bash
# Clear everything and reinstall
rm -rf node_modules .next
pnpm install
pnpm build
```

#### ❌ Environment variables not working

```bash
# Make sure .env.local exists and has correct format
ALPHA_VANTAGE_API_KEY=your_key_here
# No quotes, no spaces around =
```

### 🐛 Debug Mode

Check browser console for detailed logs:

- 📊 `API: Fetching quotes for...`
- ✅ `Successfully returned data...`
- ⚠️ `Using fallback data...`

## 📚 Learn More

- 📖 [Full Documentation](./DOCUMENTATION.md) - Comprehensive project guide
- 🌐 [Next.js Documentation](https://nextjs.org/docs) - Learn about Next.js
- 🎨 [Tailwind CSS](https://tailwindcss.com/docs) - Styling framework
- 🗄️ [Prisma Documentation](https://www.prisma.io/docs) - Database toolkit
- 📊 [Alpha Vantage API](https://www.alphavantage.co/documentation/) - Stock data API

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙋‍♂️ Support

Need help? Here are your options:

- 📖 Check the [Documentation](./DOCUMENTATION.md)
- 🐛 [Open an Issue](https://github.com/yourusername/stoxly/issues)
- 💬 [Discussions](https://github.com/yourusername/stoxly/discussions)
- 📧 Email: your-email@example.com

---

<div align="center">

**Built with ❤️ using Next.js, TypeScript, and Tailwind CSS**

⭐ Star this repo if you found it helpful!

</div>
