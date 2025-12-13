"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { motion } from "framer-motion"
import { BookOpen, Brain, Users, Video } from "lucide-react"

const modules = [
    {
        name: "Montessori Methodology",
        progress: 75,
        total: 120,
        completed: 90,
        color: "bg-blue-600",
        icon: BookOpen,
        bg: "bg-blue-100",
        icoColor: "text-blue-600"
    },
    {
        name: "Child Psychology",
        progress: 45,
        total: 80,
        completed: 36,
        color: "bg-purple-600",
        icon: Brain,
        bg: "bg-purple-100",
        icoColor: "text-purple-600"
    },
    {
        name: "Classroom Management",
        progress: 90,
        total: 50,
        completed: 45,
        color: "bg-emerald-600",
        icon: Users,
        bg: "bg-emerald-100",
        icoColor: "text-emerald-600"
    },
    {
        name: "Practical Video Submissions",
        progress: 30,
        total: 200,
        completed: 60,
        color: "bg-pink-600",
        icon: Video,
        bg: "bg-pink-100",
        icoColor: "text-pink-600"
    }
]

export function TrainingProgressCards() {
    return (
        <Card className="border-none shadow-lg shadow-slate-200/60 rounded-3xl bg-white overflow-hidden h-full">
            <CardHeader className="border-b border-slate-100 pb-4">
                <CardTitle className="text-lg font-bold text-slate-800">Training Overview</CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
                {modules.map((module, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="space-y-2"
                    >
                        <div className="flex items-center justify-between mb-1">
                            <div className="flex items-center gap-3">
                                <div className={`p-2 rounded-lg ${module.bg} ${module.icoColor}`}>
                                    <module.icon className="w-4 h-4" />
                                </div>
                                <span className="font-semibold text-slate-700 text-sm">{module.name}</span>
                            </div>
                            <span className="text-sm font-medium text-slate-500">{module.progress}%</span>
                        </div>
                        <Progress value={module.progress} className="h-2 bg-slate-100" indicatorClassName={module.color} />
                        <div className="flex justify-end">
                            <span className="text-xs text-slate-400">{module.completed}/{module.total} Teachers Completed</span>
                        </div>
                    </motion.div>
                ))}
            </CardContent>
        </Card>
    )
}
