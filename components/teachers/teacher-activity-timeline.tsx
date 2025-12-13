"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { motion } from "framer-motion"
import { CheckCircle2, Clock, UploadCloud, BookOpen, AlertCircle } from "lucide-react"

const activities = [
    {
        id: 1,
        user: "Sarah Jenkins",
        action: "Submitted Practical Video",
        module: "EPL - Pouring Water",
        time: "10 mins ago",
        icon: UploadCloud,
        color: "text-blue-500",
        bg: "bg-blue-100"
    },
    {
        id: 2,
        user: "Ayesha Khan",
        action: "Completed Quiz",
        module: "Child Psychology - Module 1",
        time: "45 mins ago",
        score: "14/15",
        icon: CheckCircle2,
        color: "text-emerald-500",
        bg: "bg-emerald-100"
    },
    {
        id: 3,
        user: "Robert Fox",
        action: "Started New Module",
        module: "Classroom Management",
        time: "2 hours ago",
        icon: BookOpen,
        color: "text-indigo-500",
        bg: "bg-indigo-100"
    },
    {
        id: 4,
        user: "Emily White",
        action: "Assessment Due",
        module: "Sensorial - Pink Tower",
        time: "Tomorrow",
        icon: AlertCircle,
        color: "text-amber-500",
        bg: "bg-amber-100"
    }
]

export function TeacherActivityTimeline() {
    return (
        <Card className="border-none shadow-lg shadow-slate-200/60 rounded-3xl bg-white overflow-hidden h-full">
            <CardHeader className="border-b border-slate-100 pb-4">
                <CardTitle className="text-lg font-bold text-slate-800">Recent Activity</CardTitle>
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
                                <item.icon className="w-4 h-4" />
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between mb-1">
                                    <p className="font-semibold text-slate-800 text-sm truncate">{item.user}</p>
                                    <span className="text-xs text-slate-400 whitespace-nowrap">{item.time}</span>
                                </div>
                                <p className="text-slate-600 text-sm mb-1">{item.action}</p>
                                <div className="flex items-center justify-between">
                                    <span className="text-xs text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full truncate max-w-[150px]">
                                        {item.module}
                                    </span>
                                    {item.score && (
                                        <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full scale-90">
                                            {item.score}
                                        </span>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </CardContent>
        </Card>
    )
}
