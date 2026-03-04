import mongoose, { Schema } from "mongoose"

const userSchema = new Schema({
    name: {
        type: String,
        minlength: 3,
        maxlength: 50,
        required: true
    },
    email: {
        type: String,
        match: [
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            "Please enter a valid email address"
        ],
        required: true,
        unique: true
    },
    password: {
        type: String,
        minlength: 5,
        required: true
    },
    sessionLimit: {
        type: Number,
        default: 2
    }
})

const User = mongoose.models.User || mongoose.model("User", userSchema)

export default User