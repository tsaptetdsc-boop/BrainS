"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { GraduationCap, Star, BookOpen, Clock } from "lucide-react"
import { Progress } from "@/components/ui/progress"

export function StudentDashboardSummary() {
    return (
        <Card className="border-none shadow-lg shadow-blue-100/50 rounded-3xl bg-white overflow-hidden">
            <CardHeader className="border-b border-blue-50/50 pb-4 bg-gradient-to-r from-blue-50/50 to-white">
                <CardTitle className="text-lg font-bold text-slate-800 flex items-center gap-2">
                    <GraduationCap className="w-5 h-5 text-blue-600" />
                    Student Progress
                </CardTitle>
            </CardHeader>
            <CardContent className="p-6 grid gap-6">
                <div className="flex items-center gap-4">
                    <div className="flex-1 space-y-1">
                        <p className="text-sm font-medium text-slate-500">Overall Progress</p>
                        <div className="flex items-end gap-2">
                            <h3 className="text-2xl font-bold text-slate-800 tracking-tight">78%</h3>
                            <span className="text-emerald-500 text-xs font-semibold mb-1">+4% this week</span>
                        </div>
                        <Progress value={78} className="h-2" />
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="bg-amber-50 rounded-xl p-4 border border-amber-100 flex flex-col items-center text-center gap-2">
                        <div className="p-2 bg-amber-100 rounded-full text-amber-600">
                            <Star className="w-4 h-4 fill-amber-600" />
                        </div>
                        <div>
                            <span className="text-lg font-bold text-amber-800 block">128</span>
                            <span className="text-xs text-amber-600 font-medium">Stars Earned</span>
                        </div>
                    </div>
                    <div className="bg-purple-50 rounded-xl p-4 border border-purple-100 flex flex-col items-center text-center gap-2">
                        <div className="p-2 bg-purple-100 rounded-full text-purple-600">
                            <BookOpen className="w-4 h-4" />
                        </div>
                        <div>
                            <span className="text-lg font-bold text-purple-800 block">5</span>
                            <span className="text-xs text-purple-600 font-medium">Modules Complete</span>
                        </div>
                    </div>
                </div>

                <div className="space-y-3">
                    <h5 className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                        <Clock className="w-4 h-4 text-blue-500" />
                        Today's Tasks
                    </h5>
                    <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
                        <input type="checkbox" className="w-4 h-4 rounded text-blue-600 border-slate-300 focus:ring-blue-500" />
                        <span className="text-sm text-slate-700 font-medium">Complete Math Worksheet</span>
                    </div>
                    <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
                        <input type="checkbox" className="w-4 h-4 rounded text-blue-600 border-slate-300 focus:ring-blue-500" />
                        <span className="text-sm text-slate-700 font-medium">Watch Science Video</span>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}
