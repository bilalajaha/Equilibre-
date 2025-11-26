"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Bitcoin, Lock } from "lucide-react"

interface CryptoFormProps {
  onSubmit: (data: CryptoData) => void
  isProcessing: boolean
}

export interface CryptoData {
  cryptoType: string
  walletAddress: string
  amount: string
}

export function CryptoForm({ onSubmit, isProcessing }: CryptoFormProps) {
  const [formData, setFormData] = useState<CryptoData>({
    cryptoType: "bitcoin",
    walletAddress: "",
    amount: "",
  })

  const [errors, setErrors] = useState<Record<string, string>>({})

  const cryptoOptions = [
    { value: "bitcoin", label: "Bitcoin (BTC)" },
    { value: "ethereum", label: "Ethereum (ETH)" },
    { value: "usdc", label: "USD Coin (USDC)" },
    { value: "usdt", label: "Tether (USDT)" },
  ]

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.walletAddress.trim()) newErrors.walletAddress = "Wallet address is required"
    else if (formData.walletAddress.length < 26) newErrors.walletAddress = "Invalid wallet address"

    if (!formData.amount.trim()) newErrors.amount = "Amount is required"
    else if (isNaN(Number.parseFloat(formData.amount)) || Number.parseFloat(formData.amount) <= 0)
      newErrors.amount = "Amount must be a valid number"

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (validateForm()) {
      onSubmit(formData)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-lg p-4 flex items-center gap-3 border border-primary/20">
        <Bitcoin className="w-5 h-5 text-primary flex-shrink-0" />
        <p className="text-sm text-foreground">Send cryptocurrency to complete your payment</p>
      </div>

      <div>
        <label className="text-sm font-medium text-foreground mb-2 block">Cryptocurrency</label>
        <select
          value={formData.cryptoType}
          onChange={(e) => setFormData({ ...formData, cryptoType: e.target.value })}
          disabled={isProcessing}
          className="w-full px-3 py-2 rounded-md border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
        >
          {cryptoOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="text-sm font-medium text-foreground mb-2 block">Wallet Address</label>
        <Input
          placeholder="Enter your wallet address"
          value={formData.walletAddress}
          onChange={(e) => setFormData({ ...formData, walletAddress: e.target.value })}
          disabled={isProcessing}
          className={errors.walletAddress ? "border-destructive" : ""}
        />
        {errors.walletAddress && <p className="text-xs text-destructive mt-1">{errors.walletAddress}</p>}
      </div>

      <div>
        <label className="text-sm font-medium text-foreground mb-2 block">Amount</label>
        <div className="flex gap-2">
          <Input
            placeholder="0.00"
            type="number"
            step="0.0001"
            value={formData.amount}
            onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
            disabled={isProcessing}
            className={errors.amount ? "border-destructive" : ""}
          />
          <div className="px-3 py-2 rounded-md border border-input bg-muted text-foreground text-sm flex items-center">
            {formData.cryptoType.toUpperCase()}
          </div>
        </div>
        {errors.amount && <p className="text-xs text-destructive mt-1">{errors.amount}</p>}
      </div>

      <Card className="bg-muted/50 border-border/50 p-4">
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Equivalent USD:</span>
            <span className="font-medium text-foreground">
              ~${(Number.parseFloat(formData.amount) * 50000).toFixed(2)}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Network Fee:</span>
            <span className="font-medium text-foreground">Varies by network</span>
          </div>
        </div>
      </Card>

      <div className="bg-muted/50 rounded-lg p-3 flex items-center gap-2 text-xs text-muted-foreground">
        <Lock className="w-4 h-4 flex-shrink-0" />
        <span>Transaction will be verified on the blockchain</span>
      </div>

      <Button type="submit" disabled={isProcessing} className="w-full h-10 font-semibold">
        {isProcessing ? "Processing..." : "Confirm Payment"}
      </Button>
    </form>
  )
}
