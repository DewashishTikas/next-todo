import mongoose, { Schema } from 'mongoose'

const todoSchema = new Schema({
    task: {
        type: String,
        required: true,
        minlength: 2
    },
    completed: {
        type: Boolean,
        default: false
    },
    userId: {
        type: Schema.Types.ObjectId,
        required: true
    },
})
const Todo = mongoose.models.Todo || mongoose.model("Todo", todoSchema)
export default Todo