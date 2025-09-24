import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, TrendingDown, Target, Clock, CheckCircle, AlertCircle } from "lucide-react"

const kpiMetrics = [
  {
    title: "Customer Satisfaction",
    value: 4.6,
    target: 4.5,
    unit: "/5.0",
    progress: 92,
    trend: "up",
    change: "+0.2",
    icon: CheckCircle,
    color: "text-green-500",
  },
  {
    title: "Response Time",
    value: 2.3,
    target: 3.0,
    unit: "hours",
    progress: 77,
    trend: "down",
    change: "-0.5h",
    icon: Clock,
    color: "text-blue-500",
  },
  {
    title: "Resolution Rate",
    value: 94.2,
    target: 90.0,
    unit: "%",
    progress: 94,
    trend: "up",
    change: "+2.1%",
    icon: Target,
    color: "text-emerald-500",
  },
  {
    title: "SLA Compliance",
    value: 87.5,
    target: 85.0,
    unit: "%",
    progress: 88,
    trend: "up",
    change: "+1.8%",
    icon: AlertCircle,
    color: "text-purple-500",
  },
]

export function PerformanceMetrics() {
  return (
    <Card className="gradient-card border-border/50">
      <CardHeader>
        <CardTitle>Performance Metrics</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {kpiMetrics.map((metric) => (
            <div key={metric.title} className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <metric.icon className={`h-4 w-4 ${metric.color}`} />
                  <span className="text-sm font-medium">{metric.title}</span>
                </div>
                <Badge
                  variant={metric.trend === "up" ? "default" : "secondary"}
                  className={`gap-1 ${
                    metric.trend === "up" ? "bg-green-500/10 text-green-500" : "bg-blue-500/10 text-blue-500"
                  }`}
                >
                  {metric.trend === "up" ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                  {metric.change}
                </Badge>
              </div>

              <div>
                <div className="flex items-baseline gap-1">
                  <span className="text-2xl font-bold">{metric.value}</span>
                  <span className="text-sm text-muted-foreground">{metric.unit}</span>
                </div>
                <p className="text-xs text-muted-foreground">
                  Target: {metric.target}
                  {metric.unit}
                </p>
              </div>

              <Progress value={metric.progress} className="h-2" />
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
