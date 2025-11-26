"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Paperclip, ImageIcon } from "lucide-react"

interface MediaUploadProps {
  onImageSelect: (file: File, isViewOnce: boolean) => void
  onVoiceRecord: (duration: number) => void
}

export function MediaUpload({ onImageSelect, onVoiceRecord }: MediaUploadProps) {
  const [showMediaMenu, setShowMediaMenu] = useState(false)
  const [isViewOnce, setIsViewOnce] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleImageClick = () => {
    fileInputRef.current?.click()
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      onImageSelect(file, isViewOnce)
      setShowMediaMenu(false)
      setIsViewOnce(false)
    }
  }

  return (
    <div className="relative">
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setShowMediaMenu(!showMediaMenu)}
        className="hover:bg-primary/10 transition-colors"
      >
        <Paperclip className="w-4 h-4" />
      </Button>

      {showMediaMenu && (
        <div className="absolute bottom-12 left-0 glass-card rounded-2xl p-2 space-y-1 w-48 z-50">
          <button
            onClick={handleImageClick}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-primary/10 transition-colors text-sm"
          >
            <ImageIcon className="w-4 h-4" />
            <span>Send Image</span>
          </button>

          <div className="px-3 py-2 flex items-center gap-2 text-xs">
            <input
              type="checkbox"
              id="view-once"
              checked={isViewOnce}
              onChange={(e) => setIsViewOnce(e.target.checked)}
              className="rounded"
            />
            <label htmlFor="view-once" className="cursor-pointer">
              View once only
            </label>
          </div>

          <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileSelect} className="hidden" />
        </div>
      )}
    </div>
  )
}
