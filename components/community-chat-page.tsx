"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { useChat } from "@/hooks/use-chat"
import { useAuth } from "@/hooks/use-auth"
import { ChatInterface } from "@/components/chat-interface"
import { DailyActivityFeed } from "@/components/daily-activity-feed"
import { FriendsList } from "@/components/friends-list"
import { UserProfileCard } from "@/components/user-profile-card"
import { MessageCircle, Users, Activity, Search, Plus } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export function CommunityChatPage() {
  const { user } = useAuth()
  const { conversations, createConversation, setCurrentConversation } = useChat()
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null)

  const handleNewChat = () => {
    const newConversation = createConversation([user?.email || ""], [user?.name || "Utilisateur"])
    setCurrentConversation(newConversation)
    setSelectedConversation(newConversation.id)
  }

  const filteredConversations = conversations.filter((conv) =>
    conv.participantNames.some((name) => name.toLowerCase().includes(searchQuery.toLowerCase())),
  )

  return (
    <div className="space-y-6">
      <Tabs defaultValue="chat" className="w-full">
        <TabsList className="grid w-full grid-cols-3 glass-card rounded-full p-1 bg-gradient-to-r from-primary/10 to-accent/10">
          <TabsTrigger
            value="chat"
            className="rounded-full data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary/40 data-[state=active]:to-primary/20"
          >
            <MessageCircle className="w-4 h-4 mr-2" />
            Chat
          </TabsTrigger>
          <TabsTrigger
            value="activity"
            className="rounded-full data-[state=active]:bg-gradient-to-r data-[state=active]:from-accent/40 data-[state=active]:to-accent/20"
          >
            <Activity className="w-4 h-4 mr-2" />
            Activité
          </TabsTrigger>
          <TabsTrigger
            value="friends"
            className="rounded-full data-[state=active]:bg-gradient-to-r data-[state=active]:from-chart-3/40 data-[state=active]:to-chart-3/20"
          >
            <Users className="w-4 h-4 mr-2" />
            Amis
          </TabsTrigger>
        </TabsList>

        {/* Chat Tab */}
        <TabsContent value="chat" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Conversations List */}
            <div className="glass-card rounded-3xl p-4 space-y-4 h-fit lg:max-h-96 overflow-y-auto">
              <div className="space-y-3 sticky top-0 bg-gradient-to-b from-background to-transparent pb-2">
                <h3 className="font-semibold text-foreground">Messages</h3>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Rechercher des conversations..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 bg-input/50 border-border/30 rounded-full focus-visible:border-primary/50 transition-colors"
                  />
                </div>
              </div>

              <Button onClick={handleNewChat} className="glass-button w-full transition-all hover:scale-105">
                <Plus className="w-4 h-4 mr-2" />
                Nouveau chat
              </Button>

              <div className="space-y-2">
                {filteredConversations.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <p className="text-sm">Aucune conversation pour le moment</p>
                  </div>
                ) : (
                  filteredConversations.map((conversation) => (
                    <button
                      key={conversation.id}
                      onClick={() => setSelectedConversation(conversation.id)}
                      className={`w-full p-3 rounded-2xl text-left transition-all group ${
                        selectedConversation === conversation.id
                          ? "bg-gradient-to-r from-primary/30 to-primary/10 border border-primary/50 shadow-lg shadow-primary/20"
                          : "hover:bg-primary/5 border border-transparent hover:border-primary/20"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Avatar className="w-8 h-8 ring-1 ring-primary/20">
                          <AvatarFallback className="bg-primary/20 text-primary text-xs font-semibold">
                            {conversation.participantNames[0]?.charAt(0).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-sm text-foreground truncate">
                            {conversation.participantNames.join(", ")}
                          </p>
                          <p className="text-xs text-muted-foreground truncate">
                            {conversation.lastMessage?.content || "Aucun message"}
                          </p>
                        </div>
                        {conversation.unreadCount > 0 && (
                          <span className="px-2 py-1 rounded-full bg-gradient-to-r from-primary to-accent text-primary-foreground text-xs font-semibold">
                            {conversation.unreadCount}
                          </span>
                        )}
                      </div>
                    </button>
                  ))
                )}
              </div>
            </div>

            {/* Chat Interface */}
            <div className="lg:col-span-2">
              {selectedConversation ? (
                <ChatInterface conversationId={selectedConversation} />
              ) : (
                <div className="glass-card rounded-3xl p-12 text-center h-96 flex items-center justify-center">
                  <div>
                    <MessageCircle className="w-12 h-12 mx-auto text-muted-foreground mb-4 opacity-50" />
                    <p className="text-muted-foreground">Sélectionnez une conversation ou démarrez un nouveau chat</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </TabsContent>

        {/* Activity Tab */}
        <TabsContent value="activity">
          <DailyActivityFeed />
        </TabsContent>

        {/* Friends Tab */}
        <TabsContent value="friends" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-1">
              <UserProfileCard isOwnProfile={true} />
            </div>
            <div className="lg:col-span-2">
              <FriendsList />
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
