const mongoose = require("mongoose")

mongoose.connect("mongodb+srv://emphor11:1davps1%40@brainstorm.x9bdf98.mongodb.net/data2")
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.error("❌ MongoDB connection error:", err))

const userSchema = new mongoose.Schema({
    firstName: {type: String},
    lastName: {type: String},
    email: {type: String, required: true, unique: true},
    password: {type: String, required: true}
})

const User = new mongoose.model("User", userSchema)




const bankSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: User,
        require: true
    },
    balance: Number
})

const bankModel = new mongoose.model("bankModel", bankSchema)

module.exports = {User,bankModel}

