"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, Bell, CalendarCheck, Clock, CheckCircle2 } from "lucide-react"

export function ParentDashboardSummary() {
    return (
        <Card className="border-none shadow-lg shadow-indigo-100/50 rounded-3xl bg-white overflow-hidden">
            <CardHeader className="border-b border-indigo-50/50 pb-4 bg-gradient-to-r from-indigo-50/50 to-white">
                <CardTitle className="text-lg font-bold text-slate-800 flex items-center gap-2">
                    <Users className="w-5 h-5 text-indigo-600" />
                    Family Overview
                </CardTitle>
            </CardHeader>
            <CardContent className="p-6 grid gap-6">
                <div className="flex items-center gap-4 bg-indigo-50/50 p-4 rounded-2xl border border-indigo-100/50">
                    <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-xl border-4 border-white shadow-sm">
                        2
                    </div>
                    <div>
                        <h4 className="font-semibold text-slate-800">Children Linked</h4>
                        <p className="text-sm text-slate-500">Zayn Malik, Sara Ali</p>
                    </div>
                </div>

                <div className="space-y-4">
                    <h5 className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                        <Bell className="w-4 h-4 text-amber-500" />
                        Recent Notifications
                    </h5>
                    <div className="space-y-3 pl-2 border-l-2 border-slate-100">
                        <div className="pl-4 relative">
                            <div className="absolute -left-[21px] top-1 w-3 h-3 rounded-full bg-amber-400 border-2 border-white shadow-sm"></div>
                            <p className="text-sm text-slate-800 font-medium">Math Exam Scheduled</p>
                            <span className="text-xs text-slate-500">Tomorrow at 10:00 AM</span>
                        </div>
                        <div className="pl-4 relative">
                            <div className="absolute -left-[21px] top-1 w-3 h-3 rounded-full bg-emerald-400 border-2 border-white shadow-sm"></div>
                            <p className="text-sm text-slate-800 font-medium">Fee Payment Successful</p>
                            <span className="text-xs text-slate-500">Yesterday</span>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="bg-emerald-50 rounded-xl p-3 border border-emerald-100">
                        <span className="text-xs text-emerald-600 font-semibold flex items-center gap-1 mb-1">
                            <CheckCircle2 className="w-3 h-3" /> Attendance
                        </span>
                        <p className="text-lg font-bold text-emerald-800">95%</p>
                    </div>
                    <div className="bg-blue-50 rounded-xl p-3 border border-blue-100">
                        <span className="text-xs text-blue-600 font-semibold flex items-center gap-1 mb-1">
                            <Clock className="w-3 h-3" /> Next Class
                        </span>
                        <p className="text-sm font-bold text-blue-800 truncate">EPL - 09:30 AM</p>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}
