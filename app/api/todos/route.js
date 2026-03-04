import { cookies } from "next/headers";
import Todo from "../../models/todoModel"
import protectEndpts from "../lib/protectendpts";
import connectDB from "../lib/connectDB";

export async function GET() {
    await connectDB()
    const userId = await protectEndpts()
    if (userId instanceof Response) {
        return userId
    }
    return Response.json(await Todo.find({ userId }))
}
export async function POST(request) {
    await connectDB()
    try {
        const userId = await protectEndpts()
        if (userId instanceof Response) {
            return userId
        }
        const { task } = await request.json()

        await Todo.insertOne({ task, userId })
        return Response.json({ message: "Todo created" }, {
            status: 201,
        })
    } catch (err) {
        console.log(err);
        return Response.json({ message: "Something went wrong on server side" }, {
            status: 500,
        })
    }
}