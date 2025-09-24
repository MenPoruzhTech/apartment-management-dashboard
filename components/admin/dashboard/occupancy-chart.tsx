"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from "recharts"

const data = [
  { block: "A", occupied: 45, total: 50, rate: 90 },
  { block: "B", occupied: 38, total: 40, rate: 95 },
  { block: "C", occupied: 42, total: 45, rate: 93.3 },
  { block: "D", occupied: 35, total: 40, rate: 87.5 },
  { block: "E", occupied: 48, total: 50, rate: 96 },
  { block: "F", occupied: 40, total: 45, rate: 88.9 },
]

const chartConfig = {
  occupied: {
    label: "Occupied",
    color: "hsl(var(--chart-1))",
  },
  vacant: {
    label: "Vacant",
    color: "hsl(var(--muted))",
  },
}

export function OccupancyChart() {
  return (
    <Card className="gradient-card border-border/50">
      <CardHeader>
        <CardTitle>Occupancy by Block</CardTitle>
        <CardDescription>Current occupancy rates across all apartment blocks</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <XAxis dataKey="block" tickLine={false} axisLine={false} className="text-xs fill-muted-foreground" />
              <YAxis tickLine={false} axisLine={false} className="text-xs fill-muted-foreground" />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar dataKey="occupied" fill="var(--color-chart-1)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
