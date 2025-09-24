import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CreditCard, Calendar, IndianRupee } from "lucide-react"

const paymentData = {
  currentBill: {
    amount: 5000,
    dueDate: "2024-01-15",
    status: "pending",
    breakdown: [
      { item: "Maintenance", amount: 3500 },
      { item: "Parking", amount: 1000 },
      { item: "Amenities", amount: 500 },
    ],
  },
  lastPayment: {
    amount: 5000,
    date: "2023-12-15",
    method: "UPI",
  },
}

export function PaymentSummary() {
  return (
    <Card className="gradient-card border-border/50">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CreditCard className="h-5 w-5" />
          Payment Summary
        </CardTitle>
        <CardDescription>Your current bills and payment history</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Current Bill */}
        <div className="p-4 rounded-lg bg-muted/50 border border-border">
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-medium">Current Bill</h4>
            <Badge variant="destructive">Due Soon</Badge>
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold">₹{paymentData.currentBill.amount.toLocaleString()}</span>
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <Calendar className="h-4 w-4" />
                Due: {new Date(paymentData.currentBill.dueDate).toLocaleDateString()}
              </div>
            </div>
            <div className="space-y-1">
              {paymentData.currentBill.breakdown.map((item) => (
                <div key={item.item} className="flex justify-between text-sm">
                  <span className="text-muted-foreground">{item.item}</span>
                  <span>₹{item.amount.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>
          <Button className="w-full mt-4 gap-2">
            <IndianRupee className="h-4 w-4" />
            Pay Now
          </Button>
        </div>

        {/* Last Payment */}
        <div className="p-4 rounded-lg bg-muted/30 border border-border">
          <h4 className="font-medium mb-2">Last Payment</h4>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">₹{paymentData.lastPayment.amount.toLocaleString()}</p>
              <p className="text-sm text-muted-foreground">
                {new Date(paymentData.lastPayment.date).toLocaleDateString()} via {paymentData.lastPayment.method}
              </p>
            </div>
            <Badge className="bg-green-500/10 text-green-500">Paid</Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
