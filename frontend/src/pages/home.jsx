import React, { useState, useContext } from 'react'
import withAuth from '../utils/withAuth'
import {useNavigate} from 'react-router-dom'
import "../App.css" ;
import { Button, IconButton,TextField} from '@mui/material';
import RestoreIcon from '@mui/icons-material/Restore';
import { AuthContent } from '../contents/AuthContent';

 function HomeComponent(){

    let navigate = useNavigate();
    const [meetingCode,setmeetingCode] = useState("");
    const {addUserHistory} =  useContext(AuthContent);
    let handleJoin = async()=>{
        await addUserHistory(meetingCode);
        navigate(`/${meetingCode}`);
    }

    return (
        <>
        <div className='navBar' >
           <div style={{display : "flex" , alignItems:"center"}}>
            <h2 style={{margin:"20px",color:"rgb(100, 43, 83)"}}>Video Call</h2>
           </div>
           <div style={{display : "flex" , alignItems:"center"}}>
<IconButton onClick={()=>{
    navigate("/history");
}}>
<RestoreIcon /><h5 style={{color:"rgb(33, 65, 75)"}}> History</h5>
</IconButton>
<Button onClick={()=>{
    localStorage.removeItem("token")
    navigate("/auth")
}}>
    Logout
</Button>
           </div>
            </div>

 <div className='meetContainer'>
<div className="leftPanel">
<div>
    <h2 style={{marginBottom:"30px", color:"rgb(52, 52, 95)"}}>Providing Quality Video Call Just Like Quality Education</h2>
    <h4 style={{marginBottom:"20px", color:"rgb(109, 168, 159)"}}>Distance may separate us, but a single click can bring us <b>Together</b></h4>
    <div style = {{display: "flex", gap:"30px"}}>
       <TextField onChange={e => setmeetingCode(e.target.value)} id="outlined-basic" label="Meeting Code" variant="outlined" />
                            <Button style={{width:"70px",height:"40px"}} onClick={handleJoin} variant='contained'>Join</Button>

    </div>
</div>
            </div>
            <div className="rightPanel">
                <img src='images/log.svg'/>
            </div>
</div>
</>
    )
     
}

export default withAuth (HomeComponent)