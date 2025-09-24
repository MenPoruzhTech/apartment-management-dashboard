import type React from "react"
import { AuthGuard } from "@/components/auth-guard"
import { ResidentSidebar } from "@/components/resident/resident-sidebar"
import { ResidentHeader } from "@/components/resident/resident-header"

export default function ResidentLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <AuthGuard requiredRole="resident">
      <div className="flex h-screen bg-background">
        <ResidentSidebar />
        <div className="flex-1 flex flex-col overflow-hidden">
          <ResidentHeader />
          <main className="flex-1 overflow-y-auto bg-muted/20 p-6">{children}</main>
        </div>
      </div>
    </AuthGuard>
  )
}
