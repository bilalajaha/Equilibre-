"use client"

import { useHealthData } from "@/hooks/use-health-data"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from "recharts"

interface DashboardChartsProps {
  userProfile: any
}

export function DashboardCharts({ userProfile }: DashboardChartsProps) {
  const {
    getDailyStats,
    getNutritionForDate,
    getExerciseForDate,
    calculateNutritionPercentages,
    calculateExerciseMetrics,
  } = useHealthData()

  const colors = {
    turquoise: "oklch(0.58 0.18 190)",
    softBlue: "oklch(0.72 0.08 210)",
    mintGreen: "oklch(0.68 0.12 180)",
    coral: "oklch(0.62 0.16 30)",
    lavender: "oklch(0.65 0.08 280)",
    gridStroke: "oklch(0.92 0.005 200)",
    textStroke: "oklch(0.5 0.01 200)",
  }

  const generateWeeklyData = () => {
    const today = new Date()
    const weekData = []

    for (let i = 6; i >= 0; i--) {
      const date = new Date(today)
      date.setDate(date.getDate() - i)
      const dateStr = date.toISOString().split("T")[0]
      const dayName = date.toLocaleDateString("fr-FR", { weekday: "short" })

      const dailyStats = getDailyStats(dateStr)
      const exerciseEntries = getExerciseForDate(dateStr)

      weekData.push({
        day: dayName,
        calories: dailyStats.totalCalories,
        exercise: dailyStats.totalExerciseDuration,
        steps: 8500 + Math.random() * 3500,
        caloriesBurned: dailyStats.totalCaloriesBurned,
      })
    }

    return weekData
  }

  const generateMonthlyProgress = () => {
    const today = new Date()
    const monthData = []

    for (let i = 4; i >= 0; i--) {
      const date = new Date(today)
      date.setMonth(date.getMonth() - i)
      const monthName = date.toLocaleDateString("fr-FR", { month: "short" })

      let totalCalories = 0
      let totalExerciseDuration = 0
      let daysInMonth = 0

      const firstDay = new Date(date.getFullYear(), date.getMonth(), 1)
      const lastDay = new Date(date.getFullYear(), date.getMonth() + 1, 0)

      for (let day = firstDay.getDate(); day <= lastDay.getDate(); day++) {
        const checkDate = new Date(date.getFullYear(), date.getMonth(), day)
        const dateStr = checkDate.toISOString().split("T")[0]
        const dailyStats = getDailyStats(dateStr)

        totalCalories += dailyStats.totalCalories
        totalExerciseDuration += dailyStats.totalExerciseDuration
        daysInMonth++
      }

      monthData.push({
        month: monthName,
        weight: userProfile?.weight || 75 - i * 0.5,
        muscle: 32 + i * 0.5,
        avgCalories: Math.round(totalCalories / daysInMonth),
        avgExercise: Math.round(totalExerciseDuration / daysInMonth),
      })
    }

    return monthData
  }

  const getTodayMacroData = () => {
    const today = new Date().toISOString().split("T")[0]
    const dailyTarget = userProfile?.dailyCalories || 2000
    const targets = {
      calories: dailyTarget,
      protein: Math.round((userProfile?.weight || 70) * 1.6),
      carbs: Math.round((dailyTarget * 0.4) / 4),
      fat: Math.round((dailyTarget * 0.3) / 9),
    }

    const percentages = calculateNutritionPercentages(today, targets)

    return [
      { name: "Protéines", value: percentages.proteinPercent || 30, color: colors.turquoise },
      { name: "Glucides", value: percentages.carbsPercent || 45, color: colors.coral },
      { name: "Lipides", value: percentages.fatPercent || 25, color: colors.mintGreen },
    ]
  }

  const getTodayProgress = () => {
    const today = new Date().toISOString().split("T")[0]
    const dailyStats = getDailyStats(today)
    const dailyTarget = userProfile?.dailyCalories || 2000

    return Math.min(Math.round((dailyStats.totalCalories / dailyTarget) * 100), 100)
  }

  const weeklyData = generateWeeklyData()
  const monthlyProgress = generateMonthlyProgress()
  const macroData = getTodayMacroData()
  const todayProgress = getTodayProgress()

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <Card className="chart-container lg:col-span-2">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold text-foreground">Activité hebdomadaire</CardTitle>
          <Badge variant="secondary" className="bg-accent/20 text-accent border-accent/30">
            Cette semaine
          </Badge>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" stroke={colors.gridStroke} />
              <XAxis dataKey="day" stroke={colors.textStroke} />
              <YAxis stroke={colors.textStroke} />
              <Bar dataKey="calories" fill={colors.turquoise} radius={[4, 4, 0, 0]} name="Calories" />
              <Bar dataKey="exercise" fill={colors.coral} radius={[4, 4, 0, 0]} name="Exercice (min)" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card className="chart-container">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-foreground">Objectif quotidien</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col items-center space-y-4">
          <div className="relative w-32 h-32">
            <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 120 120">
              <circle cx="60" cy="60" r="50" stroke={colors.gridStroke} strokeWidth="8" fill="none" />
              <circle
                cx="60"
                cy="60"
                r="50"
                stroke={colors.turquoise}
                strokeWidth="8"
                fill="none"
                strokeDasharray={`${2 * Math.PI * 50}`}
                strokeDashoffset={`${2 * Math.PI * 50 * (1 - todayProgress / 100)}`}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-2xl font-bold" style={{ color: colors.turquoise }}>
                {todayProgress}%
              </span>
            </div>
          </div>
          <div className="text-center space-y-2">
            <p className="text-sm text-muted-foreground">Calories brûlées</p>
            <p className="text-lg font-semibold text-foreground">
              {(() => {
                const today = new Date().toISOString().split("T")[0]
                const dailyStats = getDailyStats(today)
                const dailyTarget = userProfile?.dailyCalories || 2000
                return `${dailyStats.totalCalories} / ${dailyTarget}`
              })()}
            </p>
          </div>
        </CardContent>
      </Card>

      <Card className="chart-container lg:col-span-2">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold text-foreground">Tendance de progression</CardTitle>
          <Badge variant="outline" className="border-border/50">
            5 mois
          </Badge>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={monthlyProgress}>
              <CartesianGrid strokeDasharray="3 3" stroke={colors.gridStroke} />
              <XAxis dataKey="month" stroke={colors.textStroke} />
              <YAxis stroke={colors.textStroke} />
              <Line
                type="monotone"
                dataKey="weight"
                stroke={colors.turquoise}
                strokeWidth={3}
                dot={{ fill: colors.turquoise, strokeWidth: 2, r: 4 }}
                name="Poids"
              />
              <Line
                type="monotone"
                dataKey="muscle"
                stroke={colors.mintGreen}
                strokeWidth={3}
                dot={{ fill: colors.mintGreen, strokeWidth: 2, r: 4 }}
                name="Muscle"
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card className="chart-container">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-foreground">Répartition des macros</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={macroData}
                cx="50%"
                cy="50%"
                innerRadius={40}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {macroData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-4">
            {macroData.map((item, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-sm text-foreground">{item.name}</span>
                </div>
                <span className="text-sm font-medium text-foreground">{item.value}%</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
