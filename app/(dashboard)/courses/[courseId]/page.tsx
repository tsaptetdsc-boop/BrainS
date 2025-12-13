"use client"

import { PremiumHeader } from "@/components/shared/premium-header"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { PlayCircle, CheckCircle, FileText, Video, ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function CourseDetailPage({ params }: { params: { courseId: string } }) {
    return (
        <div className="space-y-6">
            <div className="mb-6">
                <Link href="/courses" className="text-slate-400 hover:text-slate-800 flex items-center text-sm font-medium transition-colors mb-4">
                    <ArrowLeft className="w-4 h-4 mr-1" /> Back to Courses
                </Link>
                <PremiumHeader
                    title="Montessori EPL: Intro"
                    subtitle="Module 1: Practical Life Skills introduction and methodology."
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Content Area */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="aspect-video bg-slate-900 rounded-3xl overflow-hidden shadow-2xl shadow-slate-900/20 relative group">
                        {/* Video Placeholder */}
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-20 h-20 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center cursor-pointer group-hover:scale-110 transition-transform">
                                <PlayCircle className="w-10 h-10 text-white" />
                            </div>
                        </div>
                        <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                            <h3 className="text-white font-bold text-lg">Introduction to Practical Life</h3>
                            <p className="text-slate-300 text-sm">Lesson 1 • 15:00 mins</p>
                        </div>
                    </div>

                    <Card className="rounded-3xl border-none shadow-sm">
                        <CardContent className="p-8">
                            <h3 className="text-xl font-bold text-slate-800 mb-4">About this Module</h3>
                            <p className="text-slate-600 leading-relaxed">
                                This module covers the fundamental principles of Exercises of Practical Life (EPL) in the Montessori method.
                                You will learn how to present activities that help children develop coordination, concentration, independence, and order.
                            </p>
                        </CardContent>
                    </Card>
                </div>

                {/* Sidebar: Course Content */}
                <div className="space-y-4">
                    <h3 className="font-bold text-slate-800 px-2">Course Content</h3>
                    <div className="space-y-3">
                        <ModuleItem
                            title="Introduction to EPL"
                            duration="15 min"
                            type="video"
                            completed
                        />
                        <ModuleItem
                            title="The Prepared Environment"
                            duration="20 min"
                            type="video"
                            active
                        />
                        <ModuleItem
                            title="Pouring Grains"
                            duration="10 min"
                            type="video"
                        />
                        <ModuleItem
                            title="Folding Napkins"
                            duration="12 min"
                            type="video"
                        />
                        <ModuleItem
                            title="Theory Assessment"
                            duration="30 questions"
                            type="quiz"
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}

function ModuleItem({ title, duration, type, completed, active }: any) {
    return (
        <div className={`p-4 rounded-2xl flex items-center gap-4 cursor-pointer transition-all border ${active
                ? "bg-white border-purple-200 shadow-lg shadow-purple-500/10 ring-1 ring-purple-100"
                : "bg-white border-slate-100 hover:border-purple-100 hover:shadow-md"
            }`}>
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${completed ? "bg-green-100 text-green-600" : active ? "bg-purple-100 text-purple-600" : "bg-slate-100 text-slate-400"
                }`}>
                {completed ? <CheckCircle className="w-5 h-5" /> : type === 'quiz' ? <FileText className="w-5 h-5" /> : <Video className="w-5 h-5" />}
            </div>
            <div className="flex-1">
                <h4 className={`text-sm font-semibold ${active ? "text-purple-900" : "text-slate-700"}`}>{title}</h4>
                <p className="text-xs text-slate-400">{duration}</p>
            </div>
            {active && (
                <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse" />
            )}
        </div>
    )
}
