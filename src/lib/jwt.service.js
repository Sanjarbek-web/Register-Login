const { sign, verify } = require("jsonwebtoken");

module.exports={
    creatToken: (payload)=>sign(payload,process.env.SECRET_KEY,{expiresIn:"1d"}),
    parseToken: (token)=> verify(token,process.env.SECRET_KEY)

}