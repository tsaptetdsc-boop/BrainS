"use client"

import { Button } from "@/components/ui/button"
import { Menu, LogOut } from "lucide-react"

export function Header() {
    return (
        <div className="flex items-center p-4 border-b h-16 bg-background">
            <Button variant="ghost" size="icon" className="md:hidden">
                <Menu />
            </Button>
            <div className="flex w-full justify-end">
                <div className="flex items-center gap-x-2">
                    <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-medium">
                        T
                    </div>
                    <span className="text-sm font-medium mr-4">Teacher Demo</span>

                    <Button
                        variant="ghost"
                        size="sm"
                        className="text-red-500 hover:text-red-700 hover:bg-red-50 gap-2"
                        onClick={() => console.log("Sign Out clicked")} // Placeholder for auth logic
                    >
                        <LogOut className="w-4 h-4" />
                        <span className="hidden sm:inline">Sign Out</span>
                    </Button>
                </div>
            </div>
        </div>
    )
}
