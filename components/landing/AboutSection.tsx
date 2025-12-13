"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Heart } from "lucide-react";
import Image from "next/image";

export default function AboutSection() {
    return (
        <section className="py-24 bg-white relative overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="flex flex-col lg:flex-row items-center gap-16">

                    {/* Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="flex-1 space-y-8"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-700 font-semibold text-sm">
                            <Heart className="w-4 h-4 fill-current" />
                            <span>About Brainy Stars</span>
                        </div>

                        <h2 className="text-4xl md:text-5xl font-bold text-slate-800 leading-tight">
                            A Unique Blend of <span className="text-purple-600">Montessori</span> & <span className="text-blue-600">Traditional Values</span>
                        </h2>

                        <p className="text-lg text-slate-600 leading-relaxed">
                            Brainy Stars offers a holistic educational approach that integrates the proven Montessori method with core Islamic values and modern digital learning. We believe the first 0-7 years are crucial for a child's development.
                        </p>

                        <div className="space-y-4">
                            {[
                                "Holistic development of Heart & Mind",
                                "Integration of Montessori & Grid curriculum",
                                "Focus on moral and ethical education",
                                "Child-centric learning environment",
                            ].map((item, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.2 + index * 0.1 }}
                                    className="flex items-center gap-3 text-slate-700"
                                >
                                    <CheckCircle2 className="w-6 h-6 text-green-500 shrink-0" />
                                    <span className="font-medium">{item}</span>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Illustration/Image Placeholder */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="flex-1 w-full"
                    >
                        <div className="relative aspect-square md:aspect-[4/3] rounded-3xl overflow-hidden bg-gradient-to-br from-purple-100 to-blue-50 border-4 border-white shadow-2xl flex items-center justify-center group">
                            {/* Abstract decorative elements simulating an illustration */}
                            <div className="absolute inset-0 bg-grid-slate-200/50 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))]"></div>

                            <motion.div
                                animate={{ y: [0, -10, 0] }}
                                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                                className="w-32 h-32 bg-indigo-500/10 rounded-full blur-3xl absolute top-1/4 left-1/4"
                            />
                            <motion.div
                                animate={{ scale: [1, 1.1, 1] }}
                                transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
                                className="w-48 h-48 bg-purple-500/10 rounded-full blur-3xl absolute bottom-1/4 right-1/4"
                            />

                            <div className="relative z-10 text-center p-8 bg-white/60 backdrop-blur-xl rounded-2xl shadow-xl border border-white/50 max-w-sm transform group-hover:scale-105 transition-transform duration-500">
                                <div className="text-6xl mb-4">📚</div>
                                <h3 className="text-2xl font-bold text-slate-800 mb-2">Child-Centric</h3>
                                <p className="text-slate-600">Empowering children to learn at their own pace in a nurturing environment.</p>
                            </div>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
