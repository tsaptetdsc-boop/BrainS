"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BookOpen, Users, Trophy, DollarSign, Award, Clock, CheckCircle2, ShoppingBag } from "lucide-react"
import { motion } from "framer-motion"
import { PremiumHeader } from "@/components/shared/premium-header"
import { StatsCard } from "@/components/shared/stats-card"

const container = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
        }
    }
}

const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 50 } }
} as const;

export default function DashboardPage() {
    return (
        <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="space-y-8 p-2"
        >
            <PremiumHeader
                title="Dashboard"
                subtitle="Welcome back, let's learn something new today."
            >
                <div suppressHydrationWarning className="bg-white p-2 rounded-xl shadow-sm border text-sm text-slate-500 font-medium">
                    {new Date().toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                </div>
            </PremiumHeader>

            {/* Stats Grid */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                <StatsCard
                    title="Active Courses"
                    value="12"
                    subvalue="+2 active modules"
                    icon={BookOpen}
                    color="text-blue-600"
                    bg="bg-blue-50"
                    gradient="from-blue-500 to-cyan-600"
                    delay={0}
                />
                <StatsCard
                    title="Students"
                    value="245"
                    subvalue="+12 this month"
                    icon={Users}
                    color="text-purple-600"
                    bg="bg-purple-50"
                    gradient="from-purple-500 to-indigo-600"
                    delay={0.1}
                />
                <StatsCard
                    title="Total XP Earned"
                    value="12.4k"
                    subvalue="Top 5% of teachers"
                    icon={Trophy}
                    color="text-amber-600"
                    bg="bg-amber-50"
                    gradient="from-amber-400 to-orange-500"
                    delay={0.2}
                />
                <StatsCard
                    title="Revenue (Nov)"
                    value="$2.3k"
                    subvalue="2 invoices pending"
                    icon={DollarSign}
                    color="text-emerald-600"
                    bg="bg-emerald-50"
                    gradient="from-emerald-400 to-teal-600"
                    delay={0.3}
                />
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
                {/* Recent Activity */}
                <motion.div variants={item} className="col-span-4">
                    <Card className="h-full border-none shadow-xl shadow-slate-200/50 bg-white/80 backdrop-blur-xl ring-1 ring-slate-100/50 rounded-3xl overflow-hidden">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Clock className="w-5 h-5 text-slate-400" />
                                Recent Activity
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 before:to-transparent">

                                <ActivityItem
                                    title="Completed Montessori EPL"
                                    desc="Passed with 85% Distinction"
                                    time="2 hours ago"
                                    icon={CheckCircle2}
                                    color="bg-purple-100 text-purple-600"
                                    points="+50 XP"
                                />
                                <ActivityItem
                                    title="New Order Received"
                                    desc="Order #2451 for Uniform Kit"
                                    time="4 hours ago"
                                    icon={ShoppingBag}
                                    color="bg-blue-100 text-blue-600"
                                    points="$45.00"
                                />
                                <ActivityItem
                                    title="New Student Enrolled"
                                    desc="Sarah Ahmed added to Class A"
                                    time="1 day ago"
                                    icon={Users}
                                    color="bg-amber-100 text-amber-600"
                                    points=""
                                />
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>

                {/* Badges Section */}
                <motion.div variants={item} className="col-span-3">
                    <Card className="h-full border-none shadow-xl shadow-slate-200/50 bg-white rounded-3xl overflow-hidden relative group">
                        <CardHeader className="bg-gradient-to-br from-purple-500 to-indigo-600 p-6 relative overflow-hidden">
                            {/* Decorative Background for Header */}
                            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none" />
                            <div className="relative z-10">
                                <CardTitle className="flex items-center gap-2 text-white">
                                    <Award className="w-5 h-5 text-amber-300" />
                                    Your Badges
                                </CardTitle>
                            </div>
                        </CardHeader>
                        <CardContent className="p-6">
                            <div className="grid grid-cols-2 gap-4">
                                <BadgeItem icon={Trophy} color="text-amber-500" bg="bg-amber-50" ring="ring-amber-100" label="Super Teacher" textColor="text-slate-700" />
                                <BadgeItem icon={Award} color="text-cyan-500" bg="bg-cyan-50" ring="ring-cyan-100" label="EPL Master" textColor="text-slate-700" />
                                <BadgeItem icon={BookOpen} color="text-purple-500" bg="bg-purple-50" ring="ring-purple-100" label="Scholar" textColor="text-slate-700" />
                                <div className="aspect-square rounded-2xl border-2 border-dashed border-slate-200 flex items-center justify-center flex-col gap-2 text-slate-400 hover:bg-slate-50 hover:text-purple-600 transition-colors cursor-pointer bg-slate-50/50">
                                    <span className="text-2xl">+</span>
                                    <span className="text-xs">View All</span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>
            </div>
        </motion.div>
    )
}

function ActivityItem({ title, desc, time, icon: Icon, color, points }: any) {
    return (
        <div className="relative pl-8 sm:pl-16 py-2 group">
            {/* Timeline Line/Dot */}
            <div className="absolute left-1 sm:left-4 top-4 flex-col items-center hidden sm:flex">
                <div className="w-px h-full bg-slate-200 group-last:hidden" />
            </div>
            <div className={`absolute left-0 sm:left-2 top-3 w-8 h-8 rounded-full ${color} flex items-center justify-center ring-4 ring-white shadow-sm z-10`}>
                <Icon className="w-4 h-4" />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between sm:gap-6 bg-slate-50/50 hover:bg-slate-50 p-3 rounded-2xl transition-colors border border-transparent hover:border-slate-100">
                <div>
                    <h4 className="font-semibold text-slate-800">{title}</h4>
                    <p className="text-sm text-slate-500">{desc}</p>
                </div>
                <div className="flex items-center gap-4 mt-2 sm:mt-0">
                    <span className="text-xs font-medium text-slate-400 bg-white px-2 py-1 rounded-full shadow-sm border">{time}</span>
                    {points && <span className="text-sm font-bold text-slate-700">{points}</span>}
                </div>
            </div>
        </div>
    )
}

function BadgeItem({ icon: Icon, color, bg, ring, label, textColor = "text-white/90" }: any) {
    return (
        <motion.div
            whileHover={{ scale: 1.05, rotate: 2 }}
            className={`aspect-square rounded-2xl ${bg} backdrop-blur-md flex flex-col items-center justify-center gap-3 cursor-pointer shadow-sm hover:shadow-md transition-all border border-transparent`}
        >
            <div className={`p-2 rounded-full bg-white ${color} ring-4 ${ring} shadow-sm`}>
                <Icon className="w-8 h-8" />
            </div>
            <span className={`font-medium text-sm ${textColor}`}>{label}</span>
        </motion.div>
    )
}
