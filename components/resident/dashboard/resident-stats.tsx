import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CreditCard, MessageSquare, UserCheck, Calendar } from "lucide-react"

const stats = [
  {
    title: "Payment Status",
    value: "Current",
    description: "Next due: Jan 15",
    icon: CreditCard,
    color: "text-green-500",
    bgColor: "bg-green-500/10",
    badge: { text: "Paid", variant: "default" as const },
  },
  {
    title: "Open Complaints",
    value: "2",
    description: "1 in progress",
    icon: MessageSquare,
    color: "text-orange-500",
    bgColor: "bg-orange-500/10",
    badge: { text: "Active", variant: "secondary" as const },
  },
  {
    title: "Visitors Today",
    value: "3",
    description: "2 approved",
    icon: UserCheck,
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
    badge: { text: "+1", variant: "outline" as const },
  },
  {
    title: "Amenity Bookings",
    value: "1",
    description: "Gym tomorrow",
    icon: Calendar,
    color: "text-purple-500",
    bgColor: "bg-purple-500/10",
    badge: { text: "Confirmed", variant: "default" as const },
  },
]

export function ResidentStats() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.title} className="gradient-card border-border/50">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
            <div className={`p-2 rounded-lg ${stat.bgColor}`}>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            <div className="flex items-center justify-between mt-2">
              <p className="text-xs text-muted-foreground">{stat.description}</p>
              <Badge variant={stat.badge.variant}>{stat.badge.text}</Badge>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
