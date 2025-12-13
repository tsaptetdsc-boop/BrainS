"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import {
    Mic,
    Headphones,
    BookOpen,
    PenTool,
    Play,
    Square,
    BarChart2,
    CheckCircle,
    AlertCircle
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export function StudentAssessment() {
    const [isRecording, setIsRecording] = useState(false)
    const [progress, setProgress] = useState(0)

    const toggleRecording = () => {
        setIsRecording(!isRecording)
        if (!isRecording) {
            // Simulate recording progress
            let p = 0
            const interval = setInterval(() => {
                p += 5
                setProgress(p)
                if (p >= 100) clearInterval(interval)
            }, 100)
        } else {
            setProgress(0)
        }
    }

    return (
        <div className="space-y-6">
            <Tabs defaultValue="speaking" className="w-full">
                <div className="flex justify-between items-center mb-6">
                    <TabsList className="bg-white border border-slate-200 p-1 rounded-xl h-auto">
                        <TabsTrigger value="speaking" className="px-6 py-2 rounded-lg data-[state=active]:bg-purple-100 data-[state=active]:text-purple-700">
                            <Mic className="w-4 h-4 mr-2" /> Speaking
                        </TabsTrigger>
                        <TabsTrigger value="listening" className="px-6 py-2 rounded-lg data-[state=active]:bg-blue-100 data-[state=active]:text-blue-700">
                            <Headphones className="w-4 h-4 mr-2" /> Listening
                        </TabsTrigger>
                        <TabsTrigger value="reading" className="px-6 py-2 rounded-lg data-[state=active]:bg-emerald-100 data-[state=active]:text-emerald-700">
                            <BookOpen className="w-4 h-4 mr-2" /> Reading
                        </TabsTrigger>
                        <TabsTrigger value="writing" className="px-6 py-2 rounded-lg data-[state=active]:bg-amber-100 data-[state=active]:text-amber-700">
                            <PenTool className="w-4 h-4 mr-2" /> Writing
                        </TabsTrigger>
                    </TabsList>
                </div>

                <TabsContent value="speaking" className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <Card className="p-8 flex flex-col items-center justify-center space-y-8 bg-slate-50 border-2 border-dashed border-slate-200">
                            <div className="text-center space-y-2">
                                <h3 className="text-xl font-bold text-slate-800">Read Aloud Task</h3>
                                <p className="text-slate-500 max-w-sm mx-auto">
                                    "The quick brown fox jumps over the lazy dog."
                                </p>
                            </div>

                            <div className="relative">
                                <motion.div
                                    animate={isRecording ? { scale: [1, 1.2, 1], opacity: [0.5, 0.2, 0.5] } : {}}
                                    transition={{ repeat: Infinity, duration: 1.5 }}
                                    className="absolute inset-0 rounded-full bg-red-500 blur-md"
                                />
                                <Button
                                    size="lg"
                                    variant={isRecording ? "destructive" : "default"}
                                    className={`w-20 h-20 rounded-full shadow-xl relative z-10 ${!isRecording ? 'bg-purple-600 hover:bg-purple-700' : ''}`}
                                    onClick={toggleRecording}
                                >
                                    {isRecording ? <Square className="w-8 h-8 fill-current" /> : <Mic className="w-8 h-8" />}
                                </Button>
                            </div>

                            {isRecording && (
                                <div className="w-full max-w-xs space-y-2">
                                    <div className="flex justify-between text-xs text-slate-500 font-mono">
                                        <span>00:0{Math.floor(progress / 20)}</span>
                                        <span>00:05</span>
                                    </div>
                                    <Progress value={progress} className="h-2" />
                                </div>
                            )}
                        </Card>

                        <Card className="p-6 bg-white shadow-sm border border-slate-100">
                            <div className="flex items-center gap-2 mb-6 text-purple-700 font-bold border-b border-purple-50 pb-3">
                                <BarChart2 className="w-5 h-5" />
                                <h3>AI Analysis Result</h3>
                            </div>

                            <div className="grid grid-cols-2 gap-4 mb-6">
                                <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100 text-center">
                                    <span className="block text-3xl font-bold text-emerald-600">92%</span>
                                    <span className="text-xs text-emerald-800 font-medium uppercase tracking-wider">Pronunciation</span>
                                </div>
                                <div className="p-4 bg-blue-50 rounded-xl border border-blue-100 text-center">
                                    <span className="block text-3xl font-bold text-blue-600">88%</span>
                                    <span className="text-xs text-blue-800 font-medium uppercase tracking-wider">Fluency</span>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <div className="flex gap-3 items-start">
                                    <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                                    <p className="text-sm text-slate-600">Perfect diction on "quick" and "jumps".</p>
                                </div>
                                <div className="flex gap-3 items-start">
                                    <AlertCircle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                                    <p className="text-sm text-slate-600">Slight hesitation before "lazy". Work on continuous pacing.</p>
                                </div>
                            </div>
                        </Card>
                    </div>
                </TabsContent>
                {/* Other tabs would follow similar structure */}
            </Tabs>
        </div>
    )
}
