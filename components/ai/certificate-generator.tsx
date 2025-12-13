"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import {
    Award,
    UserCheck,
    QrCode,
    Printer,
    Download,
    Share2,
    Sparkles
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function CertificateGenerator() {
    const [name, setName] = useState("Jane Doe")
    const [course, setCourse] = useState("Montessori Early Childhood Diploma")

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Settings Panel */}
            <Card className="p-6 space-y-6 lg:col-span-1 h-fit">
                <h2 className="font-bold text-lg flex items-center gap-2">
                    <Award className="w-5 h-5 text-amber-500" />
                    Certificate Details
                </h2>

                <div className="space-y-4">
                    <div className="space-y-2">
                        <Label>Student Name</Label>
                        <Input value={name} onChange={(e) => setName(e.target.value)} />
                    </div>
                    <div className="space-y-2">
                        <Label>Course Title</Label>
                        <Input value={course} onChange={(e) => setCourse(e.target.value)} />
                    </div>
                    <div className="space-y-2 block">
                        <Label>Theme</Label>
                        <div className="grid grid-cols-3 gap-2 mt-2">
                            {['bg-slate-900', 'bg-blue-900', 'bg-purple-900'].map((bg, i) => (
                                <div key={i} className={`h-8 rounded cursor-pointer ${bg} hover:ring-2 ring-offset-1 ring-amber-400`} />
                            ))}
                        </div>
                    </div>
                </div>

                <Button className="w-full bg-amber-500 hover:bg-amber-600 text-white shadow-md">
                    <Sparkles className="w-4 h-4 mr-2" />
                    Generate Certificates
                </Button>
            </Card>

            {/* Preview Panel */}
            <div className="lg:col-span-2 space-y-4">
                <div className="flex justify-between items-center bg-white p-2 rounded-lg border border-slate-200">
                    <span className="text-sm font-medium text-slate-500 pl-2">Live Preview</span>
                    <div className="flex gap-2">
                        <Button variant="ghost" size="sm"><Share2 className="w-4 h-4" /></Button>
                        <Button variant="ghost" size="sm"><Download className="w-4 h-4" /></Button>
                        <Button variant="ghost" size="sm"><Printer className="w-4 h-4" /></Button>
                    </div>
                </div>

                <motion.div
                    layout
                    className="aspect-[1.414/1] bg-white text-slate-900 p-8 shadow-2xl relative border-8 border-double border-amber-100 flex flex-col items-center justify-center text-center overflow-hidden"
                >
                    {/* Background Pattern */}
                    <div className="absolute inset-0 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] pointer-events-none" />

                    {/* Corner Ornaments */}
                    <div className="absolute top-4 left-4 w-16 h-16 border-t-2 border-l-2 border-amber-500" />
                    <div className="absolute top-4 right-4 w-16 h-16 border-t-2 border-r-2 border-amber-500" />
                    <div className="absolute bottom-4 left-4 w-16 h-16 border-b-2 border-l-2 border-amber-500" />
                    <div className="absolute bottom-4 right-4 w-16 h-16 border-b-2 border-r-2 border-amber-500" />

                    {/* Content */}
                    <div className="space-y-1 relative z-10 w-full max-w-lg">
                        <div className="mx-auto w-16 h-16 bg-gradient-to-tr from-purple-800 to-blue-600 rounded-full flex items-center justify-center text-white font-bold text-2xl shadow-lg mb-4">
                            BS
                        </div>
                        <h1 className="text-4xl font-serif font-bold text-purple-900 tracking-wide uppercase">Certificate</h1>
                        <p className="text-xl font-serif italic text-slate-500">of Completion</p>

                        <div className="py-6">
                            <p className="text-sm text-slate-400 uppercase tracking-widest mb-2">This is to certify that</p>
                            <h2 className="text-3xl font-serif font-bold text-slate-800 border-b border-slate-300 pb-2 mx-auto w-3/4 inline-block">{name}</h2>
                        </div>

                        <p className="text-slate-600">Has successfully completed the requirements for the</p>
                        <h3 className="text-xl font-bold text-purple-700 py-1">{course}</h3>
                        <p className="text-slate-600 text-sm">Awarded on this day, December 12, 2025</p>

                        <div className="flex justify-between items-end mt-12 px-8 w-full">
                            <div className="text-center">
                                <div className="w-32 border-b border-slate-400 mb-1" />
                                <p className="text-xs font-bold uppercase text-slate-400">Director Signature</p>
                            </div>
                            <div className="text-center">
                                <QrCode className="w-12 h-12 text-slate-800 mix-blend-multiply" />
                            </div>
                            <div className="text-center">
                                <div className="w-32 border-b border-slate-400 mb-1" />
                                <p className="text-xs font-bold uppercase text-slate-400">Academic Dean</p>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    )
}
