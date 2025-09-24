import { AnalyticsOverview } from "@/components/admin/analytics/analytics-overview"
import { RevenueAnalytics } from "@/components/admin/analytics/revenue-analytics"
import { OccupancyAnalytics } from "@/components/admin/analytics/occupancy-analytics"
import { MaintenanceAnalytics } from "@/components/admin/analytics/maintenance-analytics"
import { VisitorAnalytics } from "@/components/admin/analytics/visitor-analytics"
import { PaymentAnalytics } from "@/components/admin/analytics/payment-analytics"
import { ResidentAnalytics } from "@/components/admin/analytics/resident-analytics"
import { PerformanceMetrics } from "@/components/admin/analytics/performance-metrics"

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-balance">Analytics</h1>
        <p className="text-muted-foreground text-pretty">
          Comprehensive insights and performance metrics for your community management.
        </p>
      </div>

      {/* Overview Stats */}
      <AnalyticsOverview />

      {/* Performance Metrics */}
      <PerformanceMetrics />

      {/* Revenue & Financial Analytics */}
      <div className="grid gap-6 lg:grid-cols-2">
        <RevenueAnalytics />
        <PaymentAnalytics />
      </div>

      {/* Occupancy & Resident Analytics */}
      <div className="grid gap-6 lg:grid-cols-2">
        <OccupancyAnalytics />
        <ResidentAnalytics />
      </div>

      {/* Operations Analytics */}
      <div className="grid gap-6 lg:grid-cols-2">
        <MaintenanceAnalytics />
        <VisitorAnalytics />
      </div>
    </div>
  )
}
