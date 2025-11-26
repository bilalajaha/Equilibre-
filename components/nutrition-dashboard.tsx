"use client"

import { useState, useEffect } from "react"
import { useHealthData } from "@/hooks/use-health-data"
import { useProfile } from "@/hooks/use-profile-context"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Plus,
  Utensils,
  AlertCircle,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  Trash2,
  Target,
  Scan,
  Zap,
  Edit2,
  Coffee,
  Sun,
  Moon,
  Cookie,
  Sparkles,
  BookOpen,
} from "lucide-react"
import { BarcodeScannerModal } from "./barcode-scanner-modal"
import { QuickAddFoodModal } from "./quick-add-food-modal"
import { ManualFoodModal } from "./manual-food-modal"
import { EditFoodModal } from "./edit-food-modal"
import { DietPlanGenerator } from "./diet-plan-generator"
import { HealthyRecipes } from "./healthy-recipes"
import { NutritionTracking } from "./nutrition-tracking"

interface FoodEntry {
  id: string
  name: string
  calories: number
  protein: number
  carbs?: number
  fat?: number
  fiber?: number
  sugar?: number
  quantity: string
  time: string
  meal: "breakfast" | "lunch" | "dinner" | "snacks"
}

interface DailyLog {
  [date: string]: FoodEntry[]
}

interface NutritionDashboardProps {
  userProfile: any
}

const MEALS = [
  { id: "breakfast" as const, label: "Petit-déjeuner", icon: Coffee, color: "text-orange-500" },
  { id: "lunch" as const, label: "Déjeuner", icon: Sun, color: "text-yellow-500" },
  { id: "dinner" as const, label: "Dîner", icon: Moon, color: "text-blue-500" },
  { id: "snacks" as const, label: "Collations", icon: Cookie, color: "text-purple-500" },
]

const calculateNutritionTargets = (userProfile: any) => {
  if (!userProfile) {
    return {
      calories: 2000,
      protein: 150,
      carbs: 200,
      fat: 67,
      goalDescription: "Objectifs par défaut",
    }
  }

  const baseCalories = userProfile.dailyCalories || 2000
  const weight = userProfile.weight || 70
  let calorieTarget = baseCalories
  let proteinTarget = 0
  let carbsTarget = 0
  let fatTarget = 0
  let goalDescription = ""

  switch (userProfile.healthGoal) {
    case "lose_weight":
      calorieTarget = baseCalories - 500
      proteinTarget = Math.round(weight * 2)
      fatTarget = Math.round((calorieTarget * 0.25) / 9)
      carbsTarget = Math.round((calorieTarget - proteinTarget * 4 - fatTarget * 9) / 4)
      goalDescription = "Perte de poids (déficit calorique)"
      break

    case "build_muscle":
      calorieTarget = baseCalories + 400
      proteinTarget = Math.round(weight * 2.2)
      fatTarget = Math.round((calorieTarget * 0.25) / 9)
      carbsTarget = Math.round((calorieTarget - proteinTarget * 4 - fatTarget * 9) / 4)
      goalDescription = "Développement musculaire (surplus calorique + protéines élevées)"
      break

    case "gain_weight":
      calorieTarget = baseCalories + 500
      proteinTarget = Math.round(weight * 1.6)
      fatTarget = Math.round((calorieTarget * 0.3) / 9)
      carbsTarget = Math.round((calorieTarget - proteinTarget * 4 - fatTarget * 9) / 4)
      goalDescription = "Prise de poids (surplus calorique)"
      break

    case "maintain_weight":
      calorieTarget = baseCalories
      proteinTarget = Math.round(weight * 1.6)
      fatTarget = Math.round((calorieTarget * 0.3) / 9)
      carbsTarget = Math.round((calorieTarget - proteinTarget * 4 - fatTarget * 9) / 4)
      goalDescription = "Maintien du poids (alimentation équilibrée)"
      break

    case "improve_fitness":
      calorieTarget = baseCalories
      proteinTarget = Math.round(weight * 1.8)
      fatTarget = Math.round((calorieTarget * 0.25) / 9)
      carbsTarget = Math.round((calorieTarget - proteinTarget * 4 - fatTarget * 9) / 4)
      goalDescription = "Amélioration de la condition physique"
      break

    default:
      calorieTarget = baseCalories
      proteinTarget = Math.round((calorieTarget * 0.3) / 4)
      carbsTarget = Math.round((calorieTarget * 0.4) / 4)
      fatTarget = Math.round((calorieTarget * 0.3) / 9)
      goalDescription = "Alimentation équilibrée"
  }

  return {
    calories: calorieTarget,
    protein: proteinTarget,
    carbs: carbsTarget,
    fat: fatTarget,
    goalDescription,
  }
}

