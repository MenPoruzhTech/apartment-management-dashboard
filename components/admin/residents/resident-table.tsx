"use client"

import { useState, useMemo } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { MoreHorizontal, Edit, Eye, Phone, Mail, MapPin } from "lucide-react"

// Mock data - in real app, this would come from API
const mockResidents = [
  {
    id: "1",
    name: "Priya Sharma",
    email: "priya.sharma@email.com",
    phone: "+91 98765 43210",
    apartment: "A-101",
    block: "A",
    status: "active",
    paymentStatus: "current",
    joinDate: "2023-01-15",
    lastPayment: "2024-01-01",
    familyMembers: 4,
    vehicles: 2,
  },
  {
    id: "2",
    name: "Rajesh Kumar",
    email: "rajesh.kumar@email.com",
    phone: "+91 98765 43211",
    apartment: "B-205",
    block: "B",
    status: "active",
    paymentStatus: "overdue",
    joinDate: "2022-08-20",
    lastPayment: "2023-11-15",
    familyMembers: 3,
    vehicles: 1,
  },
  {
    id: "3",
    name: "Anita Desai",
    email: "anita.desai@email.com",
    phone: "+91 98765 43212",
    apartment: "C-302",
    block: "C",
    status: "active",
    paymentStatus: "current",
    joinDate: "2023-06-10",
    lastPayment: "2024-01-01",
    familyMembers: 2,
    vehicles: 1,
  },
  {
    id: "4",
    name: "Suresh Patel",
    email: "suresh.patel@email.com",
    phone: "+91 98765 43213",
    apartment: "D-405",
    block: "D",
    status: "inactive",
    paymentStatus: "partial",
    joinDate: "2021-12-05",
    lastPayment: "2023-12-15",
    familyMembers: 5,
    vehicles: 2,
  },
  {
    id: "5",
    name: "Meera Nair",
    email: "meera.nair@email.com",
    phone: "+91 98765 43214",
    apartment: "E-501",
    block: "E",
    status: "pending",
    paymentStatus: "current",
    joinDate: "2024-01-01",
    lastPayment: "2024-01-01",
    familyMembers: 3,
    vehicles: 1,
  },
]

interface ResidentTableProps {
  searchQuery: string
  filters: {
    block: string
    status: string
    paymentStatus: string
  }
}

export function ResidentTable({ searchQuery, filters }: ResidentTableProps) {
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 10

  const filteredResidents = useMemo(() => {
    return mockResidents.filter((resident) => {
      const matchesSearch =
        resident.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        resident.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        resident.phone.includes(searchQuery) ||
        resident.apartment.toLowerCase().includes(searchQuery.toLowerCase())

      const matchesBlock = filters.block === "all" || resident.block === filters.block
      const matchesStatus = filters.status === "all" || resident.status === filters.status
      const matchesPayment = filters.paymentStatus === "all" || resident.paymentStatus === filters.paymentStatus

      return matchesSearch && matchesBlock && matchesStatus && matchesPayment
    })
  }, [searchQuery, filters])

  const totalPages = Math.ceil(filteredResidents.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const paginatedResidents = filteredResidents.slice(startIndex, startIndex + itemsPerPage)

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge className="bg-green-500/10 text-green-500 hover:bg-green-500/20">Active</Badge>
      case "inactive":
        return <Badge className="bg-gray-500/10 text-gray-500 hover:bg-gray-500/20">Inactive</Badge>
      case "pending":
        return <Badge className="bg-orange-500/10 text-orange-500 hover:bg-orange-500/20">Pending</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getPaymentBadge = (status: string) => {
    switch (status) {
      case "current":
        return <Badge className="bg-green-500/10 text-green-500 hover:bg-green-500/20">Current</Badge>
      case "overdue":
        return <Badge className="bg-red-500/10 text-red-500 hover:bg-red-500/20">Overdue</Badge>
      case "partial":
        return <Badge className="bg-yellow-500/10 text-yellow-500 hover:bg-yellow-500/20">Partial</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  return (
    <Card className="gradient-card border-border/50">
      <CardHeader>
        <CardTitle>Residents Directory</CardTitle>
        <CardDescription>
          Showing {filteredResidents.length} of {mockResidents.length} residents
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* Table */}
          <div className="rounded-lg border border-border overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-muted/50">
                  <tr>
                    <th className="text-left p-4 font-medium text-sm">Resident</th>
                    <th className="text-left p-4 font-medium text-sm">Apartment</th>
                    <th className="text-left p-4 font-medium text-sm">Contact</th>
                    <th className="text-left p-4 font-medium text-sm">Status</th>
                    <th className="text-left p-4 font-medium text-sm">Payment</th>
                    <th className="text-left p-4 font-medium text-sm">Family</th>
                    <th className="text-right p-4 font-medium text-sm">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedResidents.map((resident) => (
                    <tr key={resident.id} className="border-t border-border hover:bg-muted/30 transition-colors">
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <Avatar className="h-10 w-10">
                            <AvatarImage src={`/generic-placeholder-graphic.png?key=${resident.id}`} />
                            <AvatarFallback>
                              {resident.name
                                .split(" ")
                                .map((n, index) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium">{resident.name}</p>
                            <p className="text-sm text-muted-foreground">
                              Joined {new Date(resident.joinDate).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4 text-muted-foreground" />
                          <span className="font-medium">{resident.apartment}</span>
                        </div>
                        <p className="text-sm text-muted-foreground">Block {resident.block}</p>
                      </td>
                      <td className="p-4">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 text-sm">
                            <Phone className="h-3 w-3 text-muted-foreground" />
                            <span>{resident.phone}</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            <Mail className="h-3 w-3 text-muted-foreground" />
                            <span className="truncate max-w-[150px]">{resident.email}</span>
                          </div>
                        </div>
                      </td>
                      <td className="p-4">{getStatusBadge(resident.status)}</td>
                      <td className="p-4">{getPaymentBadge(resident.paymentStatus)}</td>
                      <td className="p-4">
                        <div className="text-sm">
                          <p>{resident.familyMembers} members</p>
                          <p className="text-muted-foreground">{resident.vehicles} vehicles</p>
                        </div>
                      </td>
                      <td className="p-4 text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                            <DropdownMenuItem className="gap-2">
                              <Eye className="h-4 w-4" />
                              View Details
                            </DropdownMenuItem>
                            <DropdownMenuItem className="gap-2">
                              <Edit className="h-4 w-4" />
                              Edit Resident
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="gap-2">Send Notice</DropdownMenuItem>
                            <DropdownMenuItem className="gap-2">Payment History</DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">
                Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, filteredResidents.length)} of{" "}
                {filteredResidents.length} results
              </p>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                >
                  Previous
                </Button>
                <div className="flex items-center gap-1">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <Button
                      key={page}
                      variant={currentPage === page ? "default" : "outline"}
                      size="sm"
                      onClick={() => setCurrentPage(page)}
                      className="w-8 h-8 p-0"
                    >
                      {page}
                    </Button>
                  ))}
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                  disabled={currentPage === totalPages}
                >
                  Next
                </Button>
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
