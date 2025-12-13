import { PremiumHeader } from "@/components/shared/premium-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Plus, Edit2, Trash2 } from "lucide-react"

const feeStructures = [
    { type: "Tuition Fee - Term 1", grade: "Montessori 1", amount: "$450.00", due: "Sep 15, 2025" },
    { type: "Tuition Fee - Term 1", grade: "Montessori 2", amount: "$480.00", due: "Sep 15, 2025" },
    { type: "Annual Material Fee", grade: "All Grades", amount: "$200.00", due: "Aug 01, 2025" },
    { type: "Transport - Zone A", grade: "All Grades", amount: "$120.00", due: "Monthly" },
]

export default function FeesPage() {
    return (
        <div className="space-y-6 pb-10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <PremiumHeader
                    title="Fee Management"
                    subtitle="Configure fee structures for different grades and terms."
                    className="mb-0"
                />
                <Button className="bg-violet-600 hover:bg-violet-700 text-white shadow-lg shadow-violet-200 gap-2 rounded-xl">
                    <Plus className="w-4 h-4" />
                    New Fee Structure
                </Button>
            </div>

            <Card className="border-none shadow-lg shadow-indigo-100/50 rounded-3xl bg-white overflow-hidden">
                <CardHeader className="border-b border-slate-100 pb-4">
                    <CardTitle className="text-lg font-bold text-slate-800">Fee Structures</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                    <Table>
                        <TableHeader className="bg-slate-50">
                            <TableRow>
                                <TableHead className="font-semibold text-slate-700">Fee Type</TableHead>
                                <TableHead className="font-semibold text-slate-700">Applicable Grade</TableHead>
                                <TableHead className="font-semibold text-slate-700">Amount</TableHead>
                                <TableHead className="font-semibold text-slate-700">Due Date</TableHead>
                                <TableHead className="text-right font-semibold text-slate-700">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {feeStructures.map((fee, i) => (
                                <TableRow key={i} className="hover:bg-slate-50/50">
                                    <TableCell className="font-medium text-slate-800">{fee.type}</TableCell>
                                    <TableCell className="text-slate-600">{fee.grade}</TableCell>
                                    <TableCell className="font-bold text-emerald-600">{fee.amount}</TableCell>
                                    <TableCell className="text-slate-500">{fee.due}</TableCell>
                                    <TableCell className="text-right">
                                        <div className="flex justify-end gap-2">
                                            <Button variant="ghost" size="icon" className="h-8 w-8 text-blue-600 hover:bg-blue-50">
                                                <Edit2 className="w-4 h-4" />
                                            </Button>
                                            <Button variant="ghost" size="icon" className="h-8 w-8 text-rose-600 hover:bg-rose-50">
                                                <Trash2 className="w-4 h-4" />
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
