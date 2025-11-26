"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Upload, ChevronLeft, ChevronRight } from "lucide-react"
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts"

interface MealData {
  id: string
  name: string
  image: string
  ingredients: Array<{
    name: string
    quantity: string
    calories: number
  }>
  totalCalories: number
  macros: {
    proteins: number
    carbs: number
    fats: number
  }
}

const SAMPLE_MEALS: MealData[] = [
  {
    id: "1",
    name: "Salmon with Rice and Broccoli",
    image: "/salmon-rice-broccoli-healthy-meal.jpg",
    ingredients: [
      { name: "Riz", quantity: "100 g", calories: 130 },
      { name: "Broccoli", quantity: "80 g", calories: 30 },
      { name: "Salmon", quantity: "150 g", calories: 280 },
    ],
    totalCalories: 440,
    macros: {
      proteins: 20,
      carbs: 50,
      fats: 30,
    },
  },
  {
    id: "2",
    name: "Grilled Chicken with Vegetables",
    image: "/grilled-chicken-vegetables.png",
    ingredients: [
      { name: "Chicken Breast", quantity: "150 g", calories: 165 },
      { name: "Mixed Vegetables", quantity: "200 g", calories: 80 },
      { name: "Olive Oil", quantity: "1 tbsp", calories: 120 },
    ],
    totalCalories: 365,
    macros: {
      proteins: 35,
      carbs: 15,
      fats: 40,
    },
  },
]

const MEAL_PLAN = [
  {
    type: "Petit-déjeuner",
    calories: 350,
    description: "Gruau, Fruits frais, Noix",
    image: "/oatmeal-breakfast-berries-nuts.jpg",
  },
  {
    type: "Déjeuner",
    calories: 550,
    description: "Poulet, Quinoa, Légumes",
    image: "/chicken-quinoa-vegetables-lunch.jpg",
  },
  {
    type: "Dîner",
    calories: 500,
    description: "Pâtes, Sauce tomate, Fromage",
    image: "/pasta-tomato-sauce-dinner.jpg",
  },
  {
    type: "Encas",
    calories: 250,
    description: "Yaourt, Fruits rouges, Granola",
    image: "/yogurt-berries-granola-snack.jpg",
  },
]

export function NutritionTracking() {
  const [currentMealIndex, setCurrentMealIndex] = useState(0)
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)
  const currentMeal = SAMPLE_MEALS[currentMealIndex]

  const macroData = [
    { name: "Protéines", value: currentMeal.macros.proteins, color: "#0ea5e9" },
    { name: "Glucides", value: currentMeal.macros.carbs, color: "#10b981" },
    { name: "Lipides", value: currentMeal.macros.fats, color: "#f59e0b" },
  ]

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        setUploadedImage(event.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Suivi Nutritionnel</h1>
        <p className="text-muted-foreground">Suivez votre consommation alimentaire quotidienne</p>
      </div>

      {/* Upload Section */}
      <Card className="glass-card border-primary/20">
        <CardContent className="p-6">
          <label htmlFor="meal-upload" className="cursor-pointer">
            <div className="flex items-center justify-center gap-3 bg-primary/20 hover:bg-primary/30 transition-colors rounded-2xl p-4">
              <Upload className="w-5 h-5 text-primary" />
              <span className="text-primary font-medium">Ajoutez une photo de votre repas</span>
            </div>
          </label>
          <input id="meal-upload" type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
        </CardContent>
      </Card>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Meal Image and Navigation */}
        <div className="lg:col-span-2 space-y-4">
          <Card className="glass-card border-primary/20 overflow-hidden">
            <CardContent className="p-0">
              <div className="relative">
                <img
                  src={uploadedImage || currentMeal.image}
                  alt={currentMeal.name}
                  className="w-full h-80 object-cover rounded-t-2xl"
                />
                {/* Navigation Buttons */}
                <div className="absolute bottom-4 left-4 right-4 flex gap-2">
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => setCurrentMealIndex((prev) => (prev === 0 ? SAMPLE_MEALS.length - 1 : prev - 1))}
                    className="bg-white/80 hover:bg-white text-foreground"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    Voir salut
                  </Button>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => setCurrentMealIndex((prev) => (prev === SAMPLE_MEALS.length - 1 ? 0 : prev + 1))}
                    className="bg-white/80 hover:bg-white text-foreground ml-auto"
                  >
                    soniantes
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Ingredient Analysis */}
        <div className="space-y-4">
          <Card className="glass-card border-primary/20">
            <CardHeader>
              <CardTitle className="text-lg">Analyse des ingrédients</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Ingredients Table */}
              <div className="space-y-2">
                <div className="grid grid-cols-3 gap-2 text-sm font-semibold text-muted-foreground pb-2 border-b border-border/50">
                  <span>Ingrédient</span>
                  <span>Quantité</span>
                  <span>Calories</span>
                </div>
                {currentMeal.ingredients.map((ingredient, idx) => (
                  <div key={idx} className="grid grid-cols-3 gap-2 text-sm py-1">
                    <span className="text-foreground">{ingredient.name}</span>
                    <span className="text-muted-foreground">{ingredient.quantity}</span>
                    <span className="text-foreground font-medium">{ingredient.calories} kcal</span>
                  </div>
                ))}
              </div>

              {/* Total Calories */}
              <div className="pt-2 border-t border-border/50">
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-foreground">Total:</span>
                  <span className="text-lg font-bold text-primary">{currentMeal.totalCalories} kcal</span>
                </div>
              </div>

              {/* Macronutrient Charts */}
              <div className="pt-4">
                <ResponsiveContainer width="100%" height={120}>
                  <PieChart>
                    <Pie
                      data={macroData}
                      cx="50%"
                      cy="50%"
                      innerRadius={30}
                      outerRadius={50}
                      paddingAngle={2}
                      dataKey="value"
                    >
                      {macroData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} stroke="#ffffff" strokeWidth={2} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>

              {/* Macro Labels */}
              <div className="grid grid-cols-3 gap-2 pt-2">
                {macroData.map((macro, idx) => (
                  <div key={idx} className="text-center">
                    <div
                      className="w-12 h-12 rounded-full mx-auto mb-2 flex items-center justify-center"
                      style={{ backgroundColor: `${macro.color}20` }}
                    >
                      <div className="w-10 h-10 rounded-full" style={{ backgroundColor: macro.color }} />
                    </div>
                    <p className="text-xs font-semibold text-foreground">{macro.name}</p>
                    <p className="text-xs text-muted-foreground">{macro.value}%</p>
                  </div>
                ))}
              </div>

              {/* Health Advice */}
              <div className="pt-4 border-t border-border/50">
                <p className="text-xs text-muted-foreground leading-relaxed">
                  <span className="font-semibold text-foreground">Conseil santé:</span> Vous pouvez ajouter des légumes
                  pour augmenter votre apport en fibres.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* AI Meal Plan Section */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-foreground">Plan Alimentaire IA</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {MEAL_PLAN.map((meal, idx) => (
            <Card key={idx} className="glass-card border-primary/20 overflow-hidden hover:shadow-lg transition-all">
              <CardContent className="p-0">
                <img src={meal.image || "/placeholder.svg"} alt={meal.type} className="w-full h-40 object-cover" />
                <div className="p-4 space-y-3">
                  <h3 className="font-semibold text-foreground">{meal.type}</h3>
                  <p className="text-sm text-muted-foreground">{meal.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-primary">{meal.calories} kcal</span>
                    <Button size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                      Voir la recette
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
