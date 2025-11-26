"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Mic, Square, Play, Trash2 } from "lucide-react"

interface VoiceRecorderProps {
  onSend: (duration: number) => void
}

export function VoiceRecorder({ onSend }: VoiceRecorderProps) {
  const [isRecording, setIsRecording] = useState(false)
  const [recordingTime, setRecordingTime] = useState(0)
  const [hasRecording, setHasRecording] = useState(false)
  const recordingIntervalRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    if (isRecording) {
      recordingIntervalRef.current = setInterval(() => {
        setRecordingTime((prev) => prev + 1)
      }, 1000)
    } else {
      if (recordingIntervalRef.current) {
        clearInterval(recordingIntervalRef.current)
      }
    }

    return () => {
      if (recordingIntervalRef.current) {
        clearInterval(recordingIntervalRef.current)
      }
    }
  }, [isRecording])

  const handleStartRecording = () => {
    setIsRecording(true)
    setRecordingTime(0)
    setHasRecording(true)
  }

  const handleStopRecording = () => {
    setIsRecording(false)
  }

  const handleSend = () => {
    onSend(recordingTime)
    setRecordingTime(0)
    setHasRecording(false)
  }

  const handleClear = () => {
    setRecordingTime(0)
    setHasRecording(false)
  }

  if (hasRecording) {
    return (
      <div className="flex items-center gap-2 px-3 py-2 rounded-full bg-primary/10 border border-primary/30">
        <Play className="w-4 h-4 text-primary" />
        <span className="text-sm font-semibold text-primary">{recordingTime}s</span>
        <Button size="sm" variant="ghost" onClick={handleClear} className="ml-auto hover:bg-destructive/10">
          <Trash2 className="w-4 h-4" />
        </Button>
      </div>
    )
  }

  if (isRecording) {
    return (
      <div className="flex items-center gap-2 px-3 py-2 rounded-full bg-destructive/10 border border-destructive/30 animate-pulse">
        <Mic className="w-4 h-4 text-destructive animate-pulse" />
        <span className="text-sm font-semibold text-destructive">{recordingTime}s</span>
        <Button size="sm" variant="ghost" onClick={handleStopRecording} className="ml-auto hover:bg-destructive/20">
          <Square className="w-4 h-4" />
        </Button>
      </div>
    )
  }

  return (
    <Button variant="ghost" size="sm" onClick={handleStartRecording} className="hover:bg-primary/10 transition-colors">
      <Mic className="w-4 h-4" />
    </Button>
  )
}
