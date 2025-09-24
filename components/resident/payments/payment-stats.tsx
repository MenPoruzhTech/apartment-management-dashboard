import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, TrendingDown, IndianRupee, Calendar, CheckCircle } from "lucide-react"

const paymentStats = [
  {
    title: "This Month",
    value: "₹5,000",
    change: "Due Jan 15",
    changeType: "neutral",
    description: "Current bill amount",
    icon: IndianRupee,
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
  },
  {
    title: "Last Payment",
    value: "₹5,000",
    change: "Dec 15, 2023",
    changeType: "positive",
    description: "Paid via UPI",
    icon: CheckCircle,
    color: "text-green-500",
    bgColor: "bg-green-500/10",
  },
  {
    title: "Average Monthly",
    value: "₹4,850",
    change: "+₹150",
    changeType: "increase",
    description: "vs last 6 months",
    icon: TrendingUp,
    color: "text-purple-500",
    bgColor: "bg-purple-500/10",
  },
  {
    title: "Payment Score",
    value: "98%",
    change: "+2%",
    changeType: "increase",
    description: "On-time payments",
    icon: Calendar,
    color: "text-emerald-500",
    bgColor: "bg-emerald-500/10",
  },
]

export function PaymentStats() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {paymentStats.map((stat) => (
        <Card key={stat.title} className="gradient-card border-border/50">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
            <div className={`p-2 rounded-lg ${stat.bgColor}`}>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            <div className="flex items-center gap-2 mt-2">
              <Badge
                variant={
                  stat.changeType === "increase" ? "default" : stat.changeType === "positive" ? "default" : "secondary"
                }
                className={`gap-1 ${
                  stat.changeType === "increase"
                    ? "bg-green-500/10 text-green-500 hover:bg-green-500/20"
                    : stat.changeType === "positive"
                      ? "bg-green-500/10 text-green-500 hover:bg-green-500/20"
                      : "bg-blue-500/10 text-blue-500 hover:bg-blue-500/20"
                }`}
              >
                {stat.changeType === "increase" && <TrendingUp className="h-3 w-3" />}
                {stat.changeType === "decrease" && <TrendingDown className="h-3 w-3" />}
                {stat.change}
              </Badge>
              <p className="text-xs text-muted-foreground">{stat.description}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
