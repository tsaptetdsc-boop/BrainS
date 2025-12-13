import { PremiumHeader } from "@/components/shared/premium-header"
import { ParentDashboardSummary } from "@/components/parents/dashboard-summary"
import { ParentingModules } from "@/components/parents/parenting-modules"
import { FeeOverview } from "@/components/parents/fee-overview"
import { StudentDashboardSummary } from "@/components/students/student-dashboard-summary"
import { LSRWPanel } from "@/components/students/lsrw-panel"
import { MontessoriProgress } from "@/components/students/montessori-progress"

export default function ParentsPage() {
    return (
        <div className="space-y-6 pb-10">
            <PremiumHeader
                title="Family Administration"
                subtitle="Unified view for parenting guidance and student academic progress."
            />

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">

                {/* LEFT COLUMN: PARENT ADMIN */}
                <div className="space-y-6">
                    <div className="flex items-center gap-4 mb-2">
                        <div className="h-px bg-indigo-200 flex-1"></div>
                        <span className="text-sm font-bold text-indigo-500 uppercase tracking-widest bg-indigo-50 px-3 py-1 rounded-full">Parent Panel</span>
                        <div className="h-px bg-indigo-200 flex-1"></div>
                    </div>

                    <ParentDashboardSummary />
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-6">
                        <ParentingModules />
                        <FeeOverview />
                    </div>
                </div>

                {/* RIGHT COLUMN: STUDENT ADMIN */}
                <div className="space-y-6">
                    <div className="flex items-center gap-4 mb-2">
                        <div className="h-px bg-blue-200 flex-1"></div>
                        <span className="text-sm font-bold text-blue-500 uppercase tracking-widest bg-blue-50 px-3 py-1 rounded-full">Student Panel</span>
                        <div className="h-px bg-blue-200 flex-1"></div>
                    </div>

                    <StudentDashboardSummary />
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-6">
                        <LSRWPanel />
                        <MontessoriProgress />
                    </div>
                </div>

            </div>
        </div>
    )
}
