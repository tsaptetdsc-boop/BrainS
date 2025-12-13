"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
    LayoutDashboard,
    BookOpen,
    ShoppingBag,
    DollarSign,
    Users,
    Award,
    Settings,
    LogOut,
    Sparkles,
    ShieldCheck,
    GraduationCap,
    Baby,
    Contact,
    Briefcase
} from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

const routes = [
    {
        label: "Dashboard",
        icon: LayoutDashboard,
        href: "/dashboard",
        color: "text-white",
    },
    {
        label: "Courses & Modules",
        icon: BookOpen,
        href: "/courses",
        color: "text-white",
    },
    {
        label: "Assessments",
        icon: Award,
        href: "/assessments",
        color: "text-white",
    },
    {
        label: "Gallery Store",
        icon: ShoppingBag,
        href: "/gallery",
        color: "text-white",
    },
    {
        label: "Finance",
        icon: DollarSign,
        href: "/finance",
        color: "text-white",
    },
    {
        label: "Super Admin",
        icon: ShieldCheck,
        href: "/super-admin",
        color: "text-amber-300",
    },
    {
        label: "Franchise Admin",
        icon: Users,
        href: "/franchise",
        color: "text-white",
    },
    {
        label: "Teacher",
        icon: GraduationCap,
        href: "/teachers",
        color: "text-white",
    },
    {
        label: "Parent",
        icon: Contact,
        href: "/parents",
        color: "text-white",
    },

    {
        label: "Finance Officer",
        icon: Briefcase,
        href: "/finance-officer",
        color: "text-white",
    },
    {
        label: "AI Hub",
        icon: Sparkles,
        href: "/ai-hub",
        color: "text-purple-300",
    },
    {
        label: "Settings",
        icon: Settings,
        href: "/settings",
        color: "text-white",
    },
]

export function Sidebar() {
    const pathname = usePathname()

    return (
        <div className="space-y-4 py-4 flex flex-col h-full bg-gradient-to-b from-[#7c3aed] to-[#2563eb] text-white relative overflow-hidden font-sans shadow-2xl">
            {/* Background Gradients */}
            <div className="absolute -top-20 -left-20 w-60 h-60 bg-white/20 rounded-full blur-3xl pointer-events-none mix-blend-overlay" />
            <div className="absolute bottom-0 right-0 w-60 h-60 bg-cyan-300/20 rounded-full blur-3xl pointer-events-none mix-blend-overlay" />

            <div className="px-3 py-6 flex-1 flex flex-col min-h-0 relative z-10">
                <Link href="/dashboard" className="flex items-center pl-3 mb-8 flex-shrink-0 group">
                    <div className="relative w-12 h-12 mr-3 group-hover:scale-105 transition-transform duration-300">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src="/sidebar-logo.png"
                            alt="Brainy Stars Logo"
                            className="w-full h-full object-contain drop-shadow-md"
                        />
                    </div>
                    <div>
                        <h1 className="text-xl font-bold text-white drop-shadow-md leading-tight">
                            Brainy Stars
                        </h1>
                        <p className="text-[10px] text-white/80 tracking-wider uppercase font-medium">LMS Portal</p>
                    </div>
                </Link>
                <div className="space-y-2 flex-1 overflow-y-auto pr-1 [&::-webkit-scrollbar]:w-1 [&::-webkit-scrollbar-thumb]:bg-white/20 [&::-webkit-scrollbar-track]:bg-transparent">
                    {routes.map((route) => {
                        const isActive = pathname.startsWith(route.href)
                        return (
                            <Link
                                key={route.href}
                                href={route.href}
                                className="block relative group"
                            >
                                <AnimatePresence>
                                    {isActive && (
                                        <motion.div
                                            layoutId="activeTab"
                                            className="absolute inset-0 bg-white/20 rounded-xl border-l-[4px] border-white backdrop-blur-md shadow-lg"
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            exit={{ opacity: 0 }}
                                        />
                                    )}
                                </AnimatePresence>

                                <div className={cn(
                                    "relative flex items-center flex-1 p-3 rounded-xl transition-all duration-200",
                                    isActive ? "text-white font-bold" : "text-white/70 hover:text-white hover:bg-white/10"
                                )}>
                                    <motion.div
                                        whileHover={{ scale: 1.1, rotate: 5 }}
                                        whileTap={{ scale: 0.95 }}
                                        className={cn("mr-3", route.color)}
                                    >
                                        <route.icon className="h-5 w-5 drop-shadow-md" />
                                    </motion.div>
                                    <span className="text-sm drop-shadow-sm">{route.label}</span>
                                </div>
                            </Link>
                        )
                    })}
                </div>
            </div>
            <div className="px-4 py-4 relative z-10 hidden">
                {/* Footer removed and moved to Header */}
            </div>
        </div>
    )
}
