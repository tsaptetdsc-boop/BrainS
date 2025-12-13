"use client"

import { PremiumHeader } from "@/components/shared/premium-header"
import { StatsCard } from "@/components/shared/stats-card"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Award, CheckCircle, Download, FilePlus, QrCode, Search, Printer } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"

export default function CertificationDashboard() {
    return (
        <div className="space-y-8 pb-10">
            <PremiumHeader
                title="Certification Center"
                subtitle="Issue, manage, and verify Montessori certificates."
            >
                <div className="flex gap-3">
                    <Button variant="outline" className="rounded-full border-purple-200 text-purple-700 hover:bg-purple-50">
                        <QrCode className="mr-2 h-4 w-4" /> Verify Scan
                    </Button>
                    <Link href="/certification/generate">
                        <Button className="rounded-full bg-purple-600 hover:bg-purple-700 shadow-lg shadow-purple-200">
                            <FilePlus className="mr-2 h-4 w-4" /> Issue Certificate
                        </Button>
                    </Link>
                </div>
            </PremiumHeader>

            {/* Stats Overview */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                <StatsCard
                    title="Certificates Issued"
                    value="1,248"
                    subvalue="Total Lifetime"
                    icon={Award}
                    color="text-purple-600"
                    bg="bg-purple-50"
                    gradient="from-purple-500 to-indigo-600"
                    delay={0}
                />
                <StatsCard
                    title="Pending Evaluation"
                    value="42"
                    subvalue="Awaiting Approval"
                    icon={FilePlus}
                    color="text-amber-600"
                    bg="bg-amber-50"
                    gradient="from-amber-500 to-orange-600"
                    delay={0.1}
                />
                <StatsCard
                    title="Verified (Scan)"
                    value="850"
                    subvalue="Authenticity Checks"
                    icon={CheckCircle}
                    color="text-emerald-600"
                    bg="bg-emerald-50"
                    gradient="from-emerald-500 to-teal-600"
                    delay={0.2}
                />
                <StatsCard
                    title="Downloads"
                    value="3.2k"
                    subvalue="PDF Exports"
                    icon={Download}
                    color="text-blue-600"
                    bg="bg-blue-50"
                    gradient="from-blue-500 to-cyan-600"
                    delay={0.3}
                />
            </div>

            {/* Main Content Area */}
            <Tabs defaultValue="history" className="w-full">
                <TabsList className="grid w-full grid-cols-2 max-w-[400px] mb-6">
                    <TabsTrigger value="history">History & Logs</TabsTrigger>
                    <TabsTrigger value="templates">Templates</TabsTrigger>
                </TabsList>

                <TabsContent value="history">
                    <Card className="border-none shadow-xl shadow-slate-200/50 rounded-3xl overflow-hidden bg-white">
                        <CardHeader className="border-b border-slate-100 pb-4">
                            <div className="flex items-center justify-between">
                                <div>
                                    <CardTitle>Recent Certificates</CardTitle>
                                    <CardDescription>View and manage recently issued certificates.</CardDescription>
                                </div>
                                <div className="relative w-64">
                                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                    <input
                                        type="text"
                                        placeholder="Search trainee name..."
                                        className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500"
                                    />
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="p-0">
                            <div className="divide-y divide-slate-50">
                                <CertificateRow
                                    name="Sarah Ahmed"
                                    course="Montessori Program"
                                    date="Oct 24, 2025"
                                    id="BS-2025-089"
                                    status="Issued"
                                />
                                <CertificateRow
                                    name="John Doe"
                                    course="Child Psychology"
                                    date="Oct 23, 2025"
                                    id="BS-2025-088"
                                    status="Issued"
                                />
                                <CertificateRow
                                    name="Maria Garcia"
                                    course="Montessori Program"
                                    date="Oct 20, 2025"
                                    id="BS-2025-087"
                                    status="Draft"
                                />
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="templates">
                    <p>Template management coming soon.</p>
                </TabsContent>
            </Tabs>
        </div>
    )
}

function CertificateRow({ name, course, date, id, status }: any) {
    return (
        <div className="flex items-center justify-between p-4 hover:bg-slate-50 transition-colors">
            <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-purple-50 flex items-center justify-center text-purple-600">
                    <Award className="w-5 h-5" />
                </div>
                <div>
                    <p className="font-bold text-slate-800 text-sm">{name}</p>
                    <p className="text-xs text-slate-500">{course}</p>
                </div>
            </div>

            <div className="hidden md:block">
                <p className="text-xs font-mono text-slate-400">{id}</p>
            </div>

            <div className="hidden md:block">
                <p className="text-sm text-slate-600">{date}</p>
            </div>

            <div className="flex items-center gap-2">
                <span className={`text-[10px] font-bold px-2 py-1 rounded-full border ${status === 'Issued' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-amber-50 text-amber-600 border-amber-100'
                    }`}>
                    {status}
                </span>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-purple-600">
                    <Download className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-blue-600">
                    <Printer className="w-4 h-4" />
                </Button>
            </div>
        </div>
    )
}
