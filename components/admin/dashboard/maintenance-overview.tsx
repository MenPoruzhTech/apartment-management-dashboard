import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Wrench, Clock, CheckCircle, AlertTriangle } from "lucide-react"

const maintenanceStats = [
  {
    status: "pending",
    count: 7,
    label: "Pending",
    color: "text-orange-500",
    bgColor: "bg-orange-500/10",
    icon: Clock,
  },
  {
    status: "in-progress",
    count: 3,
    label: "In Progress",
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
    icon: Wrench,
  },
  {
    status: "completed",
    count: 15,
    label: "Completed",
    color: "text-green-500",
    bgColor: "bg-green-500/10",
    icon: CheckCircle,
  },
  {
    status: "urgent",
    count: 2,
    label: "Urgent",
    color: "text-red-500",
    bgColor: "bg-red-500/10",
    icon: AlertTriangle,
  },
]

export function MaintenanceOverview() {
  const total = maintenanceStats.reduce((sum, stat) => sum + stat.count, 0)
  const completionRate = Math.round(
    ((maintenanceStats.find((s) => s.status === "completed")?.count || 0) / total) * 100,
  )

  return (
    <Card className="gradient-card border-border/50">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Wrench className="h-5 w-5" />
          Maintenance Overview
        </CardTitle>
        <CardDescription>Current maintenance request status</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Completion Rate</span>
            <span className="font-medium">{completionRate}%</span>
          </div>
          <Progress value={completionRate} className="h-2" />
        </div>

        <div className="space-y-3">
          {maintenanceStats.map((stat) => (
            <div key={stat.status} className="flex items-center justify-between">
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
        </div>
      </CardContent>
    </Card>
  )
}
