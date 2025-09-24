import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { CreditCard, UserCheck, Wrench, MessageSquare, Calendar } from "lucide-react"

const activities = [
  {
    id: 1,
    type: "payment",
    title: "Payment Received",
    description: "Monthly maintenance from Apt 205",
    amount: "₹5,000",
    user: "Priya Sharma",
    time: "2 minutes ago",
    icon: CreditCard,
    color: "text-green-500",
    bgColor: "bg-green-500/10",
  },
  {
    id: 2,
    type: "visitor",
    title: "Visitor Approved",
    description: "Delivery approved for Apt 101",
    user: "Rajesh Kumar",
    time: "15 minutes ago",
    icon: UserCheck,
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
  },
  {
    id: 3,
    type: "maintenance",
    title: "Maintenance Request",
    description: "Water leakage reported in Apt 302",
    user: "Anita Desai",
    time: "1 hour ago",
    icon: Wrench,
    color: "text-orange-500",
    bgColor: "bg-orange-500/10",
  },
  {
    id: 4,
    type: "complaint",
    title: "Complaint Resolved",
    description: "Noise complaint from Apt 405 resolved",
    user: "Suresh Patel",
    time: "2 hours ago",
    icon: MessageSquare,
    color: "text-purple-500",
    bgColor: "bg-purple-500/10",
  },
  {
    id: 5,
    type: "booking",
    title: "Amenity Booked",
    description: "Clubhouse reserved for birthday party",
    user: "Meera Nair",
    time: "3 hours ago",
    icon: Calendar,
    color: "text-pink-500",
    bgColor: "bg-pink-500/10",
  },
]

export function RecentActivity() {
  return (
    <Card className="gradient-card border-border/50">
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
        <CardDescription>Latest updates from your community</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity) => (
            <div
              key={activity.id}
              className="flex items-start gap-4 p-3 rounded-lg hover:bg-muted/50 transition-colors"
            >
              <div className={`p-2 rounded-lg ${activity.bgColor} flex-shrink-0`}>
                <activity.icon className={`h-4 w-4 ${activity.color}`} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-medium text-sm">{activity.title}</p>
                  {activity.amount && (
                    <Badge variant="secondary" className="text-xs">
                      {activity.amount}
                    </Badge>
                  )}
                </div>
                <p className="text-sm text-muted-foreground">{activity.description}</p>
                <div className="flex items-center gap-2 mt-2">
                  <Avatar className="h-5 w-5">
                    <AvatarFallback className="text-xs">
                      {activity.user
                        .split(" ")
                        .map((n, index) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <span className="text-xs text-muted-foreground">{activity.user}</span>
                  <span className="text-xs text-muted-foreground">•</span>
                  <span className="text-xs text-muted-foreground">{activity.time}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
