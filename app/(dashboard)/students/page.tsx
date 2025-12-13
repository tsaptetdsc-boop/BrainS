import { PremiumHeader } from "@/components/shared/premium-header"

export default function StudentsPage() {
    return (
        <div className="space-y-6">
            <PremiumHeader
                title="Students"
                subtitle="View student progress and profiles."
            />
            <div className="p-6 bg-white rounded-2xl border shadow-sm h-[60vh] flex items-center justify-center">
                <div className="text-center space-y-2">
                    <h3 className="text-lg font-semibold text-slate-800">Coming Soon</h3>
                    <p className="text-slate-500">Student dashboard is under development.</p>
                </div>
            </div>
        </div>
    )
}
