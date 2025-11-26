"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Trophy, Star, Target, Flame, Award, Calendar, Activity, Zap, Crown, Medal } from "lucide-react"

interface Challenge {
  id: string
  title: string
  description: string
  type: "daily" | "weekly" | "monthly"
  progress: number
  target: number
  reward: number
  icon: React.ReactNode
  completed: boolean
  expiresIn?: string
}

interface UserBadge {
  id: string
  name: string
  description: string
  icon: React.ReactNode
  earned: boolean
  earnedDate?: string
  rarity: "common" | "rare" | "epic" | "legendary"
}

interface Achievement {
  id: string
  title: string
  description: string
  points: number
  unlocked: boolean
  progress: number
  target: number
}

export function GamificationSystem() {
  const [activeTab, setActiveTab] = useState("challenges")
  const [userLevel] = useState(12)
  const [userXP] = useState(2450)
  const [nextLevelXP] = useState(2800)
  const [totalPoints] = useState(15680)

  const challenges: Challenge[] = [
    {
      id: "daily-water",
      title: "Hydratation quotidienne",
      description: "Boire 8 verres d'eau aujourd'hui",
      type: "daily",
      progress: 6,
      target: 8,
      reward: 50,
      icon: <Zap className="w-4 h-4 text-blue-500" />,
      completed: false,
      expiresIn: "6h 23min",
    },
    {
      id: "weekly-workouts",
      title: "Séances hebdomadaires",
      description: "Compléter 5 entraînements cette semaine",
      type: "weekly",
      progress: 3,
      target: 5,
      reward: 200,
      icon: <Activity className="w-4 h-4 text-green-500" />,
      completed: false,
      expiresIn: "2 jours",
    },
    {
      id: "daily-steps",
      title: "Objectif pas",
      description: "Marcher 10,000 pas aujourd'hui",
      type: "daily",
      progress: 10000,
      target: 10000,
      reward: 75,
      icon: <Target className="w-4 h-4 text-purple-500" />,
      completed: true,
    },
    {
      id: "monthly-consistency",
      title: "Constance mensuelle",
      description: "Être actif 25 jours ce mois",
      type: "monthly",
      progress: 18,
      target: 25,
      reward: 500,
      icon: <Calendar className="w-4 h-4 text-orange-500" />,
      completed: false,
      expiresIn: "12 jours",
    },
  ]

  const badges: UserBadge[] = [
    {
      id: "first-week",
      name: "Première semaine",
      description: "Complété votre première semaine d'activité",
      icon: <Star className="w-6 h-6 text-yellow-500" />,
      earned: true,
      earnedDate: "Il y a 2 semaines",
      rarity: "common",
    },
    {
      id: "weight-loss",
      name: "Perte de poids",
      description: "Perdu 5kg depuis le début",
      icon: <Trophy className="w-6 h-6 text-gold-500" />,
      earned: true,
      earnedDate: "Il y a 1 semaine",
      rarity: "rare",
    },
    {
      id: "streak-master",
      name: "Maître de la constance",
      description: "30 jours d'activité consécutifs",
      icon: <Flame className="w-6 h-6 text-red-500" />,
      earned: false,
      rarity: "epic",
    },
    {
      id: "marathon",
      name: "Marathonien",
      description: "100 séances d'entraînement complétées",
      icon: <Crown className="w-6 h-6 text-purple-500" />,
      earned: false,
      rarity: "legendary",
    },
    {
      id: "nutrition-expert",
      name: "Expert nutrition",
      description: "Respecté vos objectifs caloriques 50 fois",
      icon: <Medal className="w-6 h-6 text-green-500" />,
      earned: true,
      earnedDate: "Il y a 3 jours",
      rarity: "rare",
    },
    {
      id: "early-bird",
      name: "Lève-tôt",
      description: "10 entraînements avant 8h du matin",
      icon: <Award className="w-6 h-6 text-blue-500" />,
      earned: false,
      rarity: "common",
    },
  ]

  const achievements: Achievement[] = [
    {
      id: "total-workouts",
      title: "Séances totales",
      description: "Compléter 100 séances d'entraînement",
      points: 1000,
      unlocked: false,
      progress: 67,
      target: 100,
    },
    {
      id: "calories-burned",
      title: "Calories brûlées",
      description: "Brûler 50,000 calories au total",
      points: 2000,
      unlocked: false,
      progress: 32500,
      target: 50000,
    },
    {
      id: "consistency-streak",
      title: "Série de constance",
      description: "60 jours d'activité consécutifs",
      points: 1500,
      unlocked: false,
      progress: 23,
      target: 60,
    },
  ]

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case "common":
        return "border-gray-300 bg-gray-50"
      case "rare":
        return "border-blue-300 bg-blue-50"
      case "epic":
        return "border-purple-300 bg-purple-50"
      case "legendary":
        return "border-yellow-300 bg-yellow-50"
      default:
        return "border-gray-300 bg-gray-50"
    }
  }

  const getRarityBadge = (rarity: string) => {
    const colors = {
      common: "bg-gray-500",
      rare: "bg-blue-500",
      epic: "bg-purple-500",
      legendary: "bg-yellow-500",
    }
    return (
      <div className={`${colors[rarity as keyof typeof colors]} text-white text-xs px-2 py-1 rounded`}>
        {rarity.charAt(0).toUpperCase() + rarity.slice(1)}
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Profil joueur */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Crown className="w-5 h-5 text-yellow-500" />
            Profil Joueur
          </CardTitle>
          <CardDescription>Votre progression et statistiques</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="text-center p-4 bg-primary/10 rounded-lg border border-primary/20">
              <div className="text-3xl font-bold text-primary mb-1">Niveau {userLevel}</div>
              <div className="text-sm text-muted-foreground mb-2">
                {userXP} / {nextLevelXP} XP
              </div>
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <div className={`h-full bg-primary w-[$((userXP / nextLevelXP) * 100)%]`}></div>
              </div>
            </div>

            <div className="text-center p-4 bg-accent/10 rounded-lg border border-accent/20">
              <div className="text-3xl font-bold text-accent mb-1">{totalPoints.toLocaleString()}</div>
              <div className="text-sm text-muted-foreground">Points totaux</div>
            </div>

            <div className="text-center p-4 bg-secondary/10 rounded-lg border border-secondary/20">
              <div className="text-3xl font-bold text-secondary mb-1">{badges.filter((b) => b.earned).length}</div>
              <div className="text-sm text-muted-foreground">Badges obtenus</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid w-full grid-cols-3">
        <div
          onClick={() => setActiveTab("challenges")}
          className={`p-4 rounded-lg border ${activeTab === "challenges" ? "bg-primary text-white" : "bg-card text-primary/70"}`}
        >
          Défis
        </div>
        <div
          onClick={() => setActiveTab("badges")}
          className={`p-4 rounded-lg border ${activeTab === "badges" ? "bg-primary text-white" : "bg-card text-primary/70"}`}
        >
          Collection
        </div>
        <div
          onClick={() => setActiveTab("achievements")}
          className={`p-4 rounded-lg border ${activeTab === "achievements" ? "bg-primary text-white" : "bg-card text-primary/70"}`}
        >
          Succès
        </div>
      </div>

      {activeTab === "challenges" && (
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="w-5 h-5" />
                Défis actifs
              </CardTitle>
              <CardDescription>Relevez ces défis pour gagner des points et débloquer des récompenses</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {challenges.map((challenge) => (
                  <div
                    key={challenge.id}
                    className={`p-4 rounded-lg border ${
                      challenge.completed ? "bg-green-50 border-green-200" : "bg-card border-border"
                    }`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-start gap-3">
                        <div className="mt-1">{challenge.icon}</div>
                        <div>
                          <h4 className="font-semibold">{challenge.title}</h4>
                          <p className="text-sm text-muted-foreground">{challenge.description}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div
                          className={
                            challenge.type === "daily"
                              ? "bg-blue-500"
                              : challenge.type === "weekly"
                                ? "bg-green-500"
                                : "bg-purple-500"
                          }
                          style={{ padding: "4px 8px", color: "white", borderRadius: "4px" }}
                        >
                          {challenge.type === "daily" && "Quotidien"}
                          {challenge.type === "weekly" && "Hebdomadaire"}
                          {challenge.type === "monthly" && "Mensuel"}
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Progression</span>
                        <span>
                          {challenge.progress} / {challenge.target}
                        </span>
                      </div>
                      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className={`h-full bg-primary w-[$((challenge.progress / challenge.target) * 100)%]`}
                        ></div>
                      </div>
                    </div>

                    <div className="flex justify-between items-center mt-3">
                      <div className="flex items-center gap-2">
                        <Star className="w-4 h-4 text-yellow-500" />
                        <span className="text-sm font-medium">+{challenge.reward} points</span>
                      </div>
                      {challenge.expiresIn && !challenge.completed && (
                        <span className="text-xs text-muted-foreground">Expire dans {challenge.expiresIn}</span>
                      )}
                      {challenge.completed && (
                        <div className="bg-green-500 text-white text-xs px-2 py-1 rounded">✓ Complété</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {activeTab === "badges" && (
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Trophy className="w-5 h-5" />
                Collection de badges
              </CardTitle>
              <CardDescription>
                Vos trophées et récompenses gagnés ({badges.filter((b) => b.earned).length}/{badges.length})
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {badges.map((badge) => (
                  <div
                    key={badge.id}
                    className={`p-4 rounded-lg border ${
                      badge.earned ? getRarityColor(badge.rarity) : "border-muted bg-muted/30 opacity-60"
                    }`}
                  >
                    <div className="text-center space-y-3">
                      <div className={badge.earned ? "" : "grayscale"}>{badge.icon}</div>
                      <div>
                        <h4 className="font-semibold">{badge.name}</h4>
                        <p className="text-xs text-muted-foreground mb-2">{badge.description}</p>
                        {getRarityBadge(badge.rarity)}
                      </div>
                      {badge.earned && badge.earnedDate && (
                        <div className="text-xs text-muted-foreground">Obtenu {badge.earnedDate}</div>
                      )}
                      {!badge.earned && <div className="text-xs text-muted-foreground">🔒 Non débloqué</div>}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {activeTab === "achievements" && (
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="w-5 h-5" />
                Succès à débloquer
              </CardTitle>
              <CardDescription>Objectifs à long terme avec de gros gains de points</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {achievements.map((achievement) => (
                  <div
                    key={achievement.id}
                    className={`p-4 rounded-lg border ${
                      achievement.unlocked ? "bg-green-50 border-green-200" : "bg-card border-border"
                    }`}
                  >
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h4 className="font-semibold flex items-center gap-2">
                          {achievement.title}
                          {achievement.unlocked && <Trophy className="w-4 h-4 text-yellow-500" />}
                        </h4>
                        <p className="text-sm text-muted-foreground">{achievement.description}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-primary">+{achievement.points}</div>
                        <div className="text-xs text-muted-foreground">points</div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Progression</span>
                        <span>
                          {achievement.progress.toLocaleString()} / {achievement.target.toLocaleString()}
                        </span>
                      </div>
                      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className={`h-full bg-primary w-[$((achievement.progress / achievement.target) * 100)%]`}
                        ></div>
                      </div>
                    </div>

                    {achievement.unlocked && (
                      <div className="mt-3 text-center">
                        <div className="bg-green-500 text-white text-xs px-2 py-1 rounded">🏆 Succès débloqué !</div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
