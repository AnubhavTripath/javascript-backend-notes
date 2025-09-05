import mongoose from "mongoose";

//used new keyword for new instance of mongoose
// we are creating schema of users
const userSchema = new mongoose.Schema(
    {
        username: {
            type: String,
            required: true,
            unique: true,
            lowercase: true
        },
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true
        },
        password: {
            type: String,
            required: [true , "password is required"]  // by using array in validation we can even pass the custom message which will be displayed when 
            // password is not filled
        }
    },
    {timestamps : true} // by doing timestamp true it will add automatically created at and updated at field
)  


export const User = mongoose.model("User" , userSchema)  //here we are creating and exporting the model
// to create the model we use mongoose.model and it first take what will be the name of model then the reference on which schema we want to 
// create the model

// Note:
// when we are passing the name "User" in the mongoose.model for creating the model by name of User then inside the mongoose table
// it converted like this "users" it convert in lowecase and plural

// if we already pass it in plural like users then in database it will remain same , mongoose are emough smart