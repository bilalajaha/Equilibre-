"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { CreditCard, Smartphone, Bitcoin, Check, ArrowLeft, X } from "lucide-react"
import { BankCardForm, type BankCardData } from "./payment-forms/bank-card-form"
import { ApplePayForm } from "./payment-forms/apple-pay-form"
import { CryptoForm, type CryptoData } from "./payment-forms/crypto-form"

interface PaymentModalProps {
  isOpen: boolean
  onClose: () => void
  plan: "monthly" | "yearly"
  price: string
}

export function PaymentModal({ isOpen, onClose, plan, price }: PaymentModalProps) {
  const [selectedPayment, setSelectedPayment] = useState<string | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const [showSuccessMessage, setShowSuccessMessage] = useState(false)

  const paymentMethods = [
    {
      id: "card",
      name: "Bank Card",
      description: "Credit or Debit Card",
      icon: CreditCard,
    },
    {
      id: "apple-pay",
      name: "Apple Pay",
      description: "Fast and secure",
      icon: Smartphone,
    },
    {
      id: "crypto",
      name: "Cryptocurrency",
      description: "Bitcoin, Ethereum, etc.",
      icon: Bitcoin,
    },
  ]

  const handleBankCardSubmit = async (data: BankCardData) => {
    setIsProcessing(true)
    await new Promise((resolve) => setTimeout(resolve, 2000))

    addUserNotification({
      title: "Payment Completed Successfully",
      message: "Your Premium subscription has been activated successfully.",
      type: "payment",
    })

    setShowSuccessMessage(true)
    setIsProcessing(false)

    setTimeout(() => {
      onClose()
      setSelectedPayment(null)
      setShowSuccessMessage(false)
    }, 2000)
  }

  const handleApplePaySubmit = async () => {
    addUserNotification({
      title: "Premium Plan Activated",
      message: "Your Premium plan is now active. Enjoy all the benefits!",
      type: "payment",
    })

    setShowSuccessMessage(true)

    setTimeout(() => {
      onClose()
      setSelectedPayment(null)
      setShowSuccessMessage(false)
    }, 2000)
  }

  const handleCryptoSubmit = async (data: CryptoData) => {
    setIsProcessing(true)
    await new Promise((resolve) => setTimeout(resolve, 2000))

    addUserNotification({
      title: "Premium Activation Pending",
      message: "Your Premium activation is being verified. This may take a few minutes.",
      type: "payment",
    })

    setShowSuccessMessage(true)
    setIsProcessing(false)

    setTimeout(() => {
      onClose()
      setSelectedPayment(null)
      setShowSuccessMessage(false)
    }, 2000)
  }

  const addUserNotification = (notification: any) => {
    const event = new CustomEvent("add-notification", { detail: notification })
    window.dispatchEvent(event)
  }

  const handleClose = () => {
    if (!isProcessing) {
      setSelectedPayment(null)
      setShowSuccessMessage(false)
      onClose()
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md md:max-w-lg bg-card/95 backdrop-blur-md border-border/50 p-4 sm:p-6">
        {showSuccessMessage ? (
          <div className="space-y-4 py-8">
            <div className="flex flex-col items-center justify-center text-center">
              <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mb-4 animate-in scale-in-50 duration-500">
                <Check className="w-8 h-8 text-accent" strokeWidth={3} />
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-2">Payment Completed Successfully</h2>
              <p className="text-muted-foreground mb-4">
                {selectedPayment === "crypto"
                  ? "Your transaction will be verified shortly."
                  : "Your Premium subscription is now active!"}
              </p>
              <div className="bg-muted/50 rounded-lg p-4 w-full text-left space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Plan</span>
                  <span className="font-medium">{plan === "monthly" ? "Monthly" : "Yearly"}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Amount</span>
                  <span className="font-medium text-primary">{price}</span>
                </div>
              </div>
            </div>
          </div>
        ) : selectedPayment ? (
          <>
            <DialogHeader className="space-y-2 sm:space-y-3">
              <div className="flex items-center justify-between">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSelectedPayment(null)}
                  className="h-6 w-6 p-0 -ml-2"
                  disabled={isProcessing}
                >
                  <ArrowLeft className="h-4 w-4" />
                </Button>
                <DialogTitle className="text-xl sm:text-2xl font-bold flex-1 text-center">
                  {paymentMethods.find((m) => m.id === selectedPayment)?.name}
                </DialogTitle>
                <div className="w-6" />
              </div>
              <DialogDescription className="text-sm sm:text-base text-center">
                {plan === "monthly" ? "Monthly Plan" : "Yearly Plan"} - {price}
              </DialogDescription>
            </DialogHeader>

            <div className="py-4 sm:py-6">
              {selectedPayment === "card" && (
                <BankCardForm onSubmit={handleBankCardSubmit} isProcessing={isProcessing} />
              )}
              {selectedPayment === "apple-pay" && (
                <ApplePayForm onSubmit={handleApplePaySubmit} isProcessing={isProcessing} />
              )}
              {selectedPayment === "crypto" && <CryptoForm onSubmit={handleCryptoSubmit} isProcessing={isProcessing} />}
            </div>
          </>
        ) : (
          <>
            <DialogHeader className="space-y-2 sm:space-y-3">
              <DialogTitle className="text-xl sm:text-2xl font-bold">
                Complete Your
                <span className="block bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Premium Subscription
                </span>
              </DialogTitle>
              <DialogDescription className="text-sm sm:text-base">
                {plan === "monthly" ? "Monthly Plan" : "Yearly Plan"} - {price}
                {plan === "yearly" && <span className="ml-2 text-primary font-medium">(Save 10%)</span>}
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-5 sm:space-y-6 py-4 sm:py-6">
              <div>
                <h3 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">Select Payment Method</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
                  {paymentMethods.map((method) => (
                    <Card
                      key={method.id}
                      className={`border cursor-pointer transition-all duration-300 hover:scale-105 ${
                        selectedPayment === method.id
                          ? "ring-2 ring-primary shadow-lg border-primary"
                          : "hover:border-primary/50"
                      }`}
                      onClick={() => setSelectedPayment(method.id)}
                    >
                      <CardContent className="p-3 sm:p-4">
                        <div className="flex flex-col items-center gap-2 text-center">
                          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                            <method.icon className="w-5 h-5 sm:w-6 sm:h-6" />
                          </div>
                          <div>
                            <h4 className="text-xs sm:text-sm font-semibold text-foreground">{method.name}</h4>
                            <p className="text-xs text-muted-foreground">{method.description}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              <div className="bg-muted/50 rounded-lg p-4 sm:p-5 space-y-2 sm:space-y-3">
                <div className="flex justify-between text-xs sm:text-sm">
                  <span className="text-muted-foreground">Plan</span>
                  <span className="font-medium text-foreground">{plan === "monthly" ? "Monthly" : "Yearly"}</span>
                </div>
                <div className="flex justify-between text-xs sm:text-sm">
                  <span className="text-muted-foreground">Price</span>
                  <span className="font-medium text-foreground">{price}</span>
                </div>
                {plan === "yearly" && (
                  <div className="flex justify-between text-xs sm:text-sm">
                    <span className="text-muted-foreground">Savings</span>
                    <span className="font-medium text-primary">$6 (10% OFF)</span>
                  </div>
                )}
                <div className="border-t border-border/50 pt-2 sm:pt-3 mt-2 sm:mt-3">
                  <div className="flex justify-between font-semibold text-sm sm:text-base">
                    <span>Total</span>
                    <span className="text-primary">{price}</span>
                  </div>
                </div>
              </div>

              <Button
                onClick={onClose}
                variant="outline"
                className="w-full h-9 sm:h-10 text-xs sm:text-sm bg-transparent"
              >
                <X className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-1.5 sm:mr-2" />
                Close
              </Button>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}
