"use client"

import { useState } from "react"
import { useHealthData } from "@/hooks/use-health-data"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Calendar, ChevronLeft, ChevronRight, CheckCircle, XCircle, Target, Activity, Utensils } from "lucide-react"

interface DayData {
  date: string
  status: "success" | "partial" | "missed" | "future"
  nutrition: {
    calories: number
    target: number
    completed: boolean
  }
  exercise: {
    completed: boolean
    duration: number
    type: string
  }
  notes?: string
}

export function InteractiveCalendar() {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [selectedDay, setSelectedDay] = useState<DayData | null>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  const { getNutritionForDate, getExerciseForDate, getDailyStats, calculateExerciseMetrics } = useHealthData()

  const generateMonthData = (): DayData[] => {
    const data: DayData[] = []
    const today = new Date()
    const firstDay = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1)
    const lastDay = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0)

    for (let day = 1; day <= lastDay.getDate(); day++) {
      const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day)
      const dateStr = date.toISOString().split("T")[0]

      const dailyStats = getDailyStats(dateStr)
      const nutritionEntries = getNutritionForDate(dateStr)
      const exerciseEntries = getExerciseForDate(dateStr)

      const exerciseMetrics = calculateExerciseMetrics(dateStr)

      let status: "success" | "partial" | "missed" | "future" = "future"

      if (date < today) {
        const nutritionCompleted = dailyStats.totalCalories >= 1500
        const exerciseCompleted = exerciseMetrics.exerciseCount > 0

        if (nutritionCompleted && exerciseCompleted) {
          status = "success"
        } else if (nutritionCompleted || exerciseCompleted) {
          status = "partial"
        } else {
          status = "missed"
        }
      } else if (date.toDateString() === today.toDateString()) {
        const nutritionCompleted = dailyStats.totalCalories >= 1500
        const exerciseCompleted = exerciseMetrics.exerciseCount > 0
        status = nutritionCompleted && exerciseCompleted ? "success" : "partial"
      }

      data.push({
        date: dateStr,
        status,
        nutrition: {
          calories: dailyStats.totalCalories,
          target: 2000,
          completed: dailyStats.totalCalories >= 1500,
        },
        exercise: {
          completed: exerciseMetrics.exerciseCount > 0,
          duration: exerciseMetrics.totalDuration,
          type: exerciseEntries.length > 0 ? exerciseEntries[0].category : "",
        },
      })
    }

    return data
  }

  const monthData = generateMonthData()

  const getStatusColor = (status: string) => {
    switch (status) {
      case "success":
        return "bg-green-500 hover:bg-green-600 text-white"
      case "partial":
        return "bg-yellow-500 hover:bg-yellow-600 text-white"
      case "missed":
        return "bg-red-500 hover:bg-red-600 text-white"
      case "future":
        return "bg-muted hover:bg-muted/80 text-muted-foreground"
      default:
        return "bg-muted hover:bg-muted/80"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "success":
        return <CheckCircle className="w-4 h-4" />
      case "partial":
        return <Target className="w-4 h-4" />
      case "missed":
        return <XCircle className="w-4 h-4" />
      default:
        return null
    }
  }

  const handleDayClick = (dayData: DayData) => {
    if (dayData.status !== "future") {
      setSelectedDay(dayData)
      setIsDialogOpen(true)
    }
  }

  const navigateMonth = (direction: "prev" | "next") => {
    setCurrentDate((prev) => {
      const newDate = new Date(prev)
      if (direction === "prev") {
        newDate.setMonth(prev.getMonth() - 1)
      } else {
        newDate.setMonth(prev.getMonth() + 1)
      }
      return newDate
    })
  }

  const monthNames = [
    "Janvier",
    "Février",
    "Mars",
    "Avril",
    "Mai",
    "Juin",
    "Juillet",
    "Août",
    "Septembre",
    "Octobre",
    "Novembre",
    "Décembre",
  ]

  const dayNames = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"]

  // Calculer le premier jour de la semaine et le nombre de jours
  const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1)
  const lastDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0)
  const startingDayOfWeek = (firstDayOfMonth.getDay() + 6) % 7 // Ajuster pour commencer lundi
  const daysInMonth = lastDayOfMonth.getDate()

  // Statistiques du mois
  const monthStats = {
    totalDays: monthData.filter((d) => d.status !== "future").length,
    successDays: monthData.filter((d) => d.status === "success").length,
    partialDays: monthData.filter((d) => d.status === "partial").length,
    missedDays: monthData.filter((d) => d.status === "missed").length,
  }

  const successRate =
    monthStats.totalDays > 0
      ? Math.round(((monthStats.successDays + monthStats.partialDays * 0.5) / monthStats.totalDays) * 100)
      : 0

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                Calendrier interactif
              </CardTitle>
              <CardDescription>Suivez vos progrès quotidiens et visualisez votre constance</CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={() => navigateMonth("prev")}>
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <h3 className="text-lg font-semibold min-w-[140px] text-center">
                {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
              </h3>
              <Button variant="outline" size="sm" onClick={() => navigateMonth("next")}>
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {/* Statistiques du mois */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="text-center p-3 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-2xl font-bold text-green-600">{monthStats.successDays}</p>
              <p className="text-sm text-green-700">Objectifs atteints</p>
            </div>
            <div className="text-center p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
              <p className="text-2xl font-bold text-yellow-600">{monthStats.partialDays}</p>
              <p className="text-sm text-yellow-700">Partiellement réussis</p>
            </div>
            <div className="text-center p-3 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-2xl font-bold text-red-600">{monthStats.missedDays}</p>
              <p className="text-sm text-red-700">Objectifs manqués</p>
            </div>
            <div className="text-center p-3 bg-primary/10 border border-primary/20 rounded-lg">
              <p className="text-2xl font-bold text-primary">{successRate}%</p>
              <p className="text-sm text-primary">Taux de réussite</p>
            </div>
          </div>

          {/* Calendrier */}
          <div className="grid grid-cols-7 gap-2">
            {/* En-têtes des jours */}
            {dayNames.map((day) => (
              <div key={day} className="text-center text-sm font-medium text-muted-foreground p-2">
                {day}
              </div>
            ))}

            {/* Jours vides au début */}
            {Array.from({ length: startingDayOfWeek }).map((_, index) => (
              <div key={`empty-${index}`} className="p-2" />
            ))}

            {/* Jours du mois */}
            {Array.from({ length: daysInMonth }).map((_, index) => {
              const day = index + 1
              const dayData = monthData[index]

              return (
                <Button
                  key={day}
                  variant="ghost"
                  className={`h-12 w-full p-1 relative ${getStatusColor(dayData.status)} ${
                    dayData.status !== "future" ? "cursor-pointer" : "cursor-default"
                  }`}
                  onClick={() => handleDayClick(dayData)}
                  disabled={dayData.status === "future"}
                >
                  <div className="flex flex-col items-center justify-center h-full">
                    <span className="text-sm font-medium">{day}</span>
                    {getStatusIcon(dayData.status) && (
                      <div className="absolute top-1 right-1">{getStatusIcon(dayData.status)}</div>
                    )}
                  </div>
                </Button>
              )
            })}
          </div>

          {/* Légende */}
          <div className="flex flex-wrap justify-center gap-4 mt-6 pt-4 border-t">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-green-500 rounded"></div>
              <span className="text-sm">Objectif respecté</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-yellow-500 rounded"></div>
              <span className="text-sm">Partiellement réussi</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-red-500 rounded"></div>
              <span className="text-sm">Objectif manqué</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-muted rounded"></div>
              <span className="text-sm">À venir</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Dialog pour les détails du jour */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              {selectedDay && getStatusIcon(selectedDay.status)}
              Détails du{" "}
              {selectedDay &&
                new Date(selectedDay.date + "T00:00:00").toLocaleDateString("fr-FR", {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
            </DialogTitle>
            <DialogDescription>Bilan de votre journée santé et fitness</DialogDescription>
          </DialogHeader>

          {selectedDay && (
            <div className="space-y-4">
              {/* Nutrition */}
              <div className="p-4 bg-muted rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Utensils className="w-4 h-4" />
                  <h4 className="font-semibold">Nutrition</h4>
                  {selectedDay.nutrition.completed ? (
                    <CheckCircle className="w-4 h-4 text-green-500" />
                  ) : (
                    <XCircle className="w-4 h-4 text-red-500" />
                  )}
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span>Calories consommées:</span>
                    <span className="font-medium">{selectedDay.nutrition.calories}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Objectif:</span>
                    <span className="font-medium">{selectedDay.nutrition.target}</span>
                  </div>
                  <div className="w-full bg-background rounded-full h-2 mt-2">
                    <div
                      className="bg-primary h-2 rounded-full transition-all"
                      style={{
                        width: `${Math.min((selectedDay.nutrition.calories / selectedDay.nutrition.target) * 100, 100)}%`,
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* Exercice */}
              <div className="p-4 bg-muted rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Activity className="w-4 h-4" />
                  <h4 className="font-semibold">Exercice</h4>
                  {selectedDay.exercise.completed ? (
                    <CheckCircle className="w-4 h-4 text-green-500" />
                  ) : (
                    <XCircle className="w-4 h-4 text-red-500" />
                  )}
                </div>
                {selectedDay.exercise.completed ? (
                  <div className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <span>Type d'activité:</span>
                      <span className="font-medium">{selectedDay.exercise.type}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Durée:</span>
                      <span className="font-medium">{selectedDay.exercise.duration} min</span>
                    </div>
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">Aucun exercice enregistré</p>
                )}
              </div>

              {/* Notes */}
              {selectedDay.notes && (
                <div className="p-4 bg-accent/10 border border-accent/20 rounded-lg">
                  <h4 className="font-semibold mb-2">Notes du jour</h4>
                  <p className="text-sm">{selectedDay.notes}</p>
                </div>
              )}

              {/* Badge de statut */}
              <div className="text-center">
                <Badge
                  className={`px-4 py-2 ${
                    selectedDay.status === "success"
                      ? "bg-green-500 hover:bg-green-600"
                      : selectedDay.status === "partial"
                        ? "bg-yellow-500 hover:bg-yellow-600"
                        : "bg-red-500 hover:bg-red-600"
                  }`}
                >
                  {selectedDay.status === "success" && "🟢 Excellent"}
                  {selectedDay.status === "partial" && "🟡 Moyen"}
                  {selectedDay.status === "missed" && "🔴 À améliorer"}
                </Badge>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
