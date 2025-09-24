import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { UserCheck, Clock, Shield, Package } from "lucide-react"

const visitorStats = [
  {
    type: "approved",
    count: 23,
    label: "Approved Today",
    color: "text-green-500",
    bgColor: "bg-green-500/10",
    icon: UserCheck,
  },
  {
    type: "pending",
    count: 5,
    label: "Pending Approval",
    color: "text-orange-500",
    bgColor: "bg-orange-500/10",
    icon: Clock,
  },
  {
    type: "security",
    count: 12,
    label: "Security Checks",
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
    icon: Shield,
  },
  {
    type: "deliveries",
    count: 8,
    label: "Deliveries",
    color: "text-purple-500",
    bgColor: "bg-purple-500/10",
    icon: Package,
  },
]

export function VisitorStats() {
  return (
    <Card className="gradient-card border-border/50">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <UserCheck className="h-5 w-5" />
          Visitor Stats
        </CardTitle>
        <CardDescription>Today's visitor activity</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {visitorStats.map((stat) => (
          <div key={stat.type} className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`p-1.5 rounded-lg ${stat.bgColor}`}>
                <stat.icon className={`h-3 w-3 ${stat.color}`} />
              </div>
              <span className="text-sm font-medium">{stat.label}</span>
            </div>
            <Badge variant="secondary" className="text-xs">
              {stat.count}
            </Badge>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
