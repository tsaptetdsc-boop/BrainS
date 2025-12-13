"use client"

import { SmartNotifications } from "@/components/ai/smart-notifications"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import { useRouter } from "next/navigation"

export default function NotificationsPage() {
    const router = useRouter()

    return (
        <div className="p-8 bg-slate-50 min-h-screen">
            <div className="mb-8 space-y-4">
                <Button
                    variant="ghost"
                    className="pl-0 hover:bg-transparent hover:text-slate-600 text-slate-500"
                    onClick={() => router.back()}
                >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back
                </Button>
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 mb-2">Smart Notifications</h1>
                    <p className="text-slate-500">
                        Automate communication with AI-powered WhatsApp messages and reminders.
                    </p>
                </div>
            </div>
            <SmartNotifications />
        </div>
    )
}
