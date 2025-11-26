"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import {
  Bell,
  Search,
  Check,
  CheckCheck,
  Trophy,
  Target,
  Activity,
  Heart,
  Clock,
  ArrowLeft,
  Settings,
} from "lucide-react"
import Link from "next/link"

interface Notification {
  id: string
  type: "achievement" | "reminder" | "goal" | "health"
  title: string
  message: string
  time: string
  date: string
  read: boolean
  icon: any
}

const allNotifications: Notification[] = [
  {
    id: "1",
    type: "achievement",
    title: "Weekly Goal Achieved!",
    message:
      "Congratulations! You've completed your weekly workout goal of 5 sessions. Your consistency is paying off!",
    time: "2 min ago",
    date: "Today",
    read: false,
    icon: Trophy,
  },
  {
    id: "2",
    type: "reminder",
    title: "Hydration Reminder",
    message: "Don't forget to drink water! You're 2 glasses behind your daily hydration goal. Stay healthy!",
    time: "15 min ago",
    date: "Today",
    read: false,
    icon: Heart,
  },
  {
    id: "3",
    type: "goal",
    title: "Daily Steps Update",
    message: "You're 80% towards your daily step goal of 10,000 steps. Just 2,000 more to go!",
    time: "1 hour ago",
    date: "Today",
    read: true,
    icon: Activity,
  },
  {
    id: "4",
    type: "health",
    title: "Nutrition Insight",
    message: "Your protein intake is excellent this week! You've maintained 25g+ daily for 7 consecutive days.",
    time: "3 hours ago",
    date: "Today",
    read: true,
    icon: Target,
  },
  {
    id: "5",
    type: "achievement",
    title: "New Personal Record!",
    message: "Amazing! You've set a new personal record for daily calories burned: 2,847 calories.",
    time: "Yesterday",
    date: "Yesterday",
    read: true,
    icon: Trophy,
  },
  {
    id: "6",
    type: "reminder",
    title: "Workout Scheduled",
    message: "Your evening workout 'Upper Body Strength' is scheduled for 6:00 PM today.",
    time: "Yesterday",
    date: "Yesterday",
    read: true,
    icon: Activity,
  },
]

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState(allNotifications)
  const [filter, setFilter] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")

  const unreadCount = notifications.filter((n) => !n.read).length

  const markAsRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)))
  }

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
  }

  const filteredNotifications = notifications.filter((notification) => {
    const matchesFilter =
      filter === "all" ||
      (filter === "unread" && !notification.read) ||
      (filter === "read" && notification.read) ||
      notification.type === filter

    const matchesSearch =
      notification.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      notification.message.toLowerCase().includes(searchQuery.toLowerCase())

    return matchesFilter && matchesSearch
  })

  const getTypeColor = (type: string) => {
    switch (type) {
      case "achievement":
        return "text-chart-4"
      case "reminder":
        return "text-accent"
      case "goal":
        return "text-primary"
      case "health":
        return "text-chart-3"
      default:
        return "text-muted-foreground"
    }
  }

  const getTypeBg = (type: string) => {
    switch (type) {
      case "achievement":
        return "bg-chart-4/10"
      case "reminder":
        return "bg-accent/10"
      case "goal":
        return "bg-primary/10"
      case "health":
        return "bg-chart-3/10"
      default:
        return "bg-muted/10"
    }
  }

  const getTypeLabel = (type: string) => {
    switch (type) {
      case "achievement":
        return "Achievement"
      case "reminder":
        return "Reminder"
      case "goal":
        return "Goal"
      case "health":
        return "Health"
      default:
        return type
    }
  }

  const groupedNotifications = filteredNotifications.reduce(
    (groups, notification) => {
      const date = notification.date
      if (!groups[date]) {
        groups[date] = []
      }
      groups[date].push(notification)
      return groups
    },
    {} as Record<string, typeof filteredNotifications>,
  )

  return (
    <div className="min-h-screen bg-background relative">
      <div className="health-background" />

      <div className="relative z-10 container mx-auto px-4 py-6 max-w-4xl">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <Link href="/">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Button>
          </Link>
          <div className="flex-1">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Notifications
            </h1>
            <p className="text-muted-foreground">
              {unreadCount > 0 ? `${unreadCount} unread notifications` : "All caught up!"}
            </p>
          </div>
          <Button variant="ghost" size="sm">
            <Settings className="w-4 h-4" />
          </Button>
        </div>

        {/* Controls */}
        <Card className="mb-6 bg-card/80 backdrop-blur-sm border-border/50">
          <CardContent className="p-4">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search notifications..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <div className="flex gap-2">
                <Button variant={filter === "all" ? "default" : "outline"} size="sm" onClick={() => setFilter("all")}>
                  All
                </Button>
                <Button
                  variant={filter === "unread" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setFilter("unread")}
                >
                  Unread ({unreadCount})
                </Button>
                <Button
                  variant={filter === "achievement" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setFilter("achievement")}
                >
                  <Trophy className="w-3 h-3 mr-1" />
                  Achievements
                </Button>
                <Button
                  variant={filter === "reminder" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setFilter("reminder")}
                >
                  <Bell className="w-3 h-3 mr-1" />
                  Reminders
                </Button>
              </div>
              {unreadCount > 0 && (
                <Button variant="outline" size="sm" onClick={markAllAsRead}>
                  <CheckCheck className="w-4 h-4 mr-2" />
                  Mark All Read
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Notifications */}
        <div className="space-y-6">
          {Object.keys(groupedNotifications).length === 0 ? (
            <Card className="bg-card/80 backdrop-blur-sm border-border/50">
              <CardContent className="p-12 text-center">
                <Bell className="w-12 h-12 mx-auto mb-4 text-muted-foreground opacity-50" />
                <h3 className="text-lg font-semibold mb-2">No notifications found</h3>
                <p className="text-muted-foreground">
                  {searchQuery ? "Try adjusting your search terms" : "You're all caught up!"}
                </p>
              </CardContent>
            </Card>
          ) : (
            Object.entries(groupedNotifications).map(([date, dateNotifications]) => (
              <div key={date}>
                <h2 className="text-lg font-semibold mb-3 text-foreground">{date}</h2>
                <div className="space-y-3">
                  {dateNotifications.map((notification) => (
                    <Card
                      key={notification.id}
                      className={`bg-card/80 backdrop-blur-sm border-border/50 hover:bg-card/90 transition-all cursor-pointer ${
                        !notification.read ? "ring-1 ring-accent/20" : ""
                      }`}
                      onClick={() => markAsRead(notification.id)}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-start gap-4">
                          <div
                            className={`w-10 h-10 rounded-lg flex items-center justify-center ${getTypeBg(notification.type)}`}
                          >
                            <notification.icon className={`w-5 h-5 ${getTypeColor(notification.type)}`} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-2">
                              <h3 className="font-semibold text-foreground">{notification.title}</h3>
                              {!notification.read && <div className="w-2 h-2 bg-accent rounded-full flex-shrink-0" />}
                              <Badge variant="secondary" className="text-xs">
                                {getTypeLabel(notification.type)}
                              </Badge>
                            </div>
                            <p className="text-muted-foreground mb-3 leading-relaxed">{notification.message}</p>
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                                <Clock className="w-3 h-3" />
                                {notification.time}
                              </div>
                              {!notification.read && (
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="h-6 px-2 text-xs"
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    markAsRead(notification.id)
                                  }}
                                >
                                  <Check className="w-3 h-3 mr-1" />
                                  Mark read
                                </Button>
                              )}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
