"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import { Search, Star, Plus, Trash2 } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface QuickAddFoodModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onAddFood: (food: any) => void
}

const COMMON_FOODS = [
  { name: "Poulet grillé", calories: 165, protein: 31, carbs: 0, fat: 3.6, fiber: 0, sugar: 0, quantity: "100g" },
  {
    name: "Riz blanc cuit",
    calories: 130,
    protein: 2.7,
    carbs: 28,
    fat: 0.3,
    fiber: 0.4,
    sugar: 0.1,
    quantity: "100g",
  },
  { name: "Brocoli cuit", calories: 35, protein: 2.4, carbs: 7, fat: 0.4, fiber: 3.3, sugar: 1.4, quantity: "100g" },
  { name: "Saumon grillé", calories: 206, protein: 22, carbs: 0, fat: 13, fiber: 0, sugar: 0, quantity: "100g" },
  { name: "Œuf entier", calories: 155, protein: 13, carbs: 1.1, fat: 11, fiber: 0, sugar: 1.1, quantity: "100g" },
  { name: "Banane", calories: 89, protein: 1.1, carbs: 23, fat: 0.3, fiber: 2.6, sugar: 12, quantity: "100g" },
  { name: "Pomme", calories: 52, protein: 0.3, carbs: 14, fat: 0.2, fiber: 2.4, sugar: 10, quantity: "100g" },
  { name: "Pain complet", calories: 247, protein: 13, carbs: 41, fat: 3.4, fiber: 7, sugar: 6, quantity: "100g" },
  { name: "Yaourt nature", calories: 59, protein: 10, carbs: 3.6, fat: 0.4, fiber: 0, sugar: 3.2, quantity: "100g" },
  { name: "Amandes", calories: 579, protein: 21, carbs: 22, fat: 50, fiber: 12, sugar: 4.4, quantity: "100g" },
  { name: "Pâtes cuites", calories: 131, protein: 5, carbs: 25, fat: 1.1, fiber: 1.8, sugar: 0.6, quantity: "100g" },
  { name: "Thon en conserve", calories: 116, protein: 26, carbs: 0, fat: 0.8, fiber: 0, sugar: 0, quantity: "100g" },
  { name: "Avocat", calories: 160, protein: 2, carbs: 9, fat: 15, fiber: 7, sugar: 0.7, quantity: "100g" },
  { name: "Patate douce", calories: 86, protein: 1.6, carbs: 20, fat: 0.1, fiber: 3, sugar: 4.2, quantity: "100g" },
  { name: "Fromage blanc 0%", calories: 44, protein: 8, carbs: 4, fat: 0.2, fiber: 0, sugar: 4, quantity: "100g" },
]

