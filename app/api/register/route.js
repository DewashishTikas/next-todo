import User from "@/app/models/userModel"
import connectDB from "../lib/connectDB"
import bcrypt from "bcrypt"

export async function POST(request) {
    await connectDB()
    const { name, email, password } = await request.json()
    const hashedPassword = await bcrypt.hash(password, 12)
    
    try {
        await User.create({
            name,
            email,
            password: hashedPassword
        })
        return Response.json({
            message: "User registered successfully"
        }, {
            status: 201
        })
    } catch (err) {
        if (err.code === 11000 && err.keyPattern.email) {
            return Response.json({
                message: "User already exists"
            }, {
                status: 409
            })
        }
        return Response.json({
            message: "Something went wrong"
        }, {
            status: 500
        })
    }

}