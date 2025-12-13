import { PremiumHeader } from "@/components/shared/premium-header"
import { Card } from "@/components/ui/card"
import { Building2 } from "lucide-react"

export default function FranchiseFinancePage() {
    return (
        <div className="space-y-6 pb-10">
            <PremiumHeader
                title="Franchise Finances"
                subtitle="Monitor profit sharing and franchise-wise collections."
            />

            <Card className="flex items-center justify-center p-12 bg-white/50 border-dashed rounded-3xl">
                <div className="text-center space-y-4">
                    <div className="w-16 h-16 bg-blue-50 text-blue-500 rounded-full flex items-center justify-center mx-auto">
                        <Building2 className="w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-700">Franchise Ledger</h3>
                    <p className="text-slate-500 max-w-md mx-auto">
                        Calculators for profit sharing and monthly settlement sheets will be available here.
                    </p>
                </div>
            </Card>
        </div>
    )
}
