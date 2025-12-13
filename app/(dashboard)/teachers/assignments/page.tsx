import { PremiumHeader } from "@/components/shared/premium-header"
import { Card } from "@/components/ui/card"
import { Users } from "lucide-react"

export default function AssignmentsPage() {
    return (
        <div className="space-y-6 pb-10">
            <PremiumHeader
                title="Classroom Mapping"
                subtitle="Assign teachers to classes and environments."
            />

            <Card className="flex items-center justify-center p-12 bg-white/50 border-dashed rounded-3xl">
                <div className="text-center space-y-4">
                    <div className="w-16 h-16 bg-purple-50 text-purple-500 rounded-full flex items-center justify-center mx-auto">
                        <Users className="w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-700">Assignment Module Coming Soon</h3>
                    <p className="text-slate-500 max-w-md mx-auto">
                        Drag-and-drop interface for assigning teachers to classrooms and subjects is under development.
                    </p>
                </div>
            </Card>
        </div>
    )
}
