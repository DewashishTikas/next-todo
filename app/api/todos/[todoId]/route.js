import Todo from "@/app/models/todoModel"
import connectDB from "../../lib/connectDB"
import protectEndpts from "../../lib/protectendpts"

export async function GET(_, { params }) {
    await connectDB()
    const userId = await protectEndpts()
    if (userId instanceof Response) {
        return userId
    }
    const { todoId } = await params
    const todo = await Todo.findOne({_id: todoId,userId}).lean()
    if (!todo) {
        return Response.json({ error: "Todo not found" }, {
            status: 404,
        })
    }
    return Response.json(todo)
}
export async function PUT(request, { params }) {
    await connectDB()
    const userId = await protectEndpts()
    if (userId instanceof Response) {
        return userId
    }
    const { todoId } = await params
    const { task, completed } = await request.json()
    console.log({ task, completed });
    if (!task && completed === undefined) {
        return Response.json({ error: "You have neither given task nor status of task" }, {
            status: 404
        })
    }

    const todo = await Todo.findOneAndUpdate({_id: todoId,userId}, { ...(task ? { task } : { completed }) }
        , {
            runValidators: true
        }
    )
    if (!todo) {
        return Response.json({ error: "Todo not found" }, {
            status: 404,
        })
    }
    return Response.json({ message: "Todo changed" }, {
        status: 201,
    })
}
export async function DELETE(_, { params }) {
    await connectDB()
    const userId = await protectEndpts()
    if (userId instanceof Response) {
        return userId
    }
    const { todoId } = await params
    const todo = await Todo.findOneAndDelete({_id: todoId,userId})
    console.log(todo)
    if (todo === -1) {
        return Response.json({ error: "Todo not found" }, {
            status: 404,
        })
    }
    return new Response(null, {
        status: 204,
    })
}