"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"

const maintenanceStats = [
  { category: "Plumbing", total: 45, resolved: 38, pending: 7, avgTime: "2.3 days" },
  { category: "Electrical", total: 32, resolved: 29, pending: 3, avgTime: "1.8 days" },
  { category: "Cleaning", total: 28, resolved: 25, pending: 3, avgTime: "1.2 days" },
  { category: "Security", total: 15, resolved: 12, pending: 3, avgTime: "3.1 days" },
  { category: "Others", total: 22, resolved: 18, pending: 4, avgTime: "2.7 days" },
]

const priorityStats = [
  { priority: "High", count: 8, color: "bg-red-500" },
  { priority: "Medium", count: 12, color: "bg-yellow-500" },
  { priority: "Low", count: 22, color: "bg-green-500" },
]

export function MaintenanceAnalytics() {
  return (
    <Card className="gradient-card border-border/50">
      <CardHeader>
        <CardTitle>Maintenance Analytics</CardTitle>
        <CardDescription>Request tracking and resolution metrics</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Category Breakdown */}
        <div>
          <h4 className="text-sm font-medium mb-3">By Category</h4>
          <div className="space-y-3">
            {maintenanceStats.map((stat) => (
              <div key={stat.category} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">{stat.category}</span>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="text-xs">
                      {stat.pending} pending
                    </Badge>
                    <span className="text-xs text-muted-foreground">Avg: {stat.avgTime}</span>
                  </div>
                </div>
                <Progress value={(stat.resolved / stat.total) * 100} className="h-2" />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Resolved: {stat.resolved}</span>
                  <span>Total: {stat.total}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Priority Distribution */}
        <div>
          <h4 className="text-sm font-medium mb-3">By Priority</h4>
          <div className="grid grid-cols-3 gap-3">
            {priorityStats.map((priority) => (
              <div key={priority.priority} className="text-center p-3 rounded-lg bg-muted/50">
                <div className={`w-4 h-4 rounded-full ${priority.color} mx-auto mb-2`} />
                <p className="text-sm font-medium">{priority.priority}</p>
                <p className="text-lg font-bold">{priority.count}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Performance Metrics */}
        <div className="grid grid-cols-2 gap-4 pt-4 border-t">
          <div className="text-center">
            <p className="text-2xl font-bold text-green-500">85.2%</p>
            <p className="text-sm text-muted-foreground">Resolution Rate</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-blue-500">2.1</p>
            <p className="text-sm text-muted-foreground">Avg Days</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
