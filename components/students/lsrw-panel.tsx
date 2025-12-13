"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Mic, Headphones, BookOpen, PenTool } from "lucide-react"

const skills = [
    { name: "Listening", score: 85, icon: Headphones, color: "text-blue-500", bg: "bg-blue-100", bar: "bg-blue-500" },
    { name: "Speaking", score: 70, icon: Mic, color: "text-purple-500", bg: "bg-purple-100", bar: "bg-purple-500" },
    { name: "Reading", score: 90, icon: BookOpen, color: "text-emerald-500", bg: "bg-emerald-100", bar: "bg-emerald-500" },
    { name: "Writing", score: 65, icon: PenTool, color: "text-amber-500", bg: "bg-amber-100", bar: "bg-amber-500" },
]

export function LSRWPanel() {
    return (
        <Card className="border-none shadow-lg shadow-blue-100/50 rounded-3xl bg-white overflow-hidden">
            <CardHeader className="border-b border-blue-50/50 pb-4 bg-gradient-to-r from-blue-50/50 to-white">
                <CardTitle className="text-lg font-bold text-slate-800">LSRW Skills</CardTitle>
            </CardHeader>
            <CardContent className="p-6 grid grid-cols-2 gap-4">
                {skills.map((skill, index) => (
                    <div key={index} className="flex flex-col gap-2">
                        <div className="flex items-center gap-2 mb-1">
                            <skill.icon className={`w-4 h-4 ${skill.color}`} />
                            <span className="text-sm font-medium text-slate-700">{skill.name}</span>
                        </div>
                        <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                            <div className={`h-full rounded-full ${skill.bar}`} style={{ width: `${skill.score}%` }}></div>
                        </div>
                        <span className="text-xs text-slate-500 text-right">{skill.score}%</span>
                    </div>
                ))}
            </CardContent>
        </Card>
    )
}
