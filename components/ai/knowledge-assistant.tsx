"use client"

import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
    Send,
    Bot,
    User,
    Book,
    Sparkles,
    Paperclip,
    MoreVertical,
    ThumbsUp,
    ThumbsDown,
    Copy
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

type Message = {
    id: string
    role: "user" | "assistant"
    content: string
    citations?: string[]
    timestamp: Date
}

const SUGGESTED_QUESTIONS = [
    "How to introduce the Pink Tower?",
    "Explain the Sensitive Periods.",
    "What are the 5 pillars of Montessori?",
    "Lesson plan for 3-year-old math."
]

export function KnowledgeAssistant() {
    const [messages, setMessages] = useState<Message[]>([
        {
            id: "1",
            role: "assistant",
            content: "Hello! I'm your Brainy Stars Knowledge Assistant. I can help you find information from the curriculum, teacher training manuals, and psychology resources. What would you like to know today?",
            timestamp: new Date()
        }
    ])
    const [inputValue, setInputValue] = useState("")
    const [isTyping, setIsTyping] = useState(false)
    const messagesEndRef = useRef<HTMLDivElement>(null)

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
    }

    useEffect(() => {
        scrollToBottom()
    }, [messages, isTyping])

    const handleSendMessage = async (text: string = inputValue) => {
        if (!text.trim()) return

        const newMessage: Message = {
            id: Date.now().toString(),
            role: "user",
            content: text,
            timestamp: new Date()
        }

        setMessages(prev => [...prev, newMessage])
        setInputValue("")
        setIsTyping(true)

        // Simulate AI response delay
        setTimeout(() => {
            const response: Message = {
                id: (Date.now() + 1).toString(),
                role: "assistant",
                content: "The **Pink Tower** is a sensorial material in the Montessori environment consisting of ten pink wooden cubes ranging in size from 1cm³ to 10cm³. \n\n**Purpose:**\n- Visual discrimination of dimensions.\n- Coordination of movement.\n- Preparation for mathematics (decimal system, volume).\n\n**Presentation:**\n1. Invite the child to the sensorial area.\n2. Carry the smallest cube to a mat, then the others one by one.\n3. Build the tower from largest to smallest, centering them.",
                citations: ["Top 83 Montessori Method Manual.pdf (Page 45)", "Sensorial Activities Guide.pdf (Page 12)"],
                timestamp: new Date()
            }
            setMessages(prev => [...prev, response])
            setIsTyping(false)
        }, 2000)
    }

    return (
        <div className="flex flex-col h-[calc(100vh-10rem)] bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-200">
            {/* Header */}
            <div className="bg-white border-b border-slate-100 p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="bg-gradient-to-tr from-blue-500 to-cyan-400 p-2 rounded-lg">
                        <Bot className="w-6 h-6 text-white" />
                    </div>
                    <div>
                        <h2 className="font-bold text-slate-800">Knowledge Assistant</h2>
                        <p className="text-xs text-slate-500 flex items-center gap-1">
                            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                            Online • Accessing 45+ Documents
                        </p>
                    </div>
                </div>
                <Button variant="ghost" size="icon">
                    <MoreVertical className="w-5 h-5 text-slate-400" />
                </Button>
            </div>

            {/* Chat Area */}
            <ScrollArea className="flex-1 p-4 bg-slate-50/50">
                <div className="space-y-6 max-w-3xl mx-auto pb-4">
                    {messages.map((message) => (
                        <motion.div
                            key={message.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className={`flex gap-4 ${message.role === "user" ? "flex-row-reverse" : ""}`}
                        >
                            <Avatar className="w-8 h-8 rounded-lg mt-1">
                                {message.role === "assistant" ? (
                                    <div className="w-full h-full bg-blue-100 flex items-center justify-center rounded-lg">
                                        <Bot className="w-5 h-5 text-blue-600" />
                                    </div>
                                ) : (
                                    <div className="w-full h-full bg-purple-100 flex items-center justify-center rounded-lg">
                                        <User className="w-5 h-5 text-purple-600" />
                                    </div>
                                )}
                            </Avatar>

                            <div className={`flex flex-col max-w-[80%] ${message.role === "user" ? "items-end" : "items-start"}`}>
                                <div
                                    className={`p-4 rounded-2xl text-sm leading-relaxed shadow-sm ${message.role === "user"
                                            ? "bg-purple-600 text-white rounded-tr-none"
                                            : "bg-white text-slate-700 border border-slate-100 rounded-tl-none"
                                        }`}
                                >
                                    <div className="whitespace-pre-wrap">{message.content}</div>
                                </div>

                                {message.role === "assistant" && message.citations && (
                                    <div className="mt-2 flex flex-wrap gap-2">
                                        {message.citations.map((cite, i) => (
                                            <span key={i} className="flex items-center gap-1 text-[10px] uppercase font-bold tracking-wider text-blue-600 bg-blue-50 px-2 py-1 rounded border border-blue-100 cursor-pointer hover:bg-blue-100 transition-colors">
                                                <Book className="w-3 h-3" />
                                                {cite}
                                            </span>
                                        ))}
                                    </div>
                                )}

                                {message.role === "assistant" && (
                                    <div className="flex gap-2 mt-1">
                                        <Button variant="ghost" size="icon" className="h-6 w-6 hover:bg-slate-100 rounded-full">
                                            <Copy className="h-3 w-3 text-slate-400" />
                                        </Button>
                                        <Button variant="ghost" size="icon" className="h-6 w-6 hover:bg-slate-100 rounded-full">
                                            <ThumbsUp className="h-3 w-3 text-slate-400" />
                                        </Button>
                                        <Button variant="ghost" size="icon" className="h-6 w-6 hover:bg-slate-100 rounded-full">
                                            <ThumbsDown className="h-3 w-3 text-slate-400" />
                                        </Button>

                                    </div>
                                )}
                            </div>
                        </motion.div>
                    ))}

                    {isTyping && (
                        <div className="flex gap-4">
                            <div className="w-8 h-8 bg-blue-100 flex items-center justify-center rounded-lg">
                                <Bot className="w-5 h-5 text-blue-600" />
                            </div>
                            <div className="bg-white p-4 rounded-2xl rounded-tl-none border border-slate-100 shadow-sm flex items-center gap-1">
                                <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                                <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                                <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>
            </ScrollArea>

            {/* Input Area */}
            <div className="p-4 bg-white border-t border-slate-100">
                <div className="max-w-3xl mx-auto space-y-4">
                    {messages.length === 1 && (
                        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                            {SUGGESTED_QUESTIONS.map(q => (
                                <button
                                    key={q}
                                    onClick={() => handleSendMessage(q)}
                                    className="whitespace-nowrap px-3 py-1.5 bg-slate-50 hover:bg-purple-50 hover:text-purple-600 text-slate-600 text-xs rounded-full border border-slate-200 transition-colors"
                                >
                                    {q}
                                </button>
                            ))}
                        </div>
                    )}

                    <div className="relative flex items-center gap-2">
                        <Button variant="ghost" size="icon" className="text-slate-400 hover:text-slate-600">
                            <Paperclip className="w-5 h-5" />
                        </Button>
                        <Input
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
                            placeholder="Ask anything about curriculum, psychology, or teaching methods..."
                            className="flex-1 bg-slate-50 border-slate-200 focus:ring-2 focus:ring-purple-100"
                        />
                        <Button
                            onClick={() => handleSendMessage()}
                            disabled={!inputValue.trim() || isTyping}
                            className="bg-purple-600 hover:bg-purple-700 text-white rounded-lg px-4"
                        >
                            {isTyping ? <Sparkles className="w-5 h-5 animate-pulse" /> : <Send className="w-5 h-5" />}
                        </Button>
                    </div>
                    <p className="text-[10px] text-center text-slate-400">
                        AI can make mistakes. Please verify important information from the original manuals.
                    </p>
                </div>
            </div>
        </div>
    )
}
