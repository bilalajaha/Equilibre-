"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { MessageCircle, UserPlus, Heart, Flame, X } from "lucide-react"
import { useState } from "react"

interface Notification {
  id: string
  type: "message" | "friend_request" | "activity_like" | "streak"
  title: string
  description: string
  icon: React.ReactNode
  timestamp: string
  read: boolean
  actionUrl?: string
}

export function ChatNotifications() {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: "1",
      type: "message",
      title: "New message from Sarah",
      description: "Great workout today! Let's do it again tomorrow",
      icon: <MessageCircle className="w-5 h-5 text-primary" />,
      timestamp: "2 min ago",
      read: false,
    },
    {
      id: "2",
      type: "friend_request",
      title: "Friend request from Mike",
      description: "Mike Chen wants to connect with you",
      icon: <UserPlus className="w-5 h-5 text-accent" />,
      timestamp: "15 min ago",
      read: false,
    },
    {
      id: "3",
      type: "activity_like",
      title: "Emma liked your workout",
      description: "Your 45-min HIIT session got 5 new likes",
      icon: <Heart className="w-5 h-5 text-chart-4" />,
      timestamp: "1 hour ago",
      read: true,
    },
    {
      id: "4",
      type: "streak",
      title: "7-day streak milestone",
      description: "You've maintained a 7-day workout streak!",
      icon: <Flame className="w-5 h-5 text-chart-4" />,
      timestamp: "2 hours ago",
      read: true,
    },
  ])

  const handleDismiss = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id))
  }

  const handleMarkAsRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)))
  }

  const unreadCount = notifications.filter((n) => !n.read).length

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-foreground">Notifications</h2>
        {unreadCount > 0 && (
          <span className="px-3 py-1 rounded-full bg-primary/20 text-primary text-sm font-medium">
            {unreadCount} new
          </span>
        )}
      </div>

      {notifications.length === 0 ? (
        <div className="glass-card rounded-3xl p-12 text-center">
          <p className="text-muted-foreground">No notifications yet</p>
        </div>
      ) : (
        <div className="space-y-3">
          {notifications.map((notification) => (
            <div
              key={notification.id}
              onClick={() => handleMarkAsRead(notification.id)}
              className={`glass-card rounded-3xl p-4 cursor-pointer transition-all hover:bg-primary/5 ${
                !notification.read ? "border-l-4 border-primary" : ""
              }`}
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 mt-1">{notification.icon}</div>

                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-foreground">{notification.title}</p>
                  <p className="text-sm text-muted-foreground mt-1">{notification.description}</p>
                  <p className="text-xs text-muted-foreground mt-2">{notification.timestamp}</p>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    handleDismiss(notification.id)
                  }}
                  className="flex-shrink-0 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Action Buttons */}
              {notification.type === "friend_request" && (
                <div className="flex gap-2 mt-4 ml-12">
                  <Button size="sm" className="glass-button">
                    Accept
                  </Button>
                  <Button size="sm" variant="outline" className="bg-transparent border-border/30">
                    Decline
                  </Button>
                </div>
              )}

              {notification.type === "message" && (
                <div className="mt-4 ml-12">
                  <Button size="sm" className="glass-button">
                    Reply
                  </Button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
