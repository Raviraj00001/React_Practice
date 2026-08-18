import React from "react";
// import DashBoard from "./DashBoard";
import { useNavigate } from "react-router-dom";
const Home=()=>{
    const navigate=useNavigate();
    const helperfx=()=>{
        navigate('/about');
    }
    return(
        <div>
        <h1>Home</h1>
        <button onClick={helperfx}>Click Me</button>
        <button>btm</button>
        </div>
    )
}
export default Home;