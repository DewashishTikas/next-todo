import { cookies } from "next/headers"
import connectDB from "../lib/connectDB"
import Session from "@/app/models/sessionModel"
import { verifyCookie } from "../lib/auth"

export async function POST() {
    await connectDB()
    const cookieStore = await cookies()
    const cookie = cookieStore.get("sid")?.value

    cookieStore.delete("sid")
    if (cookie && verifyCookie(cookie)) {
        const [sid] = (cookie.split("."))
        if (sid) {
            await Session.deleteOne({ _id: sid })
        }
        return new Response(null,{
            status :204
        })
    }
    return Response.json({ message: "You are not logged in" })
}