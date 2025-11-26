"use client"

import { Dialog, DialogContent } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"
import { PremiumSubscription } from "./premium-subscription"

interface PremiumModalProps {
  isOpen: boolean
  onClose: () => void
}

export function PremiumModal({ isOpen, onClose }: PremiumModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        className="
          w-[95%] max-w-[800px] 
          sm:w-[90%] sm:max-w-[600px] 
          md:w-full md:max-w-[800px]
          max-h-[85vh] sm:max-h-[90vh]
          p-0 border-0 
          bg-card rounded-[16px]
          shadow-lg
          overflow-hidden
          animate-in fade-in-0 zoom-in-95 duration-300
        "
      >
        <div className="sticky top-0 z-50 flex items-center justify-between px-6 py-5 border-b border-border bg-card">
          <h2 className="text-2xl md:text-2xl font-semibold text-foreground">Abonnement Premium</h2>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="h-6 w-6 p-0 hover:bg-muted rounded-md transition-colors"
            aria-label="Fermer la fenêtre premium"
          >
            <X className="h-6 w-6 text-muted-foreground hover:text-foreground" strokeWidth={2} />
          </Button>
        </div>

        <div className="overflow-y-auto max-h-[calc(85vh-70px)] sm:max-h-[calc(90vh-70px)]">
          <PremiumSubscription />
        </div>
      </DialogContent>
    </Dialog>
  )
}
