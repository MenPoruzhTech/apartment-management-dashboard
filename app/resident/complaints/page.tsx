// import { ComplaintForm } from "@/components/resident/complaints/complaint-form"
// import { ComplaintHistory } from "@/components/resident/complaints/complaint-history"
// import { ComplaintStats } from "@/components/resident/complaints/complaint-stats"

export default function ComplaintsPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-balance">Complaints & Requests</h1>
        <p className="text-muted-foreground text-pretty">
          Raise maintenance requests, track complaints, and communicate with management.
        </p>
      </div>

      {/* Stats */}
      {/* <ComplaintStats /> */}

      {/* Main Content */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* <ComplaintForm /> */}
        {/* <ComplaintHistory /> */}
      </div>
    </div>
  )
}
