import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { login } from "@/lib/auth"
import { Star } from "lucide-react"

export default function LoginPage() {
    return (
        <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 p-4">
            <Card className="w-full max-w-md border-none shadow-2xl shadow-purple-200/50 rounded-3xl overflow-hidden relative">
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-purple-500 to-indigo-600" />
                <CardHeader className="space-y-1 text-center pt-8">
                    <div className="mx-auto w-16 h-16 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-2xl flex items-center justify-center mb-4 text-white shadow-lg shadow-purple-500/30">
                        <Star className="w-8 h-8 fill-current" />
                    </div>
                    <CardTitle className="text-2xl font-bold text-slate-900">Brainy Stars LMS</CardTitle>
                    <CardDescription>
                        Enter your credentials to access the Montessori portal
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form action={login} className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="email">Email</Label>
                            <Input
                                id="email"
                                name="email"
                                type="email"
                                placeholder="teacher@school.com"
                                required
                                className="rounded-xl border-slate-200 bg-slate-50 focus:border-purple-500 focus:ring-purple-500"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="password">Password</Label>
                            <Input
                                id="password"
                                name="password"
                                type="password"
                                required
                                className="rounded-xl border-slate-200 bg-slate-50 focus:border-purple-500 focus:ring-purple-500"
                            />
                        </div>
                        <Button className="w-full h-12 rounded-xl bg-slate-900 hover:bg-purple-600 transition-colors font-semibold shadow-lg shadow-slate-900/10" type="submit">
                            Sign In
                        </Button>
                    </form>
                </CardContent>
                <CardFooter className="flex justify-center text-xs text-muted-foreground pb-8">
                    &copy; 2024 Brainy Stars Islamic Montessori
                </CardFooter>
            </Card>
        </div>
    )
}
