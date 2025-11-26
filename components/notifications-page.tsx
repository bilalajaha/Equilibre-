"use client"

import React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Bell, Check, CheckCheck, Clock, Trophy, Target, Activity, Filter, Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { LogoIcon } from "@/components/logo-icon"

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

const mockNotifications: Notification[] = [
  {
    id: "1",
    type: "achievement",
    title: "Objectif hebdomadaire atteint !",
    message:
      "Félicitations ! Vous avez complété votre objectif d'entraînement hebdomadaire de 5 séances. Votre constance porte ses fruits !",
    time: "Il y a 2 min",
    date: "Aujourd'hui",
    read: false,
    icon: Trophy,
  },
  {
    id: "2",
    type: "reminder",
    title: "Rappel d'hydratation",
    message:
      "N'oubliez pas de boire de l'eau ! Vous êtes 2 verres en retard par rapport à votre objectif quotidien. Restez hydraté pour des performances optimales.",
    time: "Il y a 15 min",
    date: "Aujourd'hui",
    read: false,
    icon: LogoIcon,
  },
  {
    id: "3",
    type: "goal",
    title: "Mise à jour des pas quotidiens",
    message: "Vous êtes à 80% de votre objectif quotidien de 10 000 pas. Il vous en reste 2 000 !",
    time: "Il y a 1h",
    date: "Aujourd'hui",
    read: true,
    icon: Activity,
  },
  {
    id: "4",
    type: "health",
    title: "Aperçu nutritionnel",
    message:
      "Votre apport en protéines est excellent cette semaine ! Vous avez constamment atteint vos objectifs quotidiens en protéines.",
    time: "Il y a 3h",
    date: "Aujourd'hui",
    read: true,
    icon: Target,
  },
  {
    id: "5",
    type: "achievement",
    title: "Nouveau record personnel !",
    message:
      "Incroyable ! Vous avez établi un nouveau record personnel pour votre course matinale. 5,2 km en 28 minutes !",
    time: "Hier",
    date: "Hier",
    read: true,
    icon: Trophy,
  },
  {
    id: "6",
    type: "reminder",
    title: "Entraînement programmé",
    message:
      "Votre séance d'entraînement en force est programmée pour 18h00 aujourd'hui. N'oubliez pas votre repas pré-entraînement !",
    time: "Hier",
    date: "Hier",
    read: true,
    icon: Activity,
  },
  {
    id: "7",
    type: "health",
    title: "Rapport de qualité du sommeil",
    message:
      "Votre qualité de sommeil s'est améliorée de 15% cette semaine. Continuez à maintenir votre routine de coucher !",
    time: "Il y a 2 jours",
    date: "Il y a 2 jours",
    read: true,
    icon: LogoIcon,
  },
  {
    id: "8",
    type: "goal",
    title: "Défi mensuel",
    message: "Vous êtes à mi-parcours du défi fitness de 30 jours ! 15 jours complétés, 15 à venir.",
    time: "Il y a 3 jours",
    date: "Il y a 3 jours",
    read: true,
    icon: Target,
  },
]

export function NotificationsPage() {
  const [notifications, setNotifications] = useState(mockNotifications)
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
      searchQuery === "" ||
      notification.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      notification.message.toLowerCase().includes(searchQuery.toLowerCase())

    return matchesFilter && matchesSearch
  })

  const groupedNotifications = filteredNotifications.reduce(
    (groups, notification) => {
      const date = notification.date
      if (!groups[date]) {
        groups[date] = []
      }
      groups[date].push(notification)
      return groups
    },
    {} as Record<string, Notification[]>,
  )

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Notifications
          </h1>
          <p className="text-muted-foreground">Restez informé de votre progression en santé et fitness</p>
        </div>
        <div className="flex items-center gap-2">
          {unreadCount > 0 && (
            <Badge className="bg-accent/20 text-accent border-accent/30">{unreadCount} non lus</Badge>
          )}
          {unreadCount > 0 && (
            <Button variant="outline" size="sm" onClick={markAllAsRead}>
              <CheckCheck className="w-4 h-4 mr-2" />
              Marquer tous comme lus
            </Button>
          )}
        </div>
      </div>

      <Card>
        <CardHeader className="pb-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Rechercher les notifications..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={filter} onValueChange={setFilter}>
              <SelectTrigger className="w-full sm:w-48">
                <Filter className="w-4 h-4 mr-2" />
                <SelectValue placeholder="Filtrer les notifications" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Toutes les notifications</SelectItem>
                <SelectItem value="unread">Non lus</SelectItem>
                <SelectItem value="read">Lus</SelectItem>
                <SelectItem value="achievement">Réalisations</SelectItem>
                <SelectItem value="reminder">Rappels</SelectItem>
                <SelectItem value="goal">Objectifs</SelectItem>
                <SelectItem value="health">Santé</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          {Object.keys(groupedNotifications).length === 0 ? (
            <div className="p-12 text-center text-muted-foreground">
              <Bell className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <h3 className="text-lg font-medium mb-2">Aucune notification trouvée</h3>
              <p>Essayez d'ajuster vos critères de recherche ou de filtre</p>
            </div>
          ) : (
            <div className="space-y-6">
              {Object.entries(groupedNotifications).map(([date, dateNotifications]) => (
                <div key={date}>
                  <div className="px-6 py-3 bg-muted/30 border-y border-border/50">
                    <h3 className="font-medium text-sm text-foreground">{date}</h3>
                  </div>
                  <div className="space-y-0">
                    {dateNotifications.map((notification, index) => (
                      <div
                        key={notification.id}
                        className={`p-6 hover:bg-accent/5 transition-colors cursor-pointer ${
                          !notification.read ? "bg-accent/5 border-l-2 border-l-accent" : ""
                        } ${index !== dateNotifications.length - 1 ? "border-b border-border/30" : ""}`}
                        onClick={() => markAsRead(notification.id)}
                      >
                        <div className="flex items-start gap-4">
                          <div
                            className={`w-10 h-10 rounded-lg flex items-center justify-center ${getTypeBg(notification.type)} flex-shrink-0`}
                          >
                            {React.createElement(notification.icon, {
                              className: `w-5 h-5 ${getTypeColor(notification.type)}`,
                            })}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-3 mb-2">
                              <h4 className="font-semibold text-foreground">{notification.title}</h4>
                              <Badge variant="outline" className={`text-xs ${getTypeBadgeColor(notification.type)}`}>
                                {notification.type === "achievement" && "Réalisation"}
                                {notification.type === "reminder" && "Rappel"}
                                {notification.type === "goal" && "Objectif"}
                                {notification.type === "health" && "Santé"}
                              </Badge>
                              {!notification.read && <div className="w-2 h-2 bg-accent rounded-full flex-shrink-0" />}
                            </div>
                            <p className="text-muted-foreground mb-3 leading-relaxed">{notification.message}</p>
                            <div className="flex items-center gap-4">
                              <div className="flex items-center gap-1 text-xs text-muted-foreground">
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
                                  Marquer comme lu
                                </Button>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

function getTypeColor(type: string) {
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

function getTypeBg(type: string) {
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

function getTypeBadgeColor(type: string) {
  switch (type) {
    case "achievement":
      return "bg-chart-4/20 text-chart-4 border-chart-4/30"
    case "reminder":
      return "bg-accent/20 text-accent border-accent/30"
    case "goal":
      return "bg-primary/20 text-primary border-primary/30"
    case "health":
      return "bg-chart-3/20 text-chart-3 border-chart-3/30"
    default:
      return "bg-muted/20 text-muted-foreground border-muted/30"
  }
}
