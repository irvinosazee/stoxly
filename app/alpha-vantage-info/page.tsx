import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Info, Clock, Database, TrendingUp } from "lucide-react"

export default function AlphaVantageInfoPage() {
    return (
        <div className="container mx-auto px-4 py-8 max-w-4xl">
            <div className="mb-8">
                <h1 className="text-3xl font-bold mb-2">About Our Data Source</h1>
                <p className="text-muted-foreground text-lg">
                    Learn how Stoxly retrieves and processes real-time market data
                </p>
            </div>

            <div className="grid gap-6">
                {/* Overview Card */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Database className="h-5 w-5" />
                            Alpha Vantage API Overview
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <p>
                            Stoxly uses the <strong>Alpha Vantage API</strong> to fetch comprehensive financial market data.
                            Alpha Vantage provides real-time and historical stock market data, forex rates, and cryptocurrency information
                            through a robust RESTful API service.
                        </p>
                        <div className="flex items-center gap-2">
                            <Badge variant="secondary">REST API</Badge>
                            <Badge variant="secondary">JSON Format</Badge>
                            <Badge variant="secondary">Real-time Data</Badge>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <ExternalLink className="h-4 w-4" />
                            <a
                                href="https://www.alphavantage.co/documentation/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:underline"
                            >
                                Visit Alpha Vantage Documentation
                            </a>
                        </div>
                    </CardContent>
                </Card>

                {/* Data Types Card */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <TrendingUp className="h-5 w-5" />
                            Types of Data We Fetch
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="grid md:grid-cols-2 gap-4">
                            <div>
                                <h4 className="font-semibold mb-2">Real-time Stock Quotes</h4>
                                <ul className="text-sm text-muted-foreground space-y-1">
                                    <li>• Current stock price</li>
                                    <li>• Daily change amount</li>
                                    <li>• Percentage change</li>
                                    <li>• Previous closing price</li>
                                    <li>• Daily trading volume</li>
                                </ul>
                            </div>
                            <div>
                                <h4 className="font-semibold mb-2">Historical Time Series</h4>
                                <ul className="text-sm text-muted-foreground space-y-1">
                                    <li>• Daily OHLC data (Open, High, Low, Close)</li>
                                    <li>• Adjusted closing prices</li>
                                    <li>• Historical trading volumes</li>
                                    <li>• Date-indexed price series</li>
                                    <li>• Up to 20+ years of history</li>
                                </ul>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Data Fields Explanation */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Info className="h-5 w-5" />
                            Understanding the Data Fields
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="border-b">
                                        <th className="text-left py-2 pr-4 font-medium">Field</th>
                                        <th className="text-left py-2 pr-4 font-medium">Description</th>
                                        <th className="text-left py-2 font-medium">Example</th>
                                    </tr>
                                </thead>
                                <tbody className="text-muted-foreground">
                                    <tr className="border-b">
                                        <td className="py-2 pr-4 font-medium">Price</td>
                                        <td className="py-2 pr-4">Current trading price per share</td>
                                        <td className="py-2">$182.30</td>
                                    </tr>
                                    <tr className="border-b">
                                        <td className="py-2 pr-4 font-medium">Change</td>
                                        <td className="py-2 pr-4">Dollar amount change from previous close</td>
                                        <td className="py-2">+$1.55</td>
                                    </tr>
                                    <tr className="border-b">
                                        <td className="py-2 pr-4 font-medium">Change %</td>
                                        <td className="py-2 pr-4">Percentage change from previous close</td>
                                        <td className="py-2">+0.85%</td>
                                    </tr>
                                    <tr className="border-b">
                                        <td className="py-2 pr-4 font-medium">Volume</td>
                                        <td className="py-2 pr-4">Number of shares traded during the day</td>
                                        <td className="py-2">45,231,892</td>
                                    </tr>
                                    <tr className="border-b">
                                        <td className="py-2 pr-4 font-medium">Previous Close</td>
                                        <td className="py-2 pr-4">Closing price from the previous trading day</td>
                                        <td className="py-2">$180.75</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </CardContent>
                </Card>

                {/* Refresh Rate & Limitations */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Clock className="h-5 w-5" />
                            Data Refresh Rate & Limitations
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid md:grid-cols-2 gap-4">
                            <div>
                                <h4 className="font-semibold mb-2 text-green-600">Data Frequency</h4>
                                <ul className="text-sm text-muted-foreground space-y-1">
                                    <li>• Real-time quotes updated every 60 seconds</li>
                                    <li>• Historical data updated after market close</li>
                                    <li>• Data cached locally for 1 minute to optimize performance</li>
                                </ul>
                            </div>
                            <div>
                                <h4 className="font-semibold mb-2 text-orange-600">API Limitations</h4>
                                <ul className="text-sm text-muted-foreground space-y-1">
                                    <li>• Free tier: 25 requests per day</li>
                                    <li>• 5 API calls per minute maximum</li>
                                    <li>• Some data may have 15-20 minute delays</li>
                                </ul>
                            </div>
                        </div>

                        <div className="bg-blue-50 dark:bg-blue-950 p-4 rounded-lg">
                            <p className="text-sm">
                                <strong>Note:</strong> To provide the best user experience, Stoxly implements intelligent caching
                                and request batching to minimize API calls while ensuring you receive up-to-date market information.
                            </p>
                        </div>
                    </CardContent>
                </Card>

                {/* Technical Implementation */}
                <Card>
                    <CardHeader>
                        <CardTitle>How We Process the Data</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid md:grid-cols-3 gap-4">
                            <div className="text-center p-4 border rounded-lg">
                                <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-2">
                                    <span className="text-blue-600 dark:text-blue-400 font-bold text-sm">1</span>
                                </div>
                                <h4 className="font-medium mb-1">API Request</h4>
                                <p className="text-xs text-muted-foreground">Fetch data from Alpha Vantage servers</p>
                            </div>
                            <div className="text-center p-4 border rounded-lg">
                                <div className="w-8 h-8 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-2">
                                    <span className="text-green-600 dark:text-green-400 font-bold text-sm">2</span>
                                </div>
                                <h4 className="font-medium mb-1">Data Processing</h4>
                                <p className="text-xs text-muted-foreground">Parse and structure the raw JSON response</p>
                            </div>
                            <div className="text-center p-4 border rounded-lg">
                                <div className="w-8 h-8 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center mx-auto mb-2">
                                    <span className="text-purple-600 dark:text-purple-400 font-bold text-sm">3</span>
                                </div>
                                <h4 className="font-medium mb-1">Frontend Display</h4>
                                <p className="text-xs text-muted-foreground">Present clean, formatted data to users</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Disclaimer */}
                <Card className="border-orange-200 dark:border-orange-800">
                    <CardHeader>
                        <CardTitle className="text-orange-600 dark:text-orange-400">Important Disclaimer</CardTitle>
                    </CardHeader>
                    <CardContent className="text-sm text-muted-foreground">
                        <p>
                            The stock market data provided through Alpha Vantage is for informational purposes only and should not be
                            considered as financial advice. Market data may be delayed, and past performance does not guarantee future results.
                            Always consult with a qualified financial advisor before making investment decisions.
                        </p>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}