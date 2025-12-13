"use client"

import { PremiumHeader } from "@/components/shared/premium-header"
import { StatsCard } from "@/components/shared/stats-card"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { DollarSign, TrendingUp, CreditCard, Download, FileText } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function FinancePage() {
    return (
        <div className="space-y-8 p-2">
            <PremiumHeader
                title="Finance Dashboard"
                subtitle="Track revenue, royalty fees, and manage invoices."
            >
                <Button className="rounded-full bg-slate-900 hover:bg-slate-800 shadow-lg">
                    <Download className="mr-2 h-4 w-4" /> Export Report
                </Button>
            </PremiumHeader>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                <StatsCard
                    title="Total Revenue"
                    value="$12,450"
                    subvalue="+15% from last month"
                    icon={DollarSign}
                    color="text-purple-600"
                    bg="bg-purple-50"
                    gradient="from-purple-500 to-indigo-600"
                    delay={0}
                />
                <StatsCard
                    title="Royalty Fees Due"
                    value="$1,200"
                    subvalue="Due in 5 days"
                    icon={CreditCard}
                    color="text-orange-600"
                    bg="bg-orange-50"
                    gradient="from-orange-500 to-amber-600"
                    delay={0.1}
                />
                <StatsCard
                    title="Net Profit"
                    value="$8,340"
                    subvalue="After expenses"
                    icon={TrendingUp}
                    color="text-blue-600"
                    bg="bg-blue-50"
                    gradient="from-blue-500 to-cyan-600"
                    delay={0.2}
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Invoice List */}
                <div className="lg:col-span-2">
                    <Card className="border-none shadow-xl shadow-slate-200/50 rounded-3xl overflow-hidden">
                        <CardHeader>
                            <CardTitle>Recent Invoices</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-1">
                                <InvoiceItem id="INV-001" user="John Doe" amount="$450.00" status="Paid" date="Oct 24, 2023" />
                                <InvoiceItem id="INV-002" user="Sarah Smith" amount="$1,200.00" status="Pending" date="Oct 22, 2023" />
                                <InvoiceItem id="INV-003" user="Mike Johnson" amount="$350.00" status="Paid" date="Oct 20, 2023" />
                                <InvoiceItem id="INV-004" user="Emily Davis" amount="$2,100.00" status="Paid" date="Oct 18, 2023" />
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Quick Actions */}
                <div className="space-y-6">
                    <Card className="border-none shadow-lg shadow-purple-500/5 rounded-3xl bg-gradient-to-br from-purple-500 to-indigo-600 text-white">
                        <CardContent className="p-8">
                            <h3 className="text-xl font-bold mb-2">Royalty Payment</h3>
                            <p className="text-purple-100 mb-6 text-sm">Automated calculation of franchise royalty fees (10%).</p>
                            <Button className="w-full bg-white text-purple-600 hover:bg-purple-50 font-bold rounded-xl shadow-lg">
                                Pay Now ($1,200)
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}

function InvoiceItem({ id, user, amount, status, date }: any) {
    return (
        <div className="flex items-center justify-between p-4 hover:bg-slate-50 rounded-xl transition-colors group cursor-pointer border border-transparent hover:border-slate-100">
            <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 group-hover:bg-purple-100 group-hover:text-purple-600 transition-colors">
                    <FileText className="w-5 h-5" />
                </div>
                <div>
                    <p className="text-sm font-bold text-slate-800">{id}</p>
                    <p className="text-xs text-slate-500">{user} • {date}</p>
                </div>
            </div>
            <div className="text-right">
                <p className="text-sm font-bold text-slate-900">{amount}</p>
                <p className={`text-xs font-medium px-2 py-0.5 rounded-full inline-block mt-1 ${status === 'Paid' ? 'bg-blue-100 text-blue-600' : 'bg-orange-100 text-orange-600'
                    }`}>
                    {status}
                </p>
            </div>
        </div>
    )
}
