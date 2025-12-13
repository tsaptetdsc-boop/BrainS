"use client"

import { Progress } from "@/components/ui/progress"
import { CheckCircle2, Circle, PlayCircle, FileText } from "lucide-react"

interface ModuleProps {
    title: string
    description: string
    progress: number
    lessons: number
    completedLessons: number
    quizzes: number
    completedQuizzes: number
    practical: number
    completedPractical: number
}

export function TrainingModuleCard({ module }: { module: ModuleProps }) {
    return (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
                <div>
                    <h3 className="text-lg font-bold text-slate-800 mb-1">{module.title}</h3>
                    <p className="text-sm text-slate-500 line-clamp-2 mb-3">{module.description}</p>
                </div>
                <div className="flex flex-col items-end">
                    <span className="text-2xl font-bold text-blue-600">{module.progress}%</span>
                    <span className="text-xs text-slate-400">Completed</span>
                </div>
            </div>

            <Progress value={module.progress} className="h-2 mb-6" />

            <div className="grid grid-cols-3 gap-4">
                <div className="bg-slate-50 rounded-xl p-3 flex flex-col items-center justify-center gap-1">
                    <div className={`p-1.5 rounded-full ${module.completedLessons === module.lessons ? 'bg-emerald-100 text-emerald-600' : 'bg-blue-100 text-blue-600'}`}>
                        <PlayCircle className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-semibold text-slate-700">{module.completedLessons}/{module.lessons}</span>
                    <span className="text-[10px] text-slate-400">Lessons</span>
                </div>
                <div className="bg-slate-50 rounded-xl p-3 flex flex-col items-center justify-center gap-1">
                    <div className={`p-1.5 rounded-full ${module.completedQuizzes === module.quizzes ? 'bg-emerald-100 text-emerald-600' : 'bg-purple-100 text-purple-600'}`}>
                        <FileText className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-semibold text-slate-700">{module.completedQuizzes}/{module.quizzes}</span>
                    <span className="text-[10px] text-slate-400">Quizzes</span>
                </div>
                <div className="bg-slate-50 rounded-xl p-3 flex flex-col items-center justify-center gap-1">
                    <div className={`p-1.5 rounded-full ${module.completedPractical === module.practical ? 'bg-emerald-100 text-emerald-600' : 'bg-pink-100 text-pink-600'}`}>
                        <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-semibold text-slate-700">{module.completedPractical}/{module.practical}</span>
                    <span className="text-[10px] text-slate-400">Practical</span>
                </div>
            </div>
        </div>
    )
}
