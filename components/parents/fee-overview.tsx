"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Wallet, Download, CheckCircle, CreditCard } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export function FeeOverview() {
    return (
        <Card className="border-none shadow-lg shadow-indigo-100/50 rounded-3xl bg-white overflow-hidden">
            <CardHeader className="border-b border-indigo-50/50 pb-4 bg-gradient-to-r from-indigo-50/50 to-white">
                <CardTitle className="text-lg font-bold text-slate-800 flex items-center gap-2">
                    <Wallet className="w-5 h-5 text-slate-600" />
                    Fees & Payments
                </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
                <div className="bg-slate-900 rounded-2xl p-5 text-white mb-6 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl"></div>
                    <p className="text-slate-400 text-xs font-medium mb-1">Total Outstanding</p>
                    <h3 className="text-3xl font-bold tracking-tight mb-4">$0.00</h3>
                    <div className="flex items-center gap-2">
                        <Badge className="bg-emerald-500/20 text-emerald-400 border-none hover:bg-emerald-500/30">
                            <CheckCircle className="w-3 h-3 mr-1" /> All Paid
                        </Badge>
                    </div>
                </div>

                <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 border border-slate-100 rounded-xl hover:bg-slate-50 transition-colors">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-slate-100 rounded-lg text-slate-500">
                                <CreditCard className="w-4 h-4" />
                            </div>
                            <div>
                                <p className="text-sm font-semibold text-slate-800">Term 2 Fee</p>
                                <p className="text-xs text-slate-500">Paid on Oct 15</p>
                            </div>
                        </div>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-blue-600">
                            <Download className="w-4 h-4" />
                        </Button>
                    </div>
                    <div className="flex items-center justify-between p-3 border border-slate-100 rounded-xl hover:bg-slate-50 transition-colors">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-slate-100 rounded-lg text-slate-500">
                                <CreditCard className="w-4 h-4" />
                            </div>
                            <div>
                                <p className="text-sm font-semibold text-slate-800">Term 1 Fee</p>
                                <p className="text-xs text-slate-500">Paid on Jun 10</p>
                            </div>
                        </div>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-blue-600">
                            <Download className="w-4 h-4" />
                        </Button>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}
