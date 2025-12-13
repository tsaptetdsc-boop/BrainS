"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { motion } from "framer-motion"
import { UserPlus, Building2, FileText, Settings, Users, ShieldCheck, Download, Mail } from "lucide-react"
import Link from "next/link"

const actions = [
    {
        title: "Add User",
        icon: UserPlus,
        color: "text-blue-600",
        bg: "bg-blue-50 hover:bg-blue-100",
        href: "/super-admin/users?action=new"
    },
    {
        title: "Add Franchise",
        icon: Building2,
        color: "text-purple-600",
        bg: "bg-purple-50 hover:bg-purple-100",
        href: "/super-admin/franchisees?action=new"
    },
    {
        title: "View Reports",
        icon: FileText,
        color: "text-indigo-600",
        bg: "bg-indigo-50 hover:bg-indigo-100",
        href: "/super-admin/reports"
    },
    {
        title: "System Settings",
        icon: Settings,
        color: "text-slate-600",
        bg: "bg-slate-50 hover:bg-slate-100",
        href: "/super-admin/settings"
    },
    {
        title: "Manage Roles",
        icon: ShieldCheck,
        color: "text-amber-600",
        bg: "bg-amber-50 hover:bg-amber-100",
        href: "/super-admin/users"
    },
    {
        title: "User List",
        icon: Users,
        color: "text-pink-600",
        bg: "bg-pink-50 hover:bg-pink-100",
        href: "/super-admin/users"
    },
]

export function QuickActions() {
    return (
        <Card className="border-none shadow-lg shadow-slate-200/60 rounded-3xl overflow-hidden bg-white h-full">
            <CardHeader className="border-b border-slate-100">
                <CardTitle className="text-lg font-bold text-slate-800">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                    {actions.map((action, index) => (
                        <Link href={action.href} key={index}>
                            <motion.div
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className={`flex flex-col items-center justify-center p-4 rounded-2xl transition-colors cursor-pointer ${action.bg} h-full gap-3`}
                            >
                                <div className={`p-3 rounded-xl bg-white shadow-sm ${action.color}`}>
                                    <action.icon className="w-6 h-6" />
                                </div>
                                <span className="text-sm font-semibold text-slate-700 text-center">{action.title}</span>
                            </motion.div>
                        </Link>
                    ))}
                </div>
            </CardContent>
        </Card>
    )
}
