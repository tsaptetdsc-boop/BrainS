"use client"

import { useState } from "react"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table" // I need to create table.tsx first, or use inline
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Search, Filter, MoreVertical, Edit, Key, Trash2, Ban } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

// Since I don't have table.tsx yet, I'll assume standard HTML structure with tailwind or create table.tsx.
// Given the quality requirement, I should create table.tsx.
// Let's create table.tsx first in the next step, but I'll write the code assuming it exists.

interface User {
    id: string
    name: string
    email: string
    role: string
    branch: string
    status: "Active" | "Inactive" | "Suspended"
    joined: string
    avatar?: string
}

const MOCK_USERS: User[] = [
    { id: "1", name: "Sarah Jenkins", email: "sarah.j@brightminds.com", role: "Teacher", branch: "Bright Minds Academy", status: "Active", joined: "12 Oct 2024", avatar: "/avatars/01.png" },
    { id: "2", name: "David Chen", email: "david.c@lms.com", role: "Franchise Admin", branch: "Little Stars Center", status: "Active", joined: "10 Oct 2024", avatar: "/avatars/02.png" },
    { id: "3", name: "Maria Garcia", email: "maria.g@gmail.com", role: "Parent", branch: "Bright Minds Academy", status: "Inactive", joined: "05 Oct 2024" },
    { id: "4", name: "James Wilson", email: "j.wilson@finance.com", role: "Finance Officer", branch: "Headquarters", status: "Active", joined: "01 Oct 2024" },
    { id: "5", name: "Emma Thompson", email: "emma.t@student.com", role: "Student", branch: "Little Stars Center", status: "Active", joined: "28 Sep 2024" },
    { id: "6", name: "Robert Fox", email: "robert.f@franchise.com", role: "Franchise Admin", branch: "North Star Academy", status: "Suspended", joined: "20 Sep 2024" },
]

export function UsersTable() {
    const [searchTerm, setSearchTerm] = useState("")
    const [roleFilter, setRoleFilter] = useState("all")
    const [statusFilter, setStatusFilter] = useState("all")

    const filteredUsers = MOCK_USERS.filter(user => {
        const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) || user.email.toLowerCase().includes(searchTerm.toLowerCase())
        const matchesRole = roleFilter === "all" || user.role === roleFilter
        const matchesStatus = statusFilter === "all" || user.status === statusFilter
        return matchesSearch && matchesRole && matchesStatus
    })

    return (
        <div className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-4 justify-between items-center">
                <div className="relative w-full sm:w-96">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <Input
                        placeholder="Search users..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 bg-white"
                    />
                </div>
                <div className="flex gap-2 w-full sm:w-auto">
                    <Select value={roleFilter} onValueChange={setRoleFilter}>
                        <SelectTrigger className="w-[150px] bg-white">
                            <SelectValue placeholder="Role" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All Roles</SelectItem>
                            <SelectItem value="Franchise Admin">Franchise Admin</SelectItem>
                            <SelectItem value="Teacher">Teacher</SelectItem>
                            <SelectItem value="Student">Student</SelectItem>
                            <SelectItem value="Parent">Parent</SelectItem>
                            <SelectItem value="Finance Officer">Finance Officer</SelectItem>
                        </SelectContent>
                    </Select>
                    <Select value={statusFilter} onValueChange={setStatusFilter}>
                        <SelectTrigger className="w-[150px] bg-white">
                            <SelectValue placeholder="Status" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All Status</SelectItem>
                            <SelectItem value="Active">Active</SelectItem>
                            <SelectItem value="Inactive">Inactive</SelectItem>
                            <SelectItem value="Suspended">Suspended</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-200">
                            <tr>
                                <th className="px-6 py-4">User</th>
                                <th className="px-6 py-4">Role</th>
                                <th className="px-6 py-4">Branch</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4">Joined</th>
                                <th className="px-6 py-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {filteredUsers.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className="px-6 py-12 text-center text-slate-500">
                                        No users found matching your filters.
                                    </td>
                                </tr>
                            ) : (
                                filteredUsers.map((user) => (
                                    <tr key={user.id} className="hover:bg-slate-50/50 transition-colors">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <Avatar className="h-9 w-9 border border-slate-200">
                                                    <AvatarImage src={user.avatar} />
                                                    <AvatarFallback className="bg-blue-50 text-blue-600 font-medium">
                                                        {user.name.charAt(0)}
                                                    </AvatarFallback>
                                                </Avatar>
                                                <div>
                                                    <div className="font-medium text-slate-900">{user.name}</div>
                                                    <div className="text-xs text-slate-500">{user.email}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <Badge variant="outline" className="font-normal bg-slate-50 text-slate-600 border-slate-200">
                                                {user.role}
                                            </Badge>
                                        </td>
                                        <td className="px-6 py-4 text-slate-600">
                                            {user.branch}
                                        </td>
                                        <td className="px-6 py-4">
                                            <Badge className={`font-normal border-none
                                                ${user.status === 'Active' ? 'bg-emerald-100 text-emerald-600' :
                                                    user.status === 'Inactive' ? 'bg-slate-100 text-slate-500' :
                                                        'bg-rose-100 text-rose-600'}`
                                            }>
                                                {user.status}
                                            </Badge>
                                        </td>
                                        <td className="px-6 py-4 text-slate-500">
                                            {user.joined}
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex items-center justify-end gap-2">
                                                <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-blue-600 hover:bg-blue-50">
                                                    <Edit className="w-4 h-4" />
                                                </Button>
                                                <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-rose-600 hover:bg-rose-50">
                                                    <Ban className="w-4 h-4" />
                                                </Button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}
