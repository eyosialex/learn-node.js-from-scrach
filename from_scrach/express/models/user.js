const mongoose= require("mongoose");
const userschema= mongoose.Schema;
const UserSchema = new userschema ({
    name:{
    type:String     
    },
    age:{
    type: String
    }
})
const  User= mongoose.model("User",UserSchema)
module.exports = User;