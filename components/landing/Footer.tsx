"use client";

import { Star, Facebook, Instagram, Twitter, Mail, Phone, MapPin } from "lucide-react";
import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-slate-900 text-slate-300 py-16">
            <div className="container mx-auto px-6">

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">

                    {/* Brand Column */}
                    <div className="space-y-6">
                        <div className="flex items-center gap-2 text-2xl font-extrabold text-white">
                            <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg">
                                <Star className="w-6 h-6 fill-current" />
                            </div>
                            Brainy Stars
                        </div>
                        <p className="text-slate-400 leading-relaxed">
                            Holistic education nurturing the heart and mind. Building future leaders with values and excellence.
                        </p>
                        <div className="flex gap-4">
                            {/* Social placeholders */}
                            <Link href="#" className="p-2 bg-slate-800 rounded-full hover:bg-purple-600 transition-colors"><Facebook className="w-5 h-5" /></Link>
                            <Link href="#" className="p-2 bg-slate-800 rounded-full hover:bg-pink-600 transition-colors"><Instagram className="w-5 h-5" /></Link>
                            <Link href="#" className="p-2 bg-slate-800 rounded-full hover:bg-blue-400 transition-colors"><Twitter className="w-5 h-5" /></Link>
                        </div>
                    </div>

                    {/* Contact Info */}
                    <div className="lg:col-span-2">
                        <h3 className="text-white font-bold text-lg mb-6">Contact Us</h3>
                        <div className="space-y-4">
                            <div className="flex items-start gap-3">
                                <MapPin className="w-5 h-5 text-purple-500 shrink-0 mt-1" />
                                <span>
                                    Brainy Stars Head Office<br />
                                    Jayanagar 4th T Block, Bengaluru
                                </span>
                            </div>
                            <div className="flex items-center gap-3">
                                <Phone className="w-5 h-5 text-purple-500 shrink-0" />
                                <span>+91 8123646862 / 73383 88817</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <Mail className="w-5 h-5 text-purple-500 shrink-0" />
                                <span>hobrainystars@gmail.com</span>
                            </div>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-white font-bold text-lg mb-6">Quick Links</h3>
                        <ul className="space-y-3">
                            <li><Link href="/login" className="hover:text-white transition-colors">LMS Login</Link></li>
                            <li><Link href="#franchise" className="hover:text-white transition-colors">Franchise Enquiry</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">About Us</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link></li>
                        </ul>
                    </div>

                </div>

                <div className="pt-8 border-t border-slate-800 text-center text-slate-500 text-sm">
                    &copy; {new Date().getFullYear()} Brainy Stars LMS. All rights reserved.
                </div>

            </div>
        </footer>
    );
}
