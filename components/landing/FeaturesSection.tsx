"use client";

import { motion } from "framer-motion";
import { BookOpen, GraduationCap, Users, HeartHandshake, Award, Building2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function FeaturesSection() {
    const features = [
        {
            title: "Montessori Modules",
            desc: "Comprehensive EPL, Sensorial, Math, and Language modules tailored for early development.",
            icon: <BookOpen className="w-8 h-8 text-white" />,
            color: "bg-purple-500",
            gradient: "from-purple-500 to-indigo-600"
        },
        {
            title: "Teacher Training",
            desc: "Continuous professional development resources and certification programs for educators.",
            icon: <GraduationCap className="w-8 h-8 text-white" />,
            color: "bg-blue-500",
            gradient: "from-blue-500 to-cyan-600"
        },
        {
            title: "Parent Partnership",
            desc: "Tools to involve parents in their child's learning journey with regular updates and resources.",
            icon: <Users className="w-8 h-8 text-white" />,
            color: "bg-indigo-500",
            gradient: "from-indigo-500 to-purple-600"
        },
        {
            title: "Islamic Values",
            desc: "Seamless integration of moral education and Islamic etiquette into daily lessons.",
            icon: <HeartHandshake className="w-8 h-8 text-white" />,
            color: "bg-amber-500",
            gradient: "from-amber-500 to-orange-600"
        },
        {
            title: "Assessments & Badges",
            desc: "Gamified assessment system with badges to motivate and track student progress.",
            icon: <Award className="w-8 h-8 text-white" />,
            color: "bg-pink-500",
            gradient: "from-pink-500 to-rose-600"
        },
        {
            title: "Franchise Tools",
            desc: "Complete management suite for franchise operations, marketing, and SOPs.",
            icon: <Building2 className="w-8 h-8 text-white" />,
            color: "bg-slate-700",
            gradient: "from-slate-700 to-slate-900"
        }
    ];

    return (
        <section className="py-24 bg-slate-50">
            <div className="container mx-auto px-6">

                <div className="text-center max-w-3xl mx-auto mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-bold text-slate-800 mb-6"
                    >
                        Powerful Features for <br />
                        <span className="text-purple-600">Modern Education</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-lg text-slate-600"
                    >
                        Everything you need to run a successful preschool and nurture young minds, all in one platform.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -5, scale: 1.02 }}
                            className="group bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl hover:shadow-purple-500/10 transition-all border border-slate-100 relative overflow-hidden"
                        >
                            {/* Gradient Header overlay on hover (subtle) */}
                            <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${feature.gradient}`} />

                            <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                                {feature.icon}
                            </div>

                            <h3 className="text-xl font-bold text-slate-800 mb-3 group-hover:text-purple-700 transition-colors">
                                {feature.title}
                            </h3>

                            <p className="text-slate-600 mb-6 leading-relaxed">
                                {feature.desc}
                            </p>

                            <div className="flex items-center text-sm font-semibold text-purple-600 opacity-0 group-hover:opacity-100 transition-opacity -translate-x-4 group-hover:translate-x-0 duration-300">
                                Learn more <ArrowRight className="ml-1 w-4 h-4" />
                            </div>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
}
