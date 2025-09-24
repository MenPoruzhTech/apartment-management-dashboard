import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, UserPlus, CreditCard, Bell, FileText, Settings } from "lucide-react"

const actions = [
  {
    title: "Add Resident",
    description: "Register new resident",
    icon: UserPlus,
    href: "/admin/residents/add",
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
  },
  {
    title: "Create Bill",
    description: "Generate maintenance bill",
    icon: CreditCard,
    href: "/admin/billing/create",
    color: "text-green-500",
    bgColor: "bg-green-500/10",
  },
  {
    title: "Send Notice",
    description: "Community announcement",
    icon: Bell,
    href: "/admin/notices/create",
    color: "text-orange-500",
    bgColor: "bg-orange-500/10",
  },
  {
    title: "Generate Report",
    description: "Financial or occupancy report",
    icon: FileText,
    href: "/admin/reports",
    color: "text-purple-500",
    bgColor: "bg-purple-500/10",
  },
  {
    title: "Manage Settings",
    description: "Community preferences",
    icon: Settings,
    href: "/admin/settings",
    color: "text-gray-500",
    bgColor: "bg-gray-500/10",
  },
]

export function QuickActions() {
  return (
    <Card className="gradient-card border-border/50">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Plus className="h-5 w-5" />
          Quick Actions
        </CardTitle>
        <CardDescription>Frequently used actions for efficient management</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {actions.map((action) => (
            <Button
              key={action.title}
              variant="ghost"
              className="h-auto p-4 flex flex-col items-center gap-3 hover:bg-muted/50"
              asChild
            >
              <a href={action.href}>
                <div className={`p-3 rounded-lg ${action.bgColor}`}>
                  <action.icon className={`h-5 w-5 ${action.color}`} />
                </div>
                <div className="text-center">
                  <p className="font-medium text-sm">{action.title}</p>
                  <p className="text-xs text-muted-foreground">{action.description}</p>
                </div>
              </a>
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
