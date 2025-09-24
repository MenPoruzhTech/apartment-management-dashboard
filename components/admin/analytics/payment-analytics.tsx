"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts"
import { Badge } from "@/components/ui/badge"

const paymentMethodData = [
  { name: "UPI", value: 45, amount: 2534500, color: "#8884d8" },
  { name: "Net Banking", value: 30, amount: 1690000, color: "#82ca9d" },
  { name: "Credit Card", value: 15, amount: 845000, color: "#ffc658" },
  { name: "Cash", value: 10, amount: 563500, color: "#ff7300" },
]

const collectionData = [
  { status: "Collected", percentage: 96.8, amount: 5456700 },
  { status: "Pending", percentage: 2.1, amount: 118300 },
  { status: "Overdue", percentage: 1.1, amount: 62000 },
]

export function PaymentAnalytics() {
  return (
    <Card className="gradient-card border-border/50">
      <CardHeader>
        <CardTitle>Payment Analytics</CardTitle>
        <CardDescription>Payment methods and collection efficiency</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Payment Methods Chart */}
        <div>
          <h4 className="text-sm font-medium mb-3">Payment Methods Distribution</h4>
          <div className="flex items-center gap-6">
            <div className="h-[150px] w-[150px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={paymentMethodData}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={70}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {paymentMethodData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <ChartTooltip content={<ChartTooltipContent />} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex-1 space-y-2">
              {paymentMethodData.map((method) => (
                <div key={method.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: method.color }} />
                    <span className="text-sm">{method.name}</span>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">{method.value}%</p>
                    <p className="text-xs text-muted-foreground">₹{method.amount.toLocaleString()}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Collection Status */}
        <div>
          <h4 className="text-sm font-medium mb-3">Collection Status</h4>
          <div className="space-y-3">
            {collectionData.map((item) => (
              <div key={item.status} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Badge
                    variant={
                      item.status === "Collected" ? "default" : item.status === "Pending" ? "secondary" : "destructive"
                    }
                  >
                    {item.status}
                  </Badge>
                  <span className="text-sm">{item.percentage}%</span>
                </div>
                <span className="text-sm font-medium">₹{item.amount.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
