import React from "react";
import {Link} from "react-router-dom";
const Nav=()=>{
    return(
        <div>
             <ul>
                <li>
                    <Link to='/'>home</Link>
                </li>
                 <li>
                    <Link to='/about'>About</Link>
                </li>
                 <li>
                    <Link to='/contact'>Contact</Link>
                </li>
                 <li>
                    <Link to='/dashboard'>DashBoard</Link>
                </li>
                 <li>
                    <Link to='/student/122'>Student</Link>
                </li>
             </ul>
        </div>
    )
}
export default Nav;