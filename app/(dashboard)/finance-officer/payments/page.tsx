import { PremiumHeader } from "@/components/shared/premium-header"
import { Card } from "@/components/ui/card"
import { Wallet } from "lucide-react"

export default function PaymentsPage() {
    return (
        <div className="space-y-6 pb-10">
            <PremiumHeader
                title="Payments & Refunds"
                subtitle="Record offline payments and process refunds."
            />

            <Card className="flex items-center justify-center p-12 bg-white/50 border-dashed rounded-3xl">
                <div className="text-center space-y-4">
                    <div className="w-16 h-16 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mx-auto">
                        <Wallet className="w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-700">Transactions Module</h3>
                    <p className="text-slate-500 max-w-md mx-auto">
                        Detailed transaction logs and payment gateway integrations will be displayed here.
                    </p>
                </div>
            </Card>
        </div>
    )
}
