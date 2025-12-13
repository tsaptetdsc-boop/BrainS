"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import {
    ScanEye,
    UploadCloud,
    Check,
    X,
    Loader2,
    Image as ImageIcon,
    Bot
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export function VisionTools() {
    const [image, setImage] = useState<string | null>(null)
    const [isScanning, setIsScanning] = useState(false)
    const [result, setResult] = useState<any>(null)

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const url = URL.createObjectURL(e.target.files[0])
            setImage(url)
            setResult(null)
        }
    }

    const scanImage = () => {
        setIsScanning(true)
        setTimeout(() => {
            setIsScanning(false)
            setResult({
                score: "8/10",
                corrections: [
                    { id: 1, text: "Question 3: 'Photosynthesis' is spelled correctly.", correct: true },
                    { id: 2, text: "Question 4: Answer should be 'Chlorophyll', student wrote 'Clorophyll'.", correct: false }
                ]
            })
        }, 2500)
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 h-[calc(100vh-12rem)]">
            {/* Upload Area */}
            <Card className="p-6 border-slate-200 shadow-sm flex flex-col">
                <h2 className="font-bold text-lg mb-4 flex items-center gap-2 text-slate-800">
                    <ImageIcon className="w-5 h-5 text-purple-600" />
                    Upload Worksheet
                </h2>

                <div className="flex-1 border-2 border-dashed border-slate-300 rounded-xl bg-slate-50 flex flex-col items-center justify-center relative overflow-hidden group hover:bg-purple-50 hover:border-purple-300 transition-all">
                    {image ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={image} alt="Uploaded" className="w-full h-full object-contain p-4" />
                    ) : (
                        <div className="text-center p-8">
                            <div className="bg-white p-4 rounded-full shadow-sm inline-block mb-4 group-hover:scale-110 transition-transform">
                                <UploadCloud className="w-8 h-8 text-purple-600" />
                            </div>
                            <p className="font-medium text-slate-700">Drag & drop or click to upload</p>
                            <p className="text-xs text-slate-500 mt-1">Supports JPG, PNG (Max 5MB)</p>
                        </div>
                    )}
                    <input type="file" accept="image/*" onChange={handleImageUpload} className="absolute inset-0 opacity-0 cursor-pointer" />

                    {isScanning && (
                        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm flex flex-col items-center justify-center text-white z-10 transition-opacity">
                            <ScanEye className="w-12 h-12 mb-4 animate-pulse text-purple-400" />
                            <p className="font-bold tracking-widest uppercase text-sm">Scanning Document...</p>
                        </div>
                    )}
                </div>

                <div className="mt-4 flex justify-end">
                    <Button
                        onClick={scanImage}
                        disabled={!image || isScanning}
                        className="bg-purple-600 hover:bg-purple-700 text-white"
                    >
                        {isScanning ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <ScanEye className="w-4 h-4 mr-2" />}
                        {isScanning ? "Processing..." : "Analyze Image"}
                    </Button>
                </div>
            </Card>

            {/* Results Area */}
            <Card className="p-6 border-slate-200 shadow-sm bg-slate-50 relative overflow-hidden">
                {!result ? (
                    <div className="h-full flex flex-col items-center justify-center text-slate-400 opacity-50">
                        <Bot className="w-16 h-16 mb-4" />
                        <p>AI Analysis results will appear here</p>
                    </div>
                ) : (
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="space-y-6"
                    >
                        <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                            <h2 className="font-bold text-lg text-slate-800">Grading Results</h2>
                            <div className="text-right">
                                <span className="text-sm text-slate-500 uppercase tracking-wider block">Score</span>
                                <span className="text-3xl font-bold text-purple-600">{result.score}</span>
                            </div>
                        </div>

                        <div className="space-y-3">
                            {result.corrections.map((item: any, i: number) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    className={`p-4 rounded-lg border ${item.correct ? 'bg-emerald-50 border-emerald-100' : 'bg-red-50 border-red-100'} flex items-start gap-3`}
                                >
                                    <div className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${item.correct ? 'bg-emerald-200 text-emerald-700' : 'bg-red-200 text-red-700'}`}>
                                        {item.correct ? <Check className="w-3 h-3" /> : <X className="w-3 h-3" />}
                                    </div>
                                    <p className={`text-sm ${item.correct ? 'text-emerald-800' : 'text-red-800'}`}>
                                        {item.text}
                                    </p>
                                </motion.div>
                            ))}
                        </div>

                        <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 mt-auto">
                            <h4 className="font-bold text-blue-800 text-sm mb-1 flex items-center gap-2">
                                <Bot className="w-4 h-4" /> AI Suggestion
                            </h4>
                            <p className="text-xs text-blue-700 leading-relaxed">
                                The student seems to struggle with scientific spelling. Recommend reviewing the "Plant Biology" vocabulary list from Unit 3.
                            </p>
                        </div>
                    </motion.div>
                )}
            </Card>
        </div>
    )
}
