"use client"

import { LessonPlanner } from "@/components/ai/lesson-planner"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import { useRouter } from "next/navigation"

export default function LessonPlannerPage() {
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
                    <h1 className="text-3xl font-bold text-slate-900 mb-2">AI Lesson Planner</h1>
                    <p className="text-slate-500">
                        Create comprehensive, Montessori-aligned lesson plans in seconds customized for your class.
                    </p>
                </div>
            </div>
            <LessonPlanner />
        </div>
    )
}
