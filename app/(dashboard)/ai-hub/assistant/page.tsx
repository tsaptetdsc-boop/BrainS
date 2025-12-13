"use client"

import { KnowledgeAssistant } from "@/components/ai/knowledge-assistant"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import { useRouter } from "next/navigation"

export default function AssistantPage() {
    const router = useRouter()

    return (
        <div className="p-6 bg-slate-50 min-h-screen">
            <div className="max-w-5xl mx-auto space-y-4">
                <Button
                    variant="ghost"
                    className="pl-0 hover:bg-transparent hover:text-slate-600 text-slate-500"
                    onClick={() => router.back()}
                >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back
                </Button>
                <KnowledgeAssistant />
            </div>
        </div>
    )
}
