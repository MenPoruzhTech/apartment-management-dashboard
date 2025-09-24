import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, TrendingDown, Users, Building, CreditCard, AlertTriangle } from "lucide-react"

const stats = [
  {
    title: "Total Residents",
    value: "248",
    change: "+12",
    changeType: "increase" as const,
    description: "Active residents",
    icon: Users,
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
  },
  {
    title: "Occupancy Rate",
    value: "94.2%",
    change: "+2.1%",
    changeType: "increase" as const,
    description: "vs last month",
    icon: Building,
    color: "text-green-500",
    bgColor: "bg-green-500/10",
  },
  {
    title: "Monthly Revenue",
    value: "₹12,45,000",
    change: "+8.2%",
    changeType: "increase" as const,
    description: "vs last month",
    icon: CreditCard,
    color: "text-emerald-500",
    bgColor: "bg-emerald-500/10",
  },
  {
    title: "Pending Issues",
    value: "7",
    change: "-3",
    changeType: "decrease" as const,
    description: "maintenance requests",
    icon: AlertTriangle,
    color: "text-orange-500",
    bgColor: "bg-orange-500/10",
  },
]

export function DashboardStats() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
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
                variant={stat.changeType === "increase" ? "default" : "secondary"}
                className={`gap-1 ${
                  stat.changeType === "increase"
                    ? "bg-green-500/10 text-green-500 hover:bg-green-500/20"
                    : "bg-red-500/10 text-red-500 hover:bg-red-500/20"
                }`}
              >
                {stat.changeType === "increase" ? (
                  <TrendingUp className="h-3 w-3" />
                ) : (
                  <TrendingDown className="h-3 w-3" />
                )}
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
