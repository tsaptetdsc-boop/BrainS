import { PremiumHeader } from "@/components/shared/premium-header"
import { TeacherStats } from "@/components/teachers/teacher-stats"
import { TrainingProgressCards } from "@/components/teachers/training-progress-cards"
import { TeacherActivityTimeline } from "@/components/teachers/teacher-activity-timeline"
import { QuickActions } from "@/components/super-admin/quick-actions" // Reusing quick actions layout or creating new specific one? 
// Let's create a specific one inline or importing if similar.
// Actually, creating a specific one for teachers is better.

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { UserPlus, BookOpen, GraduationCap, Video } from "lucide-react"
import Link from "next/link"

const teacherActions = [
    {
        title: "Add Teacher",
        icon: UserPlus,
        color: "text-blue-600",
        bg: "bg-blue-50 hover:bg-blue-100",
        href: "/teachers/profiles/new"
    },
    {
        title: "Assign Training",
        icon: BookOpen,
        color: "text-purple-600",
        bg: "bg-purple-50 hover:bg-purple-100",
        href: "/teachers/training"
    },
    {
        title: "Assessments",
        icon: Video,
        color: "text-pink-600",
        bg: "bg-pink-50 hover:bg-pink-100",
        href: "/teachers/assessments"
    },
    {
        title: "Certificates",
        icon: GraduationCap,
        color: "text-emerald-600",
        bg: "bg-emerald-50 hover:bg-emerald-100",
        href: "/teachers/reports"
    }
]

export default function TeachersPage() {
    return (
        <div className="space-y-8 pb-10">
            <PremiumHeader
                title="Teacher Management"
                subtitle="Oversee teacher profiles, training progress, and assignments."
            />

            {/* Stats Overview */}
            <TeacherStats />

            {/* Main Content Area */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Training Overview */}
                <div className="lg:col-span-2">
                    <TrainingProgressCards />
                </div>

                {/* Right Column: Activity & Quick Actions */}
                <div className="space-y-6">
                    <Card className="border-none shadow-lg shadow-slate-200/60 rounded-3xl bg-white overflow-hidden">
                        <CardHeader className="border-b border-slate-100 pb-4">
                            <CardTitle className="text-lg font-bold text-slate-800">Quick Actions</CardTitle>
                        </CardHeader>
                        <CardContent className="p-4 grid grid-cols-2 gap-3">
                            {teacherActions.map((action, index) => (
                                <Link href={action.href} key={index} className="contents">
                                    <div className={`flex flex-col items-center justify-center p-3 rounded-2xl transition-colors cursor-pointer ${action.bg} gap-2 text-center`}>
                                        <div className={`p-2 rounded-xl bg-white shadow-sm ${action.color}`}>
                                            <action.icon className="w-5 h-5" />
                                        </div>
                                        <span className="text-xs font-semibold text-slate-700">{action.title}</span>
                                    </div>
                                </Link>
                            ))}
                        </CardContent>
                    </Card>

                    <TeacherActivityTimeline />
                </div>
            </div>
        </div>
    )
}
