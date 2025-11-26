"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Bell, X, Check, Clock, Trophy, Target, Activity } from "lucide-react"
import { LogoIcon } from "@/components/logo-icon"

interface Notification {
  id: string
  type: "achievement" | "reminder" | "goal" | "health" | "payment"
  title: string
  message: string
  time: string
  read: boolean
  icon: any
}

const mockNotifications: Notification[] = [
  {
    id: "1",
    type: "achievement",
    title: "Objectif hebdomadaire atteint !",
    message: "Félicitations ! Vous avez complété votre objectif d'entraînement hebdomadaire.",
    time: "Il y a 2 min",
    read: false,
    icon: Trophy,
  },
  {
    id: "2",
    type: "reminder",
    title: "Rappel d'hydratation",
    message: "N'oubliez pas de boire de l'eau ! Vous êtes 2 verres en retard aujourd'hui.",
    time: "Il y a 15 min",
    read: false,
    icon: LogoIcon,
  },
  {
    id: "3",
    type: "goal",
    title: "Mise à jour des pas quotidiens",
    message: "Vous êtes à 80% de votre objectif de pas quotidiens. Continuez !",
    time: "Il y a 1 heure",
    read: true,
    icon: Activity,
  },
  {
    id: "4",
    type: "health",
    title: "Aperçu nutritionnel",
    message: "Votre apport en protéines est excellent cette semaine !",
    time: "Il y a 3 heures",
    read: true,
    icon: Target,
  },
]

export function NotificationDropdown() {
  const [isOpen, setIsOpen] = useState(false)
  const [notifications, setNotifications] = useState(mockNotifications)

  const unreadCount = notifications.filter((n) => !n.read).length

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false)
      }
    }

    const handleClickOutside = (e: MouseEvent) => {
      if (isOpen) {
        const target = e.target as HTMLElement
        if (!target.closest("[data-notification-dropdown]")) {
          setIsOpen(false)
        }
      }
    }

    if (isOpen) {
      document.addEventListener("keydown", handleEscape)
      document.addEventListener("click", handleClickOutside)
    }

    return () => {
      document.removeEventListener("keydown", handleEscape)
      document.removeEventListener("click", handleClickOutside)
    }
  }, [isOpen])

  useEffect(() => {
    const handleAddNotification = (event: Event) => {
      const customEvent = event as CustomEvent
      const newNotification: Notification = {
        id: Date.now().toString(),
        type: customEvent.detail.type || "achievement",
        title: customEvent.detail.title,
        message: customEvent.detail.message,
        time: "just now",
        read: false,
        icon: Trophy,
      }
      setNotifications((prev) => [newNotification, ...prev])
    }

    window.addEventListener("add-notification", handleAddNotification)
    return () => {
      window.removeEventListener("add-notification", handleAddNotification)
    }
  }, [])

  const markAsRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)))
  }

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
  }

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
      case "payment":
        return "text-green-500"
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
      case "payment":
        return "bg-green-500/10"
      default:
        return "bg-muted/10"
    }
  }

  const handleButtonClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    setIsOpen(!isOpen)
  }

  return (
    <div className="relative z-50" data-notification-dropdown>
      <Button
        variant="ghost"
        size="sm"
        className="relative hover:bg-accent/10 transition-all duration-200"
        onClick={handleButtonClick}
        aria-label="Notifications"
        aria-expanded={isOpen}
      >
        <Bell className="w-5 h-5" />
        {unreadCount > 0 && (
          <Badge className="absolute -top-2 -right-2 w-5 h-5 p-0 flex items-center justify-center text-xs bg-accent text-accent-foreground font-bold animate-pulse">
            {unreadCount}
          </Badge>
        )}
      </Button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={(e) => {
              e.stopPropagation()
              setIsOpen(false)
            }}
          />
          <Card className="absolute right-0 top-full mt-3 w-96 z-50 shadow-2xl border-border/50 bg-card/98 backdrop-blur-md animate-in fade-in slide-in-from-top-2 duration-200">
            <CardContent className="p-0">
              {/* Header section */}
              <div className="p-5 border-b border-border/50 bg-gradient-to-r from-primary/5 to-accent/5">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-foreground text-lg">Notifications</h3>
                    {unreadCount > 0 && <p className="text-xs text-muted-foreground mt-1">{unreadCount} non lues</p>}
                  </div>
                  <div className="flex items-center gap-2">
                    {unreadCount > 0 && (
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-xs h-7 px-2 hover:bg-accent/20 transition-colors"
                        onClick={(e) => {
                          e.stopPropagation()
                          markAllAsRead()
                        }}
                      >
                        <Check className="w-3 h-3 mr-1" />
                        Marquer tout comme lu
                      </Button>
                    )}
                    <Button
                      variant="ghost"
                      size="sm"
                      className="w-7 h-7 p-0 hover:bg-accent/20 transition-colors"
                      onClick={(e) => {
                        e.stopPropagation()
                        setIsOpen(false)
                      }}
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>

              {/* Notifications list */}
              <div className="max-h-96 overflow-y-auto">
                {notifications.length === 0 ? (
                  <div className="p-12 text-center text-muted-foreground">
                    <Bell className="w-10 h-10 mx-auto mb-3 opacity-40" />
                    <p className="text-sm">Aucune notification pour le moment</p>
                  </div>
                ) : (
                  notifications.map((notification, index) => (
                    <div
                      key={notification.id}
                      className={`p-4 border-b border-border/20 hover:bg-accent/8 transition-all duration-200 cursor-pointer group ${
                        !notification.read ? "bg-accent/5" : ""
                      } ${index === notifications.length - 1 ? "border-b-0" : ""} ${
                        notification.time === "just now" ? "animate-in slide-in-from-top-2 duration-300" : ""
                      }`}
                      onClick={(e) => {
                        e.stopPropagation()
                        markAsRead(notification.id)
                      }}
                    >
                      <div className="flex items-start gap-3">
                        {/* Icon container */}
                        <div
                          className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${getTypeBg(notification.type)} group-hover:scale-110 transition-transform duration-200`}
                        >
                          <notification.icon className={`w-5 h-5 ${getTypeColor(notification.type)}`} />
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-semibold text-sm text-foreground truncate">{notification.title}</h4>
                            {!notification.read && (
                              <div className="w-2 h-2 bg-accent rounded-full flex-shrink-0 animate-pulse" />
                            )}
                          </div>
                          <p className="text-xs text-muted-foreground mb-2 line-clamp-2 leading-relaxed">
                            {notification.message}
                          </p>
                          <div className="flex items-center gap-1 text-xs text-muted-foreground">
                            <Clock className="w-3 h-3" />
                            {notification.time}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Footer */}
              <div className="p-3 border-t border-border/50 bg-muted/30">
                <Button
                  variant="ghost"
                  className="w-full text-sm h-9 hover:bg-accent/20 transition-colors font-medium"
                  onClick={(e) => {
                    e.stopPropagation()
                    setIsOpen(false)
                    window.dispatchEvent(new CustomEvent("navigate-to-notifications"))
                  }}
                >
                  Voir toutes les notifications
                </Button>
              </div>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  )
}
