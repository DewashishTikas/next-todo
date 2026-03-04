import Session from "@/app/models/sessionModel"
import { cookies } from "next/headers"
import { verifyCookie } from "./auth"
import User from "@/app/models/userModel"

export default async function protectEndpts() {
    const cookieStore = await cookies()
    const cookie = cookieStore.get("sid")?.value
    if (!cookie) return Response.json({ error: "Please login first" }, { status: 401 })
    const [sessionId] = (cookie.split("."))
    const isCookieVerified = verifyCookie(cookie)
    if (isCookieVerified) {
        const session = await Session.findOne({ _id: sessionId })
        if (!session) return Response.json({ error: "Please login first" }, { status: 401 })
        const user = await User.findById(session.userId)
        if (user)return session.userId
        return Response.json({ error: "User does not exist" }, { status: 401 })
    } else {
        return Response.json({ error: "Please login first" }, { status: 401 })
    }

}