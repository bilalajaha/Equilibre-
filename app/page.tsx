"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { NotificationDropdown } from "@/components/notification-dropdown"
import { ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react"
import {
  User,
  Activity,
  Target,
  Calendar,
  Trophy,
  Bot,
  Home,
  BarChart3,
  Menu,
  Star,
  TrendingUp,
  Bell,
} from "lucide-react"
import { UserProfileForm } from "@/components/user-profile-form"
import { NutritionDashboard } from "@/components/nutrition-dashboard"
import { ExerciseLibrary } from "@/components/exercise-library"
import { InteractiveCalendar } from "@/components/interactive-calendar"
import { ProgressTracking } from "@/components/progress-tracking"
import { VirtualCoach } from "@/components/virtual-coach"
import { DashboardCharts } from "@/components/dashboard-charts"
import { NotificationsPage } from "@/components/notifications-page"
import { useAuth } from "@/hooks/use-auth"
import { LandingPage } from "@/components/landing-page"
import { RegisterPage } from "@/components/register-page"
import { LoginPage } from "@/components/login-page"
import { LogoutConfirmationModal } from "@/components/logout-confirmation-modal"
import { PremiumModal } from "@/components/premium-modal"
import { AdminPaymentNotifications } from "@/components/admin-payment-notifications"

type AppView = "landing" | "register" | "login" | "dashboard"

export default function HealthDashboard() {
  const { user, isAuthenticated, login, register, logout, updateProfile } = useAuth()
  const [currentView, setCurrentView] = useState<AppView>("landing")
  const [userProfile, setUserProfile] = useState({
    name: "John Don",
    email: "johnson@company.com",
    age: 32,
    weight: 75,
    height: 180,
    goal: "weight_loss",
    activityLevel: "moderate",
  })
  const [activeSection, setActiveSection] = useState("dashboard")
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [showLogoutModal, setShowLogoutModal] = useState(false)
  const [showPremiumModal, setShowPremiumModal] = useState(false)
  const [isPremium, setIsPremium] = useState(false)

  useEffect(() => {
    if (isAuthenticated && user) {
      setUserProfile({
        name: user.name,
        email: user.email,
        age: user.age,
        weight: user.weight,
        height: user.height,
        goal: user.goal,
        activityLevel: user.activityLevel,
      })
      setCurrentView("dashboard")
    } else {
      setCurrentView("landing")
    }
  }, [isAuthenticated, user])

  const handleLogin = async (credentials: { email: string; password: string }) => {
    const success = await login(credentials)
    if (success) {
      setCurrentView("dashboard")
    } else {
      alert("Identifiants incorrects. Utilisez demo@equilibre-plus.com / demo123 pour la démo.")
    }
  }

  const handleRegister = async (userData: any) => {
    const success = await register(userData)
    if (success) {
      setCurrentView("dashboard")
    } else {
      alert("Erreur lors de la création du compte.")
    }
  }

  const handleLogout = () => {
    logout()
    setCurrentView("landing")
    setActiveSection("dashboard")
    setShowLogoutModal(false)
  }

  const handleProfileUpdate = (newProfile: any) => {
    setUserProfile(newProfile)
    updateProfile(newProfile)
  }

  const metrics = {
    calories: (() => {
      const today = new Date().toISOString().split("T")[0]
      return { value: 1847, target: 2000, label: "Calories" }
    })(),
    water: { value: 6, target: 8, label: "Eau (verres)" },
    workouts: { value: 12, target: 15, label: "Entraînements" },
    rating: { value: 8.5, max: 10, label: "Score de santé" },
  }

  const sidebarItems = [
    { id: "dashboard", icon: Home, label: "Tableau de bord" },
    { id: "profile", icon: User, label: "Profil" },
    { id: "nutrition", icon: Target, label: "Nutrition" },
    { id: "exercise", icon: Activity, label: "Exercice" },
    { id: "calendar", icon: Calendar, label: "Calendrier" },
    { id: "progress", icon: BarChart3, label: "Progrès" },
    { id: "coach", icon: Bot, label: "Coach IA" },
    { id: "notifications", icon: Bell, label: "Notifications" },
  ]

  const renderContent = () => {
    switch (activeSection) {
      case "dashboard":
        return (
          <div className="space-y-6">
            <AdminPaymentNotifications />
            <DashboardCharts userProfile={userProfile} />
          </div>
        )
      case "profile":
        return <UserProfileForm userProfile={userProfile} setUserProfile={handleProfileUpdate} />
      case "nutrition":
        return <NutritionDashboard userProfile={userProfile} />
      case "exercise":
        return <ExerciseLibrary userProfile={userProfile} />
      case "calendar":
        return <InteractiveCalendar />
      case "progress":
        return <ProgressTracking userProfile={userProfile} />
      case "coach":
        return <VirtualCoach userProfile={userProfile} isPremium={isPremium} />
      case "notifications":
        return <NotificationsPage />
      default:
        return <DashboardCharts userProfile={userProfile} />
    }
  }

  useEffect(() => {
    const handleNavigateToNotifications = () => {
      setActiveSection("notifications")
    }

    window.addEventListener("navigate-to-notifications", handleNavigateToNotifications)
    return () => {
      window.removeEventListener("navigate-to-notifications", handleNavigateToNotifications)
    }
  }, [])

  if (currentView === "landing") {
    return <LandingPage onGetStarted={() => setCurrentView("register")} onLogin={() => setCurrentView("login")} />
  }

  if (currentView === "register") {
    return (
      <RegisterPage
        onRegister={handleRegister}
        onBackToLanding={() => setCurrentView("landing")}
        onSwitchToLogin={() => setCurrentView("login")}
      />
    )
  }

  if (currentView === "login") {
    return (
      <LoginPage
        onLogin={handleLogin}
        onBackToLanding={() => setCurrentView("landing")}
        onSwitchToRegister={() => setCurrentView("register")}
      />
    )
  }

  return (
    <div className="flex h-screen bg-background relative">
      <div className="health-background" />

      <div
        className={`dashboard-sidebar transition-all duration-300 flex-shrink-0 ${sidebarCollapsed ? "w-20" : "w-64"} ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0 lg:fixed lg:left-0 lg:top-0 lg:h-screen lg:z-40 fixed left-0 top-0 h-screen z-30 flex flex-col`}
      >
        {/* Header with user info and collapse toggle */}
        <div className="p-6 border-b border-sidebar-border/30 backdrop-blur-sm bg-sidebar transition-all duration-300">
          <div className={`flex items-center ${sidebarCollapsed ? "justify-center" : "justify-between"} gap-3`}>
            <div className={`flex items-center gap-3 ${sidebarCollapsed ? "hidden" : "flex"}`}>
              <Avatar className="w-12 h-12">
                <AvatarImage src="/images/design-mode/WhatsApp%20Image%202025-10-24%20at%2017.44.25_f0677f5d.jpg" />
                <AvatarFallback className="bg-sidebar-primary text-sidebar-primary-foreground font-semibold">
                  {userProfile.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <div>
                <h3 className="font-semibold text-sidebar-foreground text-sm">{userProfile.name}</h3>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              className="text-sidebar-foreground hover:bg-sidebar-accent/20 transition-all duration-300 relative group"
              title={sidebarCollapsed ? "Développer" : "Réduire"}
            >
              {sidebarCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
              {/* Tooltip for collapsed state */}
              <span className="absolute left-full ml-2 px-2 py-1 bg-sidebar-primary text-sidebar-primary-foreground text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none">
                {sidebarCollapsed ? "Développer" : "Réduire"}
              </span>
            </Button>
          </div>
        </div>

        {/* Navigation items with icon-only view when collapsed */}
        <nav
          className="p-4 space-y-2 bg-sidebar overflow-y-auto flex-1 transition-all duration-300"
          style={{ height: "calc(100% - 120px)" }}
        >
          {sidebarItems.map((item) => (
            <div key={item.id} className="relative group">
              <Button
                variant={activeSection === item.id ? "default" : "ghost"}
                className={`w-full transition-all duration-300 ${
                  sidebarCollapsed ? "justify-center px-2" : "justify-start gap-3"
                } ${
                  activeSection === item.id
                    ? "bg-sidebar-primary text-sidebar-primary-foreground hover:bg-sidebar-primary/90"
                    : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                }`}
                onClick={() => {
                  setActiveSection(item.id)
                  setSidebarOpen(false)
                }}
                title={sidebarCollapsed ? item.label : ""}
              >
                <item.icon className="w-4 h-4 flex-shrink-0" />
                {!sidebarCollapsed && <span>{item.label}</span>}
              </Button>
              {sidebarCollapsed && (
                <span className="fixed left-full ml-2 px-2 py-1 bg-sidebar-primary text-sidebar-primary-foreground text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none z-[9999]">
                  {item.label}
                </span>
              )}
            </div>
          ))}
          <div className="relative group">
            <Button
              variant="ghost"
              className={`w-full transition-all duration-300 ${
                sidebarCollapsed ? "justify-center px-2" : "justify-start gap-3"
              } hover:bg-red-400/10 hover:text-red-300 mt-4 text-[rgba(184,0,0,1)] bg-sidebar`}
              onClick={() => setShowLogoutModal(true)}
              title={sidebarCollapsed ? "Déconnexion" : ""}
            >
              <ArrowLeft className="w-4 h-4 flex-shrink-0" />
              {!sidebarCollapsed && <span>Déconnexion</span>}
            </Button>
            {sidebarCollapsed && (
              <span className="fixed left-full ml-2 px-2 py-1 bg-sidebar-primary text-sidebar-primary-foreground text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none z-[9999]">
                Déconnexion
              </span>
            )}
          </div>
        </nav>
      </div>

      <div
        className={`flex-1 flex flex-col overflow-hidden transition-all duration-300 ${sidebarCollapsed ? "lg:ml-20" : "lg:ml-64"}`}
      >
        <header className="glass-card !rounded-none border-b border-border/30 p-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" className="lg:hidden" onClick={() => setSidebarOpen(!sidebarOpen)}>
              <Menu className="w-4 h-4" />
            </Button>
            <h1 className="text-xl font-semibold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Equilibre+
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setShowPremiumModal(true)}
              className="bg-accent/20 text-accent border-accent/30 hover:bg-accent/30 hover:scale-105 transition-all duration-300"
            >
              Santé Premium
            </Button>
            <NotificationDropdown />
          </div>
        </header>

        <main className="flex-1 overflow-auto p-6 relative z-0">
          {activeSection === "dashboard" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card className="metric-card border-primary/20">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">Calories aujourd'hui</p>
                        <p className="text-2xl font-bold text-primary">{metrics.calories.value}</p>
                        <p className="text-xs text-muted-foreground">sur {metrics.calories.target}</p>
                      </div>
                      <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                        <Target className="w-4 h-4 text-primary" />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="metric-card border-blue-400/20">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">Consommation d'eau</p>
                        <p className="text-2xl font-bold text-blue-400">{metrics.water.value}</p>
                        <p className="text-xs text-muted-foreground">sur {metrics.water.target} verres</p>
                      </div>
                      <div className="w-8 h-8 bg-blue-400/10 rounded-lg flex items-center justify-center">
                        <Activity className="w-4 h-4 text-blue-400" />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="metric-card border-chart-3/20">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">Entraînements</p>
                        <p className="text-2xl font-bold text-chart-3">{metrics.workouts.value}</p>
                        <p className="text-xs text-muted-foreground">ce mois</p>
                      </div>
                      <div className="w-8 h-8 bg-chart-3/10 rounded-lg flex items-center justify-center">
                        <Trophy className="w-4 h-4 text-chart-3" />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="metric-card border-chart-4/20">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">Score de santé</p>
                        <p className="text-2xl font-bold text-chart-4">{metrics.rating.value}</p>
                        <div className="flex items-center gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-3 h-3 ${i < Math.floor(metrics.rating.value / 2) ? "text-chart-4 fill-current" : "text-muted-foreground"}`}
                            />
                          ))}
                        </div>
                      </div>
                      <div className="w-8 h-8 bg-chart-4/10 rounded-lg flex items-center justify-center">
                        <TrendingUp className="w-4 h-4 text-chart-4" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {renderContent()}
            </div>
          )}

          {activeSection !== "dashboard" && renderContent()}
        </main>
      </div>

      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-20 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      <LogoutConfirmationModal
        isOpen={showLogoutModal}
        onConfirm={handleLogout}
        onCancel={() => setShowLogoutModal(false)}
      />

      <PremiumModal isOpen={showPremiumModal} onClose={() => setShowPremiumModal(false)} />
    </div>
  )
}
