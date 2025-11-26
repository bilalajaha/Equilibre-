"use client"

import { useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertTriangle } from "lucide-react"

interface LogoutConfirmationModalProps {
  isOpen: boolean
  onConfirm: () => void
  onCancel: () => void
}

export function LogoutConfirmationModal({ isOpen, onConfirm, onCancel }: LogoutConfirmationModalProps) {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onCancel()
      }
    }

    if (isOpen) {
      document.addEventListener("keydown", handleEscape)
      // Prevent body scroll when modal is open
      document.body.style.overflow = "hidden"
    }

    return () => {
      document.removeEventListener("keydown", handleEscape)
      document.body.style.overflow = "unset"
    }
  }, [isOpen, onCancel])

  // Focus trap: focus the first button when modal opens
  useEffect(() => {
    if (isOpen) {
      const firstButton = document.querySelector("[data-logout-cancel]") as HTMLButtonElement
      firstButton?.focus()
    }
  }, [isOpen])

  if (!isOpen) return null

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/50 z-50 backdrop-blur-sm" onClick={onCancel} />

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <Card
          className="w-full max-w-md shadow-2xl border-border/50 bg-card"
          role="alertdialog"
          aria-modal="true"
          aria-labelledby="logout-title"
          aria-describedby="logout-description"
          onClick={(e) => e.stopPropagation()}
        >
          <CardHeader className="pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-red-500/10 flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-red-500" />
              </div>
              <CardTitle id="logout-title" className="text-xl">
                Confirmer la déconnexion
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <p id="logout-description" className="text-muted-foreground">
              Êtes-vous sûr de vouloir vous déconnecter ? Vous devrez vous reconnecter pour accéder à votre tableau de
              bord.
            </p>
            <div className="flex gap-3 justify-end">
              <Button
                variant="outline"
                onClick={onCancel}
                data-logout-cancel
                className="focus:ring-2 focus:ring-primary focus:ring-offset-2 bg-transparent"
              >
                Annuler
              </Button>
              <Button
                variant="destructive"
                onClick={onConfirm}
                className="bg-red-500 hover:bg-red-600 focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
              >
                Confirmer la déconnexion
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  )
}
