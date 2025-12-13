import { PremiumHeader } from "@/components/shared/premium-header"
import { UsersTable } from "@/components/super-admin/users-table" // Reusing UsersTable for now, customized later
import { Button } from "@/components/ui/button"
import { UserPlus } from "lucide-react"

export default function TeacherProfilesPage() {
    return (
        <div className="space-y-6 pb-10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <PremiumHeader
                    title="Teacher Profiles"
                    subtitle="Manage teacher accounts, details, and access."
                    className="mb-0"
                />
                <Button className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-200 gap-2 rounded-xl">
                    <UserPlus className="w-4 h-4" />
                    Register New Teacher
                </Button>
            </div>

            {/* Reusing existing table for layout consistency, eventually requires specific TeacherTable */}
            <UsersTable />
        </div>
    )
}
