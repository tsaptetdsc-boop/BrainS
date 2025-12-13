"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { BookOpen, Baby, School, Star, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function HeroSection() {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
    };

    return (
        <section className="relative min-h-screen overflow-hidden bg-gradient-to-br from-indigo-50 via-purple-50 to-blue-100 flex flex-col items-center justify-center text-center px-6 py-20 font-sans">

            {/* Animated Floating Icons Background */}
            <motion.div
                initial={{ y: -20 }}
                animate={{ y: 20 }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", repeatType: "mirror" }}
                className="absolute top-20 left-10 md:left-20 opacity-20 hidden md:block"
            >
                <BookOpen className="w-24 h-24 text-purple-600" />
            </motion.div>

            <motion.div
                initial={{ y: 20 }}
                animate={{ y: -20 }}
                transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", repeatType: "mirror" }}
                className="absolute bottom-32 left-10 md:left-32 opacity-20 hidden md:block"
            >
                <Baby className="w-20 h-20 text-blue-500" />
            </motion.div>

            <motion.div
                initial={{ x: -20 }}
                animate={{ x: 20 }}
                transition={{ repeat: Infinity, duration: 6, ease: "easeInOut", repeatType: "mirror" }}
                className="absolute top-32 right-10 md:right-20 opacity-20 hidden md:block"
            >
                <School className="w-24 h-24 text-indigo-600" />
            </motion.div>

            <motion.div
                initial={{ rotate: -10 }}
                animate={{ rotate: 10 }}
                transition={{ repeat: Infinity, duration: 7, ease: "easeInOut", repeatType: "mirror" }}
                className="absolute bottom-20 right-20 md:right-40 opacity-10 hidden md:block"
            >
                <Star className="w-32 h-32 text-amber-400" />
            </motion.div>

            {/* Main Content */}
            <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="z-10 max-w-5xl"
            >
                {/* Badge */}
                <motion.div variants={itemVariants} className="mb-8 flex justify-center">
                    <div className="py-2 px-6 bg-white/70 backdrop-blur-md rounded-full border border-purple-200 text-purple-800 font-semibold shadow-sm flex items-center gap-2">
                        <Star className="w-4 h-4 text-amber-500 fill-current" />
                        <span>Holistic Islamic Montessori Education</span>
                    </div>
                </motion.div>

                {/* Headline */}
                <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-extrabold text-slate-800 tracking-tight leading-tight mb-8">
                    Welcome to <br className="hidden md:block" />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600">Brainy Stars LMS Portal</span>
                </motion.h1>

                {/* Subtext */}
                <motion.p variants={itemVariants} className="text-xl md:text-2xl text-slate-600 mb-12 max-w-3xl mx-auto leading-relaxed">
                    Holistic Montessori + Core Islamic Values + Modern Digital Learning.
                    Nurturing the <span className="font-semibold text-purple-700">Heart & Mind</span> of your child.
                </motion.p>

                {/* CTA Buttons */}
                <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                    <Link href="/login">
                        <Button className="h-14 px-10 text-lg rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 shadow-xl shadow-purple-600/20 transition-all hover:scale-105 active:scale-95">
                            Enter LMS Portal <ArrowRight className="ml-2 w-5 h-5" />
                        </Button>
                    </Link>
                    <Link href="#franchise">
                        <Button variant="outline" className="h-14 px-10 text-lg rounded-full border-2 border-purple-200 text-purple-700 hover:bg-purple-50 hover:text-purple-800 transition-all hover:scale-105 active:scale-95">
                            Become a Franchise Partner
                        </Button>
                    </Link>
                </motion.div>
            </motion.div>
        </section>
    );
}
