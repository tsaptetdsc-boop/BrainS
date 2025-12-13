import { PremiumHeader } from "@/components/shared/premium-header"
import { ReportsOverview } from "@/components/super-admin/reports-overview"

export default function ReportsPage() {
    return (
        <div className="space-y-6 pb-10">
            <PremiumHeader
                title="Reports & Analytics"
                subtitle="Data insights, revenue tracking, and growth metrics."
            />

            <ReportsOverview />
        </div>
    )
}
