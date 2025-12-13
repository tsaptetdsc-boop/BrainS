"use client"

import { PremiumHeader } from "@/components/shared/premium-header"
import { CertificateTemplate } from "@/components/certification/certificate-template"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useState, useRef } from "react"
import { Download, Loader2, Save } from "lucide-react"
import html2canvas from "html2canvas"
import jsPDF from "jspdf"

export default function CertificateGenerator() {
    const [traineeName, setTraineeName] = useState("Sarah Ahmed")
    const [courseName, setCourseName] = useState("Montessori Teacher Training Program")
    const [theoryMarks, setTheoryMarks] = useState("85")
    const [mcqMarks, setMcqMarks] = useState("90")
    const [practicalMarks, setPracticalMarks] = useState("88")
    const [isGenerating, setIsGenerating] = useState(false)
    const certificateRef = useRef<HTMLDivElement>(null)

    const handleGenerate = () => {
        setIsGenerating(true)
        setTimeout(() => setIsGenerating(false), 2000)
    }

    const handleDownload = async () => {
        if (!certificateRef.current) return

        try {
            const canvas = await html2canvas(certificateRef.current, {
                scale: 2, // Higher quality
                useCORS: true,
                logging: false,
                backgroundColor: "#ffffff"
            })

            const imgData = canvas.toDataURL("image/png")
            const pdf = new jsPDF({
                orientation: "landscape",
                unit: "mm",
                format: "a4"
            })

            const pdfWidth = pdf.internal.pageSize.getWidth()
            const pdfHeight = pdf.internal.pageSize.getHeight()

            pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight)
            pdf.save(`${traineeName.replace(/\s+/g, "_")}_Certificate.pdf`)
        } catch (error) {
            console.error("Error generating PDF:", error)
            alert("Failed to generate PDF. Please try again.")
        }
    }

    return (
        <div className="space-y-6 pb-10">
            <PremiumHeader
                title="Issue Certificate"
                subtitle="Generate new certificates for eligible trainees."
            />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 h-full">

                {/* Generator Form */}
                <div className="space-y-6">
                    <Card className="border-none shadow-xl shadow-slate-200/50 rounded-3xl overflow-hidden bg-white">
                        <CardContent className="p-6 space-y-4">
                            <h3 className="font-bold text-slate-800 text-lg mb-4">Trainee Details</h3>

                            <div className="space-y-2">
                                <Label>Select Trainee</Label>
                                <Select>
                                    <SelectTrigger className="rounded-xl border-slate-200">
                                        <SelectValue placeholder="Select student..." />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="sarah">Sarah Ahmed (ID: 8823)</SelectItem>
                                        <SelectItem value="john">John Doe (ID: 8824)</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-2">
                                <Label>Trainee Name (on Certificate)</Label>
                                <Input
                                    className="rounded-xl border-slate-200"
                                    value={traineeName}
                                    onChange={(e) => setTraineeName(e.target.value)}
                                />
                            </div>

                            <div className="space-y-2">
                                <Label>Course Name</Label>
                                <Input
                                    className="rounded-xl border-slate-200"
                                    value={courseName}
                                    onChange={(e) => setCourseName(e.target.value)}
                                />
                            </div>

                            <div className="grid grid-cols-3 gap-3">
                                <div className="space-y-2">
                                    <Label className="text-xs">Theory</Label>
                                    <Input
                                        className="rounded-xl border-slate-200"
                                        value={theoryMarks}
                                        onChange={(e) => setTheoryMarks(e.target.value)}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label className="text-xs">MCQs</Label>
                                    <Input
                                        className="rounded-xl border-slate-200"
                                        value={mcqMarks}
                                        onChange={(e) => setMcqMarks(e.target.value)}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label className="text-xs">Practical</Label>
                                    <Input
                                        className="rounded-xl border-slate-200"
                                        value={practicalMarks}
                                        onChange={(e) => setPracticalMarks(e.target.value)}
                                    />
                                </div>
                            </div>

                            <Button
                                className="w-full bg-purple-600 hover:bg-purple-700 rounded-xl"
                                onClick={handleGenerate}
                                disabled={isGenerating}
                            >
                                {isGenerating ? (
                                    <>
                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Generating...
                                    </>
                                ) : (
                                    <>
                                        <Save className="mr-2 h-4 w-4" /> Save Record
                                    </>
                                )}
                            </Button>
                        </CardContent>
                    </Card>
                </div>

                {/* Live Preview */}
                <div className="lg:col-span-2 space-y-4">
                    <div className="flex items-center justify-between">
                        <p className="text-sm font-bold text-slate-500 uppercase tracking-widest">Live Preview</p>
                        <Button
                            variant="outline"
                            className="rounded-full border-blue-200 text-blue-600 hover:bg-blue-50"
                            onClick={handleDownload}
                        >
                            <Download className="mr-2 h-4 w-4" /> Download PDF
                        </Button>
                    </div>

                    <div className="border border-slate-200 rounded-xl overflow-hidden shadow-sm bg-slate-50 p-4 flex items-center justify-center min-h-[600px] overflow-auto">
                        <div ref={certificateRef} className="scale-90 origin-top">
                            <CertificateTemplate
                                traineeName={traineeName}
                                courseName={courseName}
                                completionDate="Dec 10, 2025"
                                certificateId="BS-2025-GEN"
                                marks={{
                                    theory: parseInt(theoryMarks) || 0,
                                    mcq: parseInt(mcqMarks) || 0,
                                    practical: parseInt(practicalMarks) || 0
                                }}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
