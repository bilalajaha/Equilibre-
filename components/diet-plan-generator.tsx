"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Sparkles, RefreshCw, ChevronDown, ChevronUp, Coffee, Sun, Moon, Cookie, Shuffle, Plus } from "lucide-react"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"

interface FoodItem {
  name: string
  portion: string
  calories: number
  protein: number
  carbs: number
  fat: number
}

interface MealPlan {
  name: string
  foods: FoodItem[]
  totalCalories: number
  totalProtein: number
  totalCarbs: number
  totalFat: number
}

interface DailyMealPlan {
  breakfast: MealPlan
  lunch: MealPlan
  dinner: MealPlan
  snacks: MealPlan
  totalCalories: number
  totalProtein: number
  totalCarbs: number
  totalFat: number
}

interface DietPlanGeneratorProps {
  userProfile: any
  onAddToLog?: (meal: MealPlan, mealType: string) => void
}

const MEALS = [
  { id: "breakfast", label: "Petit-déjeuner", icon: Coffee, color: "text-orange-500" },
  { id: "lunch", label: "Déjeuner", icon: Sun, color: "text-yellow-500" },
  { id: "dinner", label: "Dîner", icon: Moon, color: "text-blue-500" },
  { id: "snacks", label: "Collations", icon: Cookie, color: "text-purple-500" },
]

