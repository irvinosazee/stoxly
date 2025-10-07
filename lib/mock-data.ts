export interface Stock {
  id: string
  symbol: string
  name: string
  shares: number
  buyPrice: number
  currentPrice: number
  change: number
  changePercent: number
}

export interface MarketStock {
  id: string
  symbol: string
  name: string
  price: number
  change: number
  changePercent: number
  volume: string
  marketCap: string
  sector: string
}

export const portfolioStocks: Stock[] = [
  {
    id: "1",
    symbol: "AAPL",
    name: "Apple Inc.",
    shares: 50,
    buyPrice: 150.25,
    currentPrice: 178.5,
    change: 28.25,
    changePercent: 18.8,
  },
  {
    id: "2",
    symbol: "MSFT",
    name: "Microsoft Corporation",
    shares: 30,
    buyPrice: 310.0,
    currentPrice: 378.91,
    change: 68.91,
    changePercent: 22.2,
  },
  {
    id: "3",
    symbol: "GOOGL",
    name: "Alphabet Inc.",
    shares: 25,
    buyPrice: 125.5,
    currentPrice: 141.8,
    change: 16.3,
    changePercent: 13.0,
  },
  {
    id: "4",
    symbol: "TSLA",
    name: "Tesla, Inc.",
    shares: 15,
    buyPrice: 245.0,
    currentPrice: 238.45,
    change: -6.55,
    changePercent: -2.7,
  },
  {
    id: "5",
    symbol: "NVDA",
    name: "NVIDIA Corporation",
    shares: 20,
    buyPrice: 450.0,
    currentPrice: 875.28,
    change: 425.28,
    changePercent: 94.5,
  },
]

export const trendingStocks: MarketStock[] = [
  {
    id: "1",
    symbol: "NVDA",
    name: "NVIDIA Corporation",
    price: 875.28,
    change: 12.45,
    changePercent: 1.44,
    volume: "45.2M",
    marketCap: "2.16T",
    sector: "Technology",
  },
  {
    id: "2",
    symbol: "META",
    name: "Meta Platforms Inc.",
    price: 485.2,
    change: 8.3,
    changePercent: 1.74,
    volume: "18.5M",
    marketCap: "1.23T",
    sector: "Technology",
  },
  {
    id: "3",
    symbol: "AMZN",
    name: "Amazon.com Inc.",
    price: 178.35,
    change: -2.15,
    changePercent: -1.19,
    volume: "52.1M",
    marketCap: "1.85T",
    sector: "Consumer Cyclical",
  },
  {
    id: "4",
    symbol: "AMD",
    name: "Advanced Micro Devices",
    price: 165.9,
    change: 5.2,
    changePercent: 3.24,
    volume: "68.3M",
    marketCap: "268B",
    sector: "Technology",
  },
  {
    id: "5",
    symbol: "NFLX",
    name: "Netflix Inc.",
    price: 625.4,
    change: 15.8,
    changePercent: 2.59,
    volume: "4.2M",
    marketCap: "270B",
    sector: "Communication Services",
  },
  {
    id: "6",
    symbol: "DIS",
    name: "The Walt Disney Company",
    price: 112.5,
    change: -1.25,
    changePercent: -1.1,
    volume: "8.9M",
    marketCap: "205B",
    sector: "Communication Services",
  },
]

export const portfolioHistory = [
  { date: "Jan", value: 45000 },
  { date: "Feb", value: 48000 },
  { date: "Mar", value: 46500 },
  { date: "Apr", value: 52000 },
  { date: "May", value: 55000 },
  { date: "Jun", value: 58500 },
  { date: "Jul", value: 62000 },
]

export const sectorAllocation = [
  { name: "Technology", value: 65, color: "hsl(var(--primary))" },
  { name: "Consumer Cyclical", value: 20, color: "hsl(var(--accent))" },
  { name: "Communication", value: 10, color: "hsl(var(--warning))" },
  { name: "Other", value: 5, color: "hsl(var(--muted-foreground))" },
]

export const recentTransactions = [
  {
    id: "1",
    type: "buy" as const,
    symbol: "NVDA",
    shares: 5,
    price: 850.0,
    date: "2025-10-05",
  },
  {
    id: "2",
    type: "sell" as const,
    symbol: "TSLA",
    shares: 10,
    price: 242.5,
    date: "2025-10-03",
  },
  {
    id: "3",
    type: "buy" as const,
    symbol: "AAPL",
    shares: 15,
    price: 175.2,
    date: "2025-10-01",
  },
]

export function calculatePortfolioValue(stocks: Stock[]): number {
  return stocks.reduce((total, stock) => total + stock.shares * stock.currentPrice, 0)
}

export function calculateTotalGainLoss(stocks: Stock[]): { amount: number; percent: number } {
  const totalInvested = stocks.reduce((total, stock) => total + stock.shares * stock.buyPrice, 0)
  const currentValue = calculatePortfolioValue(stocks)
  const amount = currentValue - totalInvested
  const percent = (amount / totalInvested) * 100
  return { amount, percent }
}
