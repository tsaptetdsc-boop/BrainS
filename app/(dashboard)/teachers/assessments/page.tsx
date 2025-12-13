import { PremiumHeader } from "@/components/shared/premium-header"
import { Card } from "@/components/ui/card"
import { BookCheck } from "lucide-react"

export default function AssessmentsPage() {
    return (
        <div className="space-y-6 pb-10">
            <PremiumHeader
                title="Teacher Assessments"
                subtitle="Evaluate teacher performance and practical submissions."
            />

            <Card className="flex items-center justify-center p-12 bg-white/50 border-dashed rounded-3xl">
                <div className="text-center space-y-4">
                    <div className="w-16 h-16 bg-pink-50 text-pink-500 rounded-full flex items-center justify-center mx-auto">
                        <BookCheck className="w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-700">Assessment Portal Coming Soon</h3>
                    <p className="text-slate-500 max-w-md mx-auto">
                        Interface for grading theory exams, reviewing practical videos, and providing feedback.
                    </p>
                </div>
            </Card>
        </div>
    )
}
