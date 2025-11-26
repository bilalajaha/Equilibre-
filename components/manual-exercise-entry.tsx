"use client"

import type React from "react"

import { useState } from "react"
import { useHealthData } from "@/hooks/use-health-data"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Plus, Trash2, Clock, Zap } from "lucide-react"

interface ManualExerciseFormData {
  name: string
  duration: number
  intensity: "facile" | "moyen" | "difficile"
  category: string
}

export function ManualExerciseEntry() {
  const { addExerciseEntry, getExerciseForDate } = useHealthData()
  const [formData, setFormData] = useState<ManualExerciseFormData>({
    name: "",
    duration: 30,
    intensity: "moyen",
    category: "Autre",
  })
  const [todayExercises, setTodayExercises] = useState<any[]>([])

  // Load today's exercises on mount
  const today = new Date().toISOString().split("T")[0]

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: name === "duration" ? Number.parseInt(value) || 0 : value,
    }))
  }

  const handleAddExercise = () => {
    if (!formData.name.trim()) {
      alert("Veuillez entrer un nom d'exercice")
      return
    }

    if (formData.duration <= 0) {
      alert("La durée doit être supérieure à 0")
      return
    }

    addExerciseEntry({
      date: today,
      name: formData.name,
      duration: formData.duration,
      category: formData.category,
      difficulty: formData.intensity,
      targetMuscles: [],
      completed: true,
      caloriesBurned: Math.floor(formData.duration * 5 + Math.random() * 50),
    })

    // Update local state to show in the list
    const newExercise = {
      id: Date.now().toString(),
      name: formData.name,
      duration: formData.duration,
      category: formData.category,
      intensity: formData.intensity,
      caloriesBurned: Math.floor(formData.duration * 5 + Math.random() * 50),
    }

    setTodayExercises((prev) => [...prev, newExercise])

    // Reset form
    setFormData({
      name: "",
      duration: 30,
      intensity: "moyen",
      category: "Autre",
    })
  }

  const handleRemoveExercise = (id: string) => {
    setTodayExercises((prev) => prev.filter((ex) => ex.id !== id))
  }

  const getIntensityColor = (intensity: string) => {
    switch (intensity) {
      case "facile":
        return "bg-green-100 text-green-800 border-green-200"
      case "moyen":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "difficile":
        return "bg-red-100 text-red-800 border-red-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const totalDuration = todayExercises.reduce((sum, ex) => sum + ex.duration, 0)
  const totalCalories = todayExercises.reduce((sum, ex) => sum + ex.caloriesBurned, 0)

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Plus className="w-5 h-5" />
          Ajouter un exercice manuel
        </CardTitle>
        <CardDescription>Enregistrez les exercices que vous avez complétés aujourd'hui</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Formulaire d'ajout */}
        <div className="space-y-4 p-4 bg-muted/50 rounded-lg border border-border">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Type d'exercice</label>
              <Input
                type="text"
                name="name"
                placeholder="Ex: Course, Natation, Yoga..."
                value={formData.name}
                onChange={handleInputChange}
                className="bg-background"
              />
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Catégorie</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                className="w-full px-3 py-2 bg-background border border-input rounded-md text-sm"
              >
                <option>Cardio</option>
                <option>Force</option>
                <option>Flexibilité</option>
                <option>Core</option>
                <option>Autre</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Durée (minutes)</label>
              <Input
                type="number"
                name="duration"
                min="1"
                value={formData.duration}
                onChange={handleInputChange}
                className="bg-background"
              />
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Intensité</label>
              <select
                name="intensity"
                value={formData.intensity}
                onChange={handleInputChange}
                className="w-full px-3 py-2 bg-background border border-input rounded-md text-sm"
              >
                <option value="facile">Facile</option>
                <option value="moyen">Moyen</option>
                <option value="difficile">Difficile</option>
              </select>
            </div>
          </div>

          <Button onClick={handleAddExercise} className="w-full">
            <Plus className="w-4 h-4 mr-2" />
            Ajouter l'exercice
          </Button>
        </div>

        {/* Résumé du jour */}
        {todayExercises.length > 0 && (
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-primary/10 rounded-lg border border-primary/20">
              <div className="flex items-center gap-2 mb-1">
                <Clock className="w-4 h-4 text-primary" />
                <p className="text-sm text-muted-foreground">Durée totale</p>
              </div>
              <p className="text-2xl font-bold text-primary">{totalDuration} min</p>
            </div>
            <div className="p-4 bg-accent/10 rounded-lg border border-accent/20">
              <div className="flex items-center gap-2 mb-1">
                <Zap className="w-4 h-4 text-accent" />
                <p className="text-sm text-muted-foreground">Calories brûlées</p>
              </div>
              <p className="text-2xl font-bold text-accent">{totalCalories}</p>
            </div>
          </div>
        )}

        {/* Liste des exercices du jour */}
        {todayExercises.length > 0 && (
          <div className="space-y-3">
            <h3 className="font-semibold">Exercices d'aujourd'hui</h3>
            <div className="space-y-2">
              {todayExercises.map((exercise) => (
                <div
                  key={exercise.id}
                  className="flex items-center justify-between p-3 bg-muted/50 rounded-lg border border-border hover:bg-muted transition-colors"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="font-medium">{exercise.name}</p>
                      <Badge className={getIntensityColor(exercise.intensity)}>{exercise.intensity}</Badge>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {exercise.duration} min
                      </div>
                      <div className="flex items-center gap-1">
                        <Zap className="w-3 h-3" />
                        {exercise.caloriesBurned} cal
                      </div>
                      <span className="text-xs">{exercise.category}</span>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleRemoveExercise(exercise.id)}
                    className="text-destructive hover:text-destructive hover:bg-destructive/10"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          </div>
        )}

        {todayExercises.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            <p>Aucun exercice ajouté aujourd'hui</p>
            <p className="text-sm">Commencez par ajouter votre premier exercice ci-dessus</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
