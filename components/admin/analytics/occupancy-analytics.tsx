"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { XAxis, YAxis, ResponsiveContainer, AreaChart, Area } from "recharts"

const occupancyData = [
  { month: "Jan", occupied: 240, vacant: 20, rate: 92.3 },
  { month: "Feb", occupied: 242, vacant: 18, rate: 93.1 },
  { month: "Mar", occupied: 245, vacant: 15, rate: 94.2 },
  { month: "Apr", occupied: 248, vacant: 12, rate: 95.4 },
  { month: "May", occupied: 250, vacant: 10, rate: 96.2 },
  { month: "Jun", occupied: 245, vacant: 15, rate: 94.2 },
]

const apartmentTypes = [
  { type: "1 BHK", total: 80, occupied: 76, rate: 95.0 },
  { type: "2 BHK", total: 120, occupied: 115, rate: 95.8 },
  { type: "3 BHK", total: 60, occupied: 54, rate: 90.0 },
]

export function OccupancyAnalytics() {
  return (
    <Card className="gradient-card border-border/50">
      <CardHeader>
        <CardTitle>Occupancy Analytics</CardTitle>
        <CardDescription>Apartment occupancy trends and distribution</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Occupancy Trend */}
        <div>
          <h4 className="text-sm font-medium mb-3">Occupancy Rate Trend</h4>
          <ChartContainer config={{}} className="h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={occupancyData}>
                <XAxis dataKey="month" />
                <YAxis />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Area
                  type="monotone"
                  dataKey="rate"
                  stroke="hsl(var(--chart-1))"
                  fill="hsl(var(--chart-1))"
                  fillOpacity={0.2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </ChartContainer>
        </div>

        {/* Apartment Type Distribution */}
        <div>
          <h4 className="text-sm font-medium mb-3">By Apartment Type</h4>
          <div className="space-y-3">
            {apartmentTypes.map((apt) => (
              <div key={apt.type} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">{apt.type}</span>
                  <span className="text-sm text-muted-foreground">
                    {apt.occupied}/{apt.total} ({apt.rate}%)
                  </span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div className="bg-primary h-2 rounded-full transition-all" style={{ width: `${apt.rate}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
