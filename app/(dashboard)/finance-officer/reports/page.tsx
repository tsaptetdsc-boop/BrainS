import { PremiumHeader } from "@/components/shared/premium-header"
import { Card } from "@/components/ui/card"
import { BarChart3 } from "lucide-react"

export default function FinanceReportsPage() {
    return (
        <div className="space-y-6 pb-10">
            <PremiumHeader
                title="Financial Reports"
                subtitle="Generate monthly statements and revenue analytics."
            />

            <Card className="flex items-center justify-center p-12 bg-white/50 border-dashed rounded-3xl">
                <div className="text-center space-y-4">
                    <div className="w-16 h-16 bg-purple-50 text-purple-500 rounded-full flex items-center justify-center mx-auto">
                        <BarChart3 className="w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-700">Reporting Engine</h3>
                    <p className="text-slate-500 max-w-md mx-auto">
                        Advanced reporting tools with export to PDF/Excel functionality are coming soon.
                    </p>
                </div>
            </Card>
        </div>
    )
}
