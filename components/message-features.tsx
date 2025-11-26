"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { ImageIcon, Send } from "lucide-react"

interface MessageFeaturesProps {
  conversationId: string
  onMessageSent?: () => void
}

export function ImageUploadModal({
  isOpen,
  onClose,
  onSend,
}: {
  isOpen: boolean
  onClose: () => void
  onSend: (imageUrl: string) => void
}) {
  const [preview, setPreview] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        setPreview(event.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSend = () => {
    if (preview) {
      onSend(preview)
      setPreview(null)
      onClose()
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="glass-card border-border/30">
        <DialogHeader>
          <DialogTitle>Share Image</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div
            className="border-2 border-dashed border-border/50 rounded-2xl p-8 text-center cursor-pointer hover:bg-primary/5 transition-colors"
            onClick={() => fileInputRef.current?.click()}
          >
            {preview ? (
              <img src={preview || "/placeholder.svg"} alt="Preview" className="max-h-64 mx-auto rounded-lg" />
            ) : (
              <div className="space-y-2">
                <ImageIcon className="w-8 h-8 mx-auto text-muted-foreground" />
                <p className="text-sm text-muted-foreground">Click to select an image</p>
              </div>
            )}
            <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileSelect} className="hidden" />
          </div>

          <div className="flex gap-2">
            <Button variant="outline" onClick={onClose} className="flex-1 bg-transparent">
              Cancel
            </Button>
            <Button onClick={handleSend} disabled={!preview} className="glass-button flex-1">
              <Send className="w-4 h-4 mr-2" />
              Send Image
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export function VoiceRecorder({
  isOpen,
  onClose,
  onSend,
}: {
  isOpen: boolean
  onClose: () => void
  onSend: (voiceUrl: string) => void
}) {
  const [isRecording, setIsRecording] = useState(false)
  const [recordingTime, setRecordingTime] = useState(0)
  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const chunksRef = useRef<Blob[]>([])

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const mediaRecorder = new MediaRecorder(stream)

      mediaRecorder.ondataavailable = (e) => {
        chunksRef.current.push(e.data)
      }

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: "audio/mp3" })
        const url = URL.createObjectURL(blob)
        onSend(url)
        chunksRef.current = []
        setRecordingTime(0)
        onClose()
      }

      mediaRecorderRef.current = mediaRecorder
      mediaRecorder.start()
      setIsRecording(true)

      // Timer
      const interval = setInterval(() => {
        setRecordingTime((prev) => prev + 1)
      }, 1000)

      return () => clearInterval(interval)
    } catch (error) {
      console.error("Error accessing microphone:", error)
    }
  }

  const stopRecording = () => {
    if (mediaRecorderRef.current) {
      mediaRecorderRef.current.stop()
      mediaRecorderRef.current.stream.getTracks().forEach((track) => track.stop())
      setIsRecording(false)
    }
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="glass-card border-border/30">
        <DialogHeader>
          <DialogTitle>Record Voice Message</DialogTitle>
        </DialogHeader>

        <div className="space-y-6 py-8">
          <div className="text-center">
            <div className="text-4xl font-bold text-primary mb-4">{formatTime(recordingTime)}</div>
            <div className="flex gap-4 justify-center">
              {!isRecording ? (
                <Button onClick={startRecording} className="glass-button rounded-full w-16 h-16 p-0">
                  <div className="w-6 h-6 bg-white rounded-full" />
                </Button>
              ) : (
                <Button
                  onClick={stopRecording}
                  className="rounded-full w-16 h-16 p-0 bg-destructive/20 hover:bg-destructive/30"
                >
                  <div className="w-4 h-4 bg-destructive rounded" />
                </Button>
              )}
            </div>
          </div>

          <div className="flex gap-2">
            <Button variant="outline" onClick={onClose} className="flex-1 bg-transparent">
              Cancel
            </Button>
            <Button onClick={stopRecording} disabled={!isRecording} className="glass-button flex-1">
              Send
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export function ActivityShareModal({
  isOpen,
  onClose,
  onSend,
}: {
  isOpen: boolean
  onClose: () => void
  onSend: (activity: { type: string; title: string; details: string; icon: string }) => void
}) {
  const [selectedActivity, setSelectedActivity] = useState<string | null>(null)

  const activities = [
    { type: "workout", title: "Completed Workout", icon: "💪", details: "30 min - 250 cal burned" },
    { type: "meal", title: "Healthy Meal", icon: "🥗", details: "Grilled chicken with vegetables" },
    { type: "streak", title: "7-Day Streak", icon: "🔥", details: "Keep up the great work!" },
  ]

  const handleSend = () => {
    const activity = activities.find((a) => a.type === selectedActivity)
    if (activity) {
      onSend(activity)
      setSelectedActivity(null)
      onClose()
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="glass-card border-border/30">
        <DialogHeader>
          <DialogTitle>Share Daily Activity</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {activities.map((activity) => (
            <button
              key={activity.type}
              onClick={() => setSelectedActivity(activity.type)}
              className={`w-full p-4 rounded-2xl border-2 transition-all ${
                selectedActivity === activity.type
                  ? "border-primary bg-primary/10"
                  : "border-border/30 hover:border-primary/50"
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">{activity.icon}</span>
                <div className="text-left">
                  <p className="font-semibold">{activity.title}</p>
                  <p className="text-sm text-muted-foreground">{activity.details}</p>
                </div>
              </div>
            </button>
          ))}

          <div className="flex gap-2">
            <Button variant="outline" onClick={onClose} className="flex-1 bg-transparent">
              Cancel
            </Button>
            <Button onClick={handleSend} disabled={!selectedActivity} className="glass-button flex-1">
              <Send className="w-4 h-4 mr-2" />
              Share
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
