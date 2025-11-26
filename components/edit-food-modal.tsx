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
import { Save } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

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

interface EditFoodModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  food: FoodEntry
  onUpdateFood: (food: FoodEntry) => void
}

export function EditFoodModal({ open, onOpenChange, food, onUpdateFood }: EditFoodModalProps) {
  const [foodForm, setFoodForm] = useState({
    name: food.name,
    calories: food.calories.toString(),
    protein: food.protein.toString(),
    carbs: food.carbs?.toString() || "",
    fat: food.fat?.toString() || "",
    fiber: food.fiber?.toString() || "",
    sugar: food.sugar?.toString() || "",
    quantity: food.quantity,
    meal: food.meal,
  })

  useEffect(() => {
    setFoodForm({
      name: food.name,
      calories: food.calories.toString(),
      protein: food.protein.toString(),
      carbs: food.carbs?.toString() || "",
      fat: food.fat?.toString() || "",
      fiber: food.fiber?.toString() || "",
      sugar: food.sugar?.toString() || "",
      quantity: food.quantity,
      meal: food.meal,
    })
  }, [food])

  const saveChanges = () => {
    if (!foodForm.name.trim() || !foodForm.calories || !foodForm.protein || !foodForm.quantity) {
      alert("Veuillez remplir tous les champs obligatoires (nom, calories, protéines, quantité)")
      return
    }

    const updatedFood: FoodEntry = {
      ...food,
      name: foodForm.name,
      calories: Number.parseFloat(foodForm.calories),
      protein: Number.parseFloat(foodForm.protein),
      carbs: foodForm.carbs ? Number.parseFloat(foodForm.carbs) : undefined,
      fat: foodForm.fat ? Number.parseFloat(foodForm.fat) : undefined,
      fiber: foodForm.fiber ? Number.parseFloat(foodForm.fiber) : undefined,
      sugar: foodForm.sugar ? Number.parseFloat(foodForm.sugar) : undefined,
      quantity: foodForm.quantity,
      meal: foodForm.meal as "breakfast" | "lunch" | "dinner" | "snacks",
    }

    onUpdateFood(updatedFood)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Modifier l'aliment</DialogTitle>
          <DialogDescription>Modifiez les informations nutritionnelles de votre aliment</DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2 col-span-2">
              <Label htmlFor="edit-name">
                Nom de l'aliment <span className="text-red-500">*</span>
              </Label>
              <Input
                id="edit-name"
                placeholder="Ex: Poulet grillé"
                value={foodForm.name}
                onChange={(e) => setFoodForm({ ...foodForm, name: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-meal">Repas</Label>
              <Select value={foodForm.meal} onValueChange={(value) => setFoodForm({ ...foodForm, meal: value as any })}>
                <SelectTrigger id="edit-meal">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="breakfast">Petit-déjeuner</SelectItem>
                  <SelectItem value="lunch">Déjeuner</SelectItem>
                  <SelectItem value="dinner">Dîner</SelectItem>
                  <SelectItem value="snacks">Collations</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-quantity">
                Quantité <span className="text-red-500">*</span>
              </Label>
              <Input
                id="edit-quantity"
                placeholder="Ex: 150g, 1 portion"
                value={foodForm.quantity}
                onChange={(e) => setFoodForm({ ...foodForm, quantity: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-calories">
                Calories <span className="text-red-500">*</span>
              </Label>
              <Input
                id="edit-calories"
                type="number"
                placeholder="Ex: 250"
                value={foodForm.calories}
                onChange={(e) => setFoodForm({ ...foodForm, calories: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-protein">
                Protéines (g) <span className="text-red-500">*</span>
              </Label>
              <Input
                id="edit-protein"
                type="number"
                placeholder="Ex: 30"
                value={foodForm.protein}
                onChange={(e) => setFoodForm({ ...foodForm, protein: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-carbs">Glucides (g)</Label>
              <Input
                id="edit-carbs"
                type="number"
                placeholder="Ex: 20"
                value={foodForm.carbs}
                onChange={(e) => setFoodForm({ ...foodForm, carbs: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-fat">Lipides (g)</Label>
              <Input
                id="edit-fat"
                type="number"
                placeholder="Ex: 10"
                value={foodForm.fat}
                onChange={(e) => setFoodForm({ ...foodForm, fat: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-fiber">Fibres (g)</Label>
              <Input
                id="edit-fiber"
                type="number"
                placeholder="Ex: 5"
                value={foodForm.fiber}
                onChange={(e) => setFoodForm({ ...foodForm, fiber: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-sugar">Sucres (g)</Label>
              <Input
                id="edit-sugar"
                type="number"
                placeholder="Ex: 3"
                value={foodForm.sugar}
                onChange={(e) => setFoodForm({ ...foodForm, sugar: e.target.value })}
              />
            </div>
          </div>

          <p className="text-xs text-muted-foreground">
            <span className="text-red-500">*</span> Champs obligatoires
          </p>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Annuler
          </Button>
          <Button onClick={saveChanges}>
            <Save className="w-4 h-4 mr-2" />
            Enregistrer
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
