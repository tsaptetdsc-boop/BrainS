"use client"

import { PremiumHeader } from "@/components/shared/premium-header"
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FileText, Video, Upload, Clock, AlertCircle } from "lucide-react"
import { motion } from "framer-motion"

export default function AssessmentsPage() {
    return (
        <div className="space-y-8 p-2">
            <PremiumHeader
                title="Assessments"
                subtitle="Manage your exams, practical submissions, and grades."
            >
                <Button className="rounded-full bg-slate-900 hover:bg-slate-800">History & Grades</Button>
            </PremiumHeader>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                <AssessmentCard
                    title="Montessori Theory Exam"
                    type="Theory (MCQ)"
                    desc="Final assessment for Module 1. 50 Questions."
                    duration="60 Mins"
                    icon={FileText}
                    color="text-indigo-600"
                    gradient="from-indigo-500 to-blue-600"
                    status="Pending"
                    delay={0}
                />
                <AssessmentCard
                    title="EPL Video Submission"
                    type="Practical"
                    desc="Record yourself presenting 'Pouring Water'."
                    duration="Max 100MB"
                    icon={Video}
                    color="text-pink-600"
                    gradient="from-pink-500 to-rose-600"
                    status="Open"
                    delay={0.1}
                />
            </div>
        </div>
    )
}

function AssessmentCard({ title, type, desc, duration, icon: Icon, color, gradient, status, delay }: any) {
    const handleWhatsAppSubmit = () => {
        const message = `Halo, Teacher! I would like to submit my assessment for: *${title}* (${type}). Please see the attached files.`;
        // Using a generic teacher number or system number
        const link = `https://wa.me/15550199834?text=${encodeURIComponent(message)}`;
        window.open(link, '_blank');
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: delay, duration: 0.4 }}
        >
            <Card className="h-full border-none shadow-lg shadow-slate-200/50 rounded-3xl overflow-hidden hover:shadow-xl transition-shadow bg-white group flex flex-col">
                <div className={`h-2 w-full bg-gradient-to-r ${gradient}`} />
                <CardHeader>
                    <div className="flex justify-between items-start mb-2">
                        <div className={`p-3 rounded-2xl bg-slate-50 ${color}`}>
                            <Icon className="w-6 h-6" />
                        </div>
                        <span className="text-xs font-bold px-3 py-1 bg-slate-100 rounded-full text-slate-600 border border-slate-200">
                            {status}
                        </span>
                    </div>
                    <CardTitle className="text-xl font-bold text-slate-800">{title}</CardTitle>
                    <p className="text-sm font-medium text-slate-400">{type}</p>
                </CardHeader>
                <CardContent className="flex-grow">
                    <p className="text-slate-600 text-sm leading-relaxed mb-4">{desc}</p>
                    <div className="flex items-center gap-2 text-xs text-slate-500 font-medium bg-slate-50 p-2 rounded-lg w-fit">
                        <Clock className="w-3 h-3" />
                        {duration}
                    </div>
                </CardContent>
                <CardFooter className="flex-col gap-3">
                    <Button className={`w-full rounded-xl ${status === 'Open' || status === 'Pending' ? 'bg-slate-900 hover:bg-indigo-600' : 'bg-slate-100 text-slate-400'} transition-colors shadow-lg shadow-slate-900/10`}>
                        Start Assessment
                    </Button>
                    {status === 'Open' && (
                        <Button variant="outline" onClick={handleWhatsAppSubmit} className="w-full rounded-xl border-green-200 text-green-700 hover:bg-green-50 hover:text-green-800 transition-colors">
                            <span className="mr-2">Submit via WhatsApp</span>
                        </Button>
                    )}
                </CardFooter>
            </Card>
        </motion.div>
    )
}
