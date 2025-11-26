"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Bot, MessageCircle, Lightbulb, Droplets, Zap, Clock, Target } from "lucide-react"
import { LogoIcon } from "@/components/logo-icon"
import { FloatingAIChat } from "./floating-ai-chat"

interface VirtualCoachProps {
  userProfile: any
  isPremium?: boolean
}

interface CoachMessage {
  id: string
  type: "motivation" | "reminder" | "tip" | "achievement"
  message: string
  time: string
  priority: "low" | "medium" | "high"
  icon: React.ReactNode
}

export function VirtualCoach({ userProfile, isPremium = false }: VirtualCoachProps) {
  const [messages, setMessages] = useState<CoachMessage[]>([])
  const [currentTip, setCurrentTip] = useState(0)

  const coachTips = [
    {
      title: "Hydratation optimale",
      content: "Buvez un verre d'eau dès le réveil pour réveiller votre métabolisme et commencer la journée hydraté.",
      icon: <Droplets className="w-5 h-5 text-blue-500" />,
    },
    {
      title: "Récupération active",
      content: "Après un entraînement intense, privilégiez une marche de 10 minutes plutôt qu'un repos complet.",
      icon: <LogoIcon className="w-5 h-5" />,
    },
    {
      title: "Nutrition pré-entraînement",
      content: "Consommez une banane 30 minutes avant l'exercice pour un boost d'énergie naturel.",
      icon: <Zap className="w-5 h-5 text-yellow-500" />,
    },
    {
      title: "Sommeil réparateur",
      content: "7-9h de sommeil sont essentielles pour la récupération musculaire et la perte de poids.",
      icon: <Clock className="w-5 h-5 text-purple-500" />,
    },
  ]

  const generateCoachMessages = () => {
    const currentHour = new Date().getHours()
    const newMessages: CoachMessage[] = []

    if (currentHour >= 6 && currentHour < 9) {
      newMessages.push({
        id: "morning",
        type: "reminder",
        message: "Bonjour ! C'est le moment parfait pour commencer votre journée avec un verre d'eau 💧",
        time: "Il y a 5 min",
        priority: "medium",
        icon: <Droplets className="w-4 h-4 text-blue-500" />,
      })
    }

    if (currentHour >= 12 && currentHour < 14) {
      newMessages.push({
        id: "lunch",
        type: "tip",
        message: "Pensez à inclure des protéines dans votre déjeuner pour maintenir votre énergie l'après-midi !",
        time: "Il y a 2 min",
        priority: "low",
        icon: <Target className="w-4 h-4 text-green-500" />,
      })
    }

    newMessages.push({
      id: "motivation1",
      type: "motivation",
      message: "Super séance hier ! Continuez comme ça, vous êtes sur la bonne voie 💪",
      time: "Il y a 1h",
      priority: "high",
      icon: <Zap className="w-4 h-4 text-yellow-500" />,
    })

    if (userProfile) {
      newMessages.push({
        id: "achievement",
        type: "achievement",
        message: "Félicitations ! Vous avez atteint 70% de votre objectif calorique cette semaine 🎉",
        time: "Il y a 3h",
        priority: "high",
        icon: <Target className="w-4 h-4 text-green-500" />,
      })
    }

    return newMessages
  }

  useEffect(() => {
    setMessages(generateCoachMessages())

    const tipInterval = setInterval(() => {
      setCurrentTip((prev) => (prev + 1) % coachTips.length)
    }, 10000)

    return () => clearInterval(tipInterval)
  }, [userProfile])

  const getMessageStyle = (type: string, priority: string) => {
    const baseStyle = "p-4 rounded-lg border"

    switch (type) {
      case "motivation":
        return `${baseStyle} bg-green-50 border-green-200`
      case "reminder":
        return `${baseStyle} bg-blue-50 border-blue-200`
      case "tip":
        return `${baseStyle} bg-yellow-50 border-yellow-200`
      case "achievement":
        return `${baseStyle} bg-purple-50 border-purple-200`
      default:
        return `${baseStyle} bg-muted`
    }
  }

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "high":
        return <Badge className="bg-red-500 hover:bg-red-600">Urgent</Badge>
      case "medium":
        return <Badge className="bg-yellow-500 hover:bg-yellow-600">Important</Badge>
      case "low":
        return <Badge variant="secondary">Info</Badge>
      default:
        return null
    }
  }

  return (
    <div className="space-y-6">
      <FloatingAIChat isPremium={isPremium} />

      <Card>
        <CardHeader>
          <div className="flex items-center gap-4">
            <Avatar className="w-16 h-16">
              <AvatarImage src="/friendly-ai-coach-avatar.jpg" />
              <AvatarFallback className="bg-primary text-primary-foreground text-xl">
                <Bot className="w-8 h-8" />
              </AvatarFallback>
            </Avatar>
            <div>
              <CardTitle className="flex items-center gap-2">
                <Bot className="w-5 h-5" />
                Coach IA - Alex
              </CardTitle>
              <CardDescription>Votre assistant personnel pour une vie plus saine</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="bg-primary/10 p-4 rounded-lg border border-primary/20">
            <p className="text-sm">
              "Bonjour ! Je suis là pour vous accompagner dans votre parcours santé. Je vous donnerai des conseils
              personnalisés, des rappels utiles et des encouragements pour vous aider à atteindre vos objectifs !"
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageCircle className="w-5 h-5" />
            Messages récents
          </CardTitle>
          <CardDescription>Conseils et encouragements personnalisés</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {messages.map((message) => (
              <div key={message.id} className={getMessageStyle(message.type, message.priority)}>
                <div className="flex items-start gap-3">
                  <div className="mt-1">{message.icon}</div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-2">
                      <p className="text-sm font-medium">{message.message}</p>
                      {getPriorityBadge(message.priority)}
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-muted-foreground">{message.time}</span>
                      <Badge variant="outline" className="text-xs">
                        {message.type === "motivation" && "💪 Motivation"}
                        {message.type === "reminder" && "⏰ Rappel"}
                        {message.type === "tip" && "💡 Conseil"}
                        {message.type === "achievement" && "🏆 Réussite"}
                      </Badge>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lightbulb className="w-5 h-5" />
            Conseil du moment
          </CardTitle>
          <CardDescription>Astuce santé qui change automatiquement</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="bg-accent/10 p-6 rounded-lg border border-accent/20">
            <div className="flex items-start gap-4">
              <div className="mt-1">{coachTips[currentTip].icon}</div>
              <div>
                <h4 className="font-semibold mb-2">{coachTips[currentTip].title}</h4>
                <p className="text-sm text-muted-foreground">{coachTips[currentTip].content}</p>
              </div>
            </div>
            <div className="mt-4 flex justify-between items-center">
              <div className="flex gap-1">
                {coachTips.map((_, index) => (
                  <div
                    key={index}
                    className={`w-2 h-2 rounded-full ${index === currentTip ? "bg-accent" : "bg-muted"}`}
                  />
                ))}
              </div>
              <Badge variant="secondary" className="text-xs">
                Conseil {currentTip + 1}/{coachTips.length}
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Actions rapides</CardTitle>
          <CardDescription>Interactions directes avec votre coach</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 md:grid-cols-2">
            <Button variant="outline" className="justify-start h-auto p-4 bg-transparent">
              <div className="flex items-center gap-3">
                <Droplets className="w-5 h-5 text-blue-500" />
                <div className="text-left">
                  <div className="font-medium">Rappel hydratation</div>
                  <div className="text-xs text-muted-foreground">Programmer des rappels</div>
                </div>
              </div>
            </Button>

            <Button variant="outline" className="justify-start h-auto p-4 bg-transparent">
              <div className="flex items-center gap-3">
                <Target className="w-5 h-5 text-green-500" />
                <div className="text-left">
                  <div className="font-medium">Ajuster objectifs</div>
                  <div className="text-xs text-muted-foreground">Modifier vos cibles</div>
                </div>
              </div>
            </Button>

            <Button variant="outline" className="justify-start h-auto p-4 bg-transparent">
              <div className="flex items-center gap-3">
                <Zap className="w-5 h-5 text-yellow-500" />
                <div className="text-left">
                  <div className="font-medium">Motivation boost</div>
                  <div className="text-xs text-muted-foreground">Recevoir des encouragements</div>
                </div>
              </div>
            </Button>

            <Button variant="outline" className="justify-start h-auto p-4 bg-transparent">
              <div className="flex items-center gap-3">
                <LogoIcon className="w-5 h-5" />
                <div className="text-left">
                  <div className="font-medium">Bilan santé</div>
                  <div className="text-xs text-muted-foreground">Analyse personnalisée</div>
                </div>
              </div>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
