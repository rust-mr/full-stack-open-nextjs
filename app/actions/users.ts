"use server"

import { redirect } from "next/navigation"
import { eq } from "drizzle-orm"
import bcrypt from "bcryptjs"
import { db } from "../../db"
import { users } from "../../db/schema"

export type RegisterState = { message: string }

export const registerUser = async (
    _prevState: RegisterState,
    formData: FormData,
): Promise<RegisterState> => {
    const username = (formData.get("username") as string | null)?.trim() ?? ""
    const name = (formData.get("name") as string | null)?.trim() ?? ""
    const password = (formData.get("password") as string | null) ?? ""

    if (!username || !name || !password) {
        return { message: "Username, name and password are required" }
    }
    if (password.length < 3) {
        return { message: "Password must be at least 3 characters long" }
    }

    const existing = await db.query.users.findFirst({
        where: eq(users.username, username),
    })
    if (existing) {
        return { message: "Username is already taken" }
    }

    const passwordHash = await bcrypt.hash(password, 10)

    try {
        await db.insert(users).values({ username, name, passwordHash })
    } catch (error) {
        console.error("Failed to register user:", error)
        return { message: "Registration failed, please try again" }
    }

    redirect("/login")
}
