"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import {
    UploadCloud,
    FileText,
    CheckCircle2,
    Loader2,
    Brain,
    Settings2,
    Download
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export function QuizGenerator() {
    const [file, setFile] = useState<File | null>(null)
    const [isAnalyzing, setIsAnalyzing] = useState(false)
    const [isGenerated, setIsGenerated] = useState(false)

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0])
        }
    }

    const generateQuiz = () => {
        setIsAnalyzing(true)
        setTimeout(() => {
            setIsAnalyzing(false)
            setIsGenerated(true)
        }, 2500)
    }

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-12rem)]">
                {/* Left Panel: Upload & Settings */}
                <Card className="p-6 space-y-6 lg:col-span-1 h-full border-slate-200 shadow-sm bg-white/50 backdrop-blur-sm">
                    <div>
                        <h2 className="text-xl font-bold flex items-center gap-2 mb-4 text-slate-800">
                            <Settings2 className="w-5 h-5 text-purple-600" />
                            Configuration
                        </h2>

                        <div className="border-2 border-dashed border-slate-300 rounded-xl p-8 text-center hover:bg-purple-50 hover:border-purple-300 transition-colors cursor-pointer relative group">
                            <input
                                type="file"
                                accept=".pdf"
                                onChange={handleFileUpload}
                                className="absolute inset-0 opacity-0 cursor-pointer"
                            />
                            <div className="flex flex-col items-center gap-3">
                                <div className="bg-purple-100 p-4 rounded-full group-hover:scale-110 transition-transform">
                                    <UploadCloud className="w-8 h-8 text-purple-600" />
                                </div>
                                <div>
                                    <p className="font-semibold text-slate-700">Click to upload PDF</p>
                                    <p className="text-xs text-slate-500 mt-1">Maximum file size 10MB</p>
                                </div>
                            </div>
                        </div>

                        {file && (
                            <div className="mt-4 flex items-center gap-3 bg-purple-50 p-3 rounded-lg border border-purple-100">
                                <FileText className="w-5 h-5 text-purple-600" />
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium truncate">{file.name}</p>
                                    <p className="text-xs text-slate-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                                </div>
                                <Button variant="ghost" size="sm" onClick={() => setFile(null)} className="text-red-500 hover:text-red-700">
                                    x
                                </Button>
                            </div>
                        )}
                    </div>

                    <div className="space-y-4">
                        <h3 className="text-sm font-semibold text-slate-700 uppercase tracking-wider">Quiz Settings</h3>

                        <div className="space-y-3">
                            <label className="text-sm font-medium text-slate-600">Difficulty Level</label>
                            <select className="w-full p-2 rounded-lg border border-slate-200 bg-white text-sm focus:ring-2 focus:ring-purple-500 focus:outline-none">
                                <option>Easy (Recall)</option>
                                <option>Medium (Application)</option>
                                <option>Hard (Analysis)</option>
                            </select>
                        </div>

                        <div className="space-y-3">
                            <label className="text-sm font-medium text-slate-600">Question Types</label>
                            <div className="grid grid-cols-2 gap-2">
                                {['MCQ', 'True/False', 'Short Answer', 'Case Study'].map((type) => (
                                    <label key={type} className="flex items-center gap-2 text-sm text-slate-600 bg-slate-50 p-2 rounded cursor-pointer hover:bg-slate-100">
                                        <input type="checkbox" defaultChecked className="rounded text-purple-600 focus:ring-purple-500" />
                                        {type}
                                    </label>
                                ))}
                            </div>
                        </div>

                        <Button
                            onClick={generateQuiz}
                            disabled={!file || isAnalyzing}
                            className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white shadow-lg shadow-purple-200"
                        >
                            {isAnalyzing ? (
                                <>
                                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                    Analyzing Content...
                                </>
                            ) : (
                                <>
                                    <Brain className="w-4 h-4 mr-2" />
                                    Generate Quiz
                                </>
                            )}
                        </Button>
                    </div>
                </Card>

                {/* Right Panel: Preview */}
                <Card className="lg:col-span-2 p-6 bg-slate-50/50 h-full overflow-hidden flex flex-col">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-xl font-bold text-slate-800">Quiz Preview</h2>
                        {isGenerated && (
                            <div className="flex gap-2">
                                <Button variant="outline" size="sm" className="gap-2">
                                    <Download className="w-4 h-4" /> Export PDF
                                </Button>
                                <Button className="bg-emerald-600 hover:bg-emerald-700 text-white gap-2">
                                    <CheckCircle2 className="w-4 h-4" /> Save to Library
                                </Button>
                            </div>
                        )}
                    </div>

                    <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
                        {!isGenerated ? (
                            <div className="h-full flex flex-col items-center justify-center text-slate-400 space-y-4">
                                <div className="w-24 h-24 rounded-full bg-slate-100 flex items-center justify-center">
                                    <FileText className="w-12 h-12 text-slate-300" />
                                </div>
                                <p>Upload a PDF and click Generate to see the magic happen</p>
                            </div>
                        ) : (
                            <div className="space-y-6 p-1">
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="p-4 bg-white rounded-xl shadow-sm border border-slate-100"
                                >
                                    <div className="flex justify-between items-start mb-3">
                                        <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-200">MCQ - Medium</Badge>
                                        <span className="text-xs text-slate-400">Score: 2 pts</span>
                                    </div>
                                    <p className="font-medium text-slate-800 mb-4">
                                        Which of the following best describes the Montessori concept of the "Absorbent Mind"?
                                    </p>
                                    <div className="space-y-2">
                                        {[
                                            "The conscious effort to learn facts.",
                                            "The innate ability to absorb information from the environment without conscious effort.",
                                            "The teacher's role in filling the child's mind with knowledge.",
                                            "A specific material used in the sensorial area."
                                        ].map((opt, i) => (
                                            <div key={i} className={`p-3 rounded-lg border ${i === 1 ? 'border-emerald-500 bg-emerald-50' : 'border-slate-200 hover:bg-slate-50'} cursor-pointer transition-colors flex items-center gap-3`}>
                                                <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${i === 1 ? 'border-emerald-600 bg-emerald-600 text-white' : 'border-slate-300'}`}>
                                                    {i === 1 && <CheckCircle2 className="w-3 h-3" />}
                                                </div>
                                                <span className={`text-sm ${i === 1 ? 'text-emerald-900 font-medium' : 'text-slate-600'}`}>{opt}</span>
                                            </div>
                                        ))}
                                    </div>
                                </motion.div>

                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.1 }}
                                    className="p-4 bg-white rounded-xl shadow-sm border border-slate-100"
                                >
                                    <div className="flex justify-between items-start mb-3">
                                        <Badge className="bg-purple-100 text-purple-700 hover:bg-purple-200">Case Study - Hard</Badge>
                                        <span className="text-xs text-slate-400">Score: 5 pts</span>
                                    </div>
                                    <p className="font-medium text-slate-800 mb-4">
                                        Scenario: A 4-year-old child consistently interrupts other children's work cycle. Based on the uploaded training module regarding "Normalization", what is the appropriate guide intervention?
                                    </p>
                                    <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">
                                        <p className="text-sm text-slate-600 italic">
                                            Suggested Answer: The guide should observe the child to identify the root cause (needs not met, work too easy/hard). Then, re-introduce the child to appropriate work or inviting them to assist the guide, rather than punishing.
                                        </p>
                                    </div>
                                </motion.div>
                            </div>
                        )}
                    </div>
                </Card>
            </div>
        </div>
    )
}
