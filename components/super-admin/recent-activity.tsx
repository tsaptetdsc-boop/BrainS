"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { motion } from "framer-motion"
import { Activity, UserPlus, FileCheck, AlertCircle, CheckCircle2 } from "lucide-react"

const activities = [
    {
        id: 1,
        user: "Bright Minds Academy",
        action: "Franchise Application",
        status: "Pending Review",
        time: "2 mins ago",
        icon: FileCheck,
        color: "text-amber-500",
        bg: "bg-amber-100",
        type: "franchise"
    },
    {
        id: 2,
        user: "Sarah Jenkins",
        action: "Registered as Teacher",
        status: "Active",
        time: "15 mins ago",
        icon: UserPlus,
        color: "text-emerald-500",
        bg: "bg-emerald-100",
        type: "user"
    },
    {
        id: 3,
        user: "System Update",
        action: "Database Backup Completed",
        status: "Success",
        time: "1 hour ago",
        icon: CheckCircle2,
        color: "text-blue-500",
        bg: "bg-blue-100",
        type: "system"
    },
    {
        id: 4,
        user: "Finance Officer",
        action: "Monthly Report Generated",
        status: "Available",
        time: "3 hours ago",
        icon: Activity,
        color: "text-purple-500",
        bg: "bg-purple-100",
        type: "report"
    },
]

export function RecentActivity() {
    return (
        <Card className="border-none shadow-lg shadow-slate-200/60 rounded-3xl overflow-hidden bg-white h-full">
            <CardHeader className="border-b border-slate-100">
                <CardTitle className="text-lg font-bold text-slate-800 flex items-center gap-2">
                    <Activity className="w-5 h-5 text-blue-600" />
                    Recent Activity
                </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
                <div className="divide-y divide-slate-100">
                    {activities.map((item, index) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="p-4 hover:bg-slate-50 transition-colors flex items-start gap-4 group cursor-default"
                        >
                            <div className={`p-2 rounded-xl ${item.bg} ${item.color} shrink-0 mt-1`}>
                                <item.icon className="w-5 h-5" />
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between mb-1">
                                    <p className="font-semibold text-slate-800 truncate text-sm">{item.user}</p>
                                    <span className="text-xs text-slate-400 whitespace-nowrap">{item.time}</span>
                                </div>
                                <p className="text-slate-600 text-sm mb-1.5">{item.action}</p>
                                <Badge variant="secondary" className="text-[10px] px-2 h-5 font-normal bg-slate-100 text-slate-500 border-none">
                                    {item.status}
                                </Badge>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </CardContent>
        </Card>
    )
}
