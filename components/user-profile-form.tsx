"use client"

import type React from "react"

import { useState } from "react"
import { useProfile } from "@/hooks/use-profile-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Save, Edit2, Zap, Weight, Ruler } from "lucide-react"

interface UserProfile {
  name: string
  email: string
  age: number
  height: number
  weight: number
  gender: string
  activityLevel: string
  healthGoal: string
  dailyCalories?: number
  dietaryPreferences?: string[]
}

interface UserProfileFormProps {
  userProfile: UserProfile | null
  setUserProfile: (profile: UserProfile) => void
}

export function UserProfileForm({ userProfile, setUserProfile }: UserProfileFormProps) {
  const { updateProfile } = useProfile()
  const [formData, setFormData] = useState<Partial<UserProfile>>(
    userProfile || {
      name: "",
      email: "",
      age: 0,
      height: 0,
      weight: 0,
      gender: "",
      activityLevel: "",
      healthGoal: "",
      dietaryPreferences: [],
    },
  )

  const calculateDailyCalories = (data: Partial<UserProfile>) => {
    if (!data.age || !data.height || !data.weight || !data.gender || !data.activityLevel) {
      return 0
    }

    // Calcul BMR (Basal Metabolic Rate) avec la formule de Mifflin-St Jeor
    let bmr = 0
    if (data.gender === "male") {
      bmr = 10 * data.weight + 6.25 * data.height - 5 * data.age + 5
    } else {
      bmr = 10 * data.weight + 6.25 * data.height - 5 * data.age - 161
    }

    // Facteur d'activité
    const activityFactors = {
      sedentary: 1.2,
      light: 1.375,
      moderate: 1.55,
      active: 1.725,
      very_active: 1.9,
    }

    return Math.round(bmr * activityFactors[data.activityLevel as keyof typeof activityFactors])
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const dailyCalories = calculateDailyCalories(formData)
    const profile = { ...formData, dailyCalories } as UserProfile

    setUserProfile(profile)
    updateProfile(profile)
  }

  const handleInputChange = (field: string, value: string | number) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <div className="w-full space-y-6">
      <Card className="chart-container">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-2xl font-bold text-foreground">Profil Personnel</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-6">
            <div className="relative">
              <Avatar className="w-24 h-24 ring-4 ring-primary/40 ring-offset-2 ring-offset-background">
                <AvatarImage src="/images/design-mode/WhatsApp%20Image%202025-10-24%20at%2017.44.25_3d1b5984.jpg" />
                <AvatarFallback className="text-2xl font-bold bg-gradient-to-br from-primary/40 to-accent/40 text-primary">
                  {formData.name?.charAt(0)?.toUpperCase() || "U"}
                </AvatarFallback>
              </Avatar>
              <Button
                size="sm"
                variant="outline"
                className="absolute bottom-0 right-0 rounded-full w-10 h-10 p-0 bg-primary/20 border-primary/40 hover:bg-primary/30 transition-all"
              >
                <Edit2 className="w-4 h-4 text-primary" />
              </Button>
            </div>

            <div className="flex-1">
              <p className="text-sm text-muted-foreground mb-1">Nom complet</p>
              <h3 className="text-2xl font-bold text-foreground">{formData.name || "Utilisateur Démo"}</h3>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="chart-container">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-foreground">Informations Personnelles</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Age and Gender Row */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="age" className="text-sm font-semibold text-foreground">
                  Âge
                </Label>
                <Input
                  id="age"
                  type="number"
                  value={formData.age || ""}
                  onChange={(e) => handleInputChange("age", Number.parseInt(e.target.value))}
                  placeholder="30"
                  className="bg-primary/10 border-primary/30 rounded-2xl text-foreground placeholder:text-muted-foreground focus:border-primary/50 focus:bg-primary/15 transition-all"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="gender" className="text-sm font-semibold text-foreground">
                  Sexe
                </Label>
                <Select value={formData.gender} onValueChange={(value) => handleInputChange("gender", value)}>
                  <SelectTrigger className="bg-primary/10 border-primary/30 rounded-2xl text-foreground focus:border-primary/50 focus:bg-primary/15 transition-all">
                    <SelectValue placeholder="Sélectionner" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="male">Homme</SelectItem>
                    <SelectItem value="female">Femme</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Height and Weight Row */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="height" className="text-sm font-semibold text-foreground">
                  Taille (cm)
                </Label>
                <Input
                  id="height"
                  type="number"
                  value={formData.height || ""}
                  onChange={(e) => handleInputChange("height", Number.parseInt(e.target.value))}
                  placeholder="175"
                  className="bg-primary/10 border-primary/30 rounded-2xl text-foreground placeholder:text-muted-foreground focus:border-primary/50 focus:bg-primary/15 transition-all"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="weight" className="text-sm font-semibold text-foreground">
                  Poids (kg)
                </Label>
                <Input
                  id="weight"
                  type="number"
                  value={formData.weight || ""}
                  onChange={(e) => handleInputChange("weight", Number.parseInt(e.target.value))}
                  placeholder="70"
                  className="bg-primary/10 border-primary/30 rounded-2xl text-foreground placeholder:text-muted-foreground focus:border-primary/50 focus:bg-primary/15 transition-all"
                  required
                />
              </div>
            </div>

            {/* Activity Level and Health Goal Row */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="activityLevel" className="text-sm font-semibold text-foreground">
                  Niveau d'activité
                </Label>
                <Select
                  value={formData.activityLevel}
                  onValueChange={(value) => handleInputChange("activityLevel", value)}
                >
                  <SelectTrigger className="bg-primary/10 border-primary/30 rounded-2xl text-foreground focus:border-primary/50 focus:bg-primary/15 transition-all">
                    <SelectValue placeholder="Sélectionner" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sedentary">Sédentaire</SelectItem>
                    <SelectItem value="light">Léger</SelectItem>
                    <SelectItem value="moderate">Modéré</SelectItem>
                    <SelectItem value="active">Actif</SelectItem>
                    <SelectItem value="very_active">Très actif</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="healthGoal" className="text-sm font-semibold text-foreground">
                  Objectif santé
                </Label>
                <Select value={formData.healthGoal} onValueChange={(value) => handleInputChange("healthGoal", value)}>
                  <SelectTrigger className="bg-primary/10 border-primary/30 rounded-2xl text-foreground focus:border-primary/50 focus:bg-primary/15 transition-all">
                    <SelectValue placeholder="Sélectionner" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="lose_weight">Perdre du poids</SelectItem>
                    <SelectItem value="maintain_weight">Maintenir</SelectItem>
                    <SelectItem value="gain_weight">Prendre du poids</SelectItem>
                    <SelectItem value="build_muscle">Développer muscle</SelectItem>
                    <SelectItem value="improve_fitness">Améliorer fitness</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              className="w-full glass-button rounded-2xl py-6 text-base font-semibold transition-all hover:scale-105"
            >
              <Save className="w-4 h-4 mr-2" />
              Enregistrer les modifications
            </Button>
          </form>
        </CardContent>
      </Card>

      {userProfile && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="chart-container">
            <CardHeader className="flex flex-row items-center justify-between space-y-0">
              <CardTitle className="text-sm font-medium text-muted-foreground">Taille</CardTitle>
              <Ruler className="w-4 h-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-primary">{userProfile.height}</div>
              <p className="text-xs text-muted-foreground mt-1">cm</p>
            </CardContent>
          </Card>

          <Card className="chart-container">
            <CardHeader className="flex flex-row items-center justify-between space-y-0">
              <CardTitle className="text-sm font-medium text-muted-foreground">Poids</CardTitle>
              <Weight className="w-4 h-4 text-accent" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-accent">{userProfile.weight}</div>
              <p className="text-xs text-muted-foreground mt-1">kg</p>
            </CardContent>
          </Card>

          <Card className="chart-container">
            <CardHeader className="flex flex-row items-center justify-between space-y-0">
              <CardTitle className="text-sm font-medium text-muted-foreground">Calories/Jour</CardTitle>
              <Zap className="w-4 h-4 text-chart-4" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-chart-4">{userProfile.dailyCalories}</div>
              <p className="text-xs text-muted-foreground mt-1">recommandées</p>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
