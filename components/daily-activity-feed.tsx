"use client"

import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Heart, MessageCircle, Share2, Flame, Copy, Check } from "lucide-react"
import { useState } from "react"
import { useChat } from "@/hooks/use-chat"
import { useAuth } from "@/hooks/use-auth"

interface ActivityPost {
  id: string
  userId: string
  userName: string
  userAvatar?: string
  type: "workout" | "meal" | "streak" | "milestone"
  title: string
  description: string
  icon: string
  timestamp: string
  likes: number
  comments: number
  liked: boolean
}

export function DailyActivityFeed() {
  const { user } = useAuth()
  const { addMessage, conversations } = useChat()
  const [activities, setActivities] = useState<ActivityPost[]>([
    {
      id: "1",
      userId: "user1",
      userName: "Sarah Johnson",
      type: "workout",
      title: "Completed 45-min HIIT Session",
      description: "Burned 450 calories with high-intensity interval training",
      icon: "💪",
      timestamp: "2 hours ago",
      likes: 24,
      comments: 5,
      liked: false,
    },
    {
      id: "2",
      userId: "user2",
      userName: "Mike Chen",
      type: "meal",
      title: "Healthy Breakfast",
      description: "Grilled chicken with quinoa and fresh vegetables",
      icon: "🥗",
      timestamp: "4 hours ago",
      likes: 18,
      comments: 3,
      liked: false,
    },
    {
      id: "3",
      userId: "user3",
      userName: "Emma Davis",
      type: "streak",
      title: "7-Day Workout Streak",
      description: "Keeping the momentum going with consistent daily workouts",
      icon: "🔥",
      timestamp: "1 day ago",
      likes: 42,
      comments: 8,
      liked: true,
    },
  ])

  const [copiedActivityId, setCopiedActivityId] = useState<string | null>(null)

  const handleLike = (id: string) => {
    setActivities((prev) =>
      prev.map((activity) =>
        activity.id === id
          ? {
              ...activity,
              liked: !activity.liked,
              likes: activity.liked ? activity.likes - 1 : activity.likes + 1,
            }
          : activity,
      ),
    )
  }

  const handleShareToChat = (activity: ActivityPost) => {
    if (!user || conversations.length === 0) return

    const firstConversation = conversations[0]
    addMessage(firstConversation.id, {
      senderId: user.email,
      senderName: user.name,
      content: `${activity.title}: ${activity.description}`,
      type: "activity",
      timestamp: new Date().toISOString(),
      isRead: false,
      activityData: {
        type: activity.type as "workout" | "meal" | "streak",
        title: activity.title,
        details: activity.description,
        icon: activity.icon,
      },
    })
  }

  const handleCopyActivity = (activity: ActivityPost) => {
    const text = `${activity.title}\n${activity.description}`
    navigator.clipboard.writeText(text)
    setCopiedActivityId(activity.id)
    setTimeout(() => setCopiedActivityId(null), 2000)
  }

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-foreground mb-6">Community Activity</h2>

      {activities.map((activity) => (
        <div
          key={activity.id}
          className="glass-card rounded-3xl p-6 space-y-4 hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 group"
        >
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Avatar className="w-10 h-10 ring-2 ring-primary/30">
                <AvatarFallback className="bg-primary/20 text-primary font-semibold">
                  {activity.userName.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="font-semibold text-foreground">{activity.userName}</p>
                <p className="text-xs text-muted-foreground">{activity.timestamp}</p>
              </div>
            </div>
            <Button variant="ghost" size="sm" className="hover:bg-primary/10 transition-colors">
              Follow
            </Button>
          </div>

          {/* Activity Content */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-2xl">{activity.icon}</span>
              <h3 className="font-semibold text-foreground">{activity.title}</h3>
            </div>
            <p className="text-sm text-foreground/80">{activity.description}</p>
          </div>

          {/* Activity Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-primary/20 to-accent/20 border border-primary/30">
            {activity.type === "streak" && <Flame className="w-4 h-4 text-chart-4" />}
            <span className="text-xs font-medium text-primary capitalize">{activity.type}</span>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4 pt-2 border-t border-border/30">
            <button
              onClick={() => handleLike(activity.id)}
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors group/like"
            >
              <Heart
                className={`w-4 h-4 transition-all ${
                  activity.liked ? "fill-current text-primary scale-110" : "group-hover/like:scale-110"
                }`}
              />
              <span>{activity.likes}</span>
            </button>
            <button className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
              <MessageCircle className="w-4 h-4" />
              <span>{activity.comments}</span>
            </button>
            <button
              onClick={() => handleShareToChat(activity)}
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors ml-auto"
            >
              <Share2 className="w-4 h-4" />
              <span>Share</span>
            </button>
            <button
              onClick={() => handleCopyActivity(activity)}
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors opacity-0 group-hover:opacity-100"
            >
              {copiedActivityId === activity.id ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}
