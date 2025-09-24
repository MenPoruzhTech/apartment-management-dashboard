import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Bell, Calendar, AlertTriangle, Info } from "lucide-react"

const notices = [
  {
    id: 1,
    title: "Water Supply Maintenance",
    content: "Water supply will be interrupted tomorrow from 10 AM to 2 PM for tank cleaning.",
    type: "maintenance",
    date: "2024-01-10",
    priority: "high",
  },
  {
    id: 2,
    title: "Pongal Celebration",
    content: "Join us for Pongal celebrations in the community hall on January 15th at 6 PM.",
    type: "event",
    date: "2024-01-08",
    priority: "medium",
  },
  {
    id: 3,
    title: "New Parking Rules",
    content: "Updated parking guidelines are now in effect. Please check your allocated slots.",
    type: "announcement",
    date: "2024-01-05",
    priority: "medium",
  },
]

export function RecentNotices() {
  const getNoticeIcon = (type: string) => {
    switch (type) {
      case "maintenance":
        return <AlertTriangle className="h-4 w-4 text-orange-500" />
      case "event":
        return <Calendar className="h-4 w-4 text-blue-500" />
      default:
        return <Info className="h-4 w-4 text-gray-500" />
    }
  }

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "high":
        return <Badge variant="destructive">High</Badge>
      case "medium":
        return <Badge variant="secondary">Medium</Badge>
      default:
        return <Badge variant="outline">Low</Badge>
    }
  }

  return (
    <Card className="gradient-card border-border/50">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Bell className="h-5 w-5" />
          Recent Notices
        </CardTitle>
        <CardDescription>Important announcements and updates</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {notices.map((notice) => (
          <div key={notice.id} className="p-4 rounded-lg bg-muted/50 border border-border">
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center gap-2">
                {getNoticeIcon(notice.type)}
                <h4 className="font-medium">{notice.title}</h4>
              </div>
              {getPriorityBadge(notice.priority)}
            </div>
            <p className="text-sm text-muted-foreground mb-2">{notice.content}</p>
            <p className="text-xs text-muted-foreground">{new Date(notice.date).toLocaleDateString()}</p>
          </div>
        ))}
        <Button variant="outline" className="w-full bg-transparent">
          View All Notices
        </Button>
      </CardContent>
    </Card>
  )
}
