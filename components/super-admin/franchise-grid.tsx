"use client"

import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MoreVertical, MapPin, Users, Phone, CheckCircle, XCircle } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
// I need to create DropdownMenu if I want to use it. I didn't create it yet. 
// I'll stick to a simple button for now or create DropdownMenu. 
// Given the pattern, I'll use simple buttons or implement simple overlay.
// Actually, I can just layout the buttons cleanly.

const franchises = [
    {
        id: 1,
        name: "Bright Minds Academy",
        location: "New York, NY",
        admin: "Sarah Meyer",
        students: 245,
        status: "Active",
        contact: "+1 (555) 123-4567",
        image: "https://images.unsplash.com/photo-1541339907198-e021fc6d45f0?w=800&q=80"
    },
    {
        id: 2,
        name: "Little Stars Center",
        location: "Austin, TX",
        admin: "David Chen",
        students: 112,
        status: "Pending",
        contact: "+1 (555) 987-6543",
        image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&q=80"
    },
    {
        id: 3,
        name: "North Star Academy",
        location: "Chicago, IL",
        admin: "Robert Fox",
        students: 320,
        status: "Active",
        contact: "+1 (555) 456-7890",
        image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80"
    },
    {
        id: 4,
        name: "Early Steps Preschool",
        location: "Seattle, WA",
        admin: "Emily White",
        students: 0,
        status: "Inactive",
        contact: "+1 (555) 321-7654",
        image: "https://images.unsplash.com/photo-1588072432836-e10dc32799c7?w=800&q=80"
    }
]

export function FranchiseGrid() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {franchises.map((franchise) => (
                <Card key={franchise.id} className="overflow-hidden border-none shadow-md hover:shadow-xl transition-all duration-300 group">
                    <div className="h-40 bg-slate-200 relative">
                        {/* Placeholder image logic would go here, simplified with colored div or real img tag */}
                        <div className="absolute inset-0 bg-blue-500/10 group-hover:bg-blue-500/0 transition-colors" />
                        <img
                            src={franchise.image}
                            alt={franchise.name}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute top-3 right-3">
                            <Badge className={`
                                ${franchise.status === 'Active' ? 'bg-emerald-500 hover:bg-emerald-600' :
                                    franchise.status === 'Pending' ? 'bg-amber-500 hover:bg-amber-600' :
                                        'bg-slate-500 hover:bg-slate-600'} text-white border-0 shadow-sm
                            `}>
                                {franchise.status}
                            </Badge>
                        </div>
                    </div>
                    <CardHeader className="p-5 pb-2">
                        <h3 className="text-lg font-bold text-slate-800 leading-tight">{franchise.name}</h3>
                        <div className="flex items-center text-sm text-slate-500 mt-1">
                            <MapPin className="w-3.5 h-3.5 mr-1" />
                            {franchise.location}
                        </div>
                    </CardHeader>
                    <CardContent className="p-5 pt-2 space-y-3">
                        <div className="flex items-center justify-between text-sm border-t border-slate-100 pt-3">
                            <span className="text-slate-500 flex items-center">
                                <Users className="w-4 h-4 mr-2" /> Students
                            </span>
                            <span className="font-semibold text-slate-800">{franchise.students}</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                            <span className="text-slate-500 flex items-center">
                                <Phone className="w-4 h-4 mr-2" /> Contact
                            </span>
                            <span className="font-medium text-slate-800">{franchise.contact}</span>
                        </div>
                    </CardContent>
                    <CardFooter className="p-4 bg-slate-50 border-t border-slate-100 gap-2">
                        <Button className="flex-1 bg-white hover:bg-blue-50 text-blue-600 border border-slate-200 shadow-sm">
                            Manage
                        </Button>
                        {franchise.status === 'Pending' && (
                            <Button className="px-3 bg-emerald-100 hover:bg-emerald-200 text-emerald-600 border border-emerald-200 shadow-sm">
                                <CheckCircle className="w-4 h-4" />
                            </Button>
                        )}
                    </CardFooter>
                </Card>
            ))}
        </div>
    )
}
