"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import {
    Heart,
    Baby,
    MessageCircle,
    Calendar,
    Sun,
    Moon,
    Utensils,
    Play,
    Send
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"

export function ParentGuide() {
    const [messages, setMessages] = useState([
        {
            role: "assistant",
            content: "Hello from Brainy Stars! I'm here to support your parenting journey. Ask me about your child's milestones, behavior strategies, or home activities."
        }
    ])
    const [input, setInput] = useState("")

    const sendMessage = () => {
        if (!input) return;
        setMessages([...messages, { role: "user", content: input }]);
        setInput("");
        setTimeout(() => {
            setMessages(prev => [...prev, {
                role: "assistant",
                content: "That's a great question. Based on Montessori principles, children at this age usually crave independence. Try providing 'freedom within limits' - offer two acceptable choices rather than an open-ended question."
            }]);
        }, 1500);
    }

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-12rem)]">
            {/* Left Column: Chat */}
            <Card className="lg:col-span-2 flex flex-col h-full border-slate-200 shadow-sm overflow-hidden">
                <div className="p-4 border-b border-slate-100 bg-gradient-to-r from-pink-50 to-rose-50 flex items-center gap-3">
                    <div className="bg-white p-2 rounded-full shadow-sm">
                        <Heart className="w-5 h-5 text-rose-500" />
                    </div>
                    <div>
                        <h2 className="font-bold text-slate-800">Parenting Assistant</h2>
                        <p className="text-xs text-slate-500">Expert advice based on Psychology & Montessori</p>
                    </div>
                </div>

                <ScrollArea className="flex-1 p-4 bg-slate-50/30">
                    <div className="space-y-4">
                        {messages.map((m, i) => (
                            <div key={i} className={`flex gap-3 ${m.role === 'user' ? 'flex-row-reverse' : ''}`}>
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${m.role === 'user' ? 'bg-slate-200' : 'bg-pink-100'}`}>
                                    {m.role === 'user' ? <MessageCircle className="w-4 h-4 text-slate-600" /> : <Baby className="w-4 h-4 text-pink-600" />}
                                </div>
                                <div className={`p-3 rounded-2xl text-sm max-w-[80%] ${m.role === 'user' ? 'bg-slate-800 text-white rounded-tr-none' : 'bg-white border border-slate-100 text-slate-700 rounded-tl-none shadow-sm'}`}>
                                    {m.content}
                                </div>
                            </div>
                        ))}
                    </div>
                </ScrollArea>

                <div className="p-4 bg-white border-t border-slate-100">
                    <div className="flex gap-2">
                        <Input
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Ex: My 3-year-old refuses to eat vegetables..."
                            className="bg-slate-50 border-slate-200"
                            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                        />
                        <Button onClick={sendMessage} className="bg-rose-500 hover:bg-rose-600 text-white">
                            <Send className="w-4 h-4" />
                        </Button>
                    </div>
                </div>
            </Card>

            {/* Right Column: Daily Routine & Tips */}
            <div className="space-y-6">
                <Card className="p-5 border-slate-200 shadow-sm">
                    <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                        <Calendar className="w-5 h-5 text-purple-500" />
                        Suggested Routine
                    </h3>
                    <div className="space-y-4 relative">
                        <div className="absolute left-3.5 top-2 bottom-2 w-px bg-slate-200" />
                        {[
                            { time: "07:00 AM", task: "Wake up & Self-care", icon: Sun, color: "text-amber-500" },
                            { time: "08:30 AM", task: "Montessori Work Cycle", icon: Play, color: "text-blue-500" },
                            { time: "12:30 PM", task: "Lunch & Clean up", icon: Utensils, color: "text-green-500" },
                            { time: "08:00 PM", task: "Bedtime Story", icon: Moon, color: "text-indigo-500" },
                        ].map((item, i) => (
                            <div key={i} className="flex items-center gap-4 relative z-10">
                                <div className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center shrink-0 shadow-sm">
                                    <item.icon className={`w-4 h-4 ${item.color}`} />
                                </div>
                                <div>
                                    <p className="text-xs font-bold text-slate-400">{item.time}</p>
                                    <p className="text-sm font-medium text-slate-700">{item.task}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>

                <Card className="p-5 bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-200 border-none">
                    <h3 className="font-bold text-lg mb-2">Weekly Tip</h3>
                    <p className="text-sm opacity-90 leading-relaxed">
                        "Help me to do it by myself." <br />
                        Encourage your child to dress themselves this week. Choose loose clothing with simple fasteners.
                    </p>
                </Card>
            </div>
        </div>
    )
}
