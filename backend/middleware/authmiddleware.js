const jwt = require("jsonwebtoken")
const {JWT_SECRET} = require("../config")



function authMiddleware(req,res,next){
    const token = req.headers.token
    console.log(token)

    if(!token || !token.startsWith("Bearer")){
        return(res.status(403).json({message: "hello"}))
    }

    const decod = token.split(" ")[1]
    console.log(decod)

    try{
        const decoded = jwt.verify(decod, JWT_SECRET)
        console.log(decoded)

        req.userId = decoded.userId
        next()
    }catch(error){
        return(res.status(403).json({message: "no"}))

    }


}

module.exports = authMiddleware