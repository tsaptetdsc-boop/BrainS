"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

export default function TestimonialSection() {
    return (
        <section className="py-20 bg-purple-600 text-white relative overflow-hidden">

            {/* Background decorations */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-10">
                <div className="absolute top-[-10%] right-[-5%] w-96 h-96 rounded-full bg-white blur-3xl" />
                <div className="absolute bottom-[-10%] left-[-5%] w-96 h-96 rounded-full bg-blue-500 blur-3xl" />
            </div>

            <div className="container mx-auto px-6 relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <Quote className="w-16 h-16 mx-auto mb-6 text-purple-300 opacity-50 rotate-180" />

                    <h2 className="text-3xl md:text-5xl font-extrabold italic leading-tight mb-8">
                        "Education to Nurture the <br />
                        <span className="text-amber-300">Heart</span> & <span className="text-blue-300">Mind</span>."
                    </h2>

                    <div className="w-24 h-1 bg-white/20 mx-auto rounded-full mb-6" />

                    <p className="text-purple-200 font-medium tracking-widest uppercase text-sm">
                        Brainy Stars Philosophy
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
