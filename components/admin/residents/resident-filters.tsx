"use client"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Filter } from "lucide-react"

interface ResidentFiltersProps {
  filters: {
    block: string
    status: string
    paymentStatus: string
  }
  onFiltersChange: (filters: any) => void
}

export function ResidentFilters({ filters, onFiltersChange }: ResidentFiltersProps) {
  const updateFilter = (key: string, value: string) => {
    onFiltersChange({ ...filters, [key]: value })
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2 bg-transparent">
          <Filter className="h-4 w-4" />
          Filters
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel>Filter by Block</DropdownMenuLabel>
        <DropdownMenuItem onClick={() => updateFilter("block", "all")}>All Blocks</DropdownMenuItem>
        {["A", "B", "C", "D", "E", "F"].map((block) => (
          <DropdownMenuItem key={block} onClick={() => updateFilter("block", block)}>
            Block {block}
          </DropdownMenuItem>
        ))}

        <DropdownMenuSeparator />
        <DropdownMenuLabel>Filter by Status</DropdownMenuLabel>
        <DropdownMenuItem onClick={() => updateFilter("status", "all")}>All Status</DropdownMenuItem>
        <DropdownMenuItem onClick={() => updateFilter("status", "active")}>Active</DropdownMenuItem>
        <DropdownMenuItem onClick={() => updateFilter("status", "inactive")}>Inactive</DropdownMenuItem>
        <DropdownMenuItem onClick={() => updateFilter("status", "pending")}>Pending</DropdownMenuItem>

        <DropdownMenuSeparator />
        <DropdownMenuLabel>Payment Status</DropdownMenuLabel>
        <DropdownMenuItem onClick={() => updateFilter("paymentStatus", "all")}>All Payments</DropdownMenuItem>
        <DropdownMenuItem onClick={() => updateFilter("paymentStatus", "current")}>Current</DropdownMenuItem>
        <DropdownMenuItem onClick={() => updateFilter("paymentStatus", "overdue")}>Overdue</DropdownMenuItem>
        <DropdownMenuItem onClick={() => updateFilter("paymentStatus", "partial")}>Partial</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
