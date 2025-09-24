"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Home,
  LayoutDashboard,
  CreditCard,
  MessageSquare,
  UserCheck,
  Calendar,
  Settings,
  Bell,
  Car,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"

const navigation = [
  {
    name: "Dashboard",
    href: "/resident/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Payments",
    href: "/resident/payments",
    icon: CreditCard,
  },
  {
    name: "Complaints",
    href: "/resident/complaints",
    icon: MessageSquare,
  },
  {
    name: "Visitors",
    href: "/resident/visitors",
    icon: UserCheck,
  },
  {
    name: "Amenities",
    href: "/resident/amenities",
    icon: Calendar,
  },
  {
    name: "Notices",
    href: "/resident/notices",
    icon: Bell,
  },
  {
    name: "Parking",
    href: "/resident/parking",
    icon: Car,
  },
  {
    name: "Profile",
    href: "/resident/profile",
    icon: Settings,
  },
]

export function ResidentSidebar() {
  const [collapsed, setCollapsed] = useState(false)
  const pathname = usePathname()

  return (
    <div
      className={cn(
        "flex flex-col bg-sidebar border-r border-sidebar-border transition-all duration-300",
        collapsed ? "w-16" : "w-64",
      )}
    >
      {/* Logo */}
      <div className="flex items-center justify-between p-4 border-b border-sidebar-border">
        {!collapsed && (
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-sidebar-primary">
              <Home className="h-5 w-5 text-sidebar-primary-foreground" />
            </div>
            <div>
              <h1 className="font-semibold text-sidebar-foreground">ApartmentHub</h1>
              <p className="text-xs text-sidebar-foreground/60">Resident Portal</p>
            </div>
          </div>
        )}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setCollapsed(!collapsed)}
          className="h-8 w-8 p-0 text-sidebar-foreground hover:bg-sidebar-accent"
        >
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </Button>
      </div>

      {/* Navigation */}
      <ScrollArea className="flex-1 px-3 py-4">
        <nav className="space-y-1">
          {navigation.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link key={item.name} href={item.href}>
                <Button
                  variant={isActive ? "secondary" : "ghost"}
                  className={cn(
                    "w-full justify-start gap-3 h-10 font-medium transition-colors",
                    collapsed && "justify-center px-2",
                    isActive
                      ? "bg-sidebar-primary text-sidebar-primary-foreground hover:bg-sidebar-primary/90"
                      : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                  )}
                >
                  <item.icon className="h-4 w-4 flex-shrink-0" />
                  {!collapsed && <span className="truncate">{item.name}</span>}
                </Button>
              </Link>
            )
          })}
        </nav>
      </ScrollArea>

      {/* Footer */}
      {!collapsed && (
        <div className="p-4 border-t border-sidebar-border">
          <div className="text-xs text-sidebar-foreground/60 text-center">
            <p>Apartment A-101</p>
            <p>Block A, Tower 1</p>
          </div>
        </div>
      )}
    </div>
  )
}
