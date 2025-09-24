import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, TrendingDown, IndianRupee, Users, Building, Wrench, UserCheck, CreditCard } from "lucide-react"

const overviewStats = [
  {
    title: "Total Revenue",
    value: "₹45,67,890",
    change: "+12.5%",
    changeType: "increase" as const,
    description: "vs last month",
    icon: IndianRupee,
    color: "text-green-500",
    bgColor: "bg-green-500/10",
  },
  {
    title: "Active Residents",
    value: "248",
    change: "+8",
    changeType: "increase" as const,
    description: "new this month",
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
    color: "text-emerald-500",
    bgColor: "bg-emerald-500/10",
  },
  {
    title: "Collection Rate",
    value: "96.8%",
    change: "+1.2%",
    changeType: "increase" as const,
    description: "payment efficiency",
    icon: CreditCard,
    color: "text-purple-500",
    bgColor: "bg-purple-500/10",
  },
  {
    title: "Maintenance Requests",
    value: "23",
    change: "-5",
    changeType: "decrease" as const,
    description: "this month",
    icon: Wrench,
    color: "text-orange-500",
    bgColor: "bg-orange-500/10",
  },
  {
    title: "Visitor Entries",
    value: "1,247",
    change: "+18%",
    changeType: "increase" as const,
    description: "vs last month",
    icon: UserCheck,
    color: "text-cyan-500",
    bgColor: "bg-cyan-500/10",
  },
]

export function AnalyticsOverview() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
      {overviewStats.map((stat) => (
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
