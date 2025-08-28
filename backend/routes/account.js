const express = require("express")
const  authMiddleware  = require("../middleware/authmiddleware")
const  {bankModel}  = require("../db")

const router = express.Router()

router.get("/balance",authMiddleware, async (req,res)=>{
    const balance = await bankModel.findOne({
        userId: req.userId
    })
    res.json({
        message: balance.balance 
    })

})

router.post("/transfer", authMiddleware, async(req,res)=>{
    const {amount, to} = req.body

    const account = bankModel.findOne({
        userId: req.userId
    })
    if(account.balance < amount){
        res.json({
            message: "Insufficient Balance"
        })
    }

    const toAccount = bankModel.findOne({
        userId: to 
    })

    if(!toAccount){
        res.json({
            message: "Invalid Account"
        })
    }

    await bankModelt.updateOne({
        userId: req.userId
    }, {
        $inc: {
            balance: -amount
        }
    })

    await bankModel.updateOne({
        userId: to
    }, {
        $inc: {
            balance: amount
        }
    })

    res.json({
        message: "Transfer successful"
    })
});

module.exports = router