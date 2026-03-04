import Session from "@/app/models/sessionModel"
import User from "@/app/models/userModel"
import { cookies } from "next/headers"
import connectDB from "../lib/connectDB"
import { signCookie, verifyCookie } from "../lib/auth"
import bcrypt from "bcrypt"

export async function POST(request) {
    await connectDB()
    const { email, password } = await request.json()
    const cookieStore = await cookies()

    const user = await User.findOne({ email, })
    if (!user) {
        return Response.json({
            error: "Invalid credentials"
        }, {
            status: 401
        })
    }

    const verifyPassword = await bcrypt.compare(password, user.password)
    if (!verifyPassword) {
        return Response.json({
            error: "Invalid credentials"
        }, {
            status: 401
        })
    }

    const cookie = cookieStore.get("sid")?.value
    if (cookie) {
        const [sid] = (cookie.split("."))
        const isCookieVerified = verifyCookie(cookie)
        if (isCookieVerified) {
            const session = await Session.findOne({ userId: user._id, _id: sid })
            if (session) {
                return Response.json({ message: "You are already logged in" })
            }
        }
    }
    const existedSessionOfUser = await Session.find({ userId: user._id })
    if (existedSessionOfUser > user.sessionLimit) {
        await existedSessionOfUser[0].deleteOne()
    }
    const session = await Session.create({ userId: user._id })
    cookieStore.set("sid", signCookie(session._id.toString()), {
        httpOnly: true,
        maxAge: 60 * 60 * 24 * 7,
    })
    return Response.json({ message: "You are logged in" })
}