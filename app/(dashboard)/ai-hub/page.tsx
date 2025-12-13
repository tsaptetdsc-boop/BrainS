"use client"

import { motion } from "framer-motion"
import {
    Brain,
    MessageSquare,
    BookOpen,
    Users,
    Mic,
    Award,
    BarChart,
    ScanEye,
    Bell,
    Sparkles,
    ArrowRight
} from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"

const aiModules = [
    {
        title: "AI Quiz Generator",
        description: "Upload PDFs to instantly generate MCQs, case studies, and theory questions.",
        icon: Brain,
        href: "/ai-hub/quiz-generator",
        color: "bg-purple-500",
        gradient: "from-purple-500 to-indigo-500"
    },
    {
        title: "Knowledge Assistant",
        description: "RAG-powered chat assistant for curriculum queries and lesson ideas.",
        icon: MessageSquare,
        href: "/ai-hub/assistant",
        color: "bg-blue-500",
        gradient: "from-blue-500 to-cyan-500"
    },
    {
        title: "Lesson Planner",
        description: "Generate structured Montessori & ECE lesson plans in seconds.",
        icon: BookOpen,
        href: "/ai-hub/lesson-planner",
        color: "bg-emerald-500",
        gradient: "from-emerald-500 to-teal-500"
    },
    {
        title: "Parent Guidance",
        description: "AI assistant for parenting advice and child development milestones.",
        icon: Users,
        href: "/ai-hub/parent-guide",
        color: "bg-pink-500",
        gradient: "from-pink-500 to-rose-500"
    },
    {
        title: "Student Assessments",
        description: "Analyze LSRW skills with AI transcription and grammar scoring.",
        icon: Mic,
        href: "/ai-hub/student-assessment",
        color: "bg-amber-500",
        gradient: "from-amber-500 to-orange-500"
    },
    {
        title: "Certificate Generator",
        description: "Auto-generate premium certificates with QR verification.",
        icon: Award,
        href: "/ai-hub/certificate-generator",
        color: "bg-yellow-500",
        gradient: "from-yellow-500 to-amber-500"
    },
    {
        title: "Admin Analytics",
        description: "Predictive insights on student performance and financial trends.",
        icon: BarChart,
        href: "/ai-hub/admin-analytics",
        color: "bg-indigo-500",
        gradient: "from-indigo-500 to-violet-500"
    },
    {
        title: "Vision Tools",
        description: "Scan worksheets and assignments for auto-grading and analysis.",
        icon: ScanEye,
        href: "/ai-hub/vision-tools",
        color: "bg-red-500",
        gradient: "from-red-500 to-orange-500"
    },
    {
        title: "Smart Notifications",
        description: "WhatsApp integration for automated updates and reminders.",
        icon: Bell,
        href: "/ai-hub/notifications",
        color: "bg-green-500",
        gradient: "from-green-500 to-emerald-500"
    },
]

export default function AIHubPage() {
    return (
        <div className="p-8 space-y-8 bg-slate-50 min-h-screen">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
                        <Sparkles className="w-8 h-8 text-purple-600" />
                        AI Innovation Hub
                    </h1>
                    <p className="text-slate-500 mt-2 text-lg">
                        Empowering Montessori education with advanced artificial intelligence.
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {aiModules.map((module, index) => (
                    <Link key={module.title} href={module.href}>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.05 }}
                            whileHover={{ y: -5, scale: 1.02 }}
                            className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 h-full flex flex-col group overflow-hidden relative"
                        >
                            <div
                                className={cn(
                                    "absolute top-0 right-0 w-32 h-32 opacity-5 rounded-full blur-3xl -mr-16 -mt-16 transition-all group-hover:opacity-20",
                                    module.color
                                )}
                            />

                            <div className="flex items-start justify-between mb-4">
                                <div className={cn("p-3 rounded-xl text-white shadow-lg", "bg-gradient-to-br " + module.gradient)}>
                                    <module.icon className="w-6 h-6" />
                                </div>
                                <div className="bg-slate-50 p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                                    <ArrowRight className="w-4 h-4 text-slate-400" />
                                </div>
                            </div>

                            <h3 className="text-xl font-bold text-slate-800 mb-2 group-hover:text-purple-700 transition-colors">
                                {module.title}
                            </h3>
                            <p className="text-slate-500 leading-relaxed mb-4 flex-grow">
                                {module.description}
                            </p>

                            <div className="flex items-center text-sm font-medium text-purple-600 opacity-60 group-hover:opacity-100 transition-opacity mt-auto">
                                <Sparkles className="w-3 h-3 mr-2" />
                                AI Powered
                            </div>
                        </motion.div>
                    </Link>
                ))}
            </div>
        </div>
    )
}
