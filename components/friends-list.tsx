"use client"

import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { useChat } from "@/hooks/use-chat"
import { MessageCircle, UserMinus, Check, X, UserPlus } from "lucide-react"
import { useState } from "react"

export function FriendsList() {
  const { userProfile, acceptFriendRequest, rejectFriendRequest, removeFriend } = useChat()
  const [friends, setFriends] = useState([
    { id: "1", name: "Sarah Johnson", status: "active" },
    { id: "2", name: "Mike Chen", status: "offline" },
    { id: "3", name: "Emma Davis", status: "active" },
  ])

  const [friendRequests, setFriendRequests] = useState([
    { id: "4", name: "Alex Rodriguez" },
    { id: "5", name: "Jordan Smith" },
  ])

  const handleAccept = (id: string) => {
    setFriendRequests((prev) => prev.filter((req) => req.id !== id))
    setFriends((prev) => [
      ...prev,
      { id, name: friendRequests.find((r) => r.id === id)?.name || "", status: "offline" },
    ])
  }

  const handleReject = (id: string) => {
    setFriendRequests((prev) => prev.filter((req) => req.id !== id))
  }

  const handleRemove = (id: string) => {
    setFriends((prev) => prev.filter((f) => f.id !== id))
  }

  return (
    <div className="space-y-6">
      {/* Friend Requests */}
      {friendRequests.length > 0 && (
        <div className="glass-card rounded-3xl p-6 space-y-4">
          <h3 className="font-semibold text-foreground flex items-center gap-2">
            <UserPlus className="w-5 h-5 text-primary" />
            Friend Requests ({friendRequests.length})
          </h3>
          <div className="space-y-3">
            {friendRequests.map((request) => (
              <div
                key={request.id}
                className="flex items-center justify-between p-4 rounded-2xl bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 hover:border-primary/40 transition-all group"
              >
                <div className="flex items-center gap-3">
                  <Avatar className="w-10 h-10 ring-2 ring-primary/30">
                    <AvatarFallback className="bg-primary/20 text-primary font-semibold">
                      {request.name.charAt(0).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <p className="font-medium text-foreground">{request.name}</p>
                </div>
                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleAccept(request.id)}
                    className="bg-primary/10 border-primary/30 hover:bg-primary/20 transition-colors"
                  >
                    <Check className="w-4 h-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleReject(request.id)}
                    className="bg-destructive/10 border-destructive/30 hover:bg-destructive/20 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Friends List */}
      <div className="glass-card rounded-3xl p-6 space-y-4">
        <h3 className="font-semibold text-foreground flex items-center gap-2">
          <MessageCircle className="w-5 h-5 text-accent" />
          Friends ({friends.length})
        </h3>
        <div className="space-y-3">
          {friends.map((friend) => (
            <div
              key={friend.id}
              className="flex items-center justify-between p-4 rounded-2xl hover:bg-primary/5 border border-transparent hover:border-primary/20 transition-all group"
            >
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Avatar className="w-10 h-10 ring-2 ring-primary/30">
                    <AvatarFallback className="bg-primary/20 text-primary font-semibold">
                      {friend.name.charAt(0).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div
                    className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-background ${
                      friend.status === "active" ? "bg-green-500" : "bg-muted"
                    }`}
                  />
                </div>
                <div>
                  <p className="font-medium text-foreground">{friend.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {friend.status === "active" ? "Active now" : "Offline"}
                  </p>
                </div>
              </div>
              <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <Button size="sm" variant="ghost" className="hover:bg-primary/10 transition-colors">
                  <MessageCircle className="w-4 h-4" />
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => handleRemove(friend.id)}
                  className="hover:bg-destructive/10 transition-colors"
                >
                  <UserMinus className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