// Simulated meal database organized by dietary preferences
const MEAL_DATABASE = {
  breakfast: [
    {
      name: "Petit-déjeuner protéiné",
      foods: [
        { name: "Oeufs brouillés", portion: "3 oeufs", calories: 210, protein: 18, carbs: 2, fat: 14 },
        { name: "Pain complet", portion: "2 tranches", calories: 160, protein: 8, carbs: 28, fat: 2 },
        { name: "Avocat", portion: "1/2 avocat", calories: 120, protein: 1, carbs: 6, fat: 11 },
        { name: "Café noir", portion: "1 tasse", calories: 5, protein: 0, carbs: 1, fat: 0 },
      ],
    },
    {
      name: "Petit-déjeuner énergétique",
      foods: [
        { name: "Flocons d'avoine", portion: "80g", calories: 300, protein: 10, carbs: 54, fat: 6 },
        { name: "Banane", portion: "1 moyenne", calories: 105, protein: 1, carbs: 27, fat: 0 },
        { name: "Beurre d'amande", portion: "1 c. à soupe", calories: 98, protein: 3, carbs: 3, fat: 9 },
        { name: "Lait d'amande", portion: "200ml", calories: 30, protein: 1, carbs: 1, fat: 2 },
      ],
    },
    {
      name: "Petit-déjeuner léger",
      foods: [
        { name: "Yaourt grec", portion: "200g", calories: 130, protein: 20, carbs: 9, fat: 0 },
        { name: "Fruits rouges", portion: "100g", calories: 50, protein: 1, carbs: 12, fat: 0 },
        { name: "Granola maison", portion: "30g", calories: 140, protein: 4, carbs: 18, fat: 6 },
        { name: "Miel", portion: "1 c. à café", calories: 21, protein: 0, carbs: 6, fat: 0 },
      ],
    },
  ],
  lunch: [
    {
      name: "Déjeuner équilibré",
      foods: [
        { name: "Poulet grillé", portion: "150g", calories: 248, protein: 47, carbs: 0, fat: 5 },
        { name: "Riz basmati", portion: "150g cuit", calories: 195, protein: 4, carbs: 43, fat: 0 },
        { name: "Brocoli vapeur", portion: "200g", calories: 68, protein: 6, carbs: 14, fat: 1 },
        { name: "Huile d'olive", portion: "1 c. à soupe", calories: 119, protein: 0, carbs: 0, fat: 14 },
      ],
    },
    {
      name: "Déjeuner méditerranéen",
      foods: [
        { name: "Saumon grillé", portion: "150g", calories: 280, protein: 39, carbs: 0, fat: 13 },
        { name: "Quinoa", portion: "150g cuit", calories: 180, protein: 6, carbs: 32, fat: 3 },
        { name: "Salade mixte", portion: "150g", calories: 25, protein: 2, carbs: 5, fat: 0 },
        { name: "Vinaigrette", portion: "2 c. à soupe", calories: 145, protein: 0, carbs: 2, fat: 16 },
      ],
    },
    {
      name: "Déjeuner végétarien",
      foods: [
        { name: "Tofu mariné", portion: "150g", calories: 144, protein: 15, carbs: 4, fat: 8 },
        { name: "Patate douce", portion: "200g", calories: 180, protein: 4, carbs: 41, fat: 0 },
        { name: "Épinards sautés", portion: "150g", calories: 35, protein: 4, carbs: 5, fat: 1 },
        { name: "Noix de cajou", portion: "30g", calories: 165, protein: 5, carbs: 9, fat: 13 },
      ],
    },
  ],
  dinner: [
    {
      name: "Dîner protéiné",
      foods: [
        { name: "Steak de boeuf", portion: "150g", calories: 271, protein: 38, carbs: 0, fat: 12 },
        { name: "Haricots verts", portion: "200g", calories: 62, protein: 4, carbs: 14, fat: 0 },
        { name: "Purée de chou-fleur", portion: "150g", calories: 50, protein: 3, carbs: 10, fat: 1 },
        { name: "Salade verte", portion: "100g", calories: 15, protein: 1, carbs: 3, fat: 0 },
      ],
    },
    {
      name: "Dîner léger",
      foods: [
        { name: "Filet de poisson blanc", portion: "150g", calories: 155, protein: 33, carbs: 0, fat: 2 },
        { name: "Légumes grillés", portion: "250g", calories: 100, protein: 3, carbs: 20, fat: 2 },
        { name: "Couscous complet", portion: "100g cuit", calories: 112, protein: 4, carbs: 23, fat: 0 },
        { name: "Citron", portion: "1/2", calories: 12, protein: 0, carbs: 4, fat: 0 },
      ],
    },
    {
      name: "Dîner réconfortant",
      foods: [
        { name: "Dinde hachée", portion: "150g", calories: 203, protein: 36, carbs: 0, fat: 6 },
        { name: "Pâtes complètes", portion: "100g cuites", calories: 131, protein: 5, carbs: 26, fat: 1 },
        { name: "Sauce tomate maison", portion: "150g", calories: 60, protein: 2, carbs: 12, fat: 1 },
        { name: "Parmesan", portion: "15g", calories: 60, protein: 5, carbs: 1, fat: 4 },
      ],
    },
  ],
  snacks: [
    {
      name: "Collation protéinée",
      foods: [
        { name: "Shake protéiné", portion: "1 dose", calories: 120, protein: 24, carbs: 3, fat: 2 },
        { name: "Pomme", portion: "1 moyenne", calories: 95, protein: 0, carbs: 25, fat: 0 },
      ],
    },
    {
      name: "Collation énergétique",
      foods: [
        { name: "Mélange de noix", portion: "30g", calories: 175, protein: 5, carbs: 6, fat: 16 },
        { name: "Dattes", portion: "3 pièces", calories: 66, protein: 0, carbs: 18, fat: 0 },
      ],
    },
    {
      name: "Collation légère",
      foods: [
        { name: "Fromage blanc 0%", portion: "150g", calories: 75, protein: 15, carbs: 6, fat: 0 },
        { name: "Myrtilles", portion: "100g", calories: 57, protein: 1, carbs: 14, fat: 0 },
      ],
    },
  ],
}

const calculateMealTotals = (foods: FoodItem[]) => {
  return {
    totalCalories: foods.reduce((sum, food) => sum + food.calories, 0),
    totalProtein: foods.reduce((sum, food) => sum + food.protein, 0),
    totalCarbs: foods.reduce((sum, food) => sum + food.carbs, 0),
    totalFat: foods.reduce((sum, food) => sum + food.fat, 0),
  }
}

