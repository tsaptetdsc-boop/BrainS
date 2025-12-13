"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import {
    BookOpen,
    Clock,
    Target,
    ListChecks,
    Sparkles,
    Download,
    ChevronRight,
    ClipboardList
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"

export function LessonPlanner() {
    const [loading, setLoading] = useState(false)
    const [planGenerated, setPlanGenerated] = useState(false)

    const handleGenerate = () => {
        setLoading(true)
        setTimeout(() => {
            setLoading(false)
            setPlanGenerated(true)
        }, 2000)
    }

    return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Input Form */}
            <div className="lg:col-span-4 space-y-6">
                <Card className="p-6 border-t-4 border-t-emerald-500 shadow-sm">
                    <div className="flex items-center gap-2 mb-6 text-emerald-700">
                        <ClipboardList className="w-5 h-5" />
                        <h2 className="font-bold text-lg">Lesson Details</h2>
                    </div>

                    <div className="space-y-4">
                        <div className="space-y-2">
                            <Label>Class Level</Label>
                            <Select>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select Level" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="m1">Montessori 1 (3-6)</SelectItem>
                                    <SelectItem value="m2">Montessori 2 (6-9)</SelectItem>
                                    <SelectItem value="m3">Montessori 3 (9-12)</SelectItem>
                                    <SelectItem value="g1">Grade 1</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="space-y-2">
                            <Label>Subject Area</Label>
                            <Select>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select Subject" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="math">Mathematics</SelectItem>
                                    <SelectItem value="epl">EPL</SelectItem>
                                    <SelectItem value="sensorial">Sensorial</SelectItem>
                                    <SelectItem value="language">Language</SelectItem>
                                    <SelectItem value="cultural">Cultural</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="space-y-2">
                            <Label>Topic / Goal</Label>
                            <Input placeholder="e.g. Introduction to Fractions" />
                        </div>

                        <div className="space-y-2">
                            <Label>Duration (Minutes)</Label>
                            <Input type="number" placeholder="45" />
                        </div>

                        <div className="space-y-2">
                            <Label>Specific Requirements</Label>
                            <Textarea placeholder="Focus on kinesthetic learning..." className="h-24 resize-none" />
                        </div>

                        <Button
                            onClick={handleGenerate}
                            disabled={loading}
                            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white mt-4"
                        >
                            {loading ? (
                                <>
                                    <Sparkles className="w-4 h-4 mr-2 animate-spin" />
                                    Generating Plan...
                                </>
                            ) : (
                                <>
                                    <Sparkles className="w-4 h-4 mr-2" />
                                    Generate Lesson Plan
                                </>
                            )}
                        </Button>
                    </div>
                </Card>
            </div>

            {/* Output Display */}
            <div className="lg:col-span-8">
                {!planGenerated ? (
                    <div className="h-full min-h-[500px] flex flex-col items-center justify-center bg-slate-50 rounded-xl border-2 border-dashed border-slate-200 text-slate-400">
                        <div className="bg-white p-6 rounded-full shadow-sm mb-4">
                            <BookOpen className="w-12 h-12 text-emerald-100" />
                        </div>
                        <p className="font-medium text-lg text-slate-600">No Lesson Plan Generated</p>
                        <p className="text-sm mt-1">Fill in the details and click generate to start.</p>
                    </div>
                ) : (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="space-y-6"
                    >
                        <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-slate-100">
                            <div>
                                <h2 className="text-2xl font-bold text-slate-800">Introduction to Fractions</h2>
                                <p className="text-slate-500">Montessori 3 • Mathematics • 45 Minutes</p>
                            </div>
                            <Button variant="outline" className="gap-2 text-emerald-600 border-emerald-200 hover:bg-emerald-50">
                                <Download className="w-4 h-4" /> Download PDF
                            </Button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Card className="p-5 border-l-4 border-l-blue-500 bg-white">
                                <div className="flex items-center gap-2 mb-3 text-blue-700 font-semibold">
                                    <Target className="w-5 h-5" />
                                    <h3>Learning Objectives</h3>
                                </div>
                                <ul className="space-y-2 text-slate-600 text-sm list-disc pl-4">
                                    <li>Understand the concept of a "whole" vs "parts".</li>
                                    <li>Learn nomenclature: Numerator and Denominator.</li>
                                    <li>Visualize fractions using Fraction Skittles.</li>
                                </ul>
                            </Card>

                            <Card className="p-5 border-l-4 border-l-amber-500 bg-white">
                                <div className="flex items-center gap-2 mb-3 text-amber-700 font-semibold">
                                    <BookOpen className="w-5 h-5" />
                                    <h3>Materials Needed</h3>
                                </div>
                                <ul className="space-y-2 text-slate-600 text-sm list-disc pl-4">
                                    <li>Montessori Fraction Skittles</li>
                                    <li>Fraction Circles (Metal Insets)</li>
                                    <li>Labels (Paper and Pen)</li>
                                    <li>Tray</li>
                                </ul>
                            </Card>
                        </div>

                        <Card className="p-6 bg-white shadow-sm border border-slate-100">
                            <div className="flex items-center gap-2 mb-6 text-slate-800 font-bold text-lg border-b border-slate-100 pb-3">
                                <ListChecks className="w-6 h-6 text-purple-600" />
                                <h3>Presentation Steps</h3>
                            </div>

                            <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-300 before:to-transparent">
                                {[
                                    { title: "Introduction", content: "Invite the child to the shelf. Identify the Fraction Skittles.", time: "5 mins" },
                                    { title: "Demonstration", content: "Show the whole skittle. Say 'One Whole'. Take the skittle divided into two. Show the parts.", time: "10 mins" },
                                    { title: "Activity", content: "Encourage the child to disassemble and reassemble the skittles, naming them as they go.", time: "20 mins" },
                                    { title: "Conclusion", content: "Pack up the material. Ask reflection questions.", time: "10 mins" }
                                ].map((step, i) => (
                                    <div key={i} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                                        <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-slate-100 group-[.is-active]:bg-purple-100 group-[.is-active]:text-purple-600 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                                            <span className="font-bold text-sm">{i + 1}</span>
                                        </div>

                                        <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-xl border border-slate-200 bg-slate-50 shadow-sm">
                                            <div className="flex justify-between items-center mb-1">
                                                <h4 className="font-bold text-slate-700">{step.title}</h4>
                                                <span className="text-xs bg-white px-2 py-1 rounded border border-slate-200 text-slate-500 font-mono flex items-center gap-1">
                                                    <Clock className="w-3 h-3" /> {step.time}
                                                </span>
                                            </div>
                                            <p className="text-slate-600 text-sm leading-relaxed">{step.content}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </Card>

                        <div className="flex justify-end gap-3 pt-4">
                            <Button variant="ghost" className="text-slate-500">Regenerate</Button>
                            <Button className="bg-purple-600 text-white shadow-lg shadow-purple-200 hover:bg-purple-700">Save to My Plans</Button>
                        </div>
                    </motion.div>
                )}
            </div>
        </div>
    )
}
