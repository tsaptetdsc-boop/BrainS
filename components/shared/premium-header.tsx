"use client"
import { motion } from "framer-motion"

interface PremiumHeaderProps {
    title: string
    subtitle?: string
    children?: React.ReactNode
}

export function PremiumHeader({ title, subtitle, children }: PremiumHeaderProps) {
    return (
        <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4">
            <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
            >
                <h2 className="text-3xl font-bold tracking-tight text-slate-800 bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-600">
                    {title}
                </h2>
                {subtitle && <p className="text-slate-500 mt-1 font-medium">{subtitle}</p>}
            </motion.div>
            <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="flex items-center gap-3"
            >
                {children}
            </motion.div>
        </div>
    )
}
