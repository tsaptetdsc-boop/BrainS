import { PremiumHeader } from "@/components/shared/premium-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FileText, Plus, Search } from "lucide-react"

export default function InvoicesPage() {
    // Mocking an invoice list for now
    return (
        <div className="space-y-6 pb-10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <PremiumHeader
                    title="Invoice Management"
                    subtitle="Track issued invoices and payment status."
                    className="mb-0"
                />
                <Button className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-200 gap-2 rounded-xl">
                    <Plus className="w-4 h-4" />
                    Create New Invoice
                </Button>
            </div>

            <div className="flex gap-4 mb-6">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Search by invoice # or student name..."
                        className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                    <Card key={i} className="border-none shadow-sm hover:shadow-md transition-shadow rounded-2xl bg-white group cursor-pointer border border-slate-100">
                        <CardContent className="p-6">
                            <div className="flex justify-between items-start mb-4">
                                <div className="p-3 bg-slate-50 rounded-xl group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors text-slate-500">
                                    <FileText className="w-6 h-6" />
                                </div>
                                <span className={`text-xs font-bold px-2 py-1 rounded-full ${i % 2 === 0 ? 'bg-emerald-100 text-emerald-600' : 'bg-amber-100 text-amber-600'}`}>
                                    {i % 2 === 0 ? 'PAID' : 'PENDING'}
                                </span>
                            </div>
                            <h4 className="font-bold text-slate-800 text-lg">INV-2025-00{i}</h4>
                            <p className="text-sm text-slate-500 mb-4">Issued to: Student #{8820 + i}</p>

                            <div className="flex justify-between items-end border-t border-slate-100 pt-4">
                                <div>
                                    <p className="text-xs text-slate-400">Total Amount</p>
                                    <p className="font-bold text-slate-800">$450.00</p>
                                </div>
                                <span className="text-xs text-slate-400">Due: Oct {10 + i}, 2025</span>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    )
}
