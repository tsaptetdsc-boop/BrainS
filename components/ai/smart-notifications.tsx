"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import {
    Bell,
    MessageCircle,
    Clock,
    Calendar,
    CheckCircle2,
    Sparkles,
    Smartphone
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"

export function SmartNotifications() {
    const [activeRule, setActiveRule] = useState<string | null>(null)

    const rules = [
        {
            id: "fees",
            title: "Fee Reminder",
            desc: "Send WhatsApp alert 3 days before due date.",
            color: "bg-amber-100 text-amber-700",
            message: "Hello [Parent Name], this is a gentle reminder that the term fee for [Student Name] is due on [Date]. Please pay via the portal to avoid late fees. Thank you, Brainy Stars."
        },
        {
            id: "exam",
            title: "Exam Schedule",
            desc: "Notify parents when exam timetable is published.",
            color: "bg-blue-100 text-blue-700",
            message: "Dear Parents, the exam schedule for [Term Name] has been released. Please check the LMS dashboard for details. Best of luck to [Student Name]! - Brainy Stars."
        },
        {
            id: "absent",
            title: "Absentee Alert",
            desc: "Instant alert if student is marked absent.",
            color: "bg-red-100 text-red-700",
            message: "Alert: [Student Name] has been marked absent today, [Date]. If this is an error, please contact the admin office immediately."
        },
    ]

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 h-[calc(100vh-12rem)]">
            {/* Rules List */}
            <Card className="lg:col-span-2 p-6 border-slate-200 shadow-sm overflow-hidden flex flex-col">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="font-bold text-lg text-slate-800 flex items-center gap-2">
                        <Bell className="w-5 h-5 text-purple-600" />
                        Automation Rules
                    </h2>
                    <Button size="sm" variant="outline">+ New Rule</Button>
                </div>

                <div className="space-y-4">
                    {rules.map((rule) => (
                        <div
                            key={rule.id}
                            onClick={() => setActiveRule(rule.id)}
                            className={`p-4 rounded-xl border cursor-pointer transition-all ${activeRule === rule.id ? 'bg-purple-50 border-purple-200 ring-1 ring-purple-300' : 'bg-white border-slate-100 hover:border-purple-100 hover:bg-slate-50'}`}
                        >
                            <div className="flex items-start justify-between mb-2">
                                <div className="flex items-center gap-3">
                                    <span className={`px-2 py-1 rounded-md text-xs font-bold uppercase tracking-wider ${rule.color}`}>
                                        {rule.title}
                                    </span>
                                    <span className="text-xs text-slate-400 flex items-center gap-1">
                                        <Clock className="w-3 h-3" /> Auto-runs daily
                                    </span>
                                </div>
                                <Switch defaultChecked />
                            </div>
                            <p className="text-sm text-slate-600 pl-1">{rule.desc}</p>
                        </div>
                    ))}
                </div>
            </Card>

            {/* Preview Panel */}
            <div className="space-y-6">
                <Card className="bg-slate-900 border-slate-800 p-1 rounded-[2.5rem] shadow-2xl max-w-sm mx-auto h-[600px] relative">
                    {/* Phone Frame */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/3 h-6 bg-slate-950 rounded-b-xl z-20" />

                    <div className="h-full bg-[#111b21] rounded-[2.2rem] overflow-hidden flex flex-col relative z-10">
                        {/* WhatsApp Header */}
                        <div className="bg-[#202c33] p-4 pt-8 flex items-center gap-3 border-b border-slate-700 shadow-sm">
                            <div className="w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center text-white text-xs font-bold">BS</div>
                            <div>
                                <p className="text-slate-100 text-sm font-medium">Brainy Stars Academy</p>
                                <p className="text-slate-400 text-[10px]">Official Business Account</p>
                            </div>
                        </div>

                        {/* Chat Area */}
                        <div
                            className="flex-1 p-4 space-y-4 overflow-y-auto"
                            style={{ backgroundImage: "url('https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png')", opacity: 0.9 }}
                        >
                            <div className="bg-[#1f2c34] p-2 rounded-lg text-center shadow-sm max-w-[200px] mx-auto">
                                <p className="text-[#8696a0] text-[10px] uppercase font-bold">Today</p>
                            </div>

                            {activeRule && (
                                <motion.div
                                    key={activeRule}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="bg-[#202c33] rounded-lg rounded-tl-none p-3 shadow-sm max-w-[85%]"
                                >
                                    <p className="text-slate-100 text-sm leading-relaxed">
                                        {rules.find(r => r.id === activeRule)?.message}
                                    </p>
                                    <div className="flex justify-end items-center gap-1 mt-1">
                                        <p className="text-[#8696a0] text-[10px]">10:30 AM</p>
                                        <CheckCircle2 className="w-3 h-3 text-[#53bdeb]" />
                                    </div>
                                </motion.div>
                            )}
                        </div>
                    </div>
                </Card>

                <div className="text-center">
                    <Button className="bg-[#25D366] hover:bg-[#128C7E] text-white shadow-lg w-full">
                        <MessageCircle className="w-4 h-4 mr-2" />
                        Test Send to Me
                    </Button>
                    <p className="text-xs text-slate-400 mt-2 flex items-center justify-center gap-1">
                        <Sparkles className="w-3 h-3 text-yellow-500" />
                        AI Generated Content is editable
                    </p>
                </div>
            </div>
        </div>
    )
}
