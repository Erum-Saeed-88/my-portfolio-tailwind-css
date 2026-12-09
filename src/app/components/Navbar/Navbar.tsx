"use client";

import { RiCloseLine, RiMenu2Line } from "@remixicon/react";
import React, { useState } from "react";

export default function Navbar () {
    const [menu,openMenu] = useState(false);
    const [showMenu, setShowMenu] = useState(true);
    return (
        <div className="flex flex-wrap justify-between fixed top-0 left-0 w-full z-50 bg-[#465697] md:items-center text-white px-10 py-3 md:px-20">
            <span className="text-3xl font-bold tracking-wide"><b>Portfolio</b></span>
            <ul className={`${menu ? "block":"hidden"} mx-24 py-2 mt-4 font-semibold md:mt-5 bg-black px-2 rounded-xl bg-opacity-30 md:border-none text-center md:bg-transparent md:static md:mx-0 md:flex gap-6`}>
               <a href="#About">
                <li className="text-lg transition-all duration-300 p-1 md:p-0">About</li>
                </a>
               <a href="#Skills">
                <li className="text-lg transition-all duration-300 p-1 md:p-0">Skills</li>
                </a>
               <a href="#Projects">
                <li className="text-lg transition-all duration-300 p-1 md:p-0">Projects</li>
                </a>
               <a href="#Contact">
                <li className="text-lg transition-all duration-300 p-1 md:p-0">Contact</li>
                </a>
            </ul>
            {showMenu ? (
                <RiMenu2Line size={30} className="md:hidden absolute right-10 top-6 transition-all duration-300" onClick={()=>{openMenu(!menu); setShowMenu(!showMenu);}} />
                ): (<RiCloseLine size={30} className="md:hidden absolute right-10 top-6 transition-all duration-300" /> 

                )}
        </div>
    )
}