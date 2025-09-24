"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer } from "recharts"

const revenueData = [
  { month: "Jan", maintenance: 420000, parking: 45000, amenities: 25000, total: 490000 },
  { month: "Feb", maintenance: 435000, parking: 47000, amenities: 28000, total: 510000 },
  { month: "Mar", maintenance: 445000, parking: 48000, amenities: 32000, total: 525000 },
  { month: "Apr", maintenance: 450000, parking: 50000, amenities: 35000, total: 535000 },
  { month: "May", maintenance: 465000, parking: 52000, amenities: 38000, total: 555000 },
  { month: "Jun", maintenance: 470000, parking: 53000, amenities: 42000, total: 565000 },
]

const chartConfig = {
  maintenance: {
    label: "Maintenance",
    color: "hsl(var(--chart-1))",
  },
  parking: {
    label: "Parking",
    color: "hsl(var(--chart-2))",
  },
  amenities: {
    label: "Amenities",
    color: "hsl(var(--chart-3))",
  },
  total: {
    label: "Total Revenue",
    color: "hsl(var(--chart-4))",
  },
}

export function RevenueAnalytics() {
  return (
    <Card className="gradient-card border-border/50">
      <CardHeader>
        <CardTitle>Revenue Analytics</CardTitle>
        <CardDescription>Monthly revenue breakdown by category</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={revenueData}>
              <XAxis dataKey="month" />
              <YAxis />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar dataKey="maintenance" stackId="a" fill="var(--color-maintenance)" />
              <Bar dataKey="parking" stackId="a" fill="var(--color-parking)" />
              <Bar dataKey="amenities" stackId="a" fill="var(--color-amenities)" />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>

        <div className="grid grid-cols-3 gap-4 mt-4">
          <div className="text-center">
            <p className="text-sm text-muted-foreground">Maintenance</p>
            <p className="text-lg font-semibold">₹4,70,000</p>
            <p className="text-xs text-green-500">+3.2%</p>
          </div>
          <div className="text-center">
            <p className="text-sm text-muted-foreground">Parking</p>
            <p className="text-lg font-semibold">₹53,000</p>
            <p className="text-xs text-green-500">+6.0%</p>
          </div>
          <div className="text-center">
            <p className="text-sm text-muted-foreground">Amenities</p>
            <p className="text-lg font-semibold">₹42,000</p>
            <p className="text-xs text-green-500">+20.0%</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
