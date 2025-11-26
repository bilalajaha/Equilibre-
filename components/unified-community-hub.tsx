"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle } from "@/components/ui/drawer"
import { useChat } from "@/hooks/use-chat"
import { useAuth } from "@/hooks/use-auth"
import { useHealthData } from "@/hooks/use-health-data"
import {
  MessageCircle,
  Users,
  Plus,
  Send,
  Mic,
  ImageIcon,
  Smile,
  Heart,
  MessageSquare,
  Share2,
  TrendingUp,
  Target,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Settings,
  Bell,
  MoreVertical,
} from "lucide-react"

interface Post {
  id: string
  author: string
  avatar: string
  timestamp: string
  content: string
  image?: string
  likes: number
  comments: number
  shares: number
  liked: boolean
  activityData?: {
    calories: number
    steps: number
    duration: string
  }
}

interface Message {
  id: string
  sender: string
  content: string
  timestamp: string
  type: "text" | "voice" | "image"
  isOwn: boolean
}

export function UnifiedCommunityHub() {
  const { user } = useAuth()
  const { conversations } = useChat()
  const { getDailyStats } = useHealthData()

  const [activeTab, setActiveTab] = useState("dashboard")
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [showChatDrawer, setShowChatDrawer] = useState(false)
  const [showPostModal, setShowPostModal] = useState(false)
  const [showProfileModal, setShowProfileModal] = useState<string | null>(null)
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [posts, setPosts] = useState<Post[]>([
    {
      id: "1",
      author: "Sarah Johnson",
      avatar: "/abstract-profile.png",
      timestamp: "Il y a 2 heures",
      content: "Je viens de terminer mon entraînement du matin ! 💪 Je me sens énergisé et prêt pour la journée.",
      image: "/diverse-group-workout.png",
      likes: 24,
      comments: 5,
      shares: 2,
      liked: false,
      activityData: { calories: 450, steps: 8234, duration: "45 min" },
    },
    {
      id: "2",
      author: "Mike Chen",
      avatar: "/abstract-profile.png",
      timestamp: "Il y a 4 heures",
      content: "J'ai battu mon record personnel à la course aujourd'hui ! 🏃‍♂️ 10 km en 42 minutes.",
      likes: 56,
      comments: 12,
      shares: 8,
      liked: false,
      activityData: { calories: 680, steps: 12500, duration: "42 min" },
    },
  ])

  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      sender: "Sarah",
      content: "Salut ! Comment se passe ton parcours fitness ?",
      timestamp: "10:30",
      type: "text",
      isOwn: false,
    },
    {
      id: "2",
      sender: "Vous",
      content: "Super ! Je viens de terminer mon entraînement. Je me sens bien !",
      timestamp: "10:32",
      type: "text",
      isOwn: true,
    },
  ])

  const [newMessage, setNewMessage] = useState("")

  const today = new Date().toISOString().split("T")[0]
  const todayStats = getDailyStats(today)

  const metrics = {
    calories: { value: todayStats.totalCalories, target: 2000, label: "Calories" },
    steps: { value: 8432, target: 10000, label: "Pas" },
    workouts: { value: 2, target: 3, label: "Entraînements" },
    water: { value: 6, target: 8, label: "Eau" },
  }

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      setMessages([
        ...messages,
        {
          id: Date.now().toString(),
          sender: "Vous",
          content: newMessage,
          timestamp: new Date().toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" }),
          type: "text",
          isOwn: true,
        },
      ])
      setNewMessage("")
    }
  }

  const handleLikePost = (postId: string) => {
    setPosts(
      posts.map((post) =>
        post.id === postId
          ? { ...post, liked: !post.liked, likes: post.liked ? post.likes - 1 : post.likes + 1 }
          : post,
      ),
    )
  }

  const handleCreatePost = (content: string) => {
    const newPost: Post = {
      id: Date.now().toString(),
      author: user?.name || "Vous",
      avatar: "/abstract-profile.png",
      timestamp: "maintenant",
      content,
      likes: 0,
      comments: 0,
      shares: 0,
      liked: false,
    }
    setPosts([newPost, ...posts])
    setShowPostModal(false)
  }

  const goToPreviousDay = () => {
    const newDate = new Date(selectedDate)
    newDate.setDate(newDate.getDate() - 1)
    setSelectedDate(newDate)
  }

  const goToNextDay = () => {
    const newDate = new Date(selectedDate)
    newDate.setDate(newDate.getDate() + 1)
    setSelectedDate(newDate)
  }

  return (
    <div className="w-full h-screen flex flex-col bg-background overflow-hidden">
      {/* Header */}
      <div className="glass-card !rounded-none border-b border-border/30 p-4 flex items-center justify-between flex-shrink-0">
        <h1 className="text-xl font-semibold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          Hub Communautaire
        </h1>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm">
            <Bell className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="sm">
            <Settings className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-hidden">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full h-full flex flex-col">
          {/* Tab Navigation */}
          <TabsList className="glass-card !rounded-none border-b border-border/30 grid w-full grid-cols-5 bg-transparent p-0 h-auto">
            <TabsTrigger
              value="dashboard"
              className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-primary"
            >
              <TrendingUp className="w-4 h-4 mr-2" />
              Tableau de bord
            </TabsTrigger>
            <TabsTrigger
              value="profile"
              className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-primary"
            >
              <Users className="w-4 h-4 mr-2" />
              Profil
            </TabsTrigger>
            <TabsTrigger
              value="nutrition"
              className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-primary"
            >
              <Target className="w-4 h-4 mr-2" />
              Nutrition
            </TabsTrigger>
            <TabsTrigger
              value="calendar"
              className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-primary"
            >
              <Calendar className="w-4 h-4 mr-2" />
              Calendrier
            </TabsTrigger>
            <TabsTrigger
              value="posts"
              className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-primary"
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              Publications
            </TabsTrigger>
          </TabsList>

          {/* Tab Content */}
          <div className="flex-1 overflow-auto">
            {/* Dashboard Tab */}
            <TabsContent value="dashboard" className="p-6 space-y-6 h-full">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {Object.entries(metrics).map(([key, metric]) => (
                  <Card key={key} className="glass-card">
                    <CardContent className="p-4">
                      <div className="space-y-2">
                        <p className="text-sm text-muted-foreground">{metric.label}</p>
                        <p className="text-2xl font-bold text-primary">{metric.value}</p>
                        <p className="text-xs text-muted-foreground">sur {metric.target}</p>
                        <div className="w-full bg-muted rounded-full h-2">
                          <div
                            className="bg-gradient-to-r from-primary to-accent h-2 rounded-full"
                            style={{ width: `${Math.min((metric.value / metric.target) * 100, 100)}%` }}
                          />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <Card className="glass-card">
                  <CardHeader>
                    <CardTitle className="text-lg">Tendance hebdomadaire</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"].map((day, i) => (
                        <div key={day} className="flex items-center gap-3">
                          <span className="text-sm font-medium w-8">{day}</span>
                          <div className="flex-1 bg-muted rounded-full h-2">
                            <div
                              className="bg-gradient-to-r from-primary to-accent h-2 rounded-full"
                              style={{ width: `${60 + Math.random() * 40}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="glass-card">
                  <CardHeader>
                    <CardTitle className="text-lg">Activité des amis</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {[
                        { name: "Sarah", activity: "Course de 5 km terminée", time: "Il y a 2h" },
                        { name: "Mike", activity: "Entraînement terminé", time: "Il y a 4h" },
                        { name: "Emma", activity: "Repas enregistré", time: "Il y a 1h" },
                      ].map((item, i) => (
                        <div key={i} className="flex items-center justify-between p-2 rounded-lg hover:bg-muted/50">
                          <div className="flex items-center gap-2">
                            <Avatar className="w-8 h-8">
                              <AvatarFallback className="bg-primary/20 text-primary text-xs">
                                {item.name[0]}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="text-sm font-medium">{item.name}</p>
                              <p className="text-xs text-muted-foreground">{item.activity}</p>
                            </div>
                          </div>
                          <span className="text-xs text-muted-foreground">{item.time}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Profile Tab */}
            <TabsContent value="profile" className="p-6 space-y-6 h-full">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Your Profile */}
                <Card className="glass-card lg:col-span-1">
                  <CardContent className="p-6 text-center space-y-4">
                    <Avatar className="w-20 h-20 mx-auto ring-2 ring-primary/20">
                      <AvatarImage src="/abstract-profile.png" />
                      <AvatarFallback className="bg-primary/20 text-primary text-2xl font-bold">
                        {user?.name?.charAt(0) || "U"}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="text-xl font-semibold">{user?.name || "Utilisateur"}</h3>
                      <p className="text-sm text-muted-foreground">{user?.email}</p>
                    </div>
                    <div className="grid grid-cols-2 gap-2 pt-4 border-t">
                      <div>
                        <p className="text-2xl font-bold text-primary">24</p>
                        <p className="text-xs text-muted-foreground">Amis</p>
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-accent">156</p>
                        <p className="text-xs text-muted-foreground">Publications</p>
                      </div>
                    </div>
                    <Button className="glass-button w-full">Modifier le profil</Button>
                  </CardContent>
                </Card>

                {/* Friends List */}
                <Card className="glass-card lg:col-span-2">
                  <CardHeader>
                    <CardTitle>Amis</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3 max-h-96 overflow-y-auto">
                      {[
                        { name: "Sarah Johnson", status: "active" },
                        { name: "Mike Chen", status: "active" },
                        { name: "Emma Davis", status: "offline" },
                        { name: "John Smith", status: "active" },
                      ].map((friend, i) => (
                        <div key={i} className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50">
                          <div className="flex items-center gap-3">
                            <Avatar className="w-10 h-10">
                              <AvatarFallback className="bg-primary/20 text-primary">{friend.name[0]}</AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="text-sm font-medium">{friend.name}</p>
                              <p
                                className={`text-xs ${friend.status === "active" ? "text-green-500" : "text-muted-foreground"}`}
                              >
                                {friend.status === "active" ? "Actif maintenant" : "Hors ligne"}
                              </p>
                            </div>
                          </div>
                          <Button variant="ghost" size="sm">
                            <MessageCircle className="w-4 h-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Nutrition Tab */}
            <TabsContent value="nutrition" className="p-6 space-y-6 h-full">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="glass-card">
                  <CardHeader>
                    <CardTitle>Nutrition quotidienne</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {[
                      { label: "Calories", value: 1847, target: 2000, color: "primary" },
                      { label: "Protéines", value: 85, target: 150, color: "secondary" },
                      { label: "Glucides", value: 220, target: 250, color: "accent" },
                      { label: "Lipides", value: 62, target: 70, color: "chart-4" },
                    ].map((item, i) => (
                      <div key={i} className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="font-medium">{item.label}</span>
                          <span className="text-muted-foreground">
                            {item.value} / {item.target}
                          </span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-2">
                          <div
                            className={`bg-${item.color} h-2 rounded-full`}
                            style={{ width: `${Math.min((item.value / item.target) * 100, 100)}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Card className="glass-card">
                  <CardHeader>
                    <CardTitle>Repas d'aujourd'hui</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {[
                        { meal: "Petit-déjeuner", time: "8:00", calories: 450 },
                        { meal: "Déjeuner", time: "12:30", calories: 650 },
                        { meal: "Collation", time: "15:00", calories: 200 },
                        { meal: "Dîner", time: "19:00", calories: 547 },
                      ].map((item, i) => (
                        <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                          <div>
                            <p className="text-sm font-medium">{item.meal}</p>
                            <p className="text-xs text-muted-foreground">{item.time}</p>
                          </div>
                          <Badge variant="secondary">{item.calories} cal</Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Calendar Tab */}
            <TabsContent value="calendar" className="p-6 space-y-6 h-full">
              <Card className="glass-card">
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle>Calendrier et progression</CardTitle>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={goToPreviousDay}>
                      <ChevronLeft className="w-4 h-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      {selectedDate.toLocaleDateString("fr-FR", { month: "short", day: "numeric" })}
                    </Button>
                    <Button variant="outline" size="sm" onClick={goToNextDay}>
                      <ChevronRight className="w-4 h-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Calendar Grid */}
                    <div className="space-y-4">
                      <h4 className="font-semibold">Ce mois</h4>
                      <div className="grid grid-cols-7 gap-2">
                        {["Dim", "Lun", "Mar", "Mer", "Jeu", "Ven", "Sam"].map((day) => (
                          <div key={day} className="text-center text-xs font-medium text-muted-foreground">
                            {day}
                          </div>
                        ))}
                        {Array.from({ length: 35 }).map((_, i) => (
                          <button
                            key={i}
                            className={`aspect-square rounded-lg text-sm font-medium transition-colors ${
                              i === 15 ? "bg-primary text-primary-foreground" : "bg-muted hover:bg-muted/80"
                            }`}
                          >
                            {i + 1}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Progress Stats */}
                    <div className="space-y-4">
                      <h4 className="font-semibold">Progression cette semaine</h4>
                      <div className="space-y-3">
                        {[
                          { label: "Entraînements", value: 4, target: 5 },
                          { label: "Pas", value: 52000, target: 70000 },
                          { label: "Calories brûlées", value: 2800, target: 3500 },
                        ].map((item, i) => (
                          <div key={i} className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span className="font-medium">{item.label}</span>
                              <span className="text-muted-foreground">
                                {item.value} / {item.target}
                              </span>
                            </div>
                            <div className="w-full bg-muted rounded-full h-2">
                              <div
                                className="bg-gradient-to-r from-primary to-accent h-2 rounded-full"
                                style={{ width: `${Math.min((item.value / item.target) * 100, 100)}%` }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Posts Tab */}
            <TabsContent value="posts" className="p-6 space-y-6 h-full overflow-y-auto">
              {/* Create Post */}
              <Card className="glass-card">
                <CardContent className="p-4">
                  <div className="flex gap-3">
                    <Avatar className="w-10 h-10">
                      <AvatarFallback className="bg-primary/20 text-primary">
                        {user?.name?.charAt(0) || "U"}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <Input
                        placeholder="Partagez votre parcours fitness..."
                        className="bg-muted border-0 rounded-full"
                        onClick={() => setShowPostModal(true)}
                      />
                    </div>
                    <Button size="sm" className="glass-button">
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Posts Feed */}
              <div className="space-y-4">
                {posts.map((post) => (
                  <Card key={post.id} className="glass-card">
                    <CardContent className="p-4 space-y-4">
                      {/* Post Header */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <Avatar className="w-10 h-10">
                            <AvatarImage src={post.avatar || "/placeholder.svg"} />
                            <AvatarFallback className="bg-primary/20 text-primary">{post.author[0]}</AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="text-sm font-medium">{post.author}</p>
                            <p className="text-xs text-muted-foreground">{post.timestamp}</p>
                          </div>
                        </div>
                        <Button variant="ghost" size="sm">
                          <MoreVertical className="w-4 h-4" />
                        </Button>
                      </div>

                      {/* Post Content */}
                      <p className="text-sm">{post.content}</p>

                      {/* Activity Data */}
                      {post.activityData && (
                        <div className="grid grid-cols-3 gap-2 p-3 bg-muted/50 rounded-lg">
                          <div className="text-center">
                            <p className="text-sm font-semibold text-primary">{post.activityData.calories}</p>
                            <p className="text-xs text-muted-foreground">Calories</p>
                          </div>
                          <div className="text-center">
                            <p className="text-sm font-semibold text-accent">{post.activityData.steps}</p>
                            <p className="text-xs text-muted-foreground">Pas</p>
                          </div>
                          <div className="text-center">
                            <p className="text-sm font-semibold">{post.activityData.duration}</p>
                            <p className="text-xs text-muted-foreground">Durée</p>
                          </div>
                        </div>
                      )}

                      {/* Post Actions */}
                      <div className="flex items-center justify-between pt-3 border-t text-sm text-muted-foreground">
                        <button
                          onClick={() => handleLikePost(post.id)}
                          className="flex items-center gap-2 hover:text-primary transition-colors"
                        >
                          <Heart className={`w-4 h-4 ${post.liked ? "fill-current text-red-500" : ""}`} />
                          {post.likes}
                        </button>
                        <button className="flex items-center gap-2 hover:text-primary transition-colors">
                          <MessageSquare className="w-4 h-4" />
                          {post.comments}
                        </button>
                        <button className="flex items-center gap-2 hover:text-primary transition-colors">
                          <Share2 className="w-4 h-4" />
                          {post.shares}
                        </button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </div>
        </Tabs>
      </div>

      {/* Chat Drawer */}
      <Drawer open={showChatDrawer} onOpenChange={setShowChatDrawer}>
        <DrawerContent className="h-96">
          <DrawerHeader>
            <DrawerTitle>Messages</DrawerTitle>
          </DrawerHeader>
          <div className="flex-1 flex flex-col p-4 space-y-4 overflow-hidden">
            <div className="flex-1 overflow-y-auto space-y-3">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.isOwn ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-xs px-4 py-2 rounded-lg ${
                      msg.isOwn ? "bg-primary text-primary-foreground" : "bg-muted"
                    }`}
                  >
                    <p className="text-sm">{msg.content}</p>
                    <p className="text-xs opacity-70 mt-1">{msg.timestamp}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <Input
                placeholder="Tapez un message..."
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                className="rounded-full"
              />
              <Button size="sm" onClick={handleSendMessage} className="glass-button">
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </DrawerContent>
      </Drawer>

      {/* Create Post Modal */}
      <Dialog open={showPostModal} onOpenChange={setShowPostModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Créer une publication</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <textarea
              placeholder="Partagez votre parcours fitness..."
              className="w-full p-3 rounded-lg border border-border bg-background resize-none"
              rows={4}
            />
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <ImageIcon className="w-4 h-4 mr-2" />
                Photo
              </Button>
              <Button variant="outline" size="sm">
                <Mic className="w-4 h-4 mr-2" />
                Voix
              </Button>
              <Button variant="outline" size="sm">
                <Smile className="w-4 h-4 mr-2" />
                Emoji
              </Button>
            </div>
            <div className="flex gap-2 justify-end">
              <Button variant="outline" onClick={() => setShowPostModal(false)}>
                Annuler
              </Button>
              <Button
                className="glass-button"
                onClick={() => {
                  const textarea = document.querySelector("textarea") as HTMLTextAreaElement
                  if (textarea?.value) {
                    handleCreatePost(textarea.value)
                  }
                }}
              >
                Publier
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Floating Chat Button */}
      <Button
        className="fixed bottom-6 right-6 rounded-full w-14 h-14 glass-button shadow-lg"
        onClick={() => setShowChatDrawer(true)}
      >
        <MessageCircle className="w-6 h-6" />
      </Button>
    </div>
  )
}
