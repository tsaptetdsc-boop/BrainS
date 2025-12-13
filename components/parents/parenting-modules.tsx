"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { PlayCircle, BookOpen, Heart, Brain, Video } from "lucide-react"
import { Button } from "@/components/ui/button"

const modules = [
    {
        title: "Islamic Parenting",
        desc: "Cultivating values and faith in early childhood.",
        icon: Heart,
        color: "text-emerald-600",
        bg: "bg-emerald-50"
    },
    {
        title: "Child Psychology",
        desc: "Understanding emotional needs and tantrums.",
        icon: Brain,
        color: "text-purple-600",
        bg: "bg-purple-50"
    },
    {
        title: "Daily Routines",
        desc: "Establishing healthy habits and sleep schedules.",
        icon: Clock,
        color: "text-amber-600",
        bg: "bg-amber-50"
    }
]

import { Clock } from "lucide-react" // Importing Clock separately as I missed it in the first import line

export function ParentingModules() {
    return (
        <Card className="border-none shadow-lg shadow-indigo-100/50 rounded-3xl bg-white overflow-hidden">
            <CardHeader className="border-b border-indigo-50/50 pb-4 bg-gradient-to-r from-indigo-50/50 to-white">
                <CardTitle className="text-lg font-bold text-slate-800 flex items-center gap-2">
                    <Video className="w-5 h-5 text-pink-600" />
                    Parenting Guidance
                </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
                {modules.map((mod, i) => (
                    <div key={i} className="flex items-start gap-4 p-3 rounded-2xl hover:bg-slate-50 transition-colors group cursor-pointer border border-transparent hover:border-slate-100 relative overflow-hidden">
                        <div className={`p-3 rounded-xl ${mod.bg} ${mod.color} shrink-0 relative z-10`}>
                            <mod.icon className="w-5 h-5" />
                        </div>
                        <div className="flex-1 relative z-10">
                            <h4 className="font-semibold text-slate-800 text-sm group-hover:text-blue-600 transition-colors">{mod.title}</h4>
                            <p className="text-xs text-slate-500 line-clamp-2 mt-0.5">{mod.desc}</p>
                        </div>
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <PlayCircle className="w-5 h-5 text-slate-400" />
                        </div>
                    </div>
                ))}
                <Button variant="outline" className="w-full rounded-xl border-slate-200 text-slate-600 hover:text-blue-600 hover:bg-blue-50">
                    View All Modules
                </Button>
            </CardContent>
        </Card>
    )
}
