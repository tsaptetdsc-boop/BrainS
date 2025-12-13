import { redirect } from "next/navigation"

export async function getSession() {
    // Mock session. In real app, verify JWT or Supabase session.
    return {
        user: {
            id: "mock-user-id",
            name: "Demo Teacher",
            email: "teacher@brainystars.com",
            role: "TEACHER",
            image: "https://github.com/shadcn.png"
        }
    }
}

export async function login(formData: FormData) {
    "use server"
    // Mock login action
    console.log("Login attempt", formData.get("email"))
    // In real app, call Supabase/NextAuth signin

    // Create a mock session cookie or just redirect for the prototype
    redirect("/dashboard")
}

export async function logout() {
    "use server"
    // Mock logout
    redirect("/login")
}
