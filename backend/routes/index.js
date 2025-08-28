const express = require("express")
const userRoute = require("./user")
const accountRoutes = require("./account")

const router = express.Router()

router.use("/user", userRoute)
router.use("/accounts", accountRoutes)

module.exports = router
