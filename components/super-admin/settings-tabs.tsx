"use client"

import { Button } from "@/components/ui/button"
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
    Tabs,
    TabsContent,
    TabsList,
    TabsTrigger,
} from "@/components/ui/tabs"
import { Switch } from "@/components/ui/switch"

export function SettingsTabs() {
    return (
        <Tabs defaultValue="general" className="w-[800px]">
            <TabsList className="grid w-full grid-cols-3 bg-slate-100 p-1 rounded-xl mb-6">
                <TabsTrigger value="general" className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm">General</TabsTrigger>
                <TabsTrigger value="payment" className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm">Payment & Billing</TabsTrigger>
                <TabsTrigger value="notifications" className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm">Notifications</TabsTrigger>
            </TabsList>
            <TabsContent value="general">
                <Card className="border-none shadow-lg shadow-slate-200/60 rounded-3xl bg-white">
                    <CardHeader>
                        <CardTitle>Platform Configuration</CardTitle>
                        <CardDescription>
                            Manage platform name, logo, and global preferences.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-1">
                            <Label htmlFor="name">Platform Name</Label>
                            <Input id="name" defaultValue="Brainy Stars LMS" className="bg-slate-50 border-slate-200" />
                        </div>
                        <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                            <div className="space-y-0.5">
                                <Label>Maintenance Mode</Label>
                                <p className="text-sm text-slate-500">Disable access for all users except admins</p>
                            </div>
                            <Switch />
                        </div>
                        <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                            <div className="space-y-0.5">
                                <Label>Allow New Registrations</Label>
                                <p className="text-sm text-slate-500">Enable or disable public signup</p>
                            </div>
                            <Switch defaultChecked />
                        </div>
                    </CardContent>
                    <CardFooter>
                        <Button className="bg-blue-600 hover:bg-blue-700">Save Changes</Button>
                    </CardFooter>
                </Card>
            </TabsContent>
            <TabsContent value="payment">
                <Card className="border-none shadow-lg shadow-slate-200/60 rounded-3xl bg-white">
                    <CardHeader>
                        <CardTitle>Payment Gateways</CardTitle>
                        <CardDescription>
                            Configure Stripe and other payment providers.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-1">
                            <Label htmlFor="stripe-key">Stripe Public Key</Label>
                            <Input id="stripe-key" type="password" value="pk_test_..." className="bg-slate-50 border-slate-200" />
                        </div>
                        <div className="space-y-1">
                            <Label htmlFor="currency">Default Currency</Label>
                            <Input id="currency" defaultValue="USD" className="bg-slate-50 border-slate-200" />
                        </div>
                    </CardContent>
                    <CardFooter>
                        <Button className="bg-blue-600 hover:bg-blue-700">Update Keys</Button>
                    </CardFooter>
                </Card>
            </TabsContent>
            <TabsContent value="notifications">
                <Card className="border-none shadow-lg shadow-slate-200/60 rounded-3xl bg-white">
                    <CardHeader>
                        <CardTitle>Email & SMS</CardTitle>
                        <CardDescription>Configure templates and providers.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="p-8 text-center text-slate-500 bg-slate-50 rounded-xl border-dashed border">
                            Email templates editor coming soon.
                        </div>
                    </CardContent>
                </Card>
            </TabsContent>
        </Tabs>
    )
}
