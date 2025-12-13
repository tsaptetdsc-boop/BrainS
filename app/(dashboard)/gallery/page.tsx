"use client"

import { PremiumHeader } from "@/components/shared/premium-header"
import { ProductCard } from "@/components/gallery/product-card"
import { Input } from "@/components/ui/input"
import { Search, Filter, ShoppingBag } from "lucide-react"
import { Button } from "@/components/ui/button"

const categories = ["All Products", "Sensorial", "Practical Life", "Language", "Mathematics", "Uniforms"]

export default function GalleryPage() {
    return (
        <div className="space-y-8 p-2">
            <PremiumHeader
                title="Gallery Store"
                subtitle="Curated Montessori materials for your classroom."
            >
                <Button variant="outline" className="rounded-full border-slate-200">
                    <ShoppingBag className="mr-2 h-4 w-4" /> Cart (0)
                </Button>
            </PremiumHeader>

            {/* Search and Filter Section */}
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white p-4 rounded-3xl shadow-sm border border-slate-100">
                <div className="relative w-full md:max-w-md">
                    <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                        <Search className="h-5 w-5 text-purple-400" />
                    </div>
                    <Input
                        placeholder="Search for materials, books, or uniforms..."
                        className="pl-10 h-12 rounded-2xl border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                    />
                </div>

                <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto no-scrollbar">
                    {categories.map((cat, i) => (
                        <button
                            key={cat}
                            className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-colors ${i === 0
                                    ? "bg-purple-600 text-white shadow-lg shadow-purple-600/20"
                                    : "bg-white text-slate-600 hover:bg-slate-50 border border-slate-200"
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                    <Button size="icon" variant="ghost" className="rounded-xl border border-slate-200 text-slate-500">
                        <Filter className="h-4 w-4" />
                    </Button>
                </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                <ProductCard
                    id="1"
                    name="Pink Tower (Original)"
                    price={45.00}
                    delay={0}
                />
                <ProductCard
                    id="2"
                    name="Moveable Alphabet Box"
                    price={32.50}
                    delay={0.1}
                />
                <ProductCard
                    id="3"
                    name="Brainy Stars Uniform Kit"
                    price={55.00}
                    delay={0.2}
                />
                <ProductCard
                    id="4"
                    name="Geometric Solids Set"
                    price={28.00}
                    delay={0.3}
                />
                <ProductCard
                    id="5"
                    name="Golden Beads Material"
                    price={120.00}
                    delay={0.4}
                />
                <ProductCard
                    id="6"
                    name="Sandpaper Letters"
                    price={35.00}
                    delay={0.5}
                />
                <ProductCard
                    id="7"
                    name="World Map Puzzle"
                    price={80.00}
                    delay={0.6}
                />
                <ProductCard
                    id="8"
                    name="Buttoning Frame"
                    price={22.00}
                    delay={0.7}
                />
            </div>
        </div>
    )
}
