import httpStatus from "http-status";
import { User } from "../models/users.models.js";
import bcrypt ,{hash} from "bcrypt";
import crypto from "crypto";
import {Meeting} from "../models/meeting.models.js";

const login = async(req,res)=>{
    const {username , password} = req.body;
    if(!username || !password){
        return res.status(400).json({message: "Please Provide"});
    }
    try{
        const user = await User.findOne({ username });
        if(!user){
            return res.status(httpStatus.NOT_FOUND).json({message: "User  not  found"});
        }

        if( await bcrypt.compare(password , user.password)){
            let token = crypto.randomBytes(20).toString("hex");

            user.token = token;
            await user.save();
            return res.status(httpStatus.OK).json({ token:token })
        }
        else{
            return res.status(httpStatus.UNAUTHORIZED).json({message:"Invalid username or password"});
        }
    }
    catch(e){
        return res.status(500).json({message:`Something went wrong ${e}`});
    }
}

const register = async(req,res)=>{
    const { name,username,password } = req.body;

    try{
        const existingUser = await User.findOne({username});
if(existingUser){
    return res.status(httpStatus.FOUND).json({message:"User already exists "})
} //early return statement

const hashPass = await bcrypt.hash(password,10);
const newUser = new User({
    name : name,
    username: username,
    password: hashPass
});

await newUser.save();
res.status(httpStatus.CREATED).json({ message:"User Registered"})
    }
    catch (e){
  res.json({message:`Something went wrong ${e}` })
    }
}

const history = async (req,res)=>{
    const {token} = req.query;
    try{
        const user= await User.findOne({token: token});
        const meetings = await Meeting.find({user_id: user.username});
        res.json(meetings);
    }
    catch(e){
        res.json({message: `something went wrong ${e}`})
    }
}

const addHistory = async (req,res)=>{
    const {token,meeting_code} = req.body;
    try{
        const user = await User.findOne({token: token});

        const newMeeting = new Meeting ({
            user_id: user.username,
            meeting_code: meeting_code
        })
        await newMeeting.save();
        res.status(httpStatus.CREATED).json({message :"Added a new message"});
    }
    catch(e){
res.json({message:`Something went wrong ${e}`});
    }
}
export {login , register,history, addHistory};