export function QuickAddFoodModal({ open, onOpenChange, onAddFood }: QuickAddFoodModalProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [savedMeals, setSavedMeals] = useState<any[]>([])
  const [selectedFood, setSelectedFood] = useState<any>(null)
  const [quantity, setQuantity] = useState("100")

  useEffect(() => {
    const saved = localStorage.getItem("saved-meals")
    if (saved) {
      setSavedMeals(JSON.parse(saved))
    }
  }, [open])

  const filteredFoods = COMMON_FOODS.filter((food) => food.name.toLowerCase().includes(searchQuery.toLowerCase()))

  const addToLog = (food: any) => {
    const quantityNum = Number.parseFloat(quantity) || 100
    const multiplier = quantityNum / 100

    const foodEntry = {
      name: food.name,
      calories: Math.round(food.calories * multiplier),
      protein: Math.round(food.protein * multiplier * 10) / 10,
      carbs: Math.round(food.carbs * multiplier * 10) / 10,
      fat: Math.round(food.fat * multiplier * 10) / 10,
      fiber: Math.round(food.fiber * multiplier * 10) / 10,
      sugar: Math.round(food.sugar * multiplier * 10) / 10,
      quantity: `${quantity}g`,
    }

    onAddFood(foodEntry)
    handleClose()
  }

  const saveAsFavorite = (food: any) => {
    const newSavedMeals = [...savedMeals, { ...food, id: Date.now().toString() }]
    setSavedMeals(newSavedMeals)
    localStorage.setItem("saved-meals", JSON.stringify(newSavedMeals))
  }

  const removeSavedMeal = (id: string) => {
    const newSavedMeals = savedMeals.filter((meal) => meal.id !== id)
    setSavedMeals(newSavedMeals)
    localStorage.setItem("saved-meals", JSON.stringify(newSavedMeals))
  }

  const handleClose = () => {
    setSearchQuery("")
    setSelectedFood(null)
    setQuantity("100")
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle>Ajout rapide</DialogTitle>
          <DialogDescription>Sélectionnez un aliment courant ou un repas enregistré</DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="common" className="flex-1 overflow-hidden flex flex-col">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="common">Aliments courants</TabsTrigger>
            <TabsTrigger value="saved">
              Repas enregistrés
              {savedMeals.length > 0 && (
                <Badge variant="secondary" className="ml-2">
                  {savedMeals.length}
                </Badge>
              )}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="common" className="flex-1 overflow-hidden flex flex-col space-y-4">
            <div className="space-y-2">
              <Label htmlFor="search">Rechercher un aliment</Label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="search"
                  placeholder="Ex: poulet, riz, banane..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto space-y-2 pr-2">
              {filteredFoods.map((food, index) => (
                <div
                  key={index}
                  className="p-3 border rounded-lg hover:bg-muted/50 cursor-pointer transition-colors"
                  onClick={() => setSelectedFood(food)}
                >
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium">{food.name}</h4>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation()
                        saveAsFavorite(food)
                      }}
                    >
                      <Star className="w-4 h-4" />
                    </Button>
                  </div>
                  <div className="grid grid-cols-4 gap-2 text-xs text-muted-foreground">
                    <div>
                      <span className="font-semibold text-foreground">{food.calories}</span> cal
                    </div>
                    <div>
                      <span className="font-semibold text-foreground">{food.protein}g</span> prot
                    </div>
                    <div>
                      <span className="font-semibold text-foreground">{food.carbs}g</span> gluc
                    </div>
                    <div>
                      <span className="font-semibold text-foreground">{food.fat}g</span> lip
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="saved" className="flex-1 overflow-y-auto space-y-2 pr-2">
            {savedMeals.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <Star className="w-12 h-12 mx-auto mb-3 opacity-20" />
                <p>Aucun repas enregistré</p>
                <p className="text-sm mt-1">Enregistrez vos repas favoris pour un ajout rapide</p>
              </div>
            ) : (
              savedMeals.map((meal) => (
                <div
                  key={meal.id}
                  className="p-3 border rounded-lg hover:bg-muted/50 cursor-pointer transition-colors group"
                  onClick={() => setSelectedFood(meal)}
                >
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium">{meal.name}</h4>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="opacity-0 group-hover:opacity-100 transition-opacity text-red-500 hover:text-red-600"
                      onClick={(e) => {
                        e.stopPropagation()
                        removeSavedMeal(meal.id)
                      }}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                  <div className="grid grid-cols-4 gap-2 text-xs text-muted-foreground">
                    <div>
                      <span className="font-semibold text-foreground">{meal.calories}</span> cal
                    </div>
                    <div>
                      <span className="font-semibold text-foreground">{meal.protein}g</span> prot
                    </div>
                    <div>
                      <span className="font-semibold text-foreground">{meal.carbs}g</span> gluc
                    </div>
                    <div>
                      <span className="font-semibold text-foreground">{meal.fat}g</span> lip
                    </div>
                  </div>
                </div>
              ))
            )}
          </TabsContent>
        </Tabs>

        {selectedFood && (
          <div className="space-y-3 p-4 bg-primary/5 border border-primary/20 rounded-lg">
            <h4 className="font-semibold">Aliment sélectionné: {selectedFood.name}</h4>
            <div className="space-y-2">
              <Label htmlFor="quantity">Quantité (grammes)</Label>
              <Input
                id="quantity"
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                placeholder="100"
              />
            </div>
            <div className="grid grid-cols-3 gap-2 text-sm">
              <div className="text-center p-2 bg-background rounded border">
                <p className="font-bold text-primary">
                  {Math.round(selectedFood.calories * (Number.parseFloat(quantity) / 100))}
                </p>
                <p className="text-xs text-muted-foreground">cal</p>
              </div>
              <div className="text-center p-2 bg-background rounded border">
                <p className="font-bold">
                  {Math.round(selectedFood.protein * (Number.parseFloat(quantity) / 100) * 10) / 10}g
                </p>
                <p className="text-xs text-muted-foreground">prot</p>
              </div>
              <div className="text-center p-2 bg-background rounded border">
                <p className="font-bold">
                  {Math.round(selectedFood.carbs * (Number.parseFloat(quantity) / 100) * 10) / 10}g
                </p>
                <p className="text-xs text-muted-foreground">gluc</p>
              </div>
            </div>
          </div>
        )}

        <DialogFooter>
          <Button variant="outline" onClick={handleClose}>
            Annuler
          </Button>
          {selectedFood && (
            <Button onClick={() => addToLog(selectedFood)}>
              <Plus className="w-4 h-4 mr-2" />
              Ajouter au journal
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
