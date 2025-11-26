import { PremiumSubscription } from "@/components/premium-subscription"

export default function PremiumPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Background Effects */}
      <div className="health-background" />

      <PremiumSubscription />
    </div>
  )
}
