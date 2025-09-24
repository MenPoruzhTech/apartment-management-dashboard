import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CreditCard, MessageSquare, UserPlus, Calendar, AlertCircle, Car } from "lucide-react"

const quickActions = [
  {
    title: "Pay Bills",
    description: "Pay maintenance & utilities",
    icon: CreditCard,
    color: "text-green-500",
    bgColor: "bg-green-500/10",
    href: "/resident/payments",
  },
  {
    title: "Raise Complaint",
    description: "Report maintenance issues",
    icon: MessageSquare,
    color: "text-orange-500",
    bgColor: "bg-orange-500/10",
    href: "/resident/complaints",
  },
  {
    title: "Add Visitor",
    description: "Pre-approve guests",
    icon: UserPlus,
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
    href: "/resident/visitors",
  },
  {
    title: "Book Amenity",
    description: "Reserve facilities",
    icon: Calendar,
    color: "text-purple-500",
    bgColor: "bg-purple-500/10",
    href: "/resident/amenities",
  },
  {
    title: "Emergency",
    description: "Contact security",
    icon: AlertCircle,
    color: "text-red-500",
    bgColor: "bg-red-500/10",
    href: "/resident/emergency",
  },
  {
    title: "Parking",
    description: "Manage vehicle slots",
    icon: Car,
    color: "text-cyan-500",
    bgColor: "bg-cyan-500/10",
    href: "/resident/parking",
  },
]

export function QuickActions() {
  return (
    <Card className="gradient-card border-border/50">
      <CardHeader>
        <CardTitle>Quick Actions</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {quickActions.map((action) => (
            <Button
              key={action.title}
              variant="ghost"
              className="h-auto p-4 flex flex-col items-center gap-2 hover:bg-muted/50"
              asChild
            >
              <a href={action.href}>
                <div className={`p-3 rounded-lg ${action.bgColor}`}>
                  <action.icon className={`h-5 w-5 ${action.color}`} />
                </div>
                <div className="text-center">
                  <p className="text-sm font-medium">{action.title}</p>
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
