import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Users, Home, CreditCard, UserX } from "lucide-react"

const stats = [
  {
    title: "Total Residents",
    value: "248",
    change: "+12 this month",
    description: "Active residents",
    icon: Users,
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
  },
  {
    title: "Occupied Units",
    value: "235",
    change: "94.2% occupancy",
    description: "out of 250 units",
    icon: Home,
    color: "text-green-500",
    bgColor: "bg-green-500/10",
  },
  {
    title: "Payment Up-to-date",
    value: "221",
    change: "89.1% compliance",
    description: "current on payments",
    icon: CreditCard,
    color: "text-emerald-500",
    bgColor: "bg-emerald-500/10",
  },
  {
    title: "Pending Approvals",
    value: "7",
    change: "3 new applications",
    description: "awaiting verification",
    icon: UserX,
    color: "text-orange-500",
    bgColor: "bg-orange-500/10",
  },
]

export function ResidentStats() {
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
            <div className="mt-2 space-y-1">
              <Badge variant="secondary" className="text-xs">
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
