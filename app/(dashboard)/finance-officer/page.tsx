"use client"

import { PremiumHeader } from "@/components/shared/premium-header"
import { FinanceStatsCard } from "@/components/finance/stats-card"
import { RevenueGraph } from "@/components/finance/revenue-graph"
import { QuickActions } from "@/components/super-admin/quick-actions" // Reusing or customizing
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { DollarSign, CreditCard, PieChart, FileText, ArrowUpRight, ArrowDownLeft, Wallet } from "lucide-react"

import Link from "next/link"

const financeActions = [
    {
        title: "Create Invoice",
        icon: FileText,
        color: "text-blue-600",
        bg: "bg-blue-50 hover:bg-blue-100",
        href: "/finance-officer/invoices/new"
    },
    {
        title: "Record Payment",
        icon: CreditCard,
        color: "text-emerald-600",
        bg: "bg-emerald-50 hover:bg-emerald-100",
        href: "/finance-officer/payments/new"
    },
    {
        title: "Fee Structure",
        icon: PieChart,
        color: "text-purple-600",
        bg: "bg-purple-50 hover:bg-purple-100",
        href: "/finance-officer/fees"
    },
    {
        title: "Reports",
        icon: ArrowUpRight,
        color: "text-amber-600",
        bg: "bg-amber-50 hover:bg-amber-100",
        href: "/finance-officer/reports"
    }
]

export default function FinanceDashboard() {
    return (
        <div className="space-y-8 pb-10">
            <PremiumHeader
                title="Finance Overview"
                subtitle="Manage collections, track revenue, and monitor financial health."
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <FinanceStatsCard
                    title="Total Collections"
                    value="$124,500"
                    subtitle="This Month"
                    icon={DollarSign}
                    color="text-emerald-600"
                    bg="bg-emerald-100"
                    trend="up"
                />
                <FinanceStatsCard
                    title="Pending Fees"
                    value="$45,200"
                    subtitle="320 Students"
                    icon={Wallet}
                    color="text-amber-600"
                    bg="bg-amber-100"
                    trend="down"
                />
                <FinanceStatsCard
                    title="Overdue Invoices"
                    value="24"
                    subtitle="Action Required"
                    icon={FileText}
                    color="text-rose-600"
                    bg="bg-rose-100"
                />
                <FinanceStatsCard
                    title="Net Revenue"
                    value="$12,89,000"
                    subtitle="YTD Growth"
                    icon={PieChart}
                    color="text-violet-600"
                    bg="bg-violet-100"
                    trend="up"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                    <RevenueGraph />
                </div>
                <div className="space-y-6">
                    <Card className="border-none shadow-lg shadow-indigo-100/50 rounded-3xl bg-white overflow-hidden">
                        <CardHeader className="border-b border-indigo-50/50 pb-4">
                            <CardTitle className="text-lg font-bold text-slate-800">Quick Actions</CardTitle>
                        </CardHeader>
                        <CardContent className="p-4 grid grid-cols-2 gap-3">
                            {financeActions.map((action, index) => (
                                <Link href={action.href} key={index} className="contents">
                                    <div className={`flex flex-col items-center justify-center p-3 rounded-2xl transition-colors cursor-pointer ${action.bg} gap-2 text-center`}>
                                        <div className={`p-2 rounded-xl bg-white shadow-sm ${action.color}`}>
                                            <action.icon className="w-5 h-5" />
                                        </div>
                                        <span className="text-xs font-semibold text-slate-700">{action.title}</span>
                                    </div>
                                </Link>
                            ))}
                        </CardContent>
                    </Card>

                    {/* Mini Transaction List */}
                    <Card className="border-none shadow-lg shadow-indigo-100/50 rounded-3xl bg-white overflow-hidden">
                        <CardHeader className="border-b border-indigo-50/50 pb-4">
                            <CardTitle className="text-lg font-bold text-slate-800">Recent Transactions</CardTitle>
                        </CardHeader>
                        <CardContent className="p-0">
                            <div className="divide-y divide-slate-50">
                                {[1, 2, 3].map((i) => (
                                    <div key={i} className="p-4 flex items-center justify-between hover:bg-slate-50">
                                        <div className="flex items-center gap-3">
                                            <div className="p-2 rounded-full bg-emerald-50 text-emerald-600">
                                                <ArrowDownLeft className="w-4 h-4" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-semibold text-slate-800">Tuition Fee</p>
                                                <p className="text-xs text-slate-500">Student ID: #8823</p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-sm font-bold text-emerald-600">+$450.00</p>
                                            <p className="text-[10px] text-slate-400">Today, 2:30 PM</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
