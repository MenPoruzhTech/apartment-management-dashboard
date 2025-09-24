import { PaymentHistory } from "@/components/resident/payments/payment-history"
import { PaymentMethods } from "@/components/resident/payments/payment-methods"
import { OutstandingBills } from "@/components/resident/payments/outstanding-bills"
import { PaymentStats } from "@/components/resident/payments/payment-stats"

export default function PaymentsPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-balance">Payments</h1>
        <p className="text-muted-foreground text-pretty">
          Manage your maintenance payments, view history, and set up auto-pay.
        </p>
      </div>

      {/* Payment Stats */}
      <PaymentStats />

      {/* Outstanding Bills */}
      <OutstandingBills />

      {/* Payment Methods & History */}
      <div className="grid gap-6 lg:grid-cols-2">
        <PaymentMethods />
        <PaymentHistory />
      </div>
    </div>
  )
}
