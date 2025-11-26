"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CreditCard, Bitcoin, Smartphone, TrendingUp, Clock } from "lucide-react"

interface AdminNotification {
  id: string
  userName: string
  paymentMethod: "Bank Card" | "Apple Pay" | "Cryptocurrency"
  amount: string
  timestamp: string
  cardLast4?: string
  cryptoType?: string
  walletAddress?: string
}

export function AdminPaymentNotifications() {
  const [notifications, setNotifications] = useState<AdminNotification[]>([])

  useEffect(() => {
    const handleAdminNotification = (event: Event) => {
      const customEvent = event as CustomEvent
      const newNotification: AdminNotification = {
        id: Date.now().toString(),
        userName: customEvent.detail.userName,
        paymentMethod: customEvent.detail.paymentMethod,
        amount: customEvent.detail.amount,
        timestamp: customEvent.detail.timestamp,
        cardLast4: customEvent.detail.cardLast4,
        cryptoType: customEvent.detail.cryptoType,
        walletAddress: customEvent.detail.walletAddress,
      }
      setNotifications((prev) => [newNotification, ...prev])
    }

    window.addEventListener("add-admin-notification", handleAdminNotification)
    return () => {
      window.removeEventListener("add-admin-notification", handleAdminNotification)
    }
  }, [])

  const getPaymentIcon = (method: string) => {
    switch (method) {
      case "Bank Card":
        return <CreditCard className="w-5 h-5 text-primary" />
      case "Apple Pay":
        return <Smartphone className="w-5 h-5 text-primary" />
      case "Cryptocurrency":
        return <Bitcoin className="w-5 h-5 text-primary" />
      default:
        return <TrendingUp className="w-5 h-5 text-primary" />
    }
  }

  const getPaymentBadgeColor = (method: string) => {
    switch (method) {
      case "Bank Card":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
      case "Apple Pay":
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200"
      case "Cryptocurrency":
        return "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200"
      default:
        return "bg-primary/10 text-primary"
    }
  }

  return (
    null
  )
}
