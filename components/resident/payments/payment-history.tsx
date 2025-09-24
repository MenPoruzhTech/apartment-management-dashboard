import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { History, Download, CreditCard, Smartphone, Building } from "lucide-react"

const paymentHistory = [
  {
    id: 1,
    date: "2023-12-15",
    amount: 5000,
    type: "Maintenance + Parking",
    method: "UPI",
    status: "completed",
    transactionId: "TXN123456789",
    breakdown: [
      { item: "Maintenance", amount: 3500 },
      { item: "Parking", amount: 1000 },
      { item: "Amenities", amount: 500 },
    ],
  },
  {
    id: 2,
    date: "2023-11-15",
    amount: 5000,
    type: "Monthly Charges",
    method: "Net Banking",
    status: "completed",
    transactionId: "TXN123456788",
    breakdown: [
      { item: "Maintenance", amount: 3500 },
      { item: "Parking", amount: 1000 },
      { item: "Amenities", amount: 500 },
    ],
  },
  {
    id: 3,
    date: "2023-10-15",
    amount: 3500,
    type: "Maintenance Only",
    method: "Credit Card",
    status: "completed",
    transactionId: "TXN123456787",
    breakdown: [{ item: "Maintenance", amount: 3500 }],
  },
  {
    id: 4,
    date: "2023-09-20",
    amount: 5000,
    type: "Monthly Charges",
    method: "UPI",
    status: "failed",
    transactionId: "TXN123456786",
    breakdown: [
      { item: "Maintenance", amount: 3500 },
      { item: "Parking", amount: 1000 },
      { item: "Amenities", amount: 500 },
    ],
  },
]

export function PaymentHistory() {
  const getPaymentIcon = (method: string) => {
    switch (method.toLowerCase()) {
      case "upi":
        return <Smartphone className="h-4 w-4 text-green-500" />
      case "credit card":
        return <CreditCard className="h-4 w-4 text-blue-500" />
      case "net banking":
        return <Building className="h-4 w-4 text-purple-500" />
      default:
        return <CreditCard className="h-4 w-4 text-gray-500" />
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-green-500/10 text-green-500">Completed</Badge>
      case "failed":
        return <Badge variant="destructive">Failed</Badge>
      case "pending":
        return <Badge variant="secondary">Pending</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  return (
    <Card className="gradient-card border-border/50">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <History className="h-5 w-5" />
          Payment History
        </CardTitle>
        <CardDescription>Your past payment transactions and receipts</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {paymentHistory.map((payment) => (
          <div key={payment.id} className="p-4 rounded-lg bg-muted/50 border border-border">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                {getPaymentIcon(payment.method)}
                <div>
                  <h4 className="font-medium">{payment.type}</h4>
                  <p className="text-sm text-muted-foreground">
                    {new Date(payment.date).toLocaleDateString()} • {payment.method}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold">₹{payment.amount.toLocaleString()}</p>
                {getStatusBadge(payment.status)}
              </div>
            </div>

            {/* Transaction Details */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Transaction ID</span>
                <span className="font-mono">{payment.transactionId}</span>
              </div>

              {/* Breakdown */}
              <div className="space-y-1">
                {payment.breakdown.map((item, index) => (
                  <div key={index} className="flex justify-between text-sm">
                    <span className="text-muted-foreground">{item.item}</span>
                    <span>₹{item.amount.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Actions */}
            {payment.status === "completed" && (
              <div className="flex gap-2 mt-3">
                <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                  <Download className="h-4 w-4" />
                  Receipt
                </Button>
              </div>
            )}
          </div>
        ))}

        <Button variant="outline" className="w-full bg-transparent">
          View All Transactions
        </Button>
      </CardContent>
    </Card>
  )
}
