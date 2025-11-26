"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Mail, CheckCircle } from "lucide-react"

interface ForgotPasswordModalProps {
  isOpen: boolean
  onClose: () => void
}

export function ForgotPasswordModal({ isOpen, onClose }: ForgotPasswordModalProps) {
  const [email, setEmail] = useState("")
  const [error, setError] = useState("")
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const emailInputRef = useRef<HTMLInputElement>(null)

  // Focus trap and reset state when modal opens
  useEffect(() => {
    if (isOpen) {
      setEmail("")
      setError("")
      setIsSubmitted(false)
      // Focus the email input when modal opens
      setTimeout(() => emailInputRef.current?.focus(), 100)
    }
  }, [isOpen])

  // Handle Escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose()
      }
    }
    document.addEventListener("keydown", handleEscape)
    return () => document.removeEventListener("keydown", handleEscape)
  }, [isOpen, onClose])

  const validateEmail = (email: string) => {
    if (!email.trim()) {
      return "L'email est requis"
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      return "Email invalide"
    }
    return ""
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const validationError = validateEmail(email)
    if (validationError) {
      setError(validationError)
      return
    }

    setIsLoading(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setIsLoading(false)
    setIsSubmitted(true)
  }

  const handleClose = () => {
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent
        className="sm:max-w-md"
        role="dialog"
        aria-modal="true"
        aria-labelledby="forgot-password-title"
        aria-describedby="forgot-password-description"
      >
        {!isSubmitted ? (
          <>
            <DialogHeader>
              <DialogTitle id="forgot-password-title" className="text-2xl font-bold">
                Mot de passe oublié ?
              </DialogTitle>
              <DialogDescription id="forgot-password-description" className="text-muted-foreground">
                Entrez votre adresse email et nous vous enverrons un lien pour réinitialiser votre mot de passe.
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="space-y-6 mt-4">
              <div className="space-y-2">
                <Label htmlFor="reset-email" className="text-sm font-medium">
                  Adresse email
                </Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    ref={emailInputRef}
                    id="reset-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value)
                      if (error) setError("")
                    }}
                    placeholder="votre@email.com"
                    className={`pl-10 h-12 ${error ? "border-red-500 focus:border-red-500" : ""}`}
                    aria-invalid={!!error}
                    aria-describedby={error ? "email-error" : undefined}
                  />
                </div>
                {error && (
                  <p id="email-error" className="text-sm text-red-500" role="alert">
                    {error}
                  </p>
                )}
              </div>

              <div className="flex gap-3 justify-end">
                <Button type="button" variant="outline" onClick={handleClose} disabled={isLoading}>
                  Annuler
                </Button>
                <Button
                  type="submit"
                  disabled={isLoading}
                  className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90"
                >
                  {isLoading ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Envoi...
                    </div>
                  ) : (
                    "Envoyer le lien"
                  )}
                </Button>
              </div>
            </form>
          </>
        ) : (
          <>
            <DialogHeader>
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-8 h-8 text-green-600 dark:text-green-400" />
                </div>
              </div>
              <DialogTitle id="forgot-password-title" className="text-2xl font-bold text-center">
                Email envoyé !
              </DialogTitle>
              <DialogDescription id="forgot-password-description" className="text-center text-muted-foreground">
                Nous avons envoyé un lien de réinitialisation à <strong className="text-foreground">{email}</strong>.
                Vérifiez votre boîte de réception et suivez les instructions.
              </DialogDescription>
            </DialogHeader>

            <div className="mt-6">
              <Button onClick={handleClose} className="w-full bg-gradient-to-r from-primary to-secondary">
                Compris
              </Button>
            </div>

            <p className="text-sm text-center text-muted-foreground mt-4">
              Vous n'avez pas reçu l'email ?{" "}
              <button
                type="button"
                onClick={() => setIsSubmitted(false)}
                className="text-primary hover:underline font-medium"
              >
                Renvoyer
              </button>
            </p>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}
