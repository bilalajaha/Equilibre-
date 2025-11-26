"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Bot, Bell, Utensils, TrendingUp, Check, Sparkles, Target } from "lucide-react"
import { PaymentModal } from "./payment-modal"

export function PremiumSubscription() {
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState<"monthly" | "yearly">("monthly")

  const handleGetStarted = (plan: "monthly" | "yearly") => {
    setSelectedPlan(plan)
    setIsPaymentModalOpen(true)
  }

  const features = [
    {
      icon: Bot,
      title: "Coach IA personnel",
      description: "Support quotidien qui suit votre progression et ajuste automatiquement vos plans",
    },
    {
      icon: Bell,
      title: "Notifications intelligentes",
      description: "Rappels opportuns pour les entraînements, l'hydratation et le suivi des habitudes",
    },
    {
      icon: Utensils,
      title: "Plans de repas",
      description: "Repas quotidiens personnalisés adaptés à vos objectifs et préférences",
    },
    {
      icon: TrendingUp,
      title: "Suivi de la progression",
      description: "Graphiques visuels et aperçus de votre progression quotidienne, hebdomadaire et mensuelle",
    },
    {
      icon: Target,
      title: "Guidance d'objectifs",
      description: "Support étape par étape avec ajustements personnalisés pour atteindre vos cibles",
    },
  ]

  const benefits = [
    "Utilisateurs qui veulent un plan clair et personnalisé",
    "Utilisateurs qui ont besoin de motivation et de responsabilité",
    "Utilisateurs qui veulent un coaching IA sans entraîneurs coûteux",
    "Utilisateurs sérieux dans l'atteinte de leurs objectifs de santé",
  ]

  return (
    <>
      <section className="py-8 md:py-12">
        <div className="px-6 md:px-8">
          <div className="mb-8 md:mb-10">
            <h1 className="text-xl md:text-2xl font-semibold text-foreground mb-2">Libérez votre plein potentiel</h1>
            <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
              Obtenez un coaching personnalisé alimenté par l'IA, des plans nutritionnels intelligents et un suivi de
              progression en temps réel.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8 md:mb-10">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-muted rounded-[12px] p-4 border border-border hover:border-primary/30 transition-all"
              >
                <div className="flex gap-3 mb-2">
                  <div className="flex-shrink-0">
                    <feature.icon className="w-8 h-8 text-primary" strokeWidth={1.5} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-base font-bold text-foreground">{feature.title}</h3>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed ml-11">{feature.description}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8 md:mb-10">
            {/* Monthly Plan */}
            <div className="bg-card border border-border rounded-[12px] p-6 hover:border-primary/30 transition-all">
              <h3 className="text-lg font-bold text-foreground mb-3">Mensuel</h3>
              <div className="mb-4">
                <div className="flex items-baseline gap-1 mb-1">
                  <span className="text-4xl font-bold text-foreground">5€</span>
                  <span className="text-sm text-muted-foreground">/mois</span>
                </div>
                <p className="text-xs text-muted-foreground">Accès Premium complet</p>
              </div>

              <Button
                onClick={() => handleGetStarted("monthly")}
                className="w-full h-11 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-[10px] text-base mb-4 transition-colors"
              >
                Passer à Premium
              </Button>

              <div className="space-y-2 pt-4 border-t border-border">
                <div className="flex items-center gap-2 text-sm text-foreground">
                  <Check className="w-4 h-4 text-accent flex-shrink-0" strokeWidth={2.5} />
                  <span>Abordable</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-foreground">
                  <Check className="w-4 h-4 text-accent flex-shrink-0" strokeWidth={2.5} />
                  <span>Haute valeur</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-foreground">
                  <Check className="w-4 h-4 text-accent flex-shrink-0" strokeWidth={2.5} />
                  <span>Résultats réels</span>
                </div>
              </div>
            </div>

            {/* Yearly Plan - Highlighted */}
            <div className="bg-primary/5 border-2 border-primary rounded-[12px] p-6 relative hover:shadow-md transition-all">
              <div className="absolute top-4 right-4 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                ÉCONOMISEZ 10%
              </div>

              <h3 className="text-lg font-bold text-foreground mb-3 pt-2">Annuel</h3>
              <div className="mb-4">
                <div className="flex items-baseline gap-1 mb-1">
                  <span className="text-4xl font-bold text-foreground">54€</span>
                  <span className="text-sm text-muted-foreground">/an</span>
                </div>
                <p className="text-xs text-muted-foreground">
                  <span className="line-through">60€</span> - Économisez 6€ par an
                </p>
              </div>

              <Button
                onClick={() => handleGetStarted("yearly")}
                className="w-full h-11 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-[10px] text-base mb-4 transition-colors"
              >
                Passer à Premium - Meilleure valeur
              </Button>

              <div className="space-y-2 pt-4 border-t border-primary/20">
                <div className="flex items-center gap-2 text-sm text-foreground">
                  <Check className="w-4 h-4 text-accent flex-shrink-0" strokeWidth={2.5} />
                  <span>Meilleure valeur</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-foreground">
                  <Check className="w-4 h-4 text-accent flex-shrink-0" strokeWidth={2.5} />
                  <span>Réduction de 10%</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-foreground">
                  <Check className="w-4 h-4 text-accent flex-shrink-0" strokeWidth={2.5} />
                  <span>Support continu</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-muted rounded-[12px] p-6 border border-border">
            <h3 className="text-lg font-bold text-foreground mb-4">Pour qui est Premium ?</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {benefits.map((benefit, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 p-3 bg-card rounded-lg border border-border hover:border-primary/30 transition-all"
                >
                  <Check className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" strokeWidth={2.5} />
                  <span className="text-sm text-foreground leading-relaxed">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <PaymentModal
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
        plan={selectedPlan}
        price={selectedPlan === "monthly" ? "5€/mois" : "54€/an"}
      />
    </>
  )
}
