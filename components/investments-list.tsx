import { prisma } from '@/lib/prisma'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export async function InvestmentsList() {
    // Fetch investments from the database
    const investments = await prisma.investment.findMany({
        orderBy: {
            investedAt: 'desc'
        }
    })

    if (investments.length === 0) {
        return (
            <Card>
                <CardHeader>
                    <CardTitle>Your Investments</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">No investments found. Add your first investment to get started!</p>
                </CardContent>
            </Card>
        )
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Your Investments</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {investments.map((investment) => (
                        <div
                            key={investment.id}
                            className="flex items-center justify-between p-4 border rounded-lg"
                        >
                            <div className="flex-1">
                                <div className="flex items-center gap-2">
                                    <Badge variant="secondary">{investment.stockSymbol}</Badge>
                                    <h3 className="font-medium">{investment.stockName}</h3>
                                </div>
                                <p className="text-sm text-muted-foreground mt-1">
                                    Invested on {new Date(investment.investedAt).toLocaleDateString()}
                                </p>
                            </div>
                            <div className="text-right">
                                <p className="font-medium">${investment.buyPrice.toFixed(2)}</p>
                                <p className="text-sm text-muted-foreground">{investment.quantity} shares</p>
                            </div>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    )
}