const generateMealPlan = (userProfile: any): DailyMealPlan => {
  // Select random meals from database
  const breakfast = MEAL_DATABASE.breakfast[Math.floor(Math.random() * MEAL_DATABASE.breakfast.length)]
  const lunch = MEAL_DATABASE.lunch[Math.floor(Math.random() * MEAL_DATABASE.lunch.length)]
  const dinner = MEAL_DATABASE.dinner[Math.floor(Math.random() * MEAL_DATABASE.dinner.length)]
  const snacks = MEAL_DATABASE.snacks[Math.floor(Math.random() * MEAL_DATABASE.snacks.length)]

  const breakfastTotals = calculateMealTotals(breakfast.foods)
  const lunchTotals = calculateMealTotals(lunch.foods)
  const dinnerTotals = calculateMealTotals(dinner.foods)
  const snacksTotals = calculateMealTotals(snacks.foods)

  return {
    breakfast: { name: breakfast.name, foods: breakfast.foods, ...breakfastTotals },
    lunch: { name: lunch.name, foods: lunch.foods, ...lunchTotals },
    dinner: { name: dinner.name, foods: dinner.foods, ...dinnerTotals },
    snacks: { name: snacks.name, foods: snacks.foods, ...snacksTotals },
    totalCalories:
      breakfastTotals.totalCalories +
      lunchTotals.totalCalories +
      dinnerTotals.totalCalories +
      snacksTotals.totalCalories,
    totalProtein:
      breakfastTotals.totalProtein + lunchTotals.totalProtein + dinnerTotals.totalProtein + snacksTotals.totalProtein,
    totalCarbs: breakfastTotals.totalCarbs + lunchTotals.totalCarbs + dinnerTotals.totalCarbs + snacksTotals.totalCarbs,
    totalFat: breakfastTotals.totalFat + lunchTotals.totalFat + dinnerTotals.totalFat + snacksTotals.totalFat,
  }
}

const swapMeal = (currentPlan: DailyMealPlan, mealType: keyof typeof MEAL_DATABASE): DailyMealPlan => {
  const availableMeals = MEAL_DATABASE[mealType]
  const currentMealName = currentPlan[mealType].name
  const otherMeals = availableMeals.filter((meal) => meal.name !== currentMealName)
  const newMeal = otherMeals[Math.floor(Math.random() * otherMeals.length)]

  const newMealTotals = calculateMealTotals(newMeal.foods)
  const updatedMeal = { name: newMeal.name, foods: newMeal.foods, ...newMealTotals }

  const newPlan = { ...currentPlan, [mealType]: updatedMeal }

  // Recalculate totals
  newPlan.totalCalories =
    newPlan.breakfast.totalCalories +
    newPlan.lunch.totalCalories +
    newPlan.dinner.totalCalories +
    newPlan.snacks.totalCalories
  newPlan.totalProtein =
    newPlan.breakfast.totalProtein +
    newPlan.lunch.totalProtein +
    newPlan.dinner.totalProtein +
    newPlan.snacks.totalProtein
  newPlan.totalCarbs =
    newPlan.breakfast.totalCarbs + newPlan.lunch.totalCarbs + newPlan.dinner.totalCarbs + newPlan.snacks.totalCarbs
  newPlan.totalFat =
    newPlan.breakfast.totalFat + newPlan.lunch.totalFat + newPlan.dinner.totalFat + newPlan.snacks.totalFat

  return newPlan
}

