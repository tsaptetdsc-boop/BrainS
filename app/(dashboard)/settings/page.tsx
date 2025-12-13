"use client"

import { PremiumHeader } from "@/components/shared/premium-header"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { User, Bell, Lock, Globe, Phone } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { useState } from "react"
import { generateWhatsAppLink, defaultPreferences } from "@/lib/whatsapp"

const container = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
        }
    }
}

const item = {
    hidden: { opacity: 0, x: -20 },
    show: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 50 } }
} as const;

export default function SettingsPage() {
    const [activeTab, setActiveTab] = useState("profile")
    const [whatsappEnabled, setWhatsappEnabled] = useState(false)
    const [whatsappNumber, setWhatsappNumber] = useState("")

    const handleSave = () => {
        // Mock save
        if (activeTab === "notifications" && whatsappEnabled && !whatsappNumber) {
            alert("Please enter a valid WhatsApp number")
            return
        }
        alert("Settings saved successfully!")
    }

    return (
        <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="space-y-8 p-2"
        >
            <PremiumHeader
                title="Settings"
                subtitle="Manage your profile, notifications, and security."
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Navigation/Sidebar for Settings */}
                <div className="md:col-span-1 space-y-4">
                    <motion.div variants={item}>
                        <Card className="border-none shadow-lg shadow-slate-200/50 rounded-3xl overflow-hidden bg-white/80 backdrop-blur-xl">
                            <CardContent className="p-4 space-y-1">
                                <SettingsNavItem
                                    icon={User}
                                    label="Profile"
                                    active={activeTab === "profile"}
                                    onClick={() => setActiveTab("profile")}
                                />
                                <SettingsNavItem
                                    icon={Bell}
                                    label="Notifications"
                                    active={activeTab === "notifications"}
                                    onClick={() => setActiveTab("notifications")}
                                />
                                <SettingsNavItem
                                    icon={Lock}
                                    label="Security"
                                    active={activeTab === "security"}
                                    onClick={() => setActiveTab("security")}
                                />
                                <SettingsNavItem
                                    icon={Globe}
                                    label="Language & Region"
                                    active={activeTab === "language"}
                                    onClick={() => setActiveTab("language")}
                                />
                            </CardContent>
                        </Card>
                    </motion.div>
                </div>

                {/* Main Settings Content */}
                <div className="md:col-span-2 space-y-6">
                    <AnimatePresence mode="wait">
                        {activeTab === "profile" && (
                            <motion.div
                                key="profile"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.2 }}
                            >
                                <Card className="border-none shadow-xl shadow-slate-200/50 rounded-3xl overflow-hidden bg-white">
                                    <CardHeader>
                                        <CardTitle>Profile Information</CardTitle>
                                        <CardDescription>Update your personal details here.</CardDescription>
                                    </CardHeader>
                                    <CardContent className="space-y-6">
                                        <motion.div
                                            initial={{ scale: 0.8, opacity: 0 }}
                                            animate={{ scale: 1, opacity: 1 }}
                                            transition={{ delay: 0.1 }}
                                            className="flex items-center gap-6"
                                        >
                                            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-100 to-indigo-100 flex items-center justify-center text-purple-600 font-bold text-2xl border-4 border-white shadow-lg ring-1 ring-purple-100">
                                                TD
                                            </div>
                                            <Button variant="outline" className="rounded-full border-purple-200 text-purple-600 hover:bg-purple-50 transition-colors">Change Avatar</Button>
                                        </motion.div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <div className="space-y-2">
                                                <Label>First Name</Label>
                                                <Input defaultValue="Teacher" className="rounded-xl border-slate-200 bg-slate-50 focus:bg-white transition-all" />
                                            </div>
                                            <div className="space-y-2">
                                                <Label>Last Name</Label>
                                                <Input defaultValue="Demo" className="rounded-xl border-slate-200 bg-slate-50 focus:bg-white transition-all" />
                                            </div>
                                            <div className="space-y-2 md:col-span-2">
                                                <Label>Email Address</Label>
                                                <Input defaultValue="teacher.demo@brainystars.com" className="rounded-xl border-slate-200 bg-slate-50 focus:bg-white transition-all" />
                                            </div>
                                        </div>
                                    </CardContent>
                                    <CardFooter>
                                        <Button onClick={handleSave} className="bg-slate-900 rounded-full hover:bg-purple-600 shadow-lg px-8 transition-all hover:scale-105 ml-auto">Save Changes</Button>
                                    </CardFooter>
                                </Card>
                            </motion.div>
                        )}

                        {activeTab === "notifications" && (
                            <motion.div
                                key="notifications"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.2 }}
                            >
                                <Card className="border-none shadow-xl shadow-slate-200/50 rounded-3xl overflow-hidden bg-white">
                                    <CardHeader>
                                        <CardTitle className="flex items-center gap-2">
                                            <Bell className="w-5 h-5 text-purple-600" />
                                            Notification Preferences
                                        </CardTitle>
                                        <CardDescription>Manage how we communicate with you.</CardDescription>
                                    </CardHeader>
                                    <CardContent className="space-y-8">
                                        <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                                            <div className="space-y-0.5">
                                                <Label className="text-base font-semibold text-slate-800">Email Notifications</Label>
                                                <p className="text-sm text-slate-500">Receive weekly digests and major updates.</p>
                                            </div>
                                            <Switch defaultChecked />
                                        </div>

                                        <div className="space-y-4">
                                            <div className="flex items-center justify-between p-4 bg-green-50 rounded-2xl border border-green-100">
                                                <div className="space-y-0.5">
                                                    <div className="flex items-center gap-2">
                                                        <Label className="text-base font-semibold text-green-800">WhatsApp Alerts</Label>
                                                        <span className="text-[10px] font-bold bg-green-200 text-green-700 px-2 py-0.5 rounded-full">BETA</span>
                                                    </div>
                                                    <p className="text-sm text-green-600">Get instant updates on student progress directly on WhatsApp.</p>
                                                </div>
                                                <Switch
                                                    checked={whatsappEnabled}
                                                    onCheckedChange={setWhatsappEnabled}
                                                    className="data-[state=checked]:bg-green-600"
                                                />
                                            </div>

                                            <AnimatePresence>
                                                {whatsappEnabled && (
                                                    <motion.div
                                                        initial={{ height: 0, opacity: 0 }}
                                                        animate={{ height: "auto", opacity: 1 }}
                                                        exit={{ height: 0, opacity: 0 }}
                                                        className="overflow-hidden pl-2"
                                                    >
                                                        <div className="space-y-2 p-4 border-l-2 border-green-200">
                                                            <Label className="text-slate-600">WhatsApp Number</Label>
                                                            <div className="relative">
                                                                <Phone className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                                                                <Input
                                                                    placeholder="+1 (555) 000-0000"
                                                                    value={whatsappNumber}
                                                                    onChange={(e) => setWhatsappNumber(e.target.value)}
                                                                    className="pl-10 rounded-xl border-slate-200 bg-white"
                                                                />
                                                            </div>
                                                            <p className="text-xs text-slate-400">We'll send a verification code to this number.</p>
                                                        </div>
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </div>
                                    </CardContent>
                                    <CardFooter>
                                        <Button onClick={handleSave} className="bg-slate-900 rounded-full hover:bg-purple-600 shadow-lg px-8 transition-all hover:scale-105 ml-auto">Save Preferences</Button>
                                    </CardFooter>
                                </Card>
                            </motion.div>
                        )}
                        {/* Other tabs placeholder */}
                        {(activeTab === "security" || activeTab === "language") && (
                            <motion.div layout className="flex items-center justify-center p-20 text-slate-400 bg-white rounded-3xl shadow-xl">
                                Content for {activeTab} coming soon...
                            </motion.div>
                        )}

                    </AnimatePresence>
                </div>
            </div>
        </motion.div>
    )
}

function CardFooter({ className, children }: any) {
    return <div className={`p-6 pt-0 flex items-center ${className}`}>{children}</div>
}

function SettingsNavItem({ icon: Icon, label, active, onClick }: any) {
    return (
        <button
            onClick={onClick}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl transition-all font-medium text-sm group ${active
                ? "bg-purple-50 text-purple-600 shadow-sm ring-1 ring-purple-100"
                : "text-slate-500 hover:bg-slate-50 hover:text-slate-800 ml-0 hover:ml-1"
                }`}>
            <Icon className={`w-4 h-4 transition-transform group-hover:scale-110 ${active ? "text-purple-600" : "text-slate-400"}`} />
            {label}
        </button>
    )
}
