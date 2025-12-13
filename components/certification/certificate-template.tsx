"use client"

import { cn } from "@/lib/utils"
import { Award, Star, BookOpen, PenTool, Brain } from "lucide-react"

interface CertificateTemplateProps {
    traineeName: string
    courseName?: string
    completionDate: string
    certificateId: string
    marks: {
        theory: number
        mcq: number
        practical: number
    }
}

export function CertificateTemplate({
    traineeName = "[TRAINEE NAME]",
    courseName = "Montessori Teacher Training Program",
    completionDate = "December 10, 2025",
    certificateId = "BS-2025-001",
    marks = { theory: 85, mcq: 90, practical: 88 }
}: CertificateTemplateProps) {
    return (
        <div
            className="w-full max-w-[800px] h-[600px] mx-auto relative overflow-hidden shadow-2xl print:shadow-none print:w-full print:h-full font-serif"
            style={{
                backgroundColor: '#fffdf5', // Soft Ivory
                color: '#1e1b4b' // Deep Midnight Blue/Purple
            }}
        >

            {/* --- Background Pattern (Subtle Mandala/Geometric) --- */}
            <div className="absolute inset-0 opacity-[0.03] z-0 pointer-events-none"
                style={{
                    backgroundImage: 'radial-gradient(circle at center, #9333ea 1px, transparent 1px)',
                    backgroundSize: '20px 20px'
                }}
            />

            {/* --- Decorative Corner Ornaments (Gold) --- */}
            {/* Top Left */}
            <div className="absolute top-3 left-3 w-20 h-20 border-t-4 border-l-4 z-20"
                style={{ borderColor: '#d4af37' }} />
            <div className="absolute top-5 left-5 w-14 h-14 border-t border-l z-20"
                style={{ borderColor: '#9333ea' }} />

            {/* Top Right */}
            <div className="absolute top-3 right-3 w-20 h-20 border-t-4 border-r-4 z-20"
                style={{ borderColor: '#d4af37' }} />
            <div className="absolute top-5 right-5 w-14 h-14 border-t border-r z-20"
                style={{ borderColor: '#9333ea' }} />

            {/* Bottom Left */}
            <div className="absolute bottom-3 left-3 w-20 h-20 border-b-4 border-l-4 z-20"
                style={{ borderColor: '#d4af37' }} />
            <div className="absolute bottom-5 left-5 w-14 h-14 border-b border-l z-20"
                style={{ borderColor: '#9333ea' }} />

            {/* Bottom Right */}
            <div className="absolute bottom-3 right-3 w-20 h-20 border-b-4 border-r-4 z-20"
                style={{ borderColor: '#d4af37' }} />
            <div className="absolute bottom-5 right-5 w-14 h-14 border-b border-r z-20"
                style={{ borderColor: '#9333ea' }} />

            {/* --- Main Content Container --- */}
            <div className="relative z-30 flex flex-col items-center h-full px-12 py-5 text-center">

                {/* Logo Area */}
                <div className="mb-1 relative">
                    <div className="flex items-center justify-center">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src="/brainy-stars-logo.png"
                            alt="Brainy Stars Logo"
                            className="h-16 object-contain"
                        />
                    </div>
                </div>

                {/* Title Section */}
                <h1 className="text-3xl md:text-4xl font-bold mb-1 font-serif tracking-wide"
                    style={{
                        color: '#4c1d95',
                        textShadow: '1px 1px 0px rgba(0,0,0,0.1)'
                    }}>
                    Certificate of Completion
                </h1>

                <div className="flex items-center justify-center gap-4 mb-3 max-w-sm mx-auto">
                    <div className="h-[1px] w-full" style={{ background: 'linear-gradient(to right, transparent, #d4af37, transparent)' }} />
                    <Star className="w-4 h-4 fill-current" style={{ color: '#d4af37' }} />
                    <div className="h-[1px] w-full" style={{ background: 'linear-gradient(to right, transparent, #d4af37, transparent)' }} />
                </div>

                {/* Recipient Text */}
                <p className="text-base italic font-serif mb-1" style={{ color: '#581c87' }}>
                    This certifies that
                </p>

                {/* Trainee Name */}
                <div className="relative mb-3 w-full flex flex-col items-center">
                    <span
                        className="text-3xl md:text-4xl font-bold font-serif px-8 pb-1 z-10 block min-w-[400px]"
                        style={{
                            color: '#1e1b4b',
                            borderBottom: '2px solid #d4af37'
                        }}
                    >
                        {traineeName}
                    </span>
                    <span className="text-[9px] tracking-widest uppercase mt-0.5" style={{ color: '#9333ea' }}>Brainy Stars Trainee</span>
                </div>

                {/* Body Text */}
                <p className="max-w-3xl text-sm leading-5 mb-3 mx-auto font-serif" style={{ color: '#334155' }}>
                    has successfully completed the <strong className="text-base" style={{ color: '#4c1d95' }}>Brainy Stars Montessori Teacher Training Program</strong>,<br />
                    demonstrating excellence in Early Childhood Education, Montessori Methodology,<br />
                    Child Psychology, Classroom Management, and Practical Demonstration Skills.
                </p>

                {/* Score Boxes - Glassmorphism */}
                <div className="flex justify-center gap-4 mb-5 w-full">

                    {/* Theory Card */}
                    <div className="w-24 py-2 rounded-lg border shadow-sm relative overflow-hidden"
                        style={{ backgroundColor: 'rgba(255,255,255,0.7)', borderColor: '#e9d5ff' }}>
                        <div className="absolute top-0 inset-x-0 h-1" style={{ backgroundColor: '#9333ea' }} />
                        <BookOpen className="w-3 h-3 mx-auto mb-1" style={{ color: '#9333ea' }} />
                        <div className="text-[9px] font-bold tracking-wider mb-0.5" style={{ color: '#6b21a8' }}>THEORY</div>
                        <div className="text-lg font-bold" style={{ color: '#4c1d95' }}>{marks.theory}%</div>
                    </div>

                    {/* MCQs Card */}
                    <div className="w-24 py-2 rounded-lg border shadow-sm relative overflow-hidden"
                        style={{ backgroundColor: 'rgba(255,255,255,0.7)', borderColor: '#e9d5ff' }}>
                        <div className="absolute top-0 inset-x-0 h-1" style={{ backgroundColor: '#d4af37' }} />
                        <Brain className="w-3 h-3 mx-auto mb-1" style={{ color: '#d4af37' }} />
                        <div className="text-[9px] font-bold tracking-wider mb-0.5" style={{ color: '#854d0e' }}>MCQs</div>
                        <div className="text-lg font-bold" style={{ color: '#713f12' }}>{marks.mcq}%</div>
                    </div>

                    {/* Practical Card */}
                    <div className="w-24 py-2 rounded-lg border shadow-sm relative overflow-hidden"
                        style={{ backgroundColor: 'rgba(255,255,255,0.7)', borderColor: '#e9d5ff' }}>
                        <div className="absolute top-0 inset-x-0 h-1" style={{ backgroundColor: '#10b981' }} />
                        <PenTool className="w-3 h-3 mx-auto mb-1" style={{ color: '#10b981' }} />
                        <div className="text-[9px] font-bold tracking-wider mb-0.5" style={{ color: '#047857' }}>PRACTICAL</div>
                        <div className="text-lg font-bold" style={{ color: '#064e3b' }}>{marks.practical}%</div>
                    </div>
                </div>

                {/* Footer Section: Signatures & Seal */}
                <div className="flex items-end justify-between w-full mt-auto px-4 pb-0.5">

                    {/* Director Signature */}
                    <div className="text-center w-28">
                        <div className="mb-0.5 h-8 flex items-end justify-center">
                            <span className="font-cursive text-base italic" style={{ color: '#64748b' }}>T. Director</span>
                        </div>
                        <div className="border-t pt-0.5" style={{ borderColor: '#94a3b8' }}>
                            <p className="text-[9px] font-bold uppercase tracking-wider" style={{ color: '#1e293b' }}>Director</p>
                        </div>
                    </div>

                    {/* Lead Trainer Signature */}
                    <div className="text-center w-28">
                        <div className="mb-0.5 h-8 flex items-end justify-center">
                            <span className="font-cursive text-base italic" style={{ color: '#64748b' }}>Lead Trainer</span>
                        </div>
                        <div className="border-t pt-0.5" style={{ borderColor: '#94a3b8' }}>
                            <p className="text-[9px] font-bold uppercase tracking-wider" style={{ color: '#1e293b' }}>Lead Trainer</p>
                        </div>
                    </div>

                    {/* Gold Seal (Central) */}
                    <div className="relative -mt-4">
                        <div className="w-20 h-20 rounded-full flex items-center justify-center relative shadow-lg"
                            style={{
                                background: 'linear-gradient(135deg, #fcd34d, #d4af37, #b45309)',
                                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)'
                            }}>
                            <div className="w-16 h-16 rounded-full border-2 border-dashed flex items-center justify-center text-center"
                                style={{
                                    borderColor: '#78350f',
                                    backgroundColor: 'rgba(255,255,255,0.1)'
                                }}>
                                <div className="flex flex-col items-center">
                                    <Star className="w-3 h-3 fill-white text-white mb-0.5" />
                                    <span className="text-[7px] font-bold text-white uppercase leading-tight">Brainy Stars<br />Certified</span>
                                    <div className="flex gap-1 mt-0.5">
                                        <Star className="w-1.5 h-1.5 fill-white text-white" />
                                        <Star className="w-1.5 h-1.5 fill-white text-white" />
                                        <Star className="w-1.5 h-1.5 fill-white text-white" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Principal Signature */}
                    <div className="text-center w-28">
                        <div className="mb-0.5 h-8 flex items-end justify-center">
                            <span className="font-cursive text-base italic" style={{ color: '#64748b' }}>Principal</span>
                        </div>
                        <div className="border-t pt-0.5" style={{ borderColor: '#94a3b8' }}>
                            <p className="text-[9px] font-bold uppercase tracking-wider" style={{ color: '#1e293b' }}>Principal</p>
                        </div>
                    </div>

                </div>

                {/* Bottom Footer Line */}
                <div className="w-full h-px mt-1 mb-0.5" style={{ backgroundColor: '#e2e8f0' }} />
                <div className="flex justify-between w-full mt-0.5">
                    <p className="text-[8px] font-sans" style={{ color: '#64748b' }}>
                        Certificate ID: <span className="font-mono font-bold">{certificateId}</span>
                    </p>
                    <p className="text-[8px] font-sans" style={{ color: '#64748b' }}>
                        Date of Issue: {completionDate}
                    </p>
                    <p className="text-[8px] font-sans" style={{ color: '#64748b' }}>
                        Verify at: <span className="text-blue-600 underline">brainystars.com/verify</span>
                    </p>
                </div>
            </div>
        </div>
    )
}
