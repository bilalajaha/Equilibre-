"use client"

import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { useChat } from "@/hooks/use-chat"
import { useAuth } from "@/hooks/use-auth"
import { Copy, MessageCircle, UserPlus, Share2, Check } from "lucide-react"
import { useState } from "react"

interface UserProfileCardProps {
  userId?: string
  isOwnProfile?: boolean
}

export function UserProfileCard({ userId, isOwnProfile = false }: UserProfileCardProps) {
  const { user } = useAuth()
  const { userProfile, generateShareLink, sendFriendRequest } = useChat()
  const [copied, setCopied] = useState(false)
  const [showQR, setShowQR] = useState(false)

  const profile = userProfile || {
    id: user?.email || "",
    name: user?.name || "User",
    email: user?.email || "",
    bio: "Health enthusiast on a fitness journey",
    friends: [],
    friendRequests: [],
    shareLink: generateShareLink(user?.email || ""),
    createdAt: new Date().toISOString(),
  }

  const friendsCount = profile?.friends?.length ?? 0

  const handleCopyLink = () => {
    navigator.clipboard.writeText(profile.shareLink || "")
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleSendFriendRequest = () => {
    if (user && userId) {
      sendFriendRequest(user.email, userId)
    }
  }

  return (
    <div className="glass-card rounded-3xl p-6 space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-4">
          <Avatar className="w-16 h-16 ring-2 ring-primary/30">
            <AvatarFallback className="bg-gradient-to-br from-primary/40 to-accent/40 text-primary text-xl font-bold">
              {profile.name.charAt(0).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div>
            <h2 className="text-2xl font-bold text-foreground">{profile.name}</h2>
            <p className="text-sm text-muted-foreground">{profile.email}</p>
          </div>
        </div>

        {isOwnProfile && (
          <Button variant="outline" className="bg-transparent border-border/30 hover:bg-primary/10 transition-colors">
            Edit Profile
          </Button>
        )}
      </div>

      {/* Bio */}
      {profile.bio && (
        <div>
          <p className="text-sm text-foreground/80">{profile.bio}</p>
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="text-center p-3 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/10 border border-primary/30 hover:border-primary/50 transition-colors">
          <p className="text-2xl font-bold text-primary">{friendsCount}</p>
          <p className="text-xs text-muted-foreground">Friends</p>
        </div>
        <div className="text-center p-3 rounded-2xl bg-gradient-to-br from-accent/20 to-accent/10 border border-accent/30 hover:border-accent/50 transition-colors">
          <p className="text-2xl font-bold text-accent">12</p>
          <p className="text-xs text-muted-foreground">Workouts</p>
        </div>
        <div className="text-center p-3 rounded-2xl bg-gradient-to-br from-chart-3/20 to-chart-3/10 border border-chart-3/30 hover:border-chart-3/50 transition-colors">
          <p className="text-2xl font-bold text-chart-3">7</p>
          <p className="text-xs text-muted-foreground">Day Streak</p>
        </div>
      </div>

      {/* Share Link Section */}
      <div className="space-y-3 p-4 rounded-2xl bg-primary/5 border border-primary/20">
        <label className="text-sm font-semibold text-foreground flex items-center gap-2">
          <Share2 className="w-4 h-4" />
          Share Profile
        </label>
        <div className="flex gap-2">
          <input
            type="text"
            value={profile.shareLink}
            readOnly
            className="flex-1 px-4 py-2 rounded-full bg-input/50 border border-border/30 text-sm text-muted-foreground focus-visible:outline-none focus-visible:border-primary/50 transition-colors"
          />
          <Button
            variant="outline"
            size="sm"
            onClick={handleCopyLink}
            className="bg-transparent border-border/30 hover:bg-primary/10 transition-colors"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4" />
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
              </>
            )}
          </Button>
        </div>
        <p className="text-xs text-muted-foreground">
          {copied ? "Link copied to clipboard!" : "Share this link with friends to connect"}
        </p>
      </div>

      {/* Actions */}
      <div className="flex gap-2">
        {!isOwnProfile && (
          <>
            <Button className="glass-button flex-1 transition-all hover:scale-105">
              <MessageCircle className="w-4 h-4 mr-2" />
              Message
            </Button>
            <Button
              variant="outline"
              onClick={handleSendFriendRequest}
              className="flex-1 bg-transparent border-border/30 hover:bg-primary/10 transition-colors"
            >
              <UserPlus className="w-4 h-4 mr-2" />
              Add Friend
            </Button>
          </>
        )}
        {isOwnProfile && (
          <Button
            variant="outline"
            className="w-full bg-transparent border-border/30 hover:bg-primary/10 transition-colors"
          >
            <Share2 className="w-4 h-4 mr-2" />
            Share Profile
          </Button>
        )}
      </div>
    </div>
  )
}