export function DietPlanGenerator({ userProfile, onAddToLog }: DietPlanGeneratorProps) {
  const [mealPlan, setMealPlan] = useState<DailyMealPlan | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)
  const [expandedMeals, setExpandedMeals] = useState<string[]>([])

  const targets = {
    calories: userProfile?.dailyCalories || 2000,
    protein: Math.round((userProfile?.weight || 70) * 1.8),
    carbs: Math.round(((userProfile?.dailyCalories || 2000) * 0.4) / 4),
    fat: Math.round(((userProfile?.dailyCalories || 2000) * 0.3) / 9),
  }

  const handleGeneratePlan = () => {
    setIsGenerating(true)
    setTimeout(() => {
      const newPlan = generateMealPlan(userProfile)
      setMealPlan(newPlan)
      setIsGenerating(false)
      setExpandedMeals([])
    }, 1500)
  }

  const handleSwapMeal = (mealType: keyof typeof MEAL_DATABASE) => {
    if (!mealPlan) return
    const newPlan = swapMeal(mealPlan, mealType)
    setMealPlan(newPlan)
  }

  const toggleMealExpanded = (mealId: string) => {
    setExpandedMeals((prev) => (prev.includes(mealId) ? prev.filter((id) => id !== mealId) : [...prev, mealId]))
  }

  const getDietaryPreferencesText = () => {
    if (!userProfile?.dietaryPreferences || userProfile.dietaryPreferences.length === 0) {
      return "Aucune restriction"
    }
    return userProfile.dietaryPreferences.join(", ")
  }

  return (
    <div className="space-y-6">
      <Card className="bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 border-primary/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-primary" />
            Générateur de plan alimentaire IA
          </CardTitle>
          <CardDescription>
            Obtenez un plan nutritionnel complet adapté à vos objectifs et préférences alimentaires
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {userProfile && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-background/50 rounded-lg border">
              <div>
                <p className="text-sm text-muted-foreground">Objectif</p>
                <p className="font-semibold">
                  {userProfile.healthGoal === "lose_weight" && "Perte de poids"}
                  {userProfile.healthGoal === "maintain_weight" && "Maintien"}
                  {userProfile.healthGoal === "gain_weight" && "Prise de poids"}
                  {userProfile.healthGoal === "build_muscle" && "Développement musculaire"}
                  {userProfile.healthGoal === "improve_fitness" && "Amélioration fitness"}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Calories cibles</p>
                <p className="font-semibold">{targets.calories} kcal/jour</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Préférences</p>
                <p className="font-semibold text-sm">{getDietaryPreferencesText()}</p>
              </div>
            </div>
          )}

          <Button onClick={handleGeneratePlan} disabled={isGenerating} className="w-full" size="lg">
            {isGenerating ? (
              <>
                <RefreshCw className="w-5 h-5 mr-2 animate-spin" />
                Génération en cours...
              </>
            ) : mealPlan ? (
              <>
                <RefreshCw className="w-5 h-5 mr-2" />
                Générer un nouveau plan
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5 mr-2" />
                Générer mon plan alimentaire
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {mealPlan && (
        <>
          <Card>
            <CardHeader>
              <CardTitle>Résumé nutritionnel du jour</CardTitle>
              <CardDescription>Aperçu de votre plan alimentaire complet</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="p-4 bg-primary/10 rounded-lg border border-primary/20">
                  <p className="text-sm font-medium text-muted-foreground mb-1">Calories</p>
                  <p className="text-2xl font-bold text-primary">
                    {mealPlan.totalCalories} <span className="text-sm text-muted-foreground">/ {targets.calories}</span>
                  </p>
                  <Progress value={(mealPlan.totalCalories / targets.calories) * 100} className="mt-2 h-2" />
                </div>
                <div className="p-4 bg-secondary/10 rounded-lg border border-secondary/20">
                  <p className="text-sm font-medium text-muted-foreground mb-1">Protéines</p>
                  <p className="text-2xl font-bold text-secondary">
                    {mealPlan.totalProtein}g <span className="text-sm text-muted-foreground">/ {targets.protein}g</span>
                  </p>
                  <Progress value={(mealPlan.totalProtein / targets.protein) * 100} className="mt-2 h-2" />
                </div>
                <div className="p-4 bg-accent/10 rounded-lg border border-accent/20">
                  <p className="text-sm font-medium text-muted-foreground mb-1">Glucides</p>
                  <p className="text-2xl font-bold text-accent">
                    {mealPlan.totalCarbs}g <span className="text-sm text-muted-foreground">/ {targets.carbs}g</span>
                  </p>
                  <Progress value={(mealPlan.totalCarbs / targets.carbs) * 100} className="mt-2 h-2" />
                </div>
                <div className="p-4 bg-muted rounded-lg border">
                  <p className="text-sm font-medium text-muted-foreground mb-1">Lipides</p>
                  <p className="text-2xl font-bold">
                    {mealPlan.totalFat}g <span className="text-sm text-muted-foreground">/ {targets.fat}g</span>
                  </p>
                  <Progress value={(mealPlan.totalFat / targets.fat) * 100} className="mt-2 h-2" />
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-4">
            {MEALS.map((meal) => {
              const mealData = mealPlan[meal.id as keyof DailyMealPlan] as MealPlan
              const MealIcon = meal.icon
              const isExpanded = expandedMeals.includes(meal.id)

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
                          <CardDescription>{mealData.name}</CardDescription>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleSwapMeal(meal.id as keyof typeof MEAL_DATABASE)}
                        >
                          <Shuffle className="w-4 h-4 mr-2" />
                          Changer
                        </Button>
                        {onAddToLog && (
                          <Button variant="default" size="sm" onClick={() => onAddToLog(mealData, meal.id)}>
                            <Plus className="w-4 h-4 mr-2" />
                            Ajouter
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <Collapsible open={isExpanded} onOpenChange={() => toggleMealExpanded(meal.id)}>
                      <div className="space-y-3">
                        <div className="grid grid-cols-4 gap-3 text-center">
                          <div className="p-2 bg-primary/10 rounded-lg">
                            <p className="text-lg font-bold text-primary">{mealData.totalCalories}</p>
                            <p className="text-xs text-muted-foreground">Calories</p>
                          </div>
                          <div className="p-2 bg-secondary/10 rounded-lg">
                            <p className="text-lg font-bold text-secondary">{mealData.totalProtein}g</p>
                            <p className="text-xs text-muted-foreground">Protéines</p>
                          </div>
                          <div className="p-2 bg-accent/10 rounded-lg">
                            <p className="text-lg font-bold text-accent">{mealData.totalCarbs}g</p>
                            <p className="text-xs text-muted-foreground">Glucides</p>
                          </div>
                          <div className="p-2 bg-muted rounded-lg">
                            <p className="text-lg font-bold">{mealData.totalFat}g</p>
                            <p className="text-xs text-muted-foreground">Lipides</p>
                          </div>
                        </div>

                        <CollapsibleTrigger asChild>
                          <Button variant="ghost" size="sm" className="w-full">
                            {isExpanded ? (
                              <>
                                <ChevronUp className="w-4 h-4 mr-2" />
                                Masquer les détails
                              </>
                            ) : (
                              <>
                                <ChevronDown className="w-4 h-4 mr-2" />
                                Voir les aliments ({mealData.foods.length})
                              </>
                            )}
                          </Button>
                        </CollapsibleTrigger>

                        <CollapsibleContent className="space-y-2">
                          {mealData.foods.map((food, index) => (
                            <div key={index} className="p-3 bg-muted rounded-lg">
                              <div className="flex justify-between items-start mb-2">
                                <div>
                                  <h4 className="font-medium">{food.name}</h4>
                                  <p className="text-xs text-muted-foreground">{food.portion}</p>
                                </div>
                                <Badge variant="secondary" className="text-xs">
                                  {food.calories} cal
                                </Badge>
                              </div>
                              <div className="grid grid-cols-3 gap-2 text-sm">
                                <div className="text-center">
                                  <p className="font-semibold">{food.protein}g</p>
                                  <p className="text-muted-foreground text-xs">prot</p>
                                </div>
                                <div className="text-center">
                                  <p className="font-semibold">{food.carbs}g</p>
                                  <p className="text-muted-foreground text-xs">gluc</p>
                                </div>
                                <div className="text-center">
                                  <p className="font-semibold">{food.fat}g</p>
                                  <p className="text-muted-foreground text-xs">lip</p>
                                </div>
                              </div>
                            </div>
                          ))}
                        </CollapsibleContent>
                      </div>
                    </Collapsible>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </>
      )}
    </div>
  )
}
