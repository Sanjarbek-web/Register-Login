const { ClientError, globalError } = require("shokhijakhon-error-handler");
const readDb = require("../utils/readFile");
const writeDb = require("../utils/writeFile");
const e = require("express");
const jwtService = require("../lib/jwt.service");
const bcrypt = require("bcrypt");
module.exports = {
    async REGISTER(req,res){
        try {
            let users = await readDb("users");
            let newUser = req.body;
            let checkUser = users.some(user=>user.email==newUser.email);
            if(checkUser) throw new ClientError("User already exist",400);
            newUser.password = await bcrypt.hash(newUser.password,10)
            newUser = {
                id:users.length ? users.at(-1).id + 1:1,
                ...newUser,
                createdAt: new Date().toLocaleString(),
                updatedAt: null
            }
            users.push(newUser);
            await writeDb("users",users);
            let accessToken = jwtService.creatToken({user_id:newUser.id});
            return res.status(201).json({message:"User successfully registered",status:201,accessToken});
        } catch (error) {
            return globalError(error,res);
        }
    },
    async LOGIN(req,res){
        try{
            let users = await readDb("users");
            let user = req.body;
            let findUser = users.find(u=>u.email==user.email);
            if(!findUser) throw new ClientError("User not found",404);
            let checkUserPassword = await bcrypt.compare(user.password,findUser.password);
            if(!checkUserPassword) throw new ClientError("User not found",404);
            let accessToken = jwtService.creatToken({user_id:findUser.id});
            return res.status(201).json({message:"User successfully logged",status:201,accessToken});
        }catch(error){
            return globalError(error,res);
        }
    }
}