export function NutritionDashboard({ userProfile }: NutritionDashboardProps) {
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [selectedMeal, setSelectedMeal] = useState<"breakfast" | "lunch" | "dinner" | "snacks">("breakfast")
  const [editingFood, setEditingFood] = useState<FoodEntry | null>(null)
  const [activeTab, setActiveTab] = useState("tracking")
  const [isScanningBarcode, setIsScanningBarcode] = useState(false)
  const [isQuickAdding, setIsQuickAdding] = useState(false)
  const [isManualAdding, setIsManualAdding] = useState(false)
  const [dailyLogs, setDailyLogs] = useState<DailyLog>({})
  const [displayProfile, setDisplayProfile] = useState(userProfile)

  const {
    nutritionLogs,
    addNutritionEntry,
    updateNutritionEntry,
    deleteNutritionEntry,
    getNutritionForDate,
    calculateNutritionPercentages,
  } = useHealthData()
  const { userProfile: contextProfile } = useProfile()

  useEffect(() => {
    if (contextProfile) {
      setDisplayProfile(contextProfile)
    }
  }, [contextProfile])

  const dateKey = selectedDate.toISOString().split("T")[0]
  const todaysMeals = getNutritionForDate(dateKey)

  const targets = calculateNutritionTargets(displayProfile)
  const dailyTarget = targets.calories
  const proteinTarget = targets.protein
  const carbsTarget = targets.carbs
  const fatTarget = targets.fat

  const nutritionPercentages = calculateNutritionPercentages(dateKey, {
    calories: dailyTarget,
    protein: proteinTarget,
    carbs: carbsTarget,
    fat: fatTarget,
  })

  const totalCalories = todaysMeals.reduce((sum, meal) => sum + meal.calories, 0)
  const totalProtein = todaysMeals.reduce((sum, meal) => sum + meal.protein, 0)
  const totalCarbs = todaysMeals.reduce((sum, meal) => sum + (meal.carbs || 0), 0)
  const totalFat = todaysMeals.reduce((sum, meal) => sum + (meal.fat || 0), 0)
  const totalFiber = todaysMeals.reduce((sum, meal) => sum + (meal.fiber || 0), 0)
  const totalSugar = todaysMeals.reduce((sum, meal) => sum + (meal.sugar || 0), 0)

  const remainingCalories = dailyTarget - totalCalories
  const remainingProtein = proteinTarget - totalProtein
  const remainingCarbs = carbsTarget - totalCarbs
  const remainingFat = fatTarget - totalFat

  const addFoodEntry = (food: Omit<FoodEntry, "id" | "time" | "meal">, meal: string) => {
    addNutritionEntry({
      date: dateKey,
      meal: meal as "breakfast" | "lunch" | "dinner" | "snacks",
      name: food.name,
      calories: food.calories,
      protein: food.protein,
      carbs: food.carbs,
      fat: food.fat,
      fiber: food.fiber,
      sugar: food.sugar,
      quantity: food.quantity,
      time: new Date().toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" }),
    })
  }

  const addFoodFromScanner = (food: any) => {
    addFoodEntry(food, selectedMeal)
  }

  const deleteFoodEntry = (id: string) => {
    deleteNutritionEntry(id)
  }

  const updateFoodEntry = (updatedFood: FoodEntry) => {
    updateNutritionEntry(updatedFood.id, {
      id: updatedFood.id,
      date: dateKey,
      meal: updatedFood.meal,
      name: updatedFood.name,
      calories: updatedFood.calories,
      protein: updatedFood.protein,
      carbs: updatedFood.carbs,
      fat: updatedFood.fat,
      fiber: updatedFood.fiber,
      sugar: updatedFood.sugar,
      quantity: updatedFood.quantity,
      time: updatedFood.time,
    })
    setEditingFood(null)
  }

  const goToPreviousDay = () => {
    const newDate = new Date(selectedDate)
    newDate.setDate(newDate.getDate() - 1)
    setSelectedDate(newDate)
  }

  const goToNextDay = () => {
    const newDate = new Date(selectedDate)
    newDate.setDate(newDate.getDate() + 1)
    setSelectedDate(newDate)
  }

  const goToToday = () => {
    setSelectedDate(new Date())
  }

  const isToday = dateKey === new Date().toISOString().split("T")[0]

  const simulatePhotoAnalysis = () => {
    const meal: Omit<FoodEntry, "id" | "time" | "meal"> = {
      name: "Repas analysé par photo",
      calories: Math.floor(Math.random() * 500) + 300,
      protein: Math.floor(Math.random() * 35) + 15,
      carbs: Math.floor(Math.random() * 60) + 30,
      fat: Math.floor(Math.random() * 25) + 10,
      fiber: Math.floor(Math.random() * 10) + 2,
      sugar: Math.floor(Math.random() * 15) + 5,
      quantity: "1 portion",
    }

    addFoodEntry(meal, selectedMeal)
  }

  const getRecommendation = () => {
    const remaining = dailyTarget - totalCalories
    const proteinRemaining = proteinTarget - totalProtein

    if (remaining > 200) {
      if (proteinRemaining > 10) {
        return {
          type: "info",
          message: `Il vous manque ${proteinRemaining}g de protéines pour atteindre vos objectifs.`,
        }
      }
      return { type: "info", message: `Il vous reste ${remaining} calories à consommer aujourd'hui.` }
    } else if (remaining < -100) {
      return { type: "warning", message: "Attention, vous avez dépassé votre objectif calorique quotidien." }
    } else {
      return { type: "success", message: "Excellent ! Vous êtes dans vos objectifs nutritionnels." }
    }
  }

  const getMealTotals = (mealType: string) => {
    const mealEntries = todaysMeals.filter((entry) => entry.meal === mealType)
    return {
      calories: mealEntries.reduce((sum, entry) => sum + entry.calories, 0),
      protein: mealEntries.reduce((sum, entry) => sum + entry.protein, 0),
      carbs: mealEntries.reduce((sum, entry) => sum + (entry.carbs || 0), 0),
      fat: mealEntries.reduce((sum, entry) => sum + (entry.fat || 0), 0),
      count: mealEntries.length,
    }
  }

  const recommendation = getRecommendation()

  const openAddModal = (modalType: "scanner" | "quick" | "manual", meal: string) => {
    setSelectedMeal(meal as "breakfast" | "lunch" | "dinner" | "snacks")
    if (modalType === "scanner") setIsScanningBarcode(true)
    else if (modalType === "quick") setIsQuickAdding(true)
    else setIsManualAdding(true)
  }

  const addMealPlanToLog = (meal: any, mealType: string) => {
    meal.foods.forEach((food: any) => {
      const newEntry: FoodEntry = {
        id: Date.now().toString() + Math.random(),
        name: food.name,
        calories: food.calories,
        protein: food.protein,
        carbs: food.carbs,
        fat: food.fat,
        quantity: food.portion,
        time: new Date().toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" }),
        meal: mealType as "breakfast" | "lunch" | "dinner" | "snacks",
      }

      setDailyLogs((prev) => ({
        ...prev,
        [dateKey]: [...(prev[dateKey] || []), newEntry],
      }))
    })

    setActiveTab("tracking")
  }

  return (
    <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
      <TabsList className="grid w-full grid-cols-4">
        <TabsTrigger value="tracking" className="flex items-center gap-2">
          <BookOpen className="w-4 h-4" />
          Suivi nutritionnel
        </TabsTrigger>
        <TabsTrigger value="nutrition-tracking" className="flex items-center gap-2">
          <Utensils className="w-4 h-4" />
          Analyse des repas
        </TabsTrigger>
        <TabsTrigger value="generator" className="flex items-center gap-2">
          <Sparkles className="w-4 h-4" />
          Plan alimentaire IA
        </TabsTrigger>
        <TabsTrigger value="recipes" className="flex items-center gap-2">
          <Utensils className="w-4 h-4" />
          Recettes Saines
        </TabsTrigger>
      </TabsList>

      <TabsContent value="tracking" className="space-y-6">
        {displayProfile && (
          <Card className="bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 border-primary/20">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <Target className="w-6 h-6 text-primary" />
                <div>
                  <h3 className="font-semibold text-lg">Objectif nutritionnel</h3>
                  <p className="text-sm text-muted-foreground">{targets.goalDescription}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <Button variant="outline" size="sm" onClick={goToPreviousDay}>
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <div className="text-center">
                <h3 className="font-semibold text-lg">
                  {selectedDate.toLocaleDateString("fr-FR", {
                    weekday: "long",
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </h3>
                {!isToday && (
                  <Button variant="link" size="sm" onClick={goToToday} className="text-xs">
                    Retour à aujourd'hui
                  </Button>
                )}
              </div>
              <Button variant="outline" size="sm" onClick={goToNextDay} disabled={isToday}>
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Utensils className="w-5 h-5" />
              Bilan nutritionnel du jour
            </CardTitle>
            <CardDescription>Suivez vos apports caloriques et macronutriments en temps réel</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-4 bg-primary/10 rounded-lg border border-primary/20">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-medium text-muted-foreground">Calories</p>
                  <Badge variant={remainingCalories >= 0 ? "default" : "destructive"} className="text-xs">
                    {nutritionPercentages.caloriePercent}%
                  </Badge>
                </div>
                <p className="text-3xl font-bold text-primary">
                  {totalCalories} <span className="text-lg text-muted-foreground">/ {dailyTarget}</span>
                </p>
                <p className="text-xs text-muted-foreground mt-1">kcal</p>
                <Progress value={Math.min(nutritionPercentages.caloriePercent, 100)} className="mt-3 h-2" />
              </div>

              <div className="p-4 bg-secondary/10 rounded-lg border border-secondary/20">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-medium text-muted-foreground">Protéines</p>
                  <Badge variant={remainingProtein >= 0 ? "secondary" : "destructive"} className="text-xs">
                    {nutritionPercentages.proteinPercent}%
                  </Badge>
                </div>
                <p className="text-3xl font-bold text-secondary">
                  {Math.round(totalProtein * 100) / 100}{" "}
                  <span className="text-lg text-muted-foreground">/ {proteinTarget}</span>
                </p>
                <p className="text-xs text-muted-foreground mt-1">grammes</p>
                <Progress value={Math.min(nutritionPercentages.proteinPercent, 100)} className="mt-3 h-2" />
              </div>

              <div className="p-4 bg-accent/10 rounded-lg border border-accent/20">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-medium text-muted-foreground">Glucides</p>
                  <Badge variant={remainingCarbs >= 0 ? "outline" : "destructive"} className="text-xs">
                    {nutritionPercentages.carbsPercent}%
                  </Badge>
                </div>
                <p className="text-3xl font-bold text-accent">
                  {totalCarbs} <span className="text-lg text-muted-foreground">/ {carbsTarget}</span>
                </p>
                <p className="text-xs text-muted-foreground mt-1">grammes</p>
                <Progress value={Math.min(nutritionPercentages.carbsPercent, 100)} className="mt-3 h-2" />
              </div>

              <div className="p-4 bg-muted rounded-lg border">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-medium text-muted-foreground">Lipides</p>
                  <Badge variant={remainingFat >= 0 ? "outline" : "destructive"} className="text-xs">
                    {nutritionPercentages.fatPercent}%
                  </Badge>
                </div>
                <p className="text-3xl font-bold">
                  {totalFat} <span className="text-lg text-muted-foreground">/ {fatTarget}</span>
                </p>
                <p className="text-xs text-muted-foreground mt-1">grammes</p>
                <Progress value={Math.min(nutritionPercentages.fatPercent, 100)} className="mt-3 h-2" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-2 border-t">
              <div className="text-center p-3 bg-green-500/10 rounded-lg border border-green-500/20">
                <p className="text-2xl font-bold text-green-600">{totalFiber}g</p>
                <p className="text-sm text-muted-foreground">Fibres</p>
              </div>
              <div className="text-center p-3 bg-orange-500/10 rounded-lg border border-orange-500/20">
                <p className="text-2xl font-bold text-orange-600">{totalSugar}g</p>
                <p className="text-sm text-muted-foreground">Sucres</p>
              </div>
            </div>

            <div
              className={`p-4 rounded-lg border flex items-center gap-3 ${
                recommendation.type === "success"
                  ? "bg-green-50 border-green-200 text-green-800"
                  : recommendation.type === "warning"
                    ? "bg-orange-50 border-orange-200 text-orange-800"
                    : "bg-blue-50 border-blue-200 text-blue-800"
              }`}
            >
              {recommendation.type === "success" ? (
                <CheckCircle className="w-5 h-5" />
              ) : (
                <AlertCircle className="w-5 h-5" />
              )}
              <p className="font-medium">{recommendation.message}</p>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-4">
          {MEALS.map((meal) => {
            const mealEntries = todaysMeals.filter((entry) => entry.meal === meal.id)
            const mealTotals = getMealTotals(meal.id)
            const MealIcon = meal.icon

            return (
              <Card key={meal.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-lg bg-muted flex items-center justify-center ${meal.color}`}>
                        <MealIcon className="w-5 h-5" />
                      </div>
                      <div>
                        <CardTitle className="text-lg">{meal.label}</CardTitle>
                        <CardDescription>
                          {mealTotals.count} aliment{mealTotals.count !== 1 ? "s" : ""}
                        </CardDescription>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" onClick={() => openAddModal("scanner", meal.id)}>
                        <Scan className="w-4 h-4 mr-2" />
                        Scanner
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => openAddModal("quick", meal.id)}>
                        <Zap className="w-4 h-4 mr-2" />
                        Rapide
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => openAddModal("manual", meal.id)}>
                        <Plus className="w-4 h-4 mr-2" />
                        Manuel
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  {mealEntries.length === 0 ? (
                    <p className="text-muted-foreground text-center py-6 text-sm">Aucun aliment ajouté pour ce repas</p>
                  ) : (
                    <>
                      <div className="space-y-3 mb-4">
                        {mealEntries.map((entry) => (
                          <div key={entry.id} className="p-3 bg-muted rounded-lg relative group">
                            <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                              <Button
                                variant="ghost"
                                size="sm"
                                className="h-8 w-8 p-0 text-blue-500 hover:text-blue-600 hover:bg-blue-50"
                                onClick={() => setEditingFood(entry)}
                              >
                                <Edit2 className="w-4 h-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                className="h-8 w-8 p-0 text-red-500 hover:text-red-600 hover:bg-red-50"
                                onClick={() => deleteFoodEntry(entry.id)}
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                            <div className="flex justify-between items-start mb-2 pr-16">
                              <div>
                                <h4 className="font-medium">{entry.name}</h4>
                                <p className="text-xs text-muted-foreground">{entry.quantity}</p>
                              </div>
                              <Badge variant="secondary">{entry.time}</Badge>
                            </div>
                            <div className="grid grid-cols-3 gap-2 text-sm">
                              <div className="text-center">
                                <p className="font-semibold text-primary">{entry.calories}</p>
                                <p className="text-muted-foreground text-xs">cal</p>
                              </div>
                              <div className="text-center">
                                <p className="font-semibold">{entry.protein}g</p>
                                <p className="text-muted-foreground text-xs">prot</p>
                              </div>
                              {entry.carbs !== undefined && (
                                <div className="text-center">
                                  <p className="font-semibold">{entry.carbs}g</p>
                                  <p className="text-muted-foreground text-xs">gluc</p>
                                </div>
                              )}
                              {entry.fat !== undefined && (
                                <div className="text-center">
                                  <p className="font-semibold">{entry.fat}g</p>
                                  <p className="text-muted-foreground text-xs">lip</p>
                                </div>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="pt-3 border-t">
                        <div className="grid grid-cols-4 gap-3 text-center">
                          <div className="p-2 bg-primary/10 rounded-lg">
                            <p className="text-lg font-bold text-primary">{mealTotals.calories}</p>
                            <p className="text-xs text-muted-foreground">Calories</p>
                          </div>
                          <div className="p-2 bg-secondary/10 rounded-lg">
                            <p className="text-lg font-bold text-secondary">{mealTotals.protein}g</p>
                            <p className="text-xs text-muted-foreground">Protéines</p>
                          </div>
                          <div className="p-2 bg-accent/10 rounded-lg">
                            <p className="text-lg font-bold text-accent">{mealTotals.carbs}g</p>
                            <p className="text-xs text-muted-foreground">Glucides</p>
                          </div>
                          <div className="p-2 bg-muted rounded-lg">
                            <p className="text-lg font-bold">{mealTotals.fat}g</p>
                            <p className="text-xs text-muted-foreground">Lipides</p>
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                </CardContent>
              </Card>
            )
          })}
        </div>

        <BarcodeScannerModal
          open={isScanningBarcode}
          onOpenChange={setIsScanningBarcode}
          onAddFood={addFoodFromScanner}
        />

        <QuickAddFoodModal open={isQuickAdding} onOpenChange={setIsQuickAdding} onAddFood={addFoodFromScanner} />

        <ManualFoodModal open={isManualAdding} onOpenChange={setIsManualAdding} onAddFood={addFoodFromScanner} />

        {editingFood && (
          <EditFoodModal
            open={!!editingFood}
            onOpenChange={(open) => !open && setEditingFood(null)}
            food={editingFood}
            onUpdateFood={updateFoodEntry}
          />
        )}
      </TabsContent>

      <TabsContent value="nutrition-tracking">
        <NutritionTracking />
      </TabsContent>

      <TabsContent value="generator">
        <DietPlanGenerator userProfile={displayProfile} onAddToLog={addMealPlanToLog} />
      </TabsContent>

      <TabsContent value="recipes">
        <HealthyRecipes
          onAddRecipe={(recipe) => {
            // Handle adding recipe to meal plan
            console.log("Recipe added:", recipe)
          }}
        />
      </TabsContent>
    </Tabs>
  )
}
