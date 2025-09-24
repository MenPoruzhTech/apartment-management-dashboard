"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer } from "recharts"

const visitorData = [
  { day: "Mon", visitors: 45, deliveries: 23, guests: 22 },
  { day: "Tue", visitors: 52, deliveries: 28, guests: 24 },
  { day: "Wed", visitors: 48, deliveries: 25, guests: 23 },
  { day: "Thu", visitors: 61, deliveries: 32, guests: 29 },
  { day: "Fri", visitors: 55, deliveries: 30, guests: 25 },
  { day: "Sat", visitors: 78, deliveries: 35, guests: 43 },
  { day: "Sun", visitors: 82, deliveries: 28, guests: 54 },
]

const visitorTypes = [
  { type: "Guests", count: 245, percentage: 52.3 },
  { type: "Deliveries", count: 201, percentage: 42.9 },
  { type: "Service", count: 22, percentage: 4.7 },
]

export function VisitorAnalytics() {
  return (
    <Card className="gradient-card border-border/50">
      <CardHeader>
        <CardTitle>Visitor Analytics</CardTitle>
        <CardDescription>Daily visitor patterns and entry statistics</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Daily Visitor Chart */}
        <div>
          <h4 className="text-sm font-medium mb-3">Daily Visitor Pattern</h4>
          <ChartContainer config={{}} className="h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={visitorData}>
                <XAxis dataKey="day" />
                <YAxis />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="visitors" fill="hsl(var(--chart-1))" />
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        </div>

        {/* Visitor Types */}
        <div>
          <h4 className="text-sm font-medium mb-3">Visitor Types</h4>
          <div className="space-y-3">
            {visitorTypes.map((type) => (
              <div key={type.type} className="flex items-center justify-between">
                <span className="text-sm font-medium">{type.type}</span>
                <div className="flex items-center gap-2">
                  <span className="text-sm">{type.count}</span>
                  <span className="text-xs text-muted-foreground">({type.percentage}%)</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Peak Hours */}
        <div className="grid grid-cols-2 gap-4 pt-4 border-t">
          <div className="text-center">
            <p className="text-lg font-bold">6-8 PM</p>
            <p className="text-sm text-muted-foreground">Peak Hours</p>
          </div>
          <div className="text-center">
            <p className="text-lg font-bold">12 min</p>
            <p className="text-sm text-muted-foreground">Avg Wait Time</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
