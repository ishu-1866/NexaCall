import React from 'react'
import {Link,useNavigate} from 'react-router-dom';
import "../App.css"
 
export default function LandingPage(){

    const router = useNavigate();
    return(
        <div className='LandingPage'>
            <nav>
                <div className='navHeader'>
                    <h2>Nexa Meet</h2>
                </div>
                <div className='navList'>
                    <p onClick={()=>{
                        // window.location.href ="/:url"
                        router("/:url");
                    }}>Join as Guest</p>
                    <p  onClick={()=>{
                        router("/auth");
                    }}>Register</p>
                    <div onClick={()=>{
                        router("/auth");
                    }} role='button'><p>Login</p></div>
                </div>
            </nav>

            <div className="landingCont">
                <div>
                    <h1 className='heading'><span style={{color:"#b57506",fontSize:"50px"}}>Connect </span>
                    <span style={{color:"rgb(234, 245, 244)"}}> in one click</span> </h1>
                    <p  style={{color:"rgb(234, 245, 244)",fontSize:"30px"}}>Cover a distance by Nexa Meet</p>
                    <div className='btn' role="button"><Link to={"/home"} style={{color:"#bdecef"}}>Get Started</Link></div>
                </div>
                <img src='images/video.png' />
                 <img src='images/msg.png'/>
            </div>
        </div>
    )
}
