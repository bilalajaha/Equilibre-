"use client"

import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from "react"

export interface ChatMessage {
  id: string
  senderId: string
  senderName: string
  senderAvatar?: string
  content: string
  type: "text" | "voice" | "image" | "activity"
  timestamp: string
  isRead: boolean
  imageUrl?: string
  voiceUrl?: string
  activityData?: {
    type: "workout" | "meal" | "streak"
    title: string
    details: string
    icon: string
  }
}

export interface ChatConversation {
  id: string
  participantIds: string[]
  participantNames: string[]
  lastMessage?: ChatMessage
  lastMessageTime?: string
  unreadCount: number
  createdAt: string
}

export interface UserProfile {
  id: string
  name: string
  email: string
  avatar?: string
  bio?: string
  shareLink: string
  friends: string[]
  friendRequests: string[]
  createdAt: string
}

export interface ChatContextType {
  // Conversations
  conversations: ChatConversation[]
  currentConversation: ChatConversation | null
  setCurrentConversation: (conversation: ChatConversation | null) => void
  createConversation: (participantIds: string[], participantNames: string[]) => ChatConversation
  getConversationMessages: (conversationId: string) => ChatMessage[]

  // Messages
  messages: { [conversationId: string]: ChatMessage[] }
  addMessage: (conversationId: string, message: Omit<ChatMessage, "id">) => void
  markMessageAsRead: (conversationId: string, messageId: string) => void
  deleteMessage: (conversationId: string, messageId: string) => void

  // User Profile
  userProfile: UserProfile | null
  setUserProfile: (profile: UserProfile) => void
  generateShareLink: (userId: string) => string

  // Friends
  sendFriendRequest: (fromId: string, toId: string) => void
  acceptFriendRequest: (userId: string, friendId: string) => void
  rejectFriendRequest: (userId: string, friendId: string) => void
  removeFriend: (userId: string, friendId: string) => void
}

const ChatContext = createContext<ChatContextType | undefined>(undefined)

export function ChatProvider({ children }: { children: ReactNode }) {
  const [conversations, setConversations] = useState<ChatConversation[]>([])
  const [currentConversation, setCurrentConversation] = useState<ChatConversation | null>(null)
  const [messages, setMessages] = useState<{ [conversationId: string]: ChatMessage[] }>({})
  const [userProfile, setUserProfileState] = useState<UserProfile | null>(null)

  // Load from localStorage on mount
  useEffect(() => {
    const savedConversations = localStorage.getItem("chat-conversations")
    const savedMessages = localStorage.getItem("chat-messages")
    const savedProfile = localStorage.getItem("user-profile")

    if (savedConversations) {
      try {
        setConversations(JSON.parse(savedConversations))
      } catch (e) {
        console.error("Failed to load conversations:", e)
      }
    }

    if (savedMessages) {
      try {
        setMessages(JSON.parse(savedMessages))
      } catch (e) {
        console.error("Failed to load messages:", e)
      }
    }

    if (savedProfile) {
      try {
        setUserProfileState(JSON.parse(savedProfile))
      } catch (e) {
        console.error("Failed to load user profile:", e)
      }
    }
  }, [])

  // Save conversations to localStorage
  useEffect(() => {
    localStorage.setItem("chat-conversations", JSON.stringify(conversations))
  }, [conversations])

  // Save messages to localStorage
  useEffect(() => {
    localStorage.setItem("chat-messages", JSON.stringify(messages))
  }, [messages])

  // Save user profile to localStorage
  useEffect(() => {
    if (userProfile) {
      localStorage.setItem("user-profile", JSON.stringify(userProfile))
    }
  }, [userProfile])

  const createConversation = useCallback((participantIds: string[], participantNames: string[]): ChatConversation => {
    const newConversation: ChatConversation = {
      id: Date.now().toString(),
      participantIds,
      participantNames,
      unreadCount: 0,
      createdAt: new Date().toISOString(),
    }

    setConversations((prev) => [...prev, newConversation])
    setMessages((prev) => ({
      ...prev,
      [newConversation.id]: [],
    }))

    return newConversation
  }, [])

  const getConversationMessages = useCallback(
    (conversationId: string) => {
      return messages[conversationId] || []
    },
    [messages],
  )

  const addMessage = useCallback((conversationId: string, message: Omit<ChatMessage, "id">) => {
    const newMessage: ChatMessage = {
      ...message,
      id: Date.now().toString(),
    }

    setMessages((prev) => ({
      ...prev,
      [conversationId]: [...(prev[conversationId] || []), newMessage],
    }))

    // Update conversation's last message
    setConversations((prev) =>
      prev.map((conv) =>
        conv.id === conversationId
          ? {
              ...conv,
              lastMessage: newMessage,
              lastMessageTime: newMessage.timestamp,
            }
          : conv,
      ),
    )
  }, [])

  const markMessageAsRead = useCallback((conversationId: string, messageId: string) => {
    setMessages((prev) => ({
      ...prev,
      [conversationId]: prev[conversationId].map((msg) => (msg.id === messageId ? { ...msg, isRead: true } : msg)),
    }))
  }, [])

  const deleteMessage = useCallback((conversationId: string, messageId: string) => {
    setMessages((prev) => ({
      ...prev,
      [conversationId]: prev[conversationId].filter((msg) => msg.id !== messageId),
    }))
  }, [])

  const setUserProfile = useCallback((profile: UserProfile) => {
    setUserProfileState(profile)
  }, [])

  const generateShareLink = useCallback((userId: string) => {
    return `${typeof window !== "undefined" ? window.location.origin : ""}/profile/${userId}`
  }, [])

  const sendFriendRequest = useCallback((fromId: string, toId: string) => {
    setConversations((prev) =>
      prev.map((conv) =>
        conv.id === toId
          ? {
              ...conv,
              participantIds: [...new Set([...conv.participantIds, fromId])],
            }
          : conv,
      ),
    )
  }, [])

  const acceptFriendRequest = useCallback(
    (userId: string, friendId: string) => {
      if (userProfile) {
        setUserProfileState({
          ...userProfile,
          friends: [...new Set([...userProfile.friends, friendId])],
          friendRequests: userProfile.friendRequests.filter((id) => id !== friendId),
        })
      }
    },
    [userProfile],
  )

  const rejectFriendRequest = useCallback(
    (userId: string, friendId: string) => {
      if (userProfile) {
        setUserProfileState({
          ...userProfile,
          friendRequests: userProfile.friendRequests.filter((id) => id !== friendId),
        })
      }
    },
    [userProfile],
  )

  const removeFriend = useCallback(
    (userId: string, friendId: string) => {
      if (userProfile) {
        setUserProfileState({
          ...userProfile,
          friends: userProfile.friends.filter((id) => id !== friendId),
        })
      }
    },
    [userProfile],
  )

  const value: ChatContextType = {
    conversations,
    currentConversation,
    setCurrentConversation,
    createConversation,
    getConversationMessages,
    messages,
    addMessage,
    markMessageAsRead,
    deleteMessage,
    userProfile,
    setUserProfile,
    generateShareLink,
    sendFriendRequest,
    acceptFriendRequest,
    rejectFriendRequest,
    removeFriend,
  }

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>
}

export function useChat() {
  const context = useContext(ChatContext)
  if (context === undefined) {
    throw new Error("useChat must be used within a ChatProvider")
  }
  return context
}
