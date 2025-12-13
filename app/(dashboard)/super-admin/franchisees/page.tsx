import { PremiumHeader } from "@/components/shared/premium-header"
import { FranchiseGrid } from "@/components/super-admin/franchise-grid"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"

export default function FranchiseesPage() {
    return (
        <div className="space-y-6 pb-10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <PremiumHeader
                    title="Franchisee Management"
                    subtitle="Oversee and manage franchise centers."
                    className="mb-0"
                />
                <Button className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-200 gap-2 rounded-xl">
                    <Plus className="w-4 h-4" />
                    Register New Franchise
                </Button>
            </div>

            <FranchiseGrid />
        </div>
    )
}
