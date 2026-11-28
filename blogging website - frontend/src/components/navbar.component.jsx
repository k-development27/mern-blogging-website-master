import React, { useState } from "react";
import logo from "../imgs/logo.png"
import {Link} from "react-router-dom"
const Navbar = () => {
     const [searchBoxVisible, setSearchBoxVisible] = useState(false);
    return (

       
       <nav className="navbar">
        {/* il faut importer l'image avant de pouvoir l'utiliser */}
        <Link to="/" className="flex-none w-10">
        <img src={logo} alt="" className="w-full"/>
        </Link>

        <div className={searchBoxVisible ? "absolute bg-white w-full left-0 top-full mt-0.5 border-b border-grey py-4 px-[5vw] md:border-0 md:block md:relative md:inset-1 md:p-0 md:w-auto" : "hidden"}>

            <input 
            type="text" name="" id="" className="w-full md:w-auto bg-grey p-4 pl-6 pr-[12%] md:pr-6 rounded-full placeholder:text-dark-grey py-4 px-[5vw] md:pl-12" placeholder="Search"/>
       
        <i className="fi fi-rr-search absolute right-[10%] md:pointer-events-none md:left-5 top-1/2 -translate-y-1/2 text-xl text-dark-grey"></i>
 </div>

 <div className="flex items-center gap-3 md:gap-6 ml-auto">

    <button className="bg-dark-grey text-white py-3 px-6 rounded-full hover:bg-black transition-all" onClick={() => setSearchBoxVisible(currentVal => !currentVal)}>Search</button>
 </div>
       </nav>
    )
}

export default Navbar;