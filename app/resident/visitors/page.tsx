// import { VisitorApproval } from "@/components/resident/visitors/visitor-approval"
// import { VisitorHistory } from "@/components/resident/visitors/visitor-history"
// import { PreApprovedVisitors } from "@/components/resident/visitors/pre-approved-visitors"
import { VisitorStats } from "@/components/admin/dashboard/visitor-stats"

export default function VisitorsPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-balance">Visitor Management</h1>
        <p className="text-muted-foreground text-pretty">
          Approve visitors, manage deliveries, and track entry history.
        </p>
      </div>

      {/* Stats */}
      <VisitorStats />

      {/* Main Content */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* <VisitorApproval />
        <PreApprovedVisitors /> */}
      </div>

      {/* History */}
      {/* <VisitorHistory /> */}  
    </div>
  )
}
