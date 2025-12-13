"use client"

import { Card } from "@/components/ui/card"
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    LineChart,
    Line,
    AreaChart,
    Area
} from "recharts"
import {
    TrendingUp,
    TrendingDown,
    Users,
    DollarSign,
    AlertTriangle,
    Sparkles
} from "lucide-react"

const data = [
    { name: 'Jan', students: 400, revenue: 2400 },
    { name: 'Feb', students: 420, revenue: 2600 },
    { name: 'Mar', students: 450, revenue: 2800 },
    { name: 'Apr', students: 480, revenue: 1590 },
    { name: 'May', students: 510, revenue: 1900 },
    { name: 'Jun', students: 550, revenue: 2100 },
    { name: 'Jul', students: 590, revenue: 2500 },
]

export function AdminAnalytics() {
    return (
        <div className="space-y-6">
            {/* AI Insights Bar */}
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl p-6 text-white shadow-lg flex items-start gap-4">
                <div className="bg-white/20 p-3 rounded-lg backdrop-blur-sm">
                    <Sparkles className="w-6 h-6 text-yellow-300" />
                </div>
                <div>
                    <h3 className="font-bold text-lg mb-1">AI Forecast & Insights</h3>
                    <p className="opacity-90 text-sm leading-relaxed max-w-2xl">
                        Based on current enrollment trends, we predict a <strong>15% increase</strong> in student intake by Q3.
                        However, <strong>Early Childhood</strong> module completion rates have dropped by 5% - consider sending reminders.
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                    { label: "Total Students", value: "784", trend: "+12%", icon: Users, color: "text-blue-500", bg: "bg-blue-50" },
                    { label: "Revenue forecast", value: "$45,200", trend: "+8%", icon: DollarSign, color: "text-emerald-500", bg: "bg-emerald-50" },
                    { label: "At Risk Students", value: "12", trend: "-2%", icon: AlertTriangle, color: "text-red-500", bg: "bg-red-50", isNegative: true },
                    { label: "Avg. Performance", value: "88%", trend: "+3%", icon: TrendingUp, color: "text-amber-500", bg: "bg-amber-50" },
                ].map((stat, i) => (
                    <Card key={i} className="p-4 border-slate-100 shadow-sm flex items-center justify-between">
                        <div>
                            <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">{stat.label}</p>
                            <h4 className="text-2xl font-bold text-slate-800 mt-1">{stat.value}</h4>
                            <span className={`text-xs font-bold ${stat.isNegative ? 'text-red-500' : 'text-emerald-500'} flex items-center mt-1`}>
                                {stat.trend} from last month
                            </span>
                        </div>
                        <div className={`p-3 rounded-xl ${stat.bg}`}>
                            <stat.icon className={`w-5 h-5 ${stat.color}`} />
                        </div>
                    </Card>
                ))}
            </div>

            {/* Charts Area */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="p-6 border-slate-100 shadow-sm">
                    <h3 className="font-bold text-slate-800 mb-6">Student Enrollment Trend</h3>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={data}>
                                <defs>
                                    <linearGradient id="colorStudents" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#8884d8" stopOpacity={0.8} />
                                        <stop offset="95%" stopColor="#8884d8" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                                <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                                <Area type="monotone" dataKey="students" stroke="#8b5cf6" fillOpacity={1} fill="url(#colorStudents)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </Card>

                <Card className="p-6 border-slate-100 shadow-sm">
                    <h3 className="font-bold text-slate-800 mb-6">Revenue Prediction</h3>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={data}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                                <Tooltip cursor={{ fill: '#f8fafc' }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                                <Bar dataKey="revenue" fill="#10b981" radius={[4, 4, 0, 0]} barSize={32} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </Card>
            </div>
        </div>
    )
}
