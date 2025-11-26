"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { CreditCard, Lock } from "lucide-react"

interface BankCardFormProps {
  onSubmit: (data: BankCardData) => void
  isProcessing: boolean
}

export interface BankCardData {
  fullName: string
  cardNumber: string
  expiryDate: string
  cvv: string
}

export function BankCardForm({ onSubmit, isProcessing }: BankCardFormProps) {
  const [formData, setFormData] = useState<BankCardData>({
    fullName: "",
    cardNumber: "",
    expiryDate: "",
    cvv: "",
  })

  const [errors, setErrors] = useState<Record<string, string>>({})

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.fullName.trim()) newErrors.fullName = "Full name is required"
    if (!formData.cardNumber.trim()) newErrors.cardNumber = "Card number is required"
    else if (formData.cardNumber.replace(/\s/g, "").length !== 16)
      newErrors.cardNumber = "Card number must be 16 digits"

    if (!formData.expiryDate.trim()) newErrors.expiryDate = "Expiry date is required"
    else if (!/^\d{2}\/\d{2}$/.test(formData.expiryDate)) newErrors.expiryDate = "Format: MM/YY"

    if (!formData.cvv.trim()) newErrors.cvv = "CVV is required"
    else if (formData.cvv.length !== 3) newErrors.cvv = "CVV must be 3 digits"

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (validateForm()) {
      onSubmit(formData)
    }
  }

  const formatCardNumber = (value: string) => {
    const cleaned = value.replace(/\D/g, "").slice(0, 16)
    return cleaned.replace(/(\d{4})/g, "$1 ").trim()
  }

  const formatExpiryDate = (value: string) => {
    const cleaned = value.replace(/\D/g, "").slice(0, 4)
    if (cleaned.length >= 2) {
      return `${cleaned.slice(0, 2)}/${cleaned.slice(2)}`
    }
    return cleaned
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-lg p-4 flex items-center gap-3 border border-primary/20">
        <CreditCard className="w-5 h-5 text-primary flex-shrink-0" />
        <p className="text-sm text-foreground">Enter your card details securely</p>
      </div>

      <div>
        <label className="text-sm font-medium text-foreground mb-2 block">Full Name</label>
        <Input
          placeholder="John Doe"
          value={formData.fullName}
          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
          disabled={isProcessing}
          className={errors.fullName ? "border-destructive" : ""}
        />
        {errors.fullName && <p className="text-xs text-destructive mt-1">{errors.fullName}</p>}
      </div>

      <div>
        <label className="text-sm font-medium text-foreground mb-2 block">Card Number</label>
        <Input
          placeholder="1234 5678 9012 3456"
          value={formData.cardNumber}
          onChange={(e) => setFormData({ ...formData, cardNumber: formatCardNumber(e.target.value) })}
          disabled={isProcessing}
          className={errors.cardNumber ? "border-destructive" : ""}
        />
        {errors.cardNumber && <p className="text-xs text-destructive mt-1">{errors.cardNumber}</p>}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-sm font-medium text-foreground mb-2 block">Expiry Date</label>
          <Input
            placeholder="MM/YY"
            value={formData.expiryDate}
            onChange={(e) => setFormData({ ...formData, expiryDate: formatExpiryDate(e.target.value) })}
            disabled={isProcessing}
            className={errors.expiryDate ? "border-destructive" : ""}
          />
          {errors.expiryDate && <p className="text-xs text-destructive mt-1">{errors.expiryDate}</p>}
        </div>

        <div>
          <label className="text-sm font-medium text-foreground mb-2 block">CVV</label>
          <Input
            placeholder="123"
            type="password"
            value={formData.cvv}
            onChange={(e) => setFormData({ ...formData, cvv: e.target.value.replace(/\D/g, "").slice(0, 3) })}
            disabled={isProcessing}
            className={errors.cvv ? "border-destructive" : ""}
          />
          {errors.cvv && <p className="text-xs text-destructive mt-1">{errors.cvv}</p>}
        </div>
      </div>

      <div className="bg-muted/50 rounded-lg p-3 flex items-center gap-2 text-xs text-muted-foreground">
        <Lock className="w-4 h-4 flex-shrink-0" />
        <span>Your payment information is encrypted and secure</span>
      </div>

      <Button type="submit" disabled={isProcessing} className="w-full h-10 font-semibold">
        {isProcessing ? "Processing..." : "Confirm Payment"}
      </Button>
    </form>
  )
}
