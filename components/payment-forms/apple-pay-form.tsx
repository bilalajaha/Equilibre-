"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Smartphone, Check } from "lucide-react"

interface ApplePayFormProps {
  onSubmit: () => void
  isProcessing: boolean
}

export function ApplePayForm({ onSubmit, isProcessing }: ApplePayFormProps) {
  const [step, setStep] = useState<"initial" | "processing" | "complete">("initial")

  const handleApplePayClick = () => {
    setStep("processing")
    setTimeout(() => {
      setStep("complete")
      setTimeout(() => {
        onSubmit()
      }, 1500)
    }, 2000)
  }

  if (step === "complete") {
    return (
      <div className="space-y-4">
        <div className="bg-accent/10 rounded-lg p-6 flex flex-col items-center justify-center text-center border border-accent/20">
          <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mb-4 animate-in scale-in-50 duration-500">
            <Check className="w-8 h-8 text-accent" strokeWidth={3} />
          </div>
          <h3 className="text-lg font-semibold text-foreground mb-2">Payment Successful!</h3>
          <p className="text-sm text-muted-foreground">Your Apple Pay transaction has been completed.</p>
        </div>
      </div>
    )
  }

  if (step === "processing") {
    return (
      <div className="space-y-4">
        <div className="bg-primary/10 rounded-lg p-6 flex flex-col items-center justify-center text-center border border-primary/20">
          <div className="w-12 h-12 border-4 border-primary/30 border-t-primary rounded-full animate-spin mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">Processing Payment</h3>
          <p className="text-sm text-muted-foreground">Completing your Apple Pay transaction...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-lg p-4 flex items-center gap-3 border border-primary/20">
        <Smartphone className="w-5 h-5 text-primary flex-shrink-0" />
        <p className="text-sm text-foreground">Click below to complete payment with Apple Pay</p>
      </div>

      <Card className="border-2 border-primary/30 bg-primary/5 hover:bg-primary/10 transition-colors cursor-pointer">
        <CardContent className="p-6">
          <div className="flex flex-col items-center justify-center text-center">
            <div className="w-16 h-16 bg-black rounded-lg flex items-center justify-center mb-4">
              <span className="text-white font-bold text-2xl">Pay</span>
            </div>
            <p className="text-sm font-medium text-foreground">Apple Pay</p>
            <p className="text-xs text-muted-foreground mt-1">Fast and secure payment</p>
          </div>
        </CardContent>
      </Card>

      <Button
        onClick={handleApplePayClick}
        disabled={isProcessing}
        className="w-full h-10 font-semibold bg-black hover:bg-black/90 text-white"
      >
        {isProcessing ? "Processing..." : "Pay with Apple Pay"}
      </Button>

      <p className="text-xs text-muted-foreground text-center">
        You will be redirected to complete your payment securely
      </p>
    </div>
  )
}
