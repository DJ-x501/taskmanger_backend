const jwt = require('jsonwebtoken');
require('dotenv').config();


function authMiddleware(req,res,next){
    const header = req.headers.authorization || req.headers.Authorization;
    if(!header || !header.startsWith("Bearer ")){
        return res.status(401).json({status:false,message:"Unauthorized access"})
    }
    const token = header.split(" ")[1];
    const key = process.env.JWT_SECRET_KEY;
    try{
        const decoded = jwt.verify(token,key);
        req.user = decoded;
        next();
    }catch(err){
        return  res.status(401).json({status:false,message:"Invalid or expired token", error: err.message})
    }
};



module.exports = authMiddleware;