import axios from "axios";
import { createContext, useContext, useState } from "react";
import {useNavigate} from "react-router-dom";
import httpStatus from "http-status";
import server from "../environment";

export const  AuthContent  = createContext({});
  
const client = axios.create({
    baseURL : `${server}/api/v1/users`
})

export const AuthProvider = ({children}) => {

    const authContent = useContext(AuthContent);

    const [userData,setUserdata] = useState(authContent);
   
       const router = useNavigate();


    const handleRegister = async( name, username , password)=>{
        try{
            let req = await client.post("/register",{
                name : name,
                username : username,
                password : password
            })
            if(req.status === httpStatus.CREATED){
            return req.data.message;
        }
        } 
        catch (err){
     throw err;
        }
    }
    

       const handleLogin = async (username, password) =>{
        try{
            let req = await client.post("/login",{
                username: username,
                password : password
            });
            if( req.status === httpStatus.OK){
                localStorage.setItem("token", req.data.token);
                router("/home");
            }
        }
        catch(err){
            throw err;
        }
    }
const getHistory = async ()=>{
    try{
        let request = await client.get("/get_all_activity" ,{
            params: {
                token:localStorage.getItem("token")
            }
        });
        return request.data
    }
    catch(e){
        throw e;
    }
}
const addUserHistory = async (meetingCode)=>{
try{
    let request = await client.post("/add_to_activity", {
        token: localStorage.getItem("token"),
        meeting_code: meetingCode
    });
    return request;
}
catch(e){
throw e;
}
}

    const data = {userData, setUserdata, handleRegister, handleLogin ,getHistory, addUserHistory};

return (
    <AuthContent.Provider value = {data}>{children}</AuthContent.Provider>
)
 
}