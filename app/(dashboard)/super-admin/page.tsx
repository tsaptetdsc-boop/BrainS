"use client"

import { PremiumHeader } from "@/components/shared/premium-header"
import { StatsCard } from "@/components/shared/stats-card"
import { RecentActivity } from "@/components/super-admin/recent-activity"
import { QuickActions } from "@/components/super-admin/quick-actions"
import { Users, GraduationCap, Building2, Wallet, UserCheck, TrendingUp, UserMinus } from "lucide-react"

export default function SuperAdminPage() {
    return (
        <div className="space-y-8 pb-10">
            <PremiumHeader
                title="Super Admin Dashboard"
                subtitle="Overview of your LMS platform, users, and franchise performance."
            />

            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatsCard
                    title="Total Franchisees"
                    value="124"
                    subvalue="+12%"
                    icon={Building2}
                    color="text-amber-600"
                    bg="bg-amber-100"
                    gradient="from-amber-500 to-orange-500"
                    delay={0.1}
                />
                <StatsCard
                    title="Total Students"
                    value="3,840"
                    subvalue="+8.5%"
                    icon={GraduationCap}
                    color="text-blue-600"
                    bg="bg-blue-100"
                    gradient="from-blue-500 to-indigo-500"
                    delay={0.2}
                />
                <StatsCard
                    title="Active Teachers"
                    value="432"
                    subvalue="+5%"
                    icon={Users}
                    color="text-purple-600"
                    bg="bg-purple-100"
                    gradient="from-purple-500 to-pink-500"
                    delay={0.3}
                />
                <StatsCard
                    title="Finance Officers"
                    value="48"
                    subvalue="+2%"
                    icon={Wallet}
                    color="text-emerald-600"
                    bg="bg-emerald-100"
                    gradient="from-emerald-500 to-teal-500"
                    delay={0.4}
                />
            </div>

            {/* Secondary Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatsCard
                    title="New Registrations"
                    value="28"
                    subvalue="This week"
                    icon={UserCheck}
                    color="text-pink-600"
                    bg="bg-pink-100"
                    gradient="from-pink-500 to-rose-500"
                    delay={0.5}
                />
                <StatsCard
                    title="Platform Revenue"
                    value="$124.5k"
                    subvalue="+18%"
                    icon={TrendingUp}
                    color="text-indigo-600"
                    bg="bg-indigo-100"
                    gradient="from-indigo-500 to-violet-500"
                    delay={0.6}
                />
                <StatsCard
                    title="Inactive Users"
                    value="15"
                    subvalue="Needs Attention"
                    icon={UserMinus}
                    color="text-slate-600"
                    bg="bg-slate-100"
                    gradient="from-slate-500 to-slate-600"
                    delay={0.7}
                />
            </div>

            {/* Main Content Area */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                    <RecentActivity />
                </div>
                <div className="lg:col-span-1">
                    <QuickActions />
                </div>
            </div>
        </div>
    )
}
