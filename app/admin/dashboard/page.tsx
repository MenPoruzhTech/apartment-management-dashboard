import { DashboardStats } from "@/components/admin/dashboard/dashboard-stats"
import { RevenueChart } from "@/components/admin/dashboard/revenue-chart"
import { OccupancyChart } from "@/components/admin/dashboard/occupancy-chart"
import { RecentActivity } from "@/components/admin/dashboard/recent-activity"
import { QuickActions } from "@/components/admin/dashboard/quick-actions"
import { MaintenanceOverview } from "@/components/admin/dashboard/maintenance-overview"
import { VisitorStats } from "@/components/admin/dashboard/visitor-stats"

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-balance">Dashboard</h1>
        <p className="text-muted-foreground text-pretty">
          Welcome back! Here's what's happening in your community today.
        </p>
      </div>

      {/* Stats Overview */}
      <DashboardStats />

      {/* Quick Actions */}
      <QuickActions />

      {/* Charts Grid */}
      <div className="grid gap-6 md:grid-cols-2">
        <RevenueChart />
        <OccupancyChart />
      </div>

      {/* Bottom Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <RecentActivity />
        </div>
        <div className="space-y-6">
          <MaintenanceOverview />
          <VisitorStats />
        </div>
      </div>
    </div>
  )
}
