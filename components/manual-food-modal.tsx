"use client"

import { useState } from "react"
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
import { Plus } from "lucide-react"

interface ManualFoodModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onAddFood: (food: any) => void
}

export function ManualFoodModal({ open, onOpenChange, onAddFood }: ManualFoodModalProps) {
  const [foodForm, setFoodForm] = useState({
    name: "",
    calories: "",
    protein: "",
    carbs: "",
    fat: "",
    fiber: "",
    sugar: "",
    quantity: "",
  })

  const addToLog = () => {
    if (!foodForm.name.trim() || !foodForm.calories || !foodForm.protein || !foodForm.quantity) {
      alert("Veuillez remplir tous les champs obligatoires (nom, calories, protéines, quantité)")
      return
    }

    const foodEntry = {
      name: foodForm.name,
      calories: Number.parseFloat(foodForm.calories),
      protein: Number.parseFloat(foodForm.protein),
      carbs: foodForm.carbs ? Number.parseFloat(foodForm.carbs) : undefined,
      fat: foodForm.fat ? Number.parseFloat(foodForm.fat) : undefined,
      fiber: foodForm.fiber ? Number.parseFloat(foodForm.fiber) : undefined,
      sugar: foodForm.sugar ? Number.parseFloat(foodForm.sugar) : undefined,
      quantity: foodForm.quantity,
    }

    onAddFood(foodEntry)
    handleClose()
  }

  const handleClose = () => {
    setFoodForm({
      name: "",
      calories: "",
      protein: "",
      carbs: "",
      fat: "",
      fiber: "",
      sugar: "",
      quantity: "",
    })
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Saisie manuelle</DialogTitle>
          <DialogDescription>Entrez les informations nutritionnelles de votre aliment</DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2 col-span-2">
              <Label htmlFor="name">
                Nom de l'aliment <span className="text-red-500">*</span>
              </Label>
              <Input
                id="name"
                placeholder="Ex: Poulet grillé"
                value={foodForm.name}
                onChange={(e) => setFoodForm({ ...foodForm, name: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="quantity">
                Quantité <span className="text-red-500">*</span>
              </Label>
              <Input
                id="quantity"
                placeholder="Ex: 150g, 1 portion"
                value={foodForm.quantity}
                onChange={(e) => setFoodForm({ ...foodForm, quantity: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="calories">
                Calories <span className="text-red-500">*</span>
              </Label>
              <Input
                id="calories"
                type="number"
                placeholder="Ex: 250"
                value={foodForm.calories}
                onChange={(e) => setFoodForm({ ...foodForm, calories: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="protein">
                Protéines (g) <span className="text-red-500">*</span>
              </Label>
              <Input
                id="protein"
                type="number"
                placeholder="Ex: 30"
                value={foodForm.protein}
                onChange={(e) => setFoodForm({ ...foodForm, protein: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="carbs">Glucides (g)</Label>
              <Input
                id="carbs"
                type="number"
                placeholder="Ex: 20"
                value={foodForm.carbs}
                onChange={(e) => setFoodForm({ ...foodForm, carbs: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="fat">Lipides (g)</Label>
              <Input
                id="fat"
                type="number"
                placeholder="Ex: 10"
                value={foodForm.fat}
                onChange={(e) => setFoodForm({ ...foodForm, fat: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="fiber">Fibres (g)</Label>
              <Input
                id="fiber"
                type="number"
                placeholder="Ex: 5"
                value={foodForm.fiber}
                onChange={(e) => setFoodForm({ ...foodForm, fiber: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="sugar">Sucres (g)</Label>
              <Input
                id="sugar"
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
          <Button variant="outline" onClick={handleClose}>
            Annuler
          </Button>
          <Button onClick={addToLog}>
            <Plus className="w-4 h-4 mr-2" />
            Ajouter au journal
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
