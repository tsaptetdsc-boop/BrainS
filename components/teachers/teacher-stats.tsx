"use client"

import { StatsCard } from "@/components/shared/stats-card"
import { Users, UserCheck, GraduationCap, Clock } from "lucide-react"

export function TeacherStats() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatsCard
                title="Total Teachers"
                value="432"
                subvalue="+12"
                icon={Users}
                color="text-violet-600"
                bg="bg-violet-100"
                gradient="from-violet-500 to-purple-600"
                delay={0.1}
            />
            <StatsCard
                title="Active Teachers"
                value="385"
                subvalue="89%"
                icon={UserCheck}
                color="text-emerald-600"
                bg="bg-emerald-100"
                gradient="from-emerald-500 to-teal-500"
                delay={0.2}
            />
            <StatsCard
                title="Certified"
                value="312"
                subvalue="72%"
                icon={GraduationCap}
                color="text-blue-600"
                bg="bg-blue-100"
                gradient="from-blue-500 to-indigo-500"
                delay={0.3}
            />
            <StatsCard
                title="Pending Approval"
                value="18"
                subvalue="Action Req"
                icon={Clock}
                color="text-amber-600"
                bg="bg-amber-100"
                gradient="from-amber-500 to-orange-500"
                delay={0.4}
            />
        </div>
    )
}
