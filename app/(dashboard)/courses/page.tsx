"use client"

import { PremiumHeader } from "@/components/shared/premium-header"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { BookOpen, Clock, Star, PlayCircle, Lock } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"

export default function CoursesPage() {
    return (
        <div className="space-y-8 p-2">
            <PremiumHeader
                title="Courses & Modules"
                subtitle="Explore our Montessori curriculum and teacher training modules."
            />

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                <CourseCard
                    title="Montessori EPL (Early Practical Life)"
                    modules="12 Modules"
                    duration="4 Weeks"
                    image="bg-gradient-to-br from-purple-400 to-indigo-500"
                    status="In Progress"
                    progress={65}
                    href="/courses/epl-101"
                    delay={0}
                />
                <CourseCard
                    title="Sensorial Education Level 1"
                    modules="8 Modules"
                    duration="3 Weeks"
                    image="bg-gradient-to-br from-blue-400 to-cyan-500"
                    status="Not Started"
                    progress={0}
                    href="/courses/sensorial-101"
                    delay={0.1}
                />
                <CourseCard
                    title="Mathematics for Toddlers"
                    modules="15 Modules"
                    duration="6 Weeks"
                    image="bg-gradient-to-br from-amber-400 to-orange-500"
                    status="Locked"
                    href="#"
                    delay={0.2}
                    locked
                />
            </div>
        </div>
    )
}

function CourseCard({ title, modules, duration, image, status, progress, href, delay, locked }: any) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: delay }}
            whileHover={{ y: -8, transition: { duration: 0.2 } }}
        >
            <Link href={href}>
                <Card className="h-full border-none shadow-lg shadow-slate-200/50 rounded-3xl overflow-hidden hover:shadow-xl hover:shadow-purple-500/10 transition-shadow bg-white text-slate-800">
                    <div className={`h-32 ${image} relative p-6 flex flex-col justify-between`}>
                        <div className="flex justify-between items-start">
                            <span className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-semibold text-white border border-white/10">
                                {status}
                            </span>
                            {locked && <Lock className="text-white/80 w-5 h-5" />}
                        </div>
                        <h3 className="text-xl font-bold text-white tracking-tight leading-snug">{title}</h3>
                    </div>
                    <CardContent className="p-6">
                        <div className="flex items-center gap-4 text-sm text-slate-500 mb-4">
                            <div className="flex items-center gap-1 bg-slate-50 px-2 py-1 rounded-md">
                                <BookOpen className="w-4 h-4 text-purple-500" />
                                {modules}
                            </div>
                            <div className="flex items-center gap-1 bg-slate-50 px-2 py-1 rounded-md">
                                <Clock className="w-4 h-4 text-blue-500" />
                                {duration}
                            </div>
                        </div>
                        {!locked && (
                            <div className="space-y-2">
                                <div className="flex justify-between text-xs font-medium text-slate-500">
                                    <span>Progress</span>
                                    <span>{progress}%</span>
                                </div>
                                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${progress}%` }}
                                        transition={{ duration: 1, delay: 0.5 }}
                                        className="h-full bg-gradient-to-r from-purple-500 to-blue-500 rounded-full"
                                    />
                                </div>
                            </div>
                        )}
                    </CardContent>
                    <CardFooter className="p-6 pt-0">
                        <Button
                            className={`w-full rounded-xl transition-all h-12 font-medium ${locked
                                    ? 'bg-slate-100 text-slate-400 hover:bg-slate-100 cursor-not-allowed'
                                    : 'bg-slate-900 text-white hover:bg-purple-600 shadow-lg shadow-slate-900/20 hover:shadow-purple-600/30'
                                }`}
                        >
                            {locked ? "Enroll Now" : "Continue Learning"}
                            {!locked && <PlayCircle className="ml-2 w-4 h-4" />}
                        </Button>
                    </CardFooter>
                </Card>
            </Link>
        </motion.div>
    )
}
