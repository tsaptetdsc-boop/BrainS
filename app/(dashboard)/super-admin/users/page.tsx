import { PremiumHeader } from "@/components/shared/premium-header"
import { UsersTable } from "@/components/super-admin/users-table"
import { AddUserModal } from "@/components/super-admin/add-user-modal"

export default function UsersPage() {
    return (
        <div className="space-y-6 pb-10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <PremiumHeader
                    title="User Management"
                    subtitle="Manage all users across the platform."
                    className="mb-0"
                />
                <div className="shrink-0">
                    <AddUserModal />
                </div>
            </div>

            <UsersTable />
        </div>
    )
}
