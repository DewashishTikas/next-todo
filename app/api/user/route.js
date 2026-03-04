import User from "@/app/models/userModel";
import connectDB from "../lib/connectDB";
import protectEndpts from "../lib/protectendpts";

export async function GET() {
    await connectDB()
    const userId = await protectEndpts()
    if (userId instanceof Response) {
        return userId
    }
    const {name ,email} = await User.findById(userId)
    return Response.json({name ,email})
}