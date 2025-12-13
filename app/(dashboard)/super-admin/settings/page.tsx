import { PremiumHeader } from "@/components/shared/premium-header"
import { SettingsTabs } from "@/components/super-admin/settings-tabs"

export default function SettingsPage() {
    return (
        <div className="space-y-6 pb-10">
            <PremiumHeader
                title="System Settings"
                subtitle="Configure platform-wide settings and preferences."
            />

            <div className="flex justify-center w-full">
                <SettingsTabs />
            </div>
        </div>
    )
}
