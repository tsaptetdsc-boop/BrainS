"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Layers, Cuboid, Calculator, Languages, Globe } from "lucide-react"

const environments = [
    { name: "EPL", progress: 90, icon: Layers, color: "text-pink-500", bg: "bg-pink-50" },
    { name: "Sensorial", progress: 75, icon: Cuboid, color: "text-purple-500", bg: "bg-purple-50" },
    { name: "Math", progress: 60, icon: Calculator, color: "text-blue-500", bg: "bg-blue-50" },
    { name: "Language", progress: 85, icon: Languages, color: "text-emerald-500", bg: "bg-emerald-50" },
    { name: "Culture", progress: 40, icon: Globe, color: "text-amber-500", bg: "bg-amber-50" },
]

export function MontessoriProgress() {
    return (
        <Card className="border-none shadow-lg shadow-blue-100/50 rounded-3xl bg-white overflow-hidden">
            <CardHeader className="border-b border-blue-50/50 pb-4 bg-gradient-to-r from-blue-50/50 to-white">
                <CardTitle className="text-lg font-bold text-slate-800">Montessori Progress</CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
                {environments.map((env, i) => (
                    <div key={i} className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                            <div className="flex items-center gap-2">
                                <env.icon className={`w-4 h-4 ${env.color}`} />
                                <span className="font-semibold text-slate-700">{env.name}</span>
                            </div>
                            <span className="text-slate-500">{env.progress}%</span>
                        </div>
                        <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                            <div className={`h-full rounded-full ${env.bg.replace('50', '500').replace('bg-', 'bg-')}`} style={{ width: `${env.progress}%` }}></div>
                        </div>
                    </div>
                ))}
            </CardContent>
        </Card>
    )
}
