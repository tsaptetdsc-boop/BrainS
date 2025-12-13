"use client"

import { VisionTools } from "@/components/ai/vision-tools"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import { useRouter } from "next/navigation"

export default function VisionToolsPage() {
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
                    <h1 className="text-3xl font-bold text-slate-900 mb-2">AI Vision Tools</h1>
                    <p className="text-slate-500">
                        Automated grading and handwriting recognition for student worksheets.
                    </p>
                </div>
            </div>
            <VisionTools />
        </div>
    )
}
