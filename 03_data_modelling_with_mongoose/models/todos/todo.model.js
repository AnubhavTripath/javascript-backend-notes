import mongoose from "mongoose";

const todoSchema = new mongoose.Schema({
    content: {
        type: String,
        required: true
    },
    complete: {
        type: Boolean,
        default: false
    },
    createdBy:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    subTodos: [  // by creating an array it will tell the mongoDb that suTodos is an array type , inside which we have objects of subTodo
        {  //given refernce of our subTodo schema
        type: mongoose.Schema.Types.ObjectId,
        ref: "SubTodo"
    }
    ]
} , {timestamps : true})

export const Todo = mongoose.model("Todo" , todoSchema)