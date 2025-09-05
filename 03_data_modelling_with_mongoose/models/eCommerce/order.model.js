import mongoose from "mongoose";

const orderItemSchema = new mongoose.Schema({
    productId : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "Product"
    },
    quantity : {
        type: Number,
        required: true
    }
})


const orderSchema = new mongoose.Schema({
    orderPrice : {
        type: Number,
        required: true
    },
    customer : {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    orderItems : {
        type : [orderItemSchema]  // some time we need to define a separate model in a same file
        //  by passing orderItemSchema in [] telling that the values of orderItemSchema can be multiple so it will come in an array with objects
    },
    address : {
        type: String,
        required : true
    },
    status : {
        type : string,
        enum : ["pending" , "cancelled" , "delivered"], // "enum" gives us an choices of array that the value should in between of these
        default : "pending"  //if someone try to send different value then that will not go in database
    }
} , {timestamps : true})

export const Order = mongoose.model("Order" , orderSchema)

