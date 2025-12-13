"use client"

import { PremiumHeader } from "@/components/shared/premium-header"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, Users, Mail, Phone, MoreHorizontal } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { motion } from "framer-motion"

const container = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
        }
    }
}

const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 50 } }
}

export default function FranchisePage() {
    return (
        <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="space-y-8 p-2"
        >
            <PremiumHeader
                title="Franchise Admin"
                subtitle="Manage teachers, staff, and branch settings."
            >
                <Button className="rounded-full bg-purple-600 hover:bg-purple-700 shadow-lg shadow-purple-600/20 transition-all hover:scale-105">
                    <Plus className="mr-2 h-4 w-4" /> Add Teacher
                </Button>
            </PremiumHeader>

            {/* Staff List */}
            <motion.div variants={item}>
                <Card className="border-none shadow-xl shadow-slate-200/50 rounded-3xl overflow-hidden bg-white">
                    <CardContent className="p-0">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-slate-100 bg-slate-50/50 text-left">
                                    <th className="p-6 font-semibold text-slate-500 text-sm">Teacher Name</th>
                                    <th className="p-6 font-semibold text-slate-500 text-sm hidden md:table-cell">Role</th>
                                    <th className="p-6 font-semibold text-slate-500 text-sm hidden md:table-cell">Contact</th>
                                    <th className="p-6 font-semibold text-slate-500 text-sm">Status</th>
                                    <th className="p-6 font-semibold text-slate-500 text-sm text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                <StaffRow
                                    name="Sarah Johnson"
                                    role="Montessori Lead"
                                    email="sarah.j@brainystars.com"
                                    status="Active"
                                    image="/avatar1.png"
                                    delay={0}
                                />
                                <StaffRow
                                    name="Ahmed Khalil"
                                    role="Arabic Teacher"
                                    email="ahmed.k@brainystars.com"
                                    status="Active"
                                    image="/avatar2.png"
                                    delay={0.1}
                                />
                                <StaffRow
                                    name="Fatima Ali"
                                    role="Admin Assistant"
                                    email="fatima.a@brainystars.com"
                                    status="On Leave"
                                    image="/avatar3.png"
                                    delay={0.2}
                                />
                            </tbody>
                        </table>
                    </CardContent>
                </Card>
            </motion.div>
        </motion.div>
    )
}

function StaffRow({ name, role, email, status, image, delay }: any) {
    return (
        <motion.tr
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: delay + 0.2, duration: 0.3 }}
            className="hover:bg-slate-50/80 transition-colors group"
        >
            <td className="p-6">
                <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10 border-2 border-white shadow-sm ring-2 ring-transparent group-hover:ring-purple-100 transition-all">
                        <AvatarImage src={image} />
                        <AvatarFallback className="bg-gradient-to-br from-purple-100 to-indigo-100 text-purple-600 font-bold">{name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                        <p className="font-bold text-slate-800 group-hover:text-purple-700 transition-colors">{name}</p>
                        <p className="text-xs text-slate-400 md:hidden">{role}</p>
                    </div>
                </div>
            </td>
            <td className="p-6 hidden md:table-cell">
                <span className="text-sm font-medium text-slate-600 bg-slate-100 px-3 py-1 rounded-full border border-transparent group-hover:border-purple-100 group-hover:bg-purple-50 transition-colors">{role}</span>
            </td>
            <td className="p-6 hidden md:table-cell">
                <div className="flex flex-col text-sm text-slate-500">
                    <div className="flex items-center gap-1 group-hover:text-slate-700 transition-colors">
                        <Mail className="w-3 h-3" /> {email}
                    </div>
                </div>
            </td>
            <td className="p-6">
                <span className={`text-xs font-bold px-3 py-1 rounded-full border ${status === 'Active'
                        ? 'bg-blue-50 text-blue-600 border-blue-100'
                        : 'bg-amber-50 text-amber-600 border-amber-100'
                    }`}>
                    {status}
                </span>
            </td>
            <td className="p-6 text-right">
                <Button variant="ghost" size="icon" className="text-slate-400 hover:text-purple-600 hover:bg-purple-50 rounded-full transition-all hover:scale-110">
                    <MoreHorizontal className="w-4 h-4" />
                </Button>
            </td>
        </motion.tr>
    )
}
