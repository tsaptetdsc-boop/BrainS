"use client"

import { PremiumHeader } from "@/components/shared/premium-header"
import { Card, CardContent } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Download, Eye, RotateCw } from "lucide-react"

const historyData = [
    { id: "BS-2025-089", name: "Sarah Ahmed", course: "Montessori Program", date: "Oct 24, 2025", status: "Issued" },
    { id: "BS-2025-088", name: "John Doe", course: "Child Psychology", date: "Oct 23, 2025", status: "Issued" },
    { id: "BS-2025-087", name: "Maria Garcia", course: "Montessori Program", date: "Oct 20, 2025", status: "Draft" },
    { id: "BS-2025-086", name: "Robert Smith", course: "Early Childhood Edu", date: "Oct 19, 2025", status: "Issued" },
    { id: "BS-2025-085", name: "Fatima Ali", course: "Montessori Program", date: "Oct 18, 2025", status: "Revoked" },
]

export default function CertificateHistory() {
    return (
        <div className="space-y-6 pb-10">
            <PremiumHeader
                title="Certificate History"
                subtitle="Archive of all issued certificates and their verification status."
            />

            <Card className="border-none shadow-xl shadow-slate-200/50 rounded-3xl overflow-hidden bg-white">
                <CardContent className="p-0">
                    <Table>
                        <TableHeader className="bg-slate-50">
                            <TableRow>
                                <TableHead className="font-semibold text-slate-700">Certificate ID</TableHead>
                                <TableHead className="font-semibold text-slate-700">Trainee Name</TableHead>
                                <TableHead className="font-semibold text-slate-700">Course</TableHead>
                                <TableHead className="font-semibold text-slate-700">Date Issued</TableHead>
                                <TableHead className="font-semibold text-slate-700">Status</TableHead>
                                <TableHead className="text-right font-semibold text-slate-700">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {historyData.map((item, i) => (
                                <TableRow key={i} className="hover:bg-slate-50/50">
                                    <TableCell className="font-mono text-xs text-slate-500">{item.id}</TableCell>
                                    <TableCell className="font-medium text-slate-800">{item.name}</TableCell>
                                    <TableCell className="text-slate-600">{item.course}</TableCell>
                                    <TableCell className="text-slate-500">{item.date}</TableCell>
                                    <TableCell>
                                        <span className={`text-[10px] font-bold px-2 py-1 rounded-full border ${item.status === 'Issued' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' :
                                                item.status === 'Draft' ? 'bg-amber-50 text-amber-600 border-amber-100' :
                                                    'bg-rose-50 text-rose-600 border-rose-100'
                                            }`}>
                                            {item.status}
                                        </span>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <div className="flex justify-end gap-2">
                                            <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-blue-600">
                                                <Eye className="w-4 h-4" />
                                            </Button>
                                            <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-purple-600">
                                                <RotateCw className="w-4 h-4" />
                                            </Button>
                                            <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-emerald-600">
                                                <Download className="w-4 h-4" />
                                            </Button>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    )
}
