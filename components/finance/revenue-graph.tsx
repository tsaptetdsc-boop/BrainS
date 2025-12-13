"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

const data = [
    { name: "Jan", revenue: 40000, collections: 24000 },
    { name: "Feb", revenue: 30000, collections: 13980 },
    { name: "Mar", revenue: 20000, collections: 9800 },
    { name: "Apr", revenue: 27800, collections: 39080 },
    { name: "May", revenue: 18900, collections: 4800 },
    { name: "Jun", revenue: 23900, collections: 38000 },
    { name: "Jul", revenue: 34900, collections: 43000 },
]

export function RevenueGraph() {
    return (
        <Card className="border-none shadow-lg shadow-indigo-100/50 rounded-3xl bg-white h-[400px]">
            <CardHeader>
                <CardTitle className="text-lg font-bold text-slate-800">Revenue Overview</CardTitle>
            </CardHeader>
            <CardContent className="h-[320px]">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data}>
                        <defs>
                            <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                            </linearGradient>
                            <linearGradient id="colorCollections" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <XAxis dataKey="name" fontSize={12} tickLine={false} axisLine={false} tick={{ fill: '#64748b' }} />
                        <YAxis fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} tick={{ fill: '#64748b' }} />
                        <Tooltip
                            contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                        />
                        <Area type="monotone" dataKey="revenue" stroke="#8b5cf6" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
                        <Area type="monotone" dataKey="collections" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorCollections)" />
                    </AreaChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>
    )
}
