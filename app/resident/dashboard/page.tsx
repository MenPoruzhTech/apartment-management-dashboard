import { ResidentStats } from "@/components/resident/dashboard/resident-stats"
import { PaymentSummary } from "@/components/resident/dashboard/payment-summary"
import { RecentNotices } from "@/components/resident/dashboard/recent-notices"
import { QuickActions } from "@/components/resident/dashboard/quick-actions"
// import { MaintenanceRequests } from "@/components/resident/dashboard/maintenance-requests"
// import { VisitorHistory } from "@/components/resident/dashboard/visitor-history"
// import { AmenityBookings } from "@/components/resident/dashboard/amenity-bookings"

export default function ResidentDashboardPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-balance">My Dashboard</h1>
        <p className="text-muted-foreground text-pretty">
          Welcome back! Here's your community overview and quick actions.
        </p>
      </div>

      {/* Stats Overview */}
      <ResidentStats />

      {/* Quick Actions */}
      <QuickActions />

      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        <PaymentSummary />
        <RecentNotices />
      </div>

      {/* Bottom Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* <MaintenanceRequests />
        <VisitorHistory />
        <AmenityBookings /> */}
      </div>
    </div>
  )
}
