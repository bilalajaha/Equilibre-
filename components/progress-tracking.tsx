"use client"

import { useState } from "react"
import { useHealthData } from "@/hooks/use-health-data"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  Area,
  AreaChart,
} from "recharts"
import {
  TrendingUp,
  TrendingDown,
  Target,
  Calendar,
  Activity,
  Scale,
  Flame,
  Utensils,
  Dumbbell,
  Trophy,
  Zap,
  Star,
} from "lucide-react"
import { LogoIcon } from "@/components/logo-icon"

interface ProgressTrackingProps {
  userProfile: any
}

export function ProgressTracking({ userProfile }: ProgressTrackingProps) {
  const [selectedPeriod, setSelectedPeriod] = useState("week")

  const {
    getNutritionForDate,
    getExerciseForDate,
    getDailyStats,
    calculateNutritionPercentages,
    calculateExerciseMetrics,
  } = useHealthData()

  const getWeeklyStats = () => {
    const today = new Date()
    let totalWorkouts = 0
    let totalDuration = 0
    let totalCaloriesBurned = 0
    let totalCaloriesConsumed = 0

    for (let i = 0; i < 7; i++) {
      const date = new Date(today)
      date.setDate(date.getDate() - i)
      const dateStr = date.toISOString().split("T")[0]

      const dailyStats = getDailyStats(dateStr)
      const exerciseEntries = getExerciseForDate(dateStr)

      totalWorkouts += exerciseEntries.filter((e) => e.completed).length
      totalDuration += dailyStats.totalExerciseDuration
      totalCaloriesBurned += dailyStats.totalCaloriesBurned
      totalCaloriesConsumed += dailyStats.totalCalories
    }

    return {
      totalWorkouts,
      totalDuration,
      caloriesBurned: totalCaloriesBurned,
      avgHeartRate: 145,
      consistency: Math.round((totalWorkouts / 7) * 100),
    }
  }

  const generateCaloriesData = () => {
    const today = new Date()
    const data = []
    const dayNames = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"]

    for (let i = 6; i >= 0; i--) {
      const date = new Date(today)
      date.setDate(date.getDate() - i)
      const dateStr = date.toISOString().split("T")[0]
      const dayIndex = date.getDay()

      const dailyStats = getDailyStats(dateStr)

      data.push({
        date: dayNames[(dayIndex + 6) % 7],
        consumed: dailyStats.totalCalories,
        burned: dailyStats.totalCaloriesBurned,
        target: userProfile?.dailyCalories || 2000,
      })
    }

    return data
  }

  const calculateNutritionScore = () => {
    const today = new Date().toISOString().split("T")[0]
    const dailyTarget = userProfile?.dailyCalories || 2000
    const targets = {
      calories: dailyTarget,
      protein: Math.round((userProfile?.weight || 70) * 1.6),
      carbs: Math.round((dailyTarget * 0.4) / 4),
      fat: Math.round((dailyTarget * 0.3) / 9),
    }

    const percentages = calculateNutritionPercentages(today, targets)
    const todaysMeals = getNutritionForDate(today)

    if (todaysMeals.length === 0) return 0

    // Score based on how close to target (80-120% is ideal)
    const avgPercent = (percentages.caloriePercent + percentages.proteinPercent) / 2
    if (avgPercent >= 80 && avgPercent <= 120) {
      return 90 + Math.random() * 10
    } else if (avgPercent >= 70 && avgPercent <= 130) {
      return 75 + Math.random() * 15
    } else {
      return 50 + Math.random() * 25
    }
  }

  const calculateExerciseScore = () => {
    const today = new Date().toISOString().split("T")[0]

    const metrics = calculateExerciseMetrics(today)

    if (metrics.exerciseCount === 0) return 0

    // Score based on completion and duration
    const durationScore = Math.min((metrics.totalDuration / 60) * 100, 100)
    return (metrics.completionRate * 0.6 + durationScore * 0.4) * 0.9 + Math.random() * 10
  }

  const weeklyStats = getWeeklyStats()
  const caloriesData = generateCaloriesData()
  const nutritionScore = Math.round(calculateNutritionScore())
  const exerciseScore = Math.round(calculateExerciseScore())
  const coachGoalScore = 72
  const dailyScore = Math.round((nutritionScore + exerciseScore + coachGoalScore) / 3)

  const getScoreMessage = (score: number) => {
    if (score >= 90) return "Performance exceptionnelle ! Vous êtes au sommet !"
    if (score >= 80) return "Excellent travail aujourd'hui ! Continuez comme ça !"
    if (score >= 70) return "Bonne progression ! Vous êtes sur la bonne voie !"
    if (score >= 60) return "Continuez vos efforts ! Vous y êtes presque !"
    return "Restez motivé ! Chaque jour est une nouvelle opportunité !"
  }

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-500"
    if (score >= 60) return "text-yellow-500"
    return "text-orange-500"
  }

  const getScoreGradient = (score: number) => {
    if (score >= 80) return "from-green-500 to-emerald-500"
    if (score >= 60) return "from-yellow-500 to-orange-500"
    return "from-orange-500 to-red-500"
  }

  const activityData = [
    { name: "Cardio", value: 40, color: "#3b82f6" },
    { name: "Strength", value: 30, color: "#10b981" },
    { name: "Flexibility", value: 20, color: "#f59e0b" },
    { name: "Balance", value: 10, color: "#ef4444" },
  ]

  const weightData = [
    { date: "Jan", weight: 75 },
    { date: "Feb", weight: 74 },
    { date: "Mar", weight: 73 },
    { date: "Apr", weight: 72 },
    { date: "May", weight: 71 },
    { date: "Jun", weight: 70 },
    { date: "Jul", weight: 69 },
  ]

  const monthlyGoals = [
    { name: "Calories", current: 18000, target: 20000, unit: "calories", progress: 90 },
    { name: "Workouts", current: 12, target: 15, unit: "sessions", progress: 80 },
    { name: "Hydration", current: 20, target: 25, unit: "liters", progress: 70 },
  ]

  const achievements = [
    {
      title: "10 séances complétées",
      description: "Vous avez atteint votre objectif hebdomadaire de 10 séances.",
      date: "2023-10-01",
      earned: true,
      icon: Trophy,
    },
    {
      title: "5 jours d'affilée",
      description: "Vous avez respecté vos objectifs nutritionnels 5 jours d'affilée.",
      date: "2023-09-25",
      earned: true,
      icon: Flame,
    },
    {
      title: "Perte de poids",
      description: "Vous avez perdu 3.5kg ce mois.",
      date: "2023-09-30",
      earned: true,
      icon: Scale,
    },
    {
      title: "Premier pas",
      description: "Vous avez commencé votre programme de fitness.",
      date: "2023-09-01",
      earned: true,
      icon: Zap,
    },
  ]

  return (
    <div className="space-y-8 pb-12">
      <Card className="bg-gradient-to-br from-card/80 to-card/60 backdrop-blur-md border-border/50 shadow-xl">
        <CardHeader className="text-center pb-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-primary text-sm font-medium mb-4 mx-auto">
            <Zap className="w-4 h-4" />
            Performance quotidienne
          </div>
          <CardTitle className="text-3xl">Score de Performance</CardTitle>
          <CardDescription className="text-base">Votre performance globale d'aujourd'hui</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center gap-6">
            {/* Circular Progress Indicator */}
            <div className="relative">
              <svg className="w-48 h-48 transform -rotate-90">
                <circle
                  cx="96"
                  cy="96"
                  r="88"
                  stroke="currentColor"
                  strokeWidth="12"
                  fill="none"
                  className="text-muted/20"
                />
                <circle
                  cx="96"
                  cy="96"
                  r="88"
                  stroke="url(#scoreGradient)"
                  strokeWidth="12"
                  fill="none"
                  strokeDasharray={`${(dailyScore / 100) * 553} 553`}
                  strokeLinecap="round"
                  className="transition-all duration-1000 ease-out"
                />
                <defs>
                  <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" className={`${getScoreColor(dailyScore).replace("text-", "stop-color-")}`} />
                    <stop
                      offset="100%"
                      className={`${getScoreColor(dailyScore).replace("text-", "stop-color-").replace("500", "600")}`}
                    />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className={`text-6xl font-bold ${getScoreColor(dailyScore)}`}>{dailyScore}</div>
                <div className="text-sm text-muted-foreground font-medium">/ 100</div>
              </div>
            </div>

            {/* Motivation Message */}
            <div className="text-center space-y-2">
              <p className="text-lg font-semibold text-foreground">{getScoreMessage(dailyScore)}</p>
              <Badge className={`${getScoreColor(dailyScore).replace("text-", "bg-")} text-white px-4 py-1`}>
                {dailyScore >= 80 ? "Excellent" : dailyScore >= 60 ? "Bien" : "À améliorer"}
              </Badge>
            </div>

            {/* Score Breakdown */}
            <div className="grid grid-cols-3 gap-6 w-full max-w-2xl mt-4">
              <div className="text-center space-y-2 p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors">
                <Utensils className="w-6 h-6 mx-auto text-green-500" />
                <div className="text-2xl font-bold">{nutritionScore}%</div>
                <div className="text-sm text-muted-foreground">Nutrition</div>
              </div>
              <div className="text-center space-y-2 p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors">
                <Dumbbell className="w-6 h-6 mx-auto text-blue-500" />
                <div className="text-2xl font-bold">{exerciseScore}%</div>
                <div className="text-sm text-muted-foreground">Exercice</div>
              </div>
              <div className="text-center space-y-2 p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors">
                <Target className="w-6 h-6 mx-auto text-orange-500" />
                <div className="text-2xl font-bold">{coachGoalScore}%</div>
                <div className="text-sm text-muted-foreground">Objectifs</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs value={selectedPeriod} onValueChange={setSelectedPeriod} className="w-full">
        <TabsList className="grid w-full grid-cols-3 h-12">
          <TabsTrigger value="week" className="text-base">
            Cette semaine
          </TabsTrigger>
          <TabsTrigger value="month" className="text-base">
            Ce mois
          </TabsTrigger>
          <TabsTrigger value="year" className="text-base">
            Cette année
          </TabsTrigger>
        </TabsList>

        <TabsContent value="week" className="space-y-6 mt-6">
          <div className="grid gap-6 md:grid-cols-3">
            {/* Nutrition Progress Card */}
            <Card className="bg-gradient-to-br from-green-500/10 to-emerald-500/5 border-green-500/20 hover:shadow-lg transition-all duration-300 hover:scale-105">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2 text-xl">
                    <div className="p-2 bg-green-500/20 rounded-lg">
                      <Utensils className="w-5 h-5 text-green-500" />
                    </div>
                    Nutrition
                  </CardTitle>
                  <Badge className="bg-green-500 text-white">{nutritionScore}%</Badge>
                </div>
                <CardDescription>Objectifs nutritionnels</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Protéines</span>
                    <span className="font-medium">85%</span>
                  </div>
                  <Progress value={85} className="h-2" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Calories</span>
                    <span className="font-medium">92%</span>
                  </div>
                  <Progress value={92} className="h-2" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Hydratation</span>
                    <span className="font-medium">78%</span>
                  </div>
                  <Progress value={78} className="h-2" />
                </div>
                <p className="text-sm text-muted-foreground mt-4">
                  Vous avez atteint 85% de votre objectif protéines aujourd'hui.
                </p>
              </CardContent>
            </Card>

            {/* Exercise Progress Card */}
            <Card className="bg-gradient-to-br from-blue-500/10 to-cyan-500/5 border-blue-500/20 hover:shadow-lg transition-all duration-300 hover:scale-105">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2 text-xl">
                    <div className="p-2 bg-blue-500/20 rounded-lg">
                      <Dumbbell className="w-5 h-5 text-blue-500" />
                    </div>
                    Exercice
                  </CardTitle>
                  <Badge className="bg-blue-500 text-white">{exerciseScore}%</Badge>
                </div>
                <CardDescription>Activité physique</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <div className="text-2xl font-bold text-blue-500">{weeklyStats.totalWorkouts}</div>
                    <div className="text-xs text-muted-foreground">Séances</div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-2xl font-bold text-blue-500">{weeklyStats.totalDuration}</div>
                    <div className="text-xs text-muted-foreground">Minutes</div>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Objectif hebdomadaire</span>
                    <span className="font-medium">5/6 séances</span>
                  </div>
                  <Progress value={83} className="h-2" />
                </div>
                <p className="text-sm text-muted-foreground mt-4">
                  Vous avez complété {weeklyStats.totalWorkouts} séances cette semaine.
                </p>
              </CardContent>
            </Card>

            {/* Global Evolution Card */}
            <Card className="bg-gradient-to-br from-orange-500/10 to-amber-500/5 border-orange-500/20 hover:shadow-lg transition-all duration-300 hover:scale-105">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2 text-xl">
                    <div className="p-2 bg-orange-500/20 rounded-lg">
                      <TrendingUp className="w-5 h-5 text-orange-500" />
                    </div>
                    Évolution
                  </CardTitle>
                  <Badge className="bg-orange-500 text-white">73%</Badge>
                </div>
                <CardDescription>Progression globale</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <div className="text-2xl font-bold text-orange-500">-3.5kg</div>
                    <div className="text-xs text-muted-foreground">Perte poids</div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-2xl font-bold text-orange-500">23</div>
                    <div className="text-xs text-muted-foreground">Jours actifs</div>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Objectif santé global</span>
                    <span className="font-medium">73%</span>
                  </div>
                  <Progress value={73} className="h-2" />
                </div>
                <p className="text-sm text-muted-foreground mt-4">
                  Combinaison nutrition + exercice + objectifs coach.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Weekly Statistics Cards */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card className="hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Activity className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{weeklyStats.totalWorkouts}</p>
                    <p className="text-sm text-muted-foreground">Séances</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-secondary/10 rounded-lg">
                    <Calendar className="w-5 h-5 text-secondary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{weeklyStats.totalDuration}</p>
                    <p className="text-sm text-muted-foreground">Minutes</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-orange-500/10 rounded-lg">
                    <Flame className="w-5 h-5 text-orange-500" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{weeklyStats.caloriesBurned}</p>
                    <p className="text-sm text-muted-foreground">Cal brûlées</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-red-100 rounded-lg">
                    <LogoIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{weeklyStats.avgHeartRate}</p>
                    <p className="text-sm text-muted-foreground">BPM moy</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Calories Chart */}
          <Card className="hover:shadow-md transition-shadow">
            <CardHeader>
              <CardTitle>Évolution calories (7 derniers jours)</CardTitle>
              <CardDescription>Calories consommées vs brûlées</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={caloriesData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                  />
                  <Bar dataKey="consumed" fill="#3b82f6" name="Consommées" radius={[8, 8, 0, 0]} />
                  <Bar dataKey="burned" fill="#10b981" name="Brûlées" radius={[8, 8, 0, 0]} />
                  <Bar dataKey="target" fill="#f59e0b" name="Objectif" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Activity Distribution */}
          <Card className="hover:shadow-md transition-shadow">
            <CardHeader>
              <CardTitle>Répartition des activités</CardTitle>
              <CardDescription>Types d'exercices pratiqués cette semaine</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col md:flex-row items-center gap-6">
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie
                      data={activityData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {activityData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="space-y-2">
                  {activityData.map((activity) => (
                    <div key={activity.name} className="flex items-center gap-3">
                      <div className="w-4 h-4 rounded" style={{ backgroundColor: activity.color }} />
                      <span className="text-sm">{activity.name}</span>
                      <span className="text-sm font-medium">{activity.value}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="month" className="space-y-6 mt-6">
          {/* Weight Evolution */}
          <Card className="hover:shadow-md transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Scale className="w-5 h-5" />
                Évolution du poids
              </CardTitle>
              <CardDescription>Progression vers votre objectif</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={weightData}>
                  <defs>
                    <linearGradient id="weightGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis dataKey="date" />
                  <YAxis domain={["dataMin - 2", "dataMax + 1"]} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="weight"
                    stroke="#3b82f6"
                    strokeWidth={3}
                    fill="url(#weightGradient)"
                    name="Poids actuel"
                  />
                  <Line type="monotone" dataKey="target" stroke="#10b981" strokeDasharray="5 5" name="Objectif" />
                </AreaChart>
              </ResponsiveContainer>
              <div className="mt-4 flex items-center justify-center gap-6">
                <div className="flex items-center gap-2">
                  <TrendingDown className="w-4 h-4 text-green-500" />
                  <span className="text-sm font-medium">-3.5kg ce mois</span>
                </div>
                <div className="flex items-center gap-2">
                  <Target className="w-4 h-4 text-primary" />
                  <span className="text-sm font-medium">Objectif: -5kg</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Monthly Goals */}
          <Card className="hover:shadow-md transition-shadow">
            <CardHeader>
              <CardTitle>Objectifs du mois</CardTitle>
              <CardDescription>Votre progression vers les objectifs fixés</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {monthlyGoals.map((goal) => (
                  <div key={goal.name} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-medium">{goal.name}</span>
                      <span className="text-sm text-muted-foreground">
                        {goal.current} / {goal.target} {goal.unit}
                      </span>
                    </div>
                    <Progress value={goal.progress} className="h-3" />
                    <div className="text-right">
                      <Badge
                        variant={goal.progress >= 80 ? "default" : goal.progress >= 60 ? "secondary" : "destructive"}
                      >
                        {goal.progress}%
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="year" className="space-y-6 mt-6">
          {/* Annual Summary */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card className="hover:shadow-md transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="text-4xl font-bold text-primary mb-2">156</div>
                <div className="text-sm text-muted-foreground">Séances totales</div>
                <div className="text-xs text-green-500 font-medium mt-1">+12% vs l'an dernier</div>
              </CardContent>
            </Card>
            <Card className="hover:shadow-md transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="text-4xl font-bold text-secondary mb-2">2,340</div>
                <div className="text-sm text-muted-foreground">Minutes d'exercice</div>
                <div className="text-xs text-green-500 font-medium mt-1">+8% vs l'an dernier</div>
              </CardContent>
            </Card>
            <Card className="hover:shadow-md transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="text-4xl font-bold text-orange-500 mb-2">18,500</div>
                <div className="text-sm text-muted-foreground">Calories brûlées</div>
                <div className="text-xs text-green-500 font-medium mt-1">+15% vs l'an dernier</div>
              </CardContent>
            </Card>
            <Card className="hover:shadow-md transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="text-4xl font-bold text-green-600 mb-2">-12kg</div>
                <div className="text-sm text-muted-foreground">Perte de poids</div>
                <div className="text-xs text-green-500 font-medium mt-1">Objectif atteint</div>
              </CardContent>
            </Card>
          </div>

          <Card className="bg-gradient-to-br from-card/80 to-card/60 backdrop-blur-md border-border/50 hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2 text-2xl">
                    <Trophy className="w-6 h-6 text-yellow-500" />
                    Accomplissements & Motivation
                  </CardTitle>
                  <CardDescription className="mt-2">Vos réussites et objectifs atteints</CardDescription>
                </div>
                <Badge className="bg-yellow-500 text-white px-4 py-2 text-base">
                  {achievements.filter((a) => a.earned).length}/{achievements.length}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              {/* Motivational Quote */}
              <div className="mb-6 p-6 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg border border-primary/20">
                <div className="flex items-start gap-3">
                  <Star className="w-6 h-6 text-yellow-500 flex-shrink-0 mt-1" />
                  <div>
                    <p className="text-lg font-semibold mb-2">Citation du jour</p>
                    <p className="text-muted-foreground italic">
                      "Le succès n'est pas final, l'échec n'est pas fatal : c'est le courage de continuer qui compte."
                    </p>
                  </div>
                </div>
              </div>

              {/* Achievements Grid */}
              <div className="grid gap-4 md:grid-cols-2">
                {achievements.map((achievement, index) => {
                  const Icon = achievement.icon
                  return (
                    <div
                      key={index}
                      className={`p-5 rounded-lg border transition-all duration-300 ${
                        achievement.earned
                          ? "bg-gradient-to-br from-green-50 to-emerald-50 border-green-200 hover:shadow-md hover:scale-105"
                          : "bg-muted/50 border-border opacity-60 hover:opacity-80"
                      }`}
                    >
                      <div className="flex items-start gap-4">
                        <div
                          className={`p-3 rounded-full ${
                            achievement.earned ? "bg-green-500 shadow-lg" : "bg-muted-foreground"
                          }`}
                        >
                          <Icon className="w-5 h-5 text-white" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-lg mb-1">{achievement.title}</h4>
                          <p className="text-sm text-muted-foreground mb-3">{achievement.description}</p>
                          <Badge variant={achievement.earned ? "default" : "secondary"} className="text-xs">
                            {achievement.date}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* Milestones */}
              <div className="mt-6 p-4 bg-muted/50 rounded-lg">
                <h4 className="font-semibold mb-3 flex items-center gap-2">
                  <Zap className="w-4 h-4 text-orange-500" />
                  Jalons récents
                </h4>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full" />
                    <span>Vous avez complété 10 séances ce mois 🎉</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full" />
                    <span>Vous avez respecté vos objectifs nutritionnels 5 jours d'affilée 💪</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full" />
                    <span>Vous avez perdu 3.5kg ce mois 🏆</span>
                  </li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
