"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import {
  User,
  Target,
  Activity,
  Sparkles,
  Shield,
  CheckCircle,
  Mail,
  Lock,
  Eye,
  EyeOff,
  X,
  ArrowRight,
  ArrowLeft,
} from "lucide-react"
import { LogoIcon } from "@/components/logo-icon"

interface RegisterPageProps {
  onRegister: (userData: any) => void
  onBackToLanding: () => void
  onSwitchToLogin: () => void
}

export function RegisterPage({ onRegister, onBackToLanding, onSwitchToLogin }: RegisterPageProps) {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    age: "",
    weight: "",
    height: "",
    goal: "",
    activityLevel: "",
    agreeToTerms: false,
  })

  const [errors, setErrors] = useState<Record<string, string>>({})
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }))
    }
  }

  const validateStep = (step: number) => {
    const newErrors: Record<string, string> = {}

    if (step === 1) {
      if (!formData.name.trim()) newErrors.name = "Le nom est requis"
      if (!formData.email.trim()) newErrors.email = "L'email est requis"
      else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Email invalide"

      if (!formData.password) newErrors.password = "Le mot de passe est requis"
      else if (formData.password.length < 6) newErrors.password = "Le mot de passe doit contenir au moins 6 caractères"

      if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = "Les mots de passe ne correspondent pas"
      }
    }

    if (step === 2) {
      if (!formData.age) newErrors.age = "L'âge est requis"
      if (!formData.weight) newErrors.weight = "Le poids est requis"
      if (!formData.height) newErrors.height = "La taille est requise"
      if (!formData.goal) newErrors.goal = "L'objectif est requis"
      if (!formData.activityLevel) newErrors.activityLevel = "Le niveau d'activité est requis"
    }

    if (step === 3) {
      if (!formData.agreeToTerms) newErrors.agreeToTerms = "Vous devez accepter les conditions"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleNextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep((prev) => Math.min(prev + 1, 3))
    }
  }

  const handlePrevStep = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (validateStep(3)) {
      setIsLoading(true)
      await new Promise((resolve) => setTimeout(resolve, 1500))

      const userData = {
        name: formData.name,
        email: formData.email,
        age: Number.parseInt(formData.age),
        weight: Number.parseFloat(formData.weight),
        height: Number.parseInt(formData.height),
        goal: formData.goal,
        activityLevel: formData.activityLevel,
        isDemo: true,
      }
      onRegister(userData)
      setIsLoading(false)
    }
  }

  const fillDemoData = () => {
    setFormData({
      name: "Marie Dubois",
      email: "marie.dubois@equilibre-plus.com",
      password: "demo123",
      confirmPassword: "demo123",
      age: "28",
      weight: "65",
      height: "165",
      goal: "weight_loss",
      activityLevel: "moderate",
      agreeToTerms: true,
    })
    setCurrentStep(3)
  }

  const getStepProgress = () => {
    return (currentStep / 3) * 100
  }

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Branding & Illustration */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        {/* Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-secondary to-accent opacity-90" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/20 via-transparent to-secondary/20" />

        {/* Decorative Elements */}
        <div className="absolute top-20 left-20 w-32 h-32 bg-white/10 rounded-full blur-xl animate-pulse" />
        <div className="absolute bottom-32 right-16 w-24 h-24 bg-white/5 rounded-full blur-lg animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-10 w-16 h-16 bg-white/5 rounded-full blur-md animate-pulse delay-500" />

        <div className="relative z-10 flex flex-col justify-center items-center text-center px-12 text-white w-full h-full">
          {/* Logo & Mascot */}
          <div className="mb-8">
            <div className="relative mb-6">
              <div className="w-32 h-32 mx-auto bg-white/20 backdrop-blur-sm rounded-3xl flex items-center justify-center shadow-2xl">
                <LogoIcon className="w-20 h-20" />
              </div>
              
            </div>
            <h1 className="text-4xl font-bold mb-2">Equilibre+</h1>
            <p className="text-white/80 text-lg">Votre compagnon santé intelligent</p>
          </div>

          {/* Features */}
          <div className="space-y-4 mb-8">
            <p className="text-white/90 text-lg leading-relaxed max-w-md">
              Créez votre profil personnalisé et découvrez comment notre IA peut transformer votre approche du
              bien-être.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <div className="flex items-center gap-2 bg-white/10 px-3 py-1 rounded-full">
                <User className="w-4 h-4" />
                <span>Profil Personnalisé</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 px-3 py-1 rounded-full">
                <Target className="w-4 h-4" />
                <span>Objectifs Adaptés</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 px-3 py-1 rounded-full">
                <Activity className="w-4 h-4" />
                <span>Suivi Intelligent</span>
              </div>
            </div>
          </div>

          {/* CTA Button */}
          <Button
            onClick={fillDemoData}
            className="bg-white/20 hover:bg-white/30 text-white border border-white/30 hover:border-white/50 backdrop-blur-sm px-8 py-3 text-lg font-medium transition-all duration-300 hover:scale-105"
          >
            <Sparkles className="w-5 h-5 mr-2" />
            REMPLIR AUTOMATIQUEMENT
          </Button>
        </div>
      </div>

      {/* Right Side - Register Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-background relative">
        {/* Mobile Background for small screens */}
        <div className="lg:hidden absolute inset-0 bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5" />

        {/* Close Button */}
        <Button
          variant="ghost"
          onClick={onBackToLanding}
          className="absolute top-6 right-6 text-muted-foreground hover:text-foreground"
        >
          <X className="w-5 h-5" />
        </Button>

        <Card className="w-full max-w-md bg-card/80 backdrop-blur-sm border-border/50 shadow-xl relative z-10">
          <CardContent className="p-8">
            {/* Header */}
            <div className="text-center mb-8">
              <div className="lg:hidden flex items-center justify-center gap-3 mb-4">
                <LogoIcon className="w-8 h-8 animate-pulse" />
                <span className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  Equilibre+
                </span>
              </div>
              <h2 className="text-3xl font-bold mb-2">Inscription</h2>
              <p className="text-muted-foreground">Créez votre compte. C'est gratuit et ne prend qu'une minute.</p>
            </div>

            {/* Progress Bar */}
            <div className="mb-8">
              <div className="flex justify-between text-sm text-muted-foreground mb-2">
                <span>Étape {currentStep} sur 3</span>
                <span>{Math.round(getStepProgress())}%</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full transition-all duration-500 ease-out"
                  style={{ width: `${getStepProgress()}%` }}
                />
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Step 1: Personal Information */}
              {currentStep === 1 && (
                <div className="space-y-6 animate-in slide-in-from-right-5 duration-300">
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-sm font-medium text-muted-foreground">
                        Nom complet
                      </Label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                          id="name"
                          value={formData.name}
                          onChange={(e) => handleInputChange("name", e.target.value)}
                          placeholder="Votre nom complet"
                          className={`pl-10 h-12 bg-background/50 border-border/50 focus:border-primary transition-all duration-300 ${
                            errors.name ? "border-red-500 focus:border-red-500" : ""
                          }`}
                        />
                      </div>
                      {errors.name && <p className="text-sm text-red-500">{errors.name}</p>}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-sm font-medium text-muted-foreground">
                        Email
                      </Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => handleInputChange("email", e.target.value)}
                          placeholder="votre@email.com"
                          className={`pl-10 h-12 bg-background/50 border-border/50 focus:border-primary transition-all duration-300 ${
                            errors.email ? "border-red-500 focus:border-red-500" : ""
                          }`}
                        />
                        {formData.email && !errors.email && (
                          <CheckCircle className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-green-500" />
                        )}
                      </div>
                      {errors.email && <p className="text-sm text-red-500">{errors.email}</p>}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="password" className="text-sm font-medium text-muted-foreground">
                        Mot de passe
                      </Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                          id="password"
                          type={showPassword ? "text" : "password"}
                          value={formData.password}
                          onChange={(e) => handleInputChange("password", e.target.value)}
                          placeholder="Minimum 6 caractères"
                          className={`pl-10 pr-10 h-12 bg-background/50 border-border/50 focus:border-primary transition-all duration-300 ${
                            errors.password ? "border-red-500 focus:border-red-500" : ""
                          }`}
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
                          onClick={() => setShowPassword(!showPassword)}
                        >
                          {showPassword ? (
                            <EyeOff className="w-4 h-4 text-muted-foreground" />
                          ) : (
                            <Eye className="w-4 h-4 text-muted-foreground" />
                          )}
                        </Button>
                      </div>
                      {errors.password && <p className="text-sm text-red-500">{errors.password}</p>}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="confirmPassword" className="text-sm font-medium text-muted-foreground">
                        Confirmer le mot de passe
                      </Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                          id="confirmPassword"
                          type={showConfirmPassword ? "text" : "password"}
                          value={formData.confirmPassword}
                          onChange={(e) => handleInputChange("confirmPassword", e.target.value)}
                          placeholder="Répétez votre mot de passe"
                          className={`pl-10 pr-10 h-12 bg-background/50 border-border/50 focus:border-primary transition-all duration-300 ${
                            errors.confirmPassword ? "border-red-500 focus:border-red-500" : ""
                          }`}
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        >
                          {showConfirmPassword ? (
                            <EyeOff className="w-4 h-4 text-muted-foreground" />
                          ) : (
                            <Eye className="w-4 h-4 text-muted-foreground" />
                          )}
                        </Button>
                      </div>
                      {errors.confirmPassword && <p className="text-sm text-red-500">{errors.confirmPassword}</p>}
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Health Information */}
              {currentStep === 2 && (
                <div className="space-y-6 animate-in slide-in-from-right-5 duration-300">
                  <div className="text-center mb-6">
                    <div className="w-12 h-12 mx-auto bg-secondary/10 rounded-full flex items-center justify-center mb-3">
                      <Activity className="w-6 h-6 text-secondary" />
                    </div>
                    <h3 className="text-lg font-semibold">Informations de santé</h3>
                    <p className="text-sm text-muted-foreground">Personnalisons votre expérience</p>
                  </div>

                  <div className="space-y-4">
                    <div className="grid grid-cols-3 gap-3">
                      <div className="space-y-2">
                        <Label htmlFor="age" className="text-sm font-medium text-muted-foreground">
                          Âge
                        </Label>
                        <Input
                          id="age"
                          type="number"
                          value={formData.age}
                          onChange={(e) => handleInputChange("age", e.target.value)}
                          placeholder="25"
                          min="16"
                          max="100"
                          className={`h-12 bg-background/50 border-border/50 focus:border-secondary transition-all duration-300 ${
                            errors.age ? "border-red-500 focus:border-red-500" : ""
                          }`}
                        />
                        {errors.age && <p className="text-sm text-red-500">{errors.age}</p>}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="weight" className="text-sm font-medium text-muted-foreground">
                          Poids (kg)
                        </Label>
                        <Input
                          id="weight"
                          type="number"
                          value={formData.weight}
                          onChange={(e) => handleInputChange("weight", e.target.value)}
                          placeholder="70"
                          min="30"
                          max="300"
                          step="0.1"
                          className={`h-12 bg-background/50 border-border/50 focus:border-secondary transition-all duration-300 ${
                            errors.weight ? "border-red-500 focus:border-red-500" : ""
                          }`}
                        />
                        {errors.weight && <p className="text-sm text-red-500">{errors.weight}</p>}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="height" className="text-sm font-medium text-muted-foreground">
                          Taille (cm)
                        </Label>
                        <Input
                          id="height"
                          type="number"
                          value={formData.height}
                          onChange={(e) => handleInputChange("height", e.target.value)}
                          placeholder="170"
                          min="120"
                          max="250"
                          className={`h-12 bg-background/50 border-border/50 focus:border-secondary transition-all duration-300 ${
                            errors.height ? "border-red-500 focus:border-red-500" : ""
                          }`}
                        />
                        {errors.height && <p className="text-sm text-red-500">{errors.height}</p>}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-muted-foreground">Objectif principal</Label>
                      <Select value={formData.goal} onValueChange={(value) => handleInputChange("goal", value)}>
                        <SelectTrigger
                          className={`h-12 bg-background/50 border-border/50 focus:border-secondary transition-all duration-300 ${errors.goal ? "border-red-500" : ""}`}
                        >
                          <SelectValue placeholder="Choisissez votre objectif" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="weight_loss">Perte de poids</SelectItem>
                          <SelectItem value="weight_gain">Prise de poids</SelectItem>
                          <SelectItem value="muscle_gain">Prise de muscle</SelectItem>
                          <SelectItem value="maintenance">Maintien du poids</SelectItem>
                          <SelectItem value="health_improvement">Amélioration de la santé</SelectItem>
                        </SelectContent>
                      </Select>
                      {errors.goal && <p className="text-sm text-red-500">{errors.goal}</p>}
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-muted-foreground">Niveau d'activité</Label>
                      <Select
                        value={formData.activityLevel}
                        onValueChange={(value) => handleInputChange("activityLevel", value)}
                      >
                        <SelectTrigger
                          className={`h-12 bg-background/50 border-border/50 focus:border-secondary transition-all duration-300 ${errors.activityLevel ? "border-red-500" : ""}`}
                        >
                          <SelectValue placeholder="Votre niveau d'activité" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="sedentary">Sédentaire</SelectItem>
                          <SelectItem value="light">Léger</SelectItem>
                          <SelectItem value="moderate">Modéré</SelectItem>
                          <SelectItem value="active">Actif</SelectItem>
                          <SelectItem value="very_active">Très actif</SelectItem>
                        </SelectContent>
                      </Select>
                      {errors.activityLevel && <p className="text-sm text-red-500">{errors.activityLevel}</p>}
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Terms and Confirmation */}
              {currentStep === 3 && (
                <div className="space-y-6 animate-in slide-in-from-right-5 duration-300">
                  <div className="text-center mb-6">
                    <div className="w-12 h-12 mx-auto bg-accent/10 rounded-full flex items-center justify-center mb-3">
                      <Shield className="w-6 h-6 text-accent" />
                    </div>
                    <h3 className="text-lg font-semibold">Finalisation</h3>
                    <p className="text-sm text-muted-foreground">Dernière étape avant de commencer</p>
                  </div>

                  <div className="bg-gradient-to-r from-primary/5 to-secondary/5 border border-primary/20 rounded-xl p-4">
                    <h4 className="font-semibold text-primary mb-3 flex items-center gap-2">
                      <CheckCircle className="w-5 h-5" />
                      Récapitulatif de votre profil
                    </h4>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Nom :</span>
                        <span className="font-medium">{formData.name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Email:    </span>
                        <span className="font-medium">{formData.email}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Âge :</span>
                        <span className="font-medium">{formData.age} ans</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Poids :</span>
                        <span className="font-medium">{formData.weight} kg</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <Checkbox
                        id="terms"
                        checked={formData.agreeToTerms}
                        onCheckedChange={(checked) => handleInputChange("agreeToTerms", checked as boolean)}
                        className="border-border/50 data-[state=checked]:bg-primary data-[state=checked]:border-primary mt-1"
                      />
                      <Label htmlFor="terms" className="text-sm leading-relaxed">
                        J'accepte les{" "}
                        <a href="#" className="text-primary hover:underline font-medium">
                          conditions d'utilisation
                        </a>{" "}
                        et la{" "}
                        <a href="#" className="text-primary hover:underline font-medium">
                          politique de confidentialité
                        </a>
                      </Label>
                    </div>
                    {errors.agreeToTerms && <p className="text-sm text-red-500">{errors.agreeToTerms}</p>}
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex justify-between pt-6">
                {currentStep > 1 ? (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handlePrevStep}
                    className="bg-background/50 border-border/50 hover:bg-background/70 transition-all duration-300"
                  >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Précédent
                  </Button>
                ) : (
                  <div />
                )}

                {currentStep < 3 ? (
                  <Button
                    type="button"
                    onClick={handleNextStep}
                    className="bg-gradient-to-r from-secondary to-accent hover:from-secondary/90 hover:to-accent/90 text-secondary-foreground transition-all duration-300 hover:scale-105"
                  >
                    Suivant
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                ) : (
                  <Button
                    type="submit"
                    disabled={isLoading}
                    className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-primary-foreground font-medium transition-all duration-300 hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                  >
                    {isLoading ? (
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Création...
                      </div>
                    ) : (
                      "CRÉER MON COMPTE"
                    )}
                  </Button>
                )}
              </div>
            </form>

            {/* Login Link */}
            <div className="text-center mt-6">
              <p className="text-muted-foreground text-sm">
                Vous avez déjà un compte ?{" "}
                <Button
                  variant="link"
                  onClick={onSwitchToLogin}
                  className="text-primary hover:text-primary/80 p-0 font-medium"
                >
                  Se connecter
                </Button>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
