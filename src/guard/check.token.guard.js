const { globalError, ClientError } = require("shokhijakhon-error-handler");
const jwtService = require("../lib/jwt.service");
const readDb = require("../utils/readFile");

module.exports = async(req,res,next)=>{
    try {
        let accessToken = req.headers.accesstoken;
        if(!accessToken) throw new ClientError("Unauthorized",401);
        let users = await readDb("users");
        let parseToken = jwtService.parseToken(accessToken);
        let chekUser = users.some(user=>user.id == parseToken.user_id);
        if(!chekUser) throw new ClientError("Unauthorized",401);
        req.authorId = parseToken.user_id;
        return next();
    } catch (error) {
        return globalError(error,res);
    }
}   