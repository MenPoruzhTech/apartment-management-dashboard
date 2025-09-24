import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"

const residentStats = [
  { category: "Owners", count: 156, percentage: 62.9, trend: "+3" },
  { category: "Tenants", count: 92, percentage: 37.1, trend: "+5" },
]

const ageGroups = [
  { group: "18-30", count: 78, percentage: 31.5 },
  { group: "31-45", count: 95, percentage: 38.3 },
  { group: "46-60", count: 52, percentage: 21.0 },
  { group: "60+", count: 23, percentage: 9.3 },
]

const familySizes = [
  { size: "1-2 members", count: 45, percentage: 18.1 },
  { size: "3-4 members", count: 142, percentage: 57.3 },
  { size: "5+ members", count: 61, percentage: 24.6 },
]

export function ResidentAnalytics() {
  return (
    <Card className="gradient-card border-border/50">
      <CardHeader>
        <CardTitle>Resident Analytics</CardTitle>
        <CardDescription>Demographics and resident composition</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Owner vs Tenant */}
        <div>
          <h4 className="text-sm font-medium mb-3">Ownership Distribution</h4>
          <div className="space-y-3">
            {residentStats.map((stat) => (
              <div key={stat.category} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">{stat.category}</span>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="text-xs">
                      {stat.trend} this month
                    </Badge>
                    <span className="text-sm">
                      {stat.count} ({stat.percentage}%)
                    </span>
                  </div>
                </div>
                <Progress value={stat.percentage} className="h-2" />
              </div>
            ))}
          </div>
        </div>

        {/* Age Groups */}
        <div>
          <h4 className="text-sm font-medium mb-3">Age Distribution</h4>
          <div className="grid grid-cols-2 gap-3">
            {ageGroups.map((group) => (
              <div key={group.group} className="text-center p-3 rounded-lg bg-muted/50">
                <p className="text-sm font-medium">{group.group}</p>
                <p className="text-lg font-bold">{group.count}</p>
                <p className="text-xs text-muted-foreground">{group.percentage}%</p>
              </div>
            ))}
          </div>
        </div>

        {/* Family Sizes */}
        <div>
          <h4 className="text-sm font-medium mb-3">Family Size Distribution</h4>
          <div className="space-y-2">
            {familySizes.map((family) => (
              <div key={family.size} className="flex items-center justify-between">
                <span className="text-sm">{family.size}</span>
                <div className="flex items-center gap-2">
                  <div className="w-20 bg-muted rounded-full h-2">
                    <div className="bg-primary h-2 rounded-full" style={{ width: `${family.percentage}%` }} />
                  </div>
                  <span className="text-sm w-12 text-right">{family.count}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
