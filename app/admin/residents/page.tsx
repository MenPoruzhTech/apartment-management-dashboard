"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { ResidentTable } from "@/components/admin/residents/resident-table"
import { ResidentFilters } from "@/components/admin/residents/resident-filters"
import { ResidentStats } from "@/components/admin/residents/resident-stats"
import { Plus, Search, Download, Upload } from "lucide-react"
import Link from "next/link"

export default function ResidentsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [filters, setFilters] = useState({
    block: "all",
    status: "all",
    paymentStatus: "all",
  })

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight text-balance">Residents</h1>
          <p className="text-muted-foreground text-pretty">
            Manage resident information, apartments, and community members
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" className="gap-2 bg-transparent">
            <Upload className="h-4 w-4" />
            Import
          </Button>
          <Button variant="outline" size="sm" className="gap-2 bg-transparent">
            <Download className="h-4 w-4" />
            Export
          </Button>
          <Button asChild className="gap-2">
            <Link href="/admin/residents/add">
              <Plus className="h-4 w-4" />
              Add Resident
            </Link>
          </Button>
        </div>
      </div>

      {/* Stats Overview */}
      <ResidentStats />

      {/* Search and Filters */}
      <Card className="gradient-card border-border/50">
        <CardHeader>
          <CardTitle>Search & Filter</CardTitle>
          <CardDescription>Find residents by name, apartment, or other criteria</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by name, apartment, phone..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <ResidentFilters filters={filters} onFiltersChange={setFilters} />
          </div>

          {/* Active Filters */}
          {(filters.block !== "all" || filters.status !== "all" || filters.paymentStatus !== "all") && (
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-sm text-muted-foreground">Active filters:</span>
              {filters.block !== "all" && (
                <Badge variant="secondary" className="gap-1">
                  Block: {filters.block}
                </Badge>
              )}
              {filters.status !== "all" && (
                <Badge variant="secondary" className="gap-1">
                  Status: {filters.status}
                </Badge>
              )}
              {filters.paymentStatus !== "all" && (
                <Badge variant="secondary" className="gap-1">
                  Payment: {filters.paymentStatus}
                </Badge>
              )}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setFilters({ block: "all", status: "all", paymentStatus: "all" })}
                className="h-6 px-2 text-xs"
              >
                Clear all
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Residents Table */}
      <ResidentTable searchQuery={searchQuery} filters={filters} />
    </div>
  )
}
