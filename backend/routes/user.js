const express = require("express")
const {z} = require("zod")
const { User , bankModel } = require("../db")
const  authMiddleware = require( "../middleware/authmiddleware")
const jwt = require("jsonwebtoken")
const router = express.Router()
const {JWT_SECRET} = require("../config")

const signupSchema = z.object({
    firstName: z.string(),
    lastName: z.string(),
    email: z.string().email(),
    password: z.string()
});


router.post("/signup",async (req,res) => {
    const parsed = signupSchema.safeParse(req.body)

    if (!parsed.success) {
      console.log(parsed.error)   // shows why validation failed
      return res.status(411).json({
        message: "Incorrect credentials / User already exists"
      })
    }
  
    // If validation passed, use parsed.data
    const { firstname, lastname, email, password } = parsed.data
  
    const newUser = await User.create({
      firstname,
      lastname,
      email,
      password
    })
    const newUserId = newUser._id

    await bankModel.create({
        userId: newUserId,
        balance: 1 + Math.random() * 10000
    })

    const token = jwt.sign(
        { userId: newUserId },
        JWT_SECRET   // must be a string like "supersecret123"
    );

    res.json({
        message: "User created succesfully",
        token: token
    })

})

const updatedBody = z.object({
    firstname: z.string().optional(),
    lastname: z.string().optional(),
    email: z.string().optional(),
    password: z.string().optional()
})

router.put("/", authMiddleware, async (req,res)=>{
    const {success} = updatedBody.safeParse(req.body)
    if(!success){
        res.status(411).json({
            message: "Error while updating information"
        })
    }
    await newUser.updateOne({_id: req.userId},req.body)

    res.json({
        message: "Updated succesfully"
    })
})

module.exports = router