"use client"

import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ShoppingCart, Star, Box, Package } from "lucide-react"
import { motion } from "framer-motion"

interface ProductCardProps {
    id: string
    name: string
    price: number
    image?: string
    delay?: number
}

// Random decorative icon generator for placeholder
const getIcon = (id: string) => {
    const num = parseInt(id) || 0;
    if (num % 3 === 0) return <Package className="w-12 h-12 text-white/80" />
    if (num % 2 === 0) return <Box className="w-12 h-12 text-white/80" />
    return <Star className="w-12 h-12 text-white/80" />
}

// Random decorative gradient generator
const getGradient = (id: string) => {
    const num = parseInt(id) || 0;
    if (num % 3 === 0) return "bg-gradient-to-br from-purple-400 to-indigo-500"
    if (num % 2 === 0) return "bg-gradient-to-br from-blue-400 to-cyan-500"
    return "bg-gradient-to-br from-orange-400 to-amber-500"
}

export function ProductCard({ id, name, price, image, delay = 0 }: ProductCardProps) {
    const bgGradient = getGradient(id);
    const Icon = getIcon(id);

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: delay }}
            whileHover={{ y: -8 }}
        >
            <Card className="rounded-3xl border-none shadow-lg shadow-slate-200/50 overflow-hidden group bg-white h-full flex flex-col hover:shadow-xl hover:shadow-purple-500/10 transition-shadow">
                <div className={`aspect-square relative overflow-hidden ${bgGradient} flex items-center justify-center`}>
                    {/* Decorative patterns */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10" />
                    <div className="absolute bottom-0 left-0 w-32 h-32 bg-black/5 rounded-full blur-2xl -ml-10 -mb-10" />

                    {/* Main Icon/Image Placeholder */}
                    <motion.div
                        className="relative z-10 p-6 bg-white/20 backdrop-blur-md rounded-2xl shadow-inner border border-white/20"
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        transition={{ type: "spring", stiffness: 300 }}
                    >
                        {Icon}
                    </motion.div>
                </div>

                <CardContent className="p-6 flex-1">
                    <div className="mb-2 flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map((s) => (
                            <Star key={s} className="w-3 h-3 text-amber-400 fill-amber-400" />
                        ))}
                        <span className="text-xs text-slate-400 ml-1">(4.8)</span>
                    </div>
                    <h3 className="font-bold text-slate-800 text-lg leading-tight mb-2 group-hover:text-purple-600 transition-colors">{name}</h3>
                    <p className="text-slate-500 text-sm">Authentic Montessori Material</p>
                </CardContent>

                <CardFooter className="p-6 pt-0 flex items-center justify-between mt-auto">
                    <div>
                        <span className="text-xs text-slate-400 block">Price</span>
                        <span className="font-bold text-xl text-slate-900">${price.toFixed(2)}</span>
                    </div>
                    <Button size="icon" className="h-12 w-12 rounded-2xl bg-slate-900 hover:bg-purple-600 transition-colors shadow-lg shadow-slate-900/20 group-hover:scale-105">
                        <ShoppingCart className="h-5 w-5" />
                    </Button>
                </CardFooter>
            </Card>
        </motion.div>
    )
}
