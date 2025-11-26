"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Utensils,
  Dumbbell,
  Bot,
  Users,
  Target,
  Trophy,
  Star,
  Play,
  ArrowRight,
  Brain,
  Calendar,
  TrendingUp,
  CheckCircle,
  Sparkles,
  Shield,
  Zap,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Youtube,
} from "lucide-react"
import { LogoIcon } from "@/components/logo-icon"

interface LandingPageProps {
  onGetStarted: () => void
  onLogin: () => void
}

export function LandingPage({ onGetStarted, onLogin }: LandingPageProps) {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  }

  const features = [
    {
      icon: Brain,
      title: "Science & Précision",
      description:
        "Un calculateur basé sur des formules médicales reconnues et des recommandations adaptées à vos conditions de santé.",
      color: "text-green-400",
      bgColor: "bg-green-500/10",
      borderColor: "border-green-500/20",
    },
    {
      icon: Utensils,
      title: "Nutrition personnalisée",
      description: "Des menus adaptés à vos besoins : diabète, hypertension, perte de poids, allergies alimentaires...",
      color: "text-blue-400",
      bgColor: "bg-blue-500/10",
      borderColor: "border-blue-500/20",
    },
    {
      icon: Dumbbell,
      title: "Fitness et exercices",
      description: "Des programmes sportifs simples, réalisables à domicile, pour chaque niveau.",
      color: "text-orange-400",
      bgColor: "bg-orange-500/10",
      borderColor: "border-orange-500/20",
    },
    {
      icon: Bot,
      title: "Assistant IA intelligent",
      description: "Un coach virtuel qui vous motive, répond à vos questions et ajuste vos plans en temps réel.",
      color: "text-cyan-400",
      bgColor: "bg-cyan-500/10",
      borderColor: "border-cyan-500/20",
    },
  ]

  const trustIndicators = [
    { icon: Shield, text: "Données sécurisées", color: "text-green-400" },
    { icon: Sparkles, text: "IA de pointe", color: "text-blue-400" },
    { icon: CheckCircle, text: "Approuvé médical", color: "text-orange-400" },
  ]

  const stats = [
    { label: "Membres actifs", value: "12,847", color: "text-green-400", change: "+23%" },
    { label: "Objectifs atteints cette semaine", value: "3,291", color: "text-blue-400", change: "+15%" },
    { label: "Satisfaction utilisateur", value: "98%", color: "text-orange-400", change: "+2%" },
  ]

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background Effects */}
      <div className="health-background" />

      <header className="relative z-50 glass-card !rounded-none border-b border-border/30 fixed w-full top-0 shadow-sm">
        <div className="container mx-auto px-6 py-4">
          <nav className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <LogoIcon className="w-8 h-8 animate-pulse" />
                <div className="absolute inset-0 w-8 h-8 bg-green-400/20 rounded-full animate-ping" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-green-400 to-green-500 bg-clip-text text-transparent">
                Equilibre+
              </span>
            </div>

            <div className="hidden md:flex items-center gap-8">
              <button
                onClick={() => scrollToSection("accueil")}
                className="text-muted-foreground font-medium relative group"
              >
                Accueil
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-green-400" />
              </button>
              <button
                onClick={() => scrollToSection("fonctionnalites")}
                className="text-muted-foreground font-medium relative group"
              >
                Fonctionnalités
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-400" />
              </button>
              <button
                onClick={() => scrollToSection("progres")}
                className="text-muted-foreground font-medium relative group"
              >
                Suivi des progrès
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-orange-400" />
              </button>
              <a href="/premium" className="text-muted-foreground font-medium relative group">
                Premium
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-cyan-400" />
              </a>
              <button
                onClick={() => scrollToSection("contact")}
                className="text-muted-foreground font-medium relative group"
              >
                Contact
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-purple-400" />
              </button>
            </div>

            <div className="flex items-center gap-4">
              <Button variant="ghost" onClick={onLogin} className="text-muted-foreground">
                Se connecter
              </Button>
              <Button onClick={onGetStarted} className="glass-button text-white shadow-lg">
                Commencer maintenant
                <Zap className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </nav>
        </div>
      </header>

      <section id="accueil" className="relative z-10 container mx-auto px-6 py-20 pt-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-500/10 border border-green-500/20 rounded-full text-green-400 text-sm font-medium mb-4">
                <Sparkles className="w-4 h-4" />
                Nouvelle génération de suivi santé
              </div>

              <h1 className="text-5xl lg:text-6xl font-bold leading-tight text-balance">
                Votre santé, guidée <br />
                par la{" "}
                <span className="bg-gradient-to-r from-green-400 via-green-500 to-blue-400 bg-clip-text text-transparent">
                  science
                </span>
                <br />
                et l'intelligence
                <br />
                artificielle
              </h1>

              <p className="text-xl text-muted-foreground leading-relaxed max-w-lg text-pretty">
                Calculez vos calories, recevez des programmes nutritionnels adaptés à votre santé, suivez vos progrès et
                laissez notre coach intelligent vous accompagner pas à pas.
              </p>

              <div className="flex flex-wrap items-center gap-6 pt-4">
                {trustIndicators.map((indicator, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <indicator.icon className={`w-5 h-5 ${indicator.color}`} />
                    <span className="text-sm font-medium text-muted-foreground">{indicator.text}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                onClick={onGetStarted}
                size="lg"
                className="glass-button text-white px-8 py-4 text-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 group"
              >
                Commencer mon parcours santé
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => scrollToSection("fonctionnalites")}
                className="glass-button-secondary text-white px-8 py-4 text-lg bg-transparent backdrop-blur-sm transition-all duration-300 group"
              >
                <Play className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform duration-300" />
                Découvrir les fonctionnalités
              </Button>
            </div>
          </div>

          <div className="relative">
            <div className="relative w-full max-w-md mx-auto">
              <div className="absolute inset-0 bg-gradient-to-r from-green-500/20 to-blue-500/20 rounded-2xl blur-3xl transform rotate-6" />
              <div className="relative glass-card rounded-2xl p-12 shadow-2xl">
                <div className="flex flex-col items-center justify-center space-y-6">
                  <div className="relative">
                    <LogoIcon className="w-32 h-32" />
                  </div>
                  <div className="text-center space-y-2">
                    <h2 className="text-4xl font-bold bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
                      Equilibre+
                    </h2>
                    <p className="text-muted-foreground text-sm">Votre partenaire santé intelligent</p>
                  </div>
                  <div className="flex gap-4 pt-4">
                    <div className="flex items-center gap-2 px-4 py-2 bg-green-500/10 rounded-full">
                      <Brain className="w-4 h-4 text-green-400" />
                      <span className="text-sm text-green-400 font-medium">IA</span>
                    </div>
                    <div className="flex items-center gap-2 px-4 py-2 bg-blue-500/10 rounded-full">
                      <Shield className="w-4 h-4 text-blue-400" />
                      <span className="text-sm text-blue-400 font-medium">Sécurisé</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="fonctionnalites" className="relative z-10 container mx-auto px-6 py-20">
        <div className="text-center space-y-6 mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-400 text-sm font-medium mb-4">
            <Target className="w-4 h-4" />
            Fonctionnalités avancées
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-balance">
            Nos{" "}
            <span className="bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
              Fonctionnalités
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Découvrez tous les outils dont vous avez besoin pour transformer votre santé
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <Card
              key={index}
              className={`glass-card ${feature.borderColor} hover:shadow-xl transition-all duration-500 hover:scale-105 group cursor-pointer`}
            >
              <CardContent className="p-6 text-center space-y-4">
                <div
                  className={`w-16 h-16 mx-auto rounded-2xl bg-background/50 flex items-center justify-center ${feature.color} group-hover:scale-110 transition-transform duration-300`}
                >
                  <feature.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-semibold group-hover:text-foreground transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed text-pretty">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section id="progres" className="relative z-10 container mx-auto px-6 py-20">
        <div className="text-center space-y-6 mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-500/10 border border-orange-500/20 rounded-full text-orange-400 text-sm font-medium mb-4">
            <TrendingUp className="w-4 h-4" />
            Suivi intelligent
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-balance">
            Visualisez vos progrès jour après jour et{" "}
            <span className="bg-gradient-to-r from-green-400 to-orange-400 bg-clip-text text-transparent">
              sentez votre transformation
            </span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <Card className="glass-card p-6 hover:shadow-lg transition-all duration-300">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-green-500/10 rounded-lg flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-green-400" />
                </div>
                <h3 className="text-xl font-semibold">Calendrier de progression</h3>
              </div>

              <div className="grid grid-cols-7 gap-2 mb-6">
                {["L", "M", "M", "J", "V", "S", "D"].map((day, i) => (
                  <div key={i} className="text-center text-sm text-muted-foreground font-medium">
                    {day}
                  </div>
                ))}
                {Array.from({ length: 30 }, (_, i) => (
                  <div
                    key={i}
                    className={`aspect-square rounded-full flex items-center justify-center text-sm font-medium transition-all duration-300 hover:scale-110 ${
                      Math.random() > 0.3
                        ? "bg-gradient-to-br from-green-400 to-green-500 text-white shadow-sm"
                        : "bg-muted text-muted-foreground hover:bg-muted/80"
                    }`}
                  >
                    {i + 1}
                  </div>
                ))}
              </div>
            </Card>
          </div>

          <div className="space-y-8">
            <Card className="glass-card p-6 hover:shadow-lg transition-all duration-300">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-blue-500/10 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-blue-400" />
                </div>
                <h3 className="text-xl font-semibold">Évolution globale</h3>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Objectif de santé</span>
                  <span className="text-2xl font-bold text-green-400">73%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-red-500 via-orange-500 to-green-500 h-3 rounded-full transition-all duration-1000 ease-out"
                    style={{ width: "73%" }}
                  />
                </div>
              </div>
            </Card>

            <Card className="glass-card p-6 hover:shadow-lg transition-all duration-300">
              <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <div className="w-10 h-10 bg-orange-500/10 rounded-lg flex items-center justify-center">
                  <Target className="w-6 h-6 text-orange-400" />
                </div>
                Objectifs atteints
              </h3>

              <div className="grid grid-cols-3 gap-6 text-center">
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-green-400">23</div>
                  <div className="text-sm text-muted-foreground">Jours actifs</div>
                  <div className="text-xs text-green-400 font-medium">+5 cette semaine</div>
                </div>
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-blue-400">8.2kg</div>
                  <div className="text-sm text-muted-foreground">Perdus</div>
                  <div className="text-xs text-blue-400 font-medium">-1.2kg ce mois</div>
                </div>
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-orange-400">94%</div>
                  <div className="text-sm text-muted-foreground">Satisfaction</div>
                  <div className="text-xs text-orange-400 font-medium">+3% ce mois</div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Motivation Section */}
      <section id="communaute" className="relative z-10 container mx-auto px-6 py-20">
        <div className="text-center space-y-12">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-500/10 border border-cyan-500/20 rounded-full text-cyan-400 text-sm font-medium mb-4">
              <Users className="w-4 h-4" />
              Communauté active
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-balance">
              Motivation &{" "}
              <span className="bg-gradient-to-r from-green-400 to-cyan-400 bg-clip-text text-transparent">
                Communauté
              </span>
            </h2>

            <Card className="glass-card p-8 max-w-4xl mx-auto hover:shadow-lg transition-all duration-300 shadow-lg">
              <div className="grid md:grid-cols-2 gap-8">
                {/* Community Activity */}
                <div className="space-y-4">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-cyan-500/20 rounded-lg flex items-center justify-center">
                      <Users className="w-6 h-6 text-cyan-400" />
                    </div>
                    <h3 className="text-xl font-semibold">Activité Communautaire</h3>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 p-3 bg-background/50 rounded-lg hover:bg-background/70 transition-all duration-300">
                      <div className="w-8 h-8 bg-green-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                        <Trophy className="w-4 h-4 text-green-400" />
                      </div>
                      <div className="text-left flex-1">
                        <p className="text-sm font-medium">Sarah a atteint son objectif</p>
                        <p className="text-xs text-muted-foreground">Il y a 2 heures</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-background/50 rounded-lg hover:bg-background/70 transition-all duration-300">
                      <div className="w-8 h-8 bg-blue-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                        <Star className="w-4 h-4 text-blue-400" />
                      </div>
                      <div className="text-left flex-1">
                        <p className="text-sm font-medium">Marc : 30 jours consécutifs</p>
                        <p className="text-xs text-muted-foreground">Il y a 5 heures</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-background/50 rounded-lg hover:bg-background/70 transition-all duration-300">
                      <div className="w-8 h-8 bg-orange-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                        <Target className="w-4 h-4 text-orange-400" />
                      </div>
                      <div className="text-left flex-1">
                        <p className="text-sm font-medium">Emma a perdu 5kg</p>
                        <p className="text-xs text-muted-foreground">Aujourd'hui</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Motivation Messages */}
                <div className="space-y-4">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
                      <Sparkles className="w-6 h-6 text-green-400" />
                    </div>
                    <h3 className="text-xl font-semibold">Message du Jour</h3>
                  </div>
                  <div className="p-6 bg-gradient-to-br from-green-500/10 to-cyan-500/10 rounded-lg border border-green-500/20">
                    <p className="text-lg font-medium text-green-400 mb-3">"Chaque petit pas compte !"</p>
                    <p className="text-sm text-muted-foreground leading-relaxed text-pretty">
                      Vous n'avez pas besoin d'être parfait. Chaque effort, aussi petit soit-il, vous rapproche de vos
                      objectifs. Continuez, vous êtes sur la bonne voie !
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-3 mt-4">
                    <div className="p-3 bg-background/50 rounded-lg text-center">
                      <div className="text-2xl font-bold text-cyan-400">12.8K</div>
                      <div className="text-xs text-muted-foreground">Membres actifs</div>
                    </div>
                    <div className="p-3 bg-background/50 rounded-lg text-center">
                      <div className="text-2xl font-bold text-green-400">3.2K</div>
                      <div className="text-xs text-muted-foreground">Objectifs atteints</div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            <p className="text-2xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              Transformez vos habitudes, transformez votre vie.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto pt-4">
            <div className="text-center space-y-3 group cursor-pointer">
              <div className="w-16 h-16 mx-auto bg-orange-500/20 rounded-full flex items-center justify-center group-hover:bg-orange-500/30 transition-all duration-300 group-hover:scale-110">
                <Trophy className="w-8 h-8 text-orange-400" />
              </div>
              <h3 className="font-semibold group-hover:text-orange-400 transition-colors duration-300">
                Premier objectif
              </h3>
            </div>
            <div className="text-center space-y-3 group cursor-pointer">
              <div className="w-16 h-16 mx-auto bg-green-500/20 rounded-full flex items-center justify-center group-hover:bg-green-500/30 transition-all duration-300 group-hover:scale-110">
                <Star className="w-8 h-8 text-green-400" />
              </div>
              <h3 className="font-semibold group-hover:text-green-400 transition-colors duration-300">
                7 jours consécutifs
              </h3>
            </div>
            <div className="text-center space-y-3 group cursor-pointer">
              <div className="w-16 h-16 mx-auto bg-blue-500/20 rounded-full flex items-center justify-center group-hover:bg-blue-500/30 transition-all duration-300 group-hover:scale-110">
                <Users className="w-8 h-8 text-blue-400" />
              </div>
              <h3 className="font-semibold group-hover:text-blue-400 transition-colors duration-300">Membre actif</h3>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 container mx-auto px-6 py-20">
        <Card className="glass-card p-12 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-green-500/5 to-blue-500/5" />
          <div className="relative space-y-6">
            <h2 className="text-3xl lg:text-4xl font-bold text-balance">Prêt à transformer votre santé ?</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              Rejoignez des milliers de personnes qui ont déjà commencé leur parcours vers une vie plus saine.
            </p>
            <Button
              onClick={onGetStarted}
              size="lg"
              className="glass-button text-white px-12 py-4 text-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 group"
            >
              Commencer gratuitement
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
            </Button>
          </div>
        </Card>
      </section>

      <footer id="contact" className="relative z-10 glass-card !rounded-none border-t border-border/30">
        <div className="container mx-auto px-6 py-12">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <LogoIcon className="w-6 h-6" />
                  <div className="absolute inset-0 w-6 h-6 bg-green-400/20 rounded-full animate-ping" />
                </div>
                <span className="text-xl font-bold bg-gradient-to-r from-green-400 to-green-500 bg-clip-text text-transparent">
                  Equilibre+
                </span>
              </div>
              <p className="text-muted-foreground text-pretty">
                Votre partenaire intelligent pour une vie plus saine, guidée par la science et l'IA.
              </p>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold">Liens utiles</h4>
              <div className="space-y-2 text-muted-foreground">
                <div className="hover:text-green-400 transition-colors duration-300 cursor-pointer">À propos</div>
                <div className="hover:text-green-400 transition-colors duration-300 cursor-pointer">
                  Politique de confidentialité
                </div>
                <div className="hover:text-green-400 transition-colors duration-300 cursor-pointer">
                  Conditions d'utilisation
                </div>
                <div className="hover:text-green-400 transition-colors duration-300 cursor-pointer">Contact</div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold">Fonctionnalités</h4>
              <div className="space-y-2 text-muted-foreground">
                <div className="hover:text-blue-400 transition-colors duration-300 cursor-pointer">
                  Calculateur de calories
                </div>
                <div className="hover:text-blue-400 transition-colors duration-300 cursor-pointer">
                  Plans nutritionnels
                </div>
                <div className="hover:text-blue-400 transition-colors duration-300 cursor-pointer">
                  Programmes d'exercices
                </div>
                <div className="hover:text-blue-400 transition-colors duration-300 cursor-pointer">Assistant IA</div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold">Suivez-nous</h4>
              <div className="text-muted-foreground text-pretty mb-4">Besoin d'un conseil santé ? Parlez-moi !</div>
              <div className="flex gap-4">
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-blue-500/10 hover:bg-blue-500/20 rounded-full flex items-center justify-center text-blue-400 hover:text-blue-300 transition-all duration-300 hover:scale-110"
                  aria-label="Facebook"
                >
                  <Facebook className="w-5 h-5" />
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-cyan-500/10 hover:bg-cyan-500/20 rounded-full flex items-center justify-center text-cyan-400 hover:text-cyan-300 transition-all duration-300 hover:scale-110"
                  aria-label="Twitter"
                >
                  <Twitter className="w-5 h-5" />
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-pink-500/10 hover:bg-pink-500/20 rounded-full flex items-center justify-center text-pink-400 hover:text-pink-300 transition-all duration-300 hover:scale-110"
                  aria-label="Instagram"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-blue-600/10 hover:bg-blue-600/20 rounded-full flex items-center justify-center text-blue-500 hover:text-blue-400 transition-all duration-300 hover:scale-110"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-red-500/10 hover:bg-red-500/20 rounded-full flex items-center justify-center text-red-400 hover:text-red-300 transition-all duration-300 hover:scale-110"
                  aria-label="YouTube"
                >
                  <Youtube className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-border/50 mt-8 pt-8 text-center text-muted-foreground">
            © 2025 Equilibre+. Tous droits réservés. Fait avec pour votre santé.
          </div>
        </div>
      </footer>
    </div>
  )
}
