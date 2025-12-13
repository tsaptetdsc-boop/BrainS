"use client"

import { Card, CardContent } from "@/components/ui/card"
import { motion } from "framer-motion"
import { LucideIcon } from "lucide-react"

interface FinanceStatsCardProps {
    title: string
    value: string
    subtitle: string
    icon: LucideIcon
    color: string
    bg: string
    trend?: "up" | "down" | "neutral"
}

export function FinanceStatsCard({ title, value, subtitle, icon: Icon, color, bg, trend }: FinanceStatsCardProps) {
    return (
        <Card className="border-none shadow-lg shadow-indigo-100/50 rounded-2xl bg-white overflow-hidden hover:shadow-xl transition-shadow">
            <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                    <div className={`p-3 rounded-xl ${bg} ${color}`}>
                        <Icon className="w-6 h-6" />
                    </div>
                    {trend && (
                        <span className={`text-xs font-bold px-2 py-1 rounded-full ${trend === 'up' ? 'bg-emerald-100 text-emerald-600' : 'bg-rose-100 text-rose-600'}`}>
                            {trend === 'up' ? '↑' : '↓'} 12%
                        </span>
                    )}
                </div>
                <div>
                    <p className="text-sm font-medium text-slate-500 mb-1">{title}</p>
                    <h3 className="text-2xl font-bold text-slate-800">{value}</h3>
                    <p className="text-xs text-slate-400 mt-1">{subtitle}</p>
                </div>
            </CardContent>
        </Card>
    )
}
