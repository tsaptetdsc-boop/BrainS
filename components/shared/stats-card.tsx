"use client"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowUpRight } from "lucide-react"
import { motion } from "framer-motion"

export function StatsCard({ title, value, subvalue, icon: Icon, color, bg, gradient, delay = 0 }: any) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: delay, duration: 0.4 }}
            whileHover={{ y: -5, scale: 1.02 }}
            className="relative"
        >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent translate-y-2 blur-xl opacity-0 group-hover:opacity-50 transition-opacity" />
            <Card className="border-none shadow-lg shadow-slate-200/60 rounded-3xl overflow-hidden relative group bg-white">
                <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${gradient}`} />
                <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                        <div>
                            <p className="text-sm font-medium text-muted-foreground mb-1">{title}</p>
                            <div className="text-3xl font-bold text-slate-800 tracking-tight">{value}</div>
                        </div>
                        <div className={`p-3 rounded-2xl ${bg} ${color} group-hover:scale-110 transition-transform duration-300 shadow-inner`}>
                            <Icon className="w-6 h-6" />
                        </div>
                    </div>
                    <div className="mt-4 flex items-center text-xs">
                        <span className={`${color} font-bold flex items-center bg-slate-50 px-2 py-1 rounded-full border border-slate-100`}>
                            <ArrowUpRight className="w-3 h-3 mr-1" />
                            {subvalue}
                        </span>
                    </div>
                </CardContent>
            </Card>
        </motion.div>
    )
}
