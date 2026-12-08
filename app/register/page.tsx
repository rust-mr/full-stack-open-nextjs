"use client"

import { useActionState } from "react"
import { registerUser, type RegisterState } from "../actions/users"

const initialState: RegisterState = { message: "" }

export default function RegisterPage() {
    const [state, formAction, pending] = useActionState(registerUser, initialState)

    return (
        <div>
            <h2>Register</h2>
            {state.message && (
                <p style={{ color: "red" }} aria-live="polite">
                    {state.message}
                </p>
            )}
            <form action={formAction}>
                <div>
                    <label>
                        Username
                        <input type="text" name="username" required />
                    </label>
                </div>
                <div>
                    <label>
                        Name
                        <input type="text" name="name" required />
                    </label>
                </div>
                <div>
                    <label>
                        Password
                        <input type="password" name="password" required minLength={3} />
                    </label>
                </div>
                <button type="submit" disabled={pending}>
                    Register
                </button>
            </form>
        </div>
    )
}
