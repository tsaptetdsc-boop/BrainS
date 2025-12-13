"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Package, Megaphone, Book, ClipboardCheck, Shirt } from "lucide-react";

export default function FranchiseBenefitsSection() {
    const benefits = [
        {
            title: "Integrated Curriculum",
            icon: <Book className="w-6 h-6 text-purple-600" />,
            desc: "Complete Montessori & Islamic values based curriculum."
        },
        {
            title: "Marketing Support",
            icon: <Megaphone className="w-6 h-6 text-blue-600" />,
            desc: "Digital marketing strategies, designs, and brand promotion."
        },
        {
            title: "Teacher Training",
            icon: <ClipboardCheck className="w-6 h-6 text-indigo-600" />,
            desc: "Regular workshops and certification for staff excellence."
        },
        {
            title: "Manuals & SOPs",
            icon: <CheckCircle2 className="w-6 h-6 text-green-600" />, // Using green for check/SOP is clearer standard UI
            desc: "Detailed operational manuals for smooth day-to-day running."
        },
        {
            title: "Quality Checks",
            icon: <CheckCircle2 className="w-6 h-6 text-orange-600" />,
            desc: "Regular audits to ensure high educational standards."
        },
        {
            title: "Edu Kits & Uniforms",
            icon: <Shirt className="w-6 h-6 text-pink-600" />,
            desc: "Supply of high-quality classroom materials and uniforms."
        }
    ];

    return (
        <section id="franchise" className="py-24 bg-white">
            <div className="container mx-auto px-6">

                <div className="text-center mb-16">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="inline-block px-4 py-2 rounded-full bg-orange-100 text-orange-700 font-semibold text-sm mb-4"
                    >
                        Join Our Family
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-bold text-slate-800"
                    >
                        Why Partner with <span className="text-orange-500">Brainy Stars?</span>
                    </motion.h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {benefits.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -5 }}
                            className="p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-xl hover:shadow-purple-500/5 transition-all flex items-start gap-4"
                        >
                            <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center shrink-0">
                                {item.icon}
                            </div>
                            <div>
                                <h3 className="font-bold text-slate-800 text-lg mb-2">{item.title}</h3>
                                <p className="text-slate-600 text-sm">{item.desc}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
}
