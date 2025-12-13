import { PremiumHeader } from "@/components/shared/premium-header"
import { Card } from "@/components/ui/card"
import { GraduationCap } from "lucide-react"

export default function TeacherReportsPage() {
    return (
        <div className="space-y-6 pb-10">
            <PremiumHeader
                title="Certification & Reports"
                subtitle="Generate certificates and view performance analytics."
            />

            <Card className="flex items-center justify-center p-12 bg-white/50 border-dashed rounded-3xl">
                <div className="text-center space-y-4">
                    <div className="w-16 h-16 bg-blue-50 text-blue-500 rounded-full flex items-center justify-center mx-auto">
                        <GraduationCap className="w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-700">Certification Module Loading...</h3>
                    <p className="text-slate-500 max-w-md mx-auto">
                        Certificate generation is now available in the dedicated <a href="/certification" className="text-blue-600 hover:underline">Certification Module</a>.
                    </p>
                    <a href="/certification" className="inline-flex items-center justify-center rounded-xl text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 bg-blue-600 text-white shadow hover:bg-blue-700 h-9 px-4 py-2">
                        Go to Certification
                    </a>
                </div>
            </Card>
        </div>
    )
}
