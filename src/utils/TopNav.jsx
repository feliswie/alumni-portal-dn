import { NavLink } from 'react-router-dom'
import { useState } from "react";
import '../styles/TopNav.css'

export default function TopNav(){
    const [isActive, setIsActive] = useState(false);

    return(
       <div className="top-nav">
            <NavLink className={isActive ? 'active' : 'inactive'} to="/about-me">About Me</NavLink>
            <NavLink className={isActive ? 'active' : 'inactive'} to="/portfolio">Portfolio</NavLink>
       </div> 
    );
}