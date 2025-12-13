"use client"

import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { UserPlus } from "lucide-react"

export function AddUserModal() {
    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-200 gap-2 rounded-xl">
                    <UserPlus className="w-4 h-4" />
                    Add New User
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px] bg-white rounded-2xl">
                <DialogHeader>
                    <DialogTitle className="text-xl font-bold text-slate-800">Add New User</DialogTitle>
                    <DialogDescription>
                        Create a new user account. They will receive an email to set their password.
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="grid gap-2">
                        <Label htmlFor="name">Full Name</Label>
                        <Input id="name" placeholder="John Doe" className="bg-slate-50 border-slate-200" />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="email">Email Address</Label>
                        <Input id="email" type="email" placeholder="john@example.com" className="bg-slate-50 border-slate-200" />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="role">Role</Label>
                        <Select>
                            <SelectTrigger className="bg-slate-50 border-slate-200">
                                <SelectValue placeholder="Select a role" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="admin">Franchise Admin</SelectItem>
                                <SelectItem value="teacher">Teacher</SelectItem>
                                <SelectItem value="student">Student</SelectItem>
                                <SelectItem value="parent">Parent</SelectItem>
                                <SelectItem value="others">Other Staff</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="branch">Branch / Center</Label>
                        <Select>
                            <SelectTrigger className="bg-slate-50 border-slate-200">
                                <SelectValue placeholder="Assign a branch" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="main">Main Branch</SelectItem>
                                <SelectItem value="center-a">Bright Minds Academy</SelectItem>
                                <SelectItem value="center-b">Little Stars Center</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>
                <DialogFooter>
                    <Button variant="outline" className="rounded-xl border-slate-200">Cancel</Button>
                    <Button type="submit" className="rounded-xl bg-blue-600 hover:bg-blue-700">Create User</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
