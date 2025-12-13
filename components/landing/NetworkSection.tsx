"use client";

import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

export default function NetworkSection() {
    const cities = ["Bengaluru", "Hyderabad", "Mumbai", "Delhi", "Kolkata", "Chennai", "Pune", "Lucknow"];

    return (
        <section className="py-24 bg-gradient-to-b from-slate-50 to-white overflow-hidden">
            <div className="container mx-auto px-6 text-center">

                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-3xl md:text-4xl font-bold text-slate-800 mb-12"
                >
                    A Growing Network Across <span className="text-purple-600">India</span>
                </motion.h2>

                <div className="relative max-w-4xl mx-auto aspect-video bg-blue-50/50 rounded-3xl border-2 border-dashed border-blue-200 flex items-center justify-center overflow-hidden mb-12">
                    <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:16px_16px]"></div>

                    <motion.div
                        animate={{ scale: [1, 1.05, 1] }}
                        transition={{ repeat: Infinity, duration: 4 }}
                        className="text-blue-300 font-bold text-xl md:text-3xl"
                    >
                        [ Interactive Map Visualization ]
                    </motion.div>

                    {/* Abstract Map Pins - Fixed deterministic positions to avoid hydration error */}
                    {[
                        { top: "30%", left: "40%" },
                        { top: "50%", left: "60%" },
                        { top: "25%", left: "70%" },
                        { top: "60%", left: "30%" },
                        { top: "40%", left: "80%" },
                    ].map((pos, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.3 }}
                            className="absolute text-purple-600"
                            style={{
                                top: pos.top,
                                left: pos.left
                            }}
                        >
                            <MapPin className="w-8 h-8 drop-shadow-lg fill-current" />
                        </motion.div>
                    ))}
                </div>

                <div className="flex flex-wrap justify-center gap-4">
                    {cities.map((city, index) => (
                        <motion.span
                            key={index}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.05 }}
                            className="px-6 py-2 rounded-full bg-white border border-slate-200 text-slate-600 font-medium shadow-sm hover:border-purple-300 hover:text-purple-700 transition-colors cursor-default"
                        >
                            {city}
                        </motion.span>
                    ))}
                    <span className="px-6 py-2 rounded-full bg-slate-100 text-slate-400 font-medium">
                        + Many More
                    </span>
                </div>

            </div>
        </section>
    );
}
