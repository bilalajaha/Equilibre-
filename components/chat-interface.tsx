"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { useChat } from "@/hooks/use-chat"
import { useAuth } from "@/hooks/use-auth"
import { Send, Mic, Paperclip, Smile, X, Phone, Video, MoreVertical, Eye, EyeOff, Copy, Check } from "lucide-react"

interface ChatInterfaceProps {
  conversationId?: string
  onClose?: () => void
}

export function ChatInterface({ conversationId, onClose }: ChatInterfaceProps) {
  const { user } = useAuth()
  const { conversations, messages, addMessage, currentConversation, setCurrentConversation } = useChat()
  const [messageText, setMessageText] = useState("")
  const [isRecording, setIsRecording] = useState(false)
  const [recordingTime, setRecordingTime] = useState(0)
  const [viewedOnceImages, setViewedOnceImages] = useState<Set<string>>(new Set())
  const [copiedMessageId, setCopiedMessageId] = useState<string | null>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const recordingIntervalRef = useRef<NodeJS.Timeout | null>(null)

  const conversation = conversationId ? conversations.find((c) => c.id === conversationId) : currentConversation

  const conversationMessages = conversation ? messages[conversation.id] || [] : []

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [conversationMessages])

  useEffect(() => {
    if (isRecording) {
      recordingIntervalRef.current = setInterval(() => {
        setRecordingTime((prev) => prev + 1)
      }, 1000)
    } else {
      if (recordingIntervalRef.current) {
        clearInterval(recordingIntervalRef.current)
      }
      setRecordingTime(0)
    }

    return () => {
      if (recordingIntervalRef.current) {
        clearInterval(recordingIntervalRef.current)
      }
    }
  }, [isRecording])

  const handleSendMessage = () => {
    if (!messageText.trim() || !conversation || !user) return

    addMessage(conversation.id, {
      senderId: user.email,
      senderName: user.name,
      content: messageText,
      type: "text",
      timestamp: new Date().toISOString(),
      isRead: false,
    })

    setMessageText("")
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const handleVoiceRecord = () => {
    setIsRecording(!isRecording)
    if (!isRecording) {
      // Start recording
      console.log("Recording started")
    } else {
      // Stop recording and send
      if (conversation && user) {
        addMessage(conversation.id, {
          senderId: user.email,
          senderName: user.name,
          content: `Voice message (${recordingTime}s)`,
          type: "voice",
          timestamp: new Date().toISOString(),
          isRead: false,
          voiceUrl: "data:audio/mp3;base64,", // Placeholder
        })
      }
      setIsRecording(false)
    }
  }

  const handleViewOnceImage = (messageId: string) => {
    setViewedOnceImages((prev) => new Set([...prev, messageId]))
  }

  const handleCopyMessage = (content: string, messageId: string) => {
    navigator.clipboard.writeText(content)
    setCopiedMessageId(messageId)
    setTimeout(() => setCopiedMessageId(null), 2000)
  }

  if (!conversation) {
    return (
      <div className="flex items-center justify-center h-full glass-card rounded-3xl">
        <div className="text-center">
          <p className="text-muted-foreground mb-4">Select a conversation to start chatting</p>
          <Button className="glass-button">Start New Chat</Button>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col h-full glass-card rounded-3xl overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border/30 backdrop-blur-sm bg-gradient-to-r from-primary/5 to-accent/5">
        <div className="flex items-center gap-3">
          <Avatar className="w-10 h-10 ring-2 ring-primary/30">
            <AvatarFallback className="bg-primary/20 text-primary font-semibold">
              {conversation.participantNames[0]?.charAt(0).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div>
            <h3 className="font-semibold text-foreground">{conversation.participantNames.join(", ")}</h3>
            <p className="text-xs text-muted-foreground">Active now</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" className="hover:bg-primary/10 transition-colors">
            <Phone className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="sm" className="hover:bg-primary/10 transition-colors">
            <Video className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="sm" className="hover:bg-primary/10 transition-colors">
            <MoreVertical className="w-4 h-4" />
          </Button>
          {onClose && (
            <Button variant="ghost" size="sm" onClick={onClose} className="hover:bg-destructive/10 transition-colors">
              <X className="w-4 h-4" />
            </Button>
          )}
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {conversationMessages.length === 0 ? (
          <div className="flex items-center justify-center h-full text-muted-foreground">
            <p>No messages yet. Start the conversation!</p>
          </div>
        ) : (
          conversationMessages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.senderId === user?.email ? "justify-end" : "justify-start"} group`}
            >
              <div
                className={`flex gap-2 max-w-xs ${message.senderId === user?.email ? "flex-row-reverse" : "flex-row"}`}
              >
                <Avatar className="w-8 h-8 flex-shrink-0 ring-1 ring-primary/20">
                  <AvatarFallback className="bg-primary/20 text-primary text-xs font-semibold">
                    {message.senderName.charAt(0).toUpperCase()}
                  </AvatarFallback>
                </Avatar>

                <div className="space-y-1">
                  <div
                    className={`rounded-2xl px-4 py-2 backdrop-blur-sm transition-all duration-300 ${
                      message.senderId === user?.email
                        ? "bg-gradient-to-br from-primary/40 to-primary/20 text-primary-foreground border border-primary/50 shadow-lg shadow-primary/20"
                        : "bg-gradient-to-br from-secondary/40 to-secondary/20 text-foreground border border-secondary/50 shadow-lg shadow-secondary/20"
                    }`}
                  >
                    {message.type === "text" && <p className="text-sm">{message.content}</p>}
                    {message.type === "voice" && (
                      <div className="flex items-center gap-2">
                        <Mic className="w-4 h-4" />
                        <span className="text-xs">{message.content}</span>
                      </div>
                    )}
                    {message.type === "image" && (
                      <div className="relative rounded-lg overflow-hidden">
                        {viewedOnceImages.has(message.id) ? (
                          <div className="w-32 h-32 bg-muted/50 flex items-center justify-center rounded-lg">
                            <EyeOff className="w-6 h-6 text-muted-foreground" />
                          </div>
                        ) : (
                          <div
                            className="relative cursor-pointer group/image"
                            onClick={() => handleViewOnceImage(message.id)}
                          >
                            <img
                              src={message.imageUrl || "/placeholder.svg"}
                              alt="Shared"
                              className="rounded-lg max-w-xs"
                            />
                            <div className="absolute inset-0 bg-black/0 group-hover/image:bg-black/20 transition-colors rounded-lg flex items-center justify-center">
                              <Eye className="w-6 h-6 text-white opacity-0 group-hover/image:opacity-100 transition-opacity" />
                            </div>
                            <span className="absolute top-2 right-2 px-2 py-1 rounded-full bg-black/50 text-white text-xs font-semibold">
                              View once
                            </span>
                          </div>
                        )}
                      </div>
                    )}
                    {message.type === "activity" && (
                      <div className="text-sm space-y-1">
                        <p className="font-semibold">{message.activityData?.title}</p>
                        <p className="text-xs opacity-90">{message.activityData?.details}</p>
                      </div>
                    )}
                    <p className="text-xs opacity-70 mt-1">
                      {new Date(message.timestamp).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>
                  </div>

                  <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => handleCopyMessage(message.content, message.id)}
                      className="h-6 px-2 text-xs hover:bg-primary/10"
                    >
                      {copiedMessageId === message.id ? (
                        <>
                          <Check className="w-3 h-3 mr-1" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3 mr-1" />
                          Copy
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 border-t border-border/30 backdrop-blur-sm bg-gradient-to-r from-primary/5 to-accent/5">
        <div className="flex items-end gap-2">
          <Button variant="ghost" size="sm" className="hover:bg-primary/10 transition-colors">
            <Paperclip className="w-4 h-4" />
          </Button>

          <div className="flex-1 flex items-center gap-2 bg-input/50 rounded-full px-4 py-2 backdrop-blur-sm border border-border/30 focus-within:border-primary/50 focus-within:bg-input/70 transition-all">
            <Input
              placeholder="Type a message..."
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              onKeyPress={handleKeyPress}
              className="border-0 bg-transparent placeholder-muted-foreground focus-visible:ring-0 focus-visible:outline-none"
            />
            <Button variant="ghost" size="sm" className="hover:bg-primary/10 transition-colors">
              <Smile className="w-4 h-4" />
            </Button>
          </div>

          <Button
            variant="ghost"
            size="sm"
            onClick={handleVoiceRecord}
            className={`hover:bg-primary/10 transition-all ${
              isRecording ? "bg-destructive/20 text-destructive animate-pulse" : ""
            }`}
            title={isRecording ? `Recording... ${recordingTime}s` : "Record voice message"}
          >
            <Mic className="w-4 h-4" />
            {isRecording && <span className="ml-1 text-xs font-semibold">{recordingTime}s</span>}
          </Button>

          <Button
            onClick={handleSendMessage}
            disabled={!messageText.trim()}
            className="glass-button rounded-full w-10 h-10 p-0 transition-all hover:scale-110"
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
