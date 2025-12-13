"use client";

import { motion } from "framer-motion";
import { Eye, Target, Compass, Sparkles } from "lucide-react";

export default function VisionMissionSection() {
    const cards = [
        {
            title: "Our Vision",
            icon: <Eye className="w-10 h-10 text-purple-600" />,
            content: "To nurture future leaders with value education, creativity, and critical thinking, empowering them to contribute positively to society.",
            gradient: "from-purple-50 to-indigo-50",
            border: "border-purple-200"
        },
        {
            title: "Our Mission",
            icon: <Target className="w-10 h-10 text-blue-600" />,
            content: (
                <ul className="list-disc list-inside space-y-2 text-sm text-left">
                    <li>Create an environment of holistic learning.</li>
                    <li>Integrate Montessori & Islamic values.</li>
                    <li>Foster creativity and leadership.</li>
                    <li>Partner with parents for child development.</li>
                </ul>
            ),
            gradient: "from-blue-50 to-cyan-50", // Adjusted to avoid teal, using cyan/blue mix or just blue
            border: "border-blue-200"
        },
        {
            title: "Our Aim",
            icon: <Compass className="w-10 h-10 text-orange-500" />,
            content: "To transform students, parents, and the community through moral education, establishing 1000 preschools by 2030.",
            gradient: "from-orange-50 to-amber-50",
            border: "border-orange-200"
        }
    ];

    return (
        <section className="py-24 bg-gradient-to-b from-white to-slate-50 relative">
            <div className="container mx-auto px-6 text-center">

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    <span className="text-purple-600 font-bold tracking-wider uppercase text-sm mb-2 block">Our Guiding Principles</span>
                    <h2 className="text-4xl font-extrabold text-slate-800">
                        Driven by <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600">Purpose</span>
                    </h2>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {cards.map((card, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            whileHover={{ y: -10 }}
                            className={`relative p-8 rounded-3xl bg-gradient-to-br ${card.gradient} border ${card.border} shadow-xl shadow-slate-200/50 flex flex-col items-center`}
                        >
                            <div className="p-4 bg-white rounded-2xl shadow-sm mb-6">
                                {card.icon}
                            </div>
                            <h3 className="text-2xl font-bold text-slate-800 mb-4">{card.title}</h3>
                            <div className="text-slate-600 leading-relaxed">
                                {card.content}
                            </div>

                            {/* Decorative Sparkle */}
                            <Sparkles className="absolute top-4 right-4 w-6 h-6 text-slate-300 opacity-50" />
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
}
