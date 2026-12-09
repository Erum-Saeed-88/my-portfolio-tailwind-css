import React from "react";
import { MdOutlineEmail } from "react-icons/md";

import { FaGithub } from "react-icons/fa"


export default function Footer () {
  return (
    <div
      id="Footer"
      className="flex gap-6 justify-around bg-[#465697] text-white p-10 md:p-12 items-center"
    >
      <div >
        <h1 className="text-2xl md:text-6xl font-bold">Contact</h1>
      </div>

      <ul className="text-sm md:text-xl">
        <li className="flex gap-1 items-center">
          <MdOutlineEmail size={20} />
          <a href="mailto:erumsaeed16@gmail.com" target="-blank">Email</a>
        </li>

        <li className="flex gap-1 items-center">
          <MdOutlineEmail size={20} />
          <a href="https://www.linkedin.com/in/erum-naz-72a340317/" target="-blank">Linkedin</a>
        </li>
        
        
        <li className="flex gap-1 items-center">
          <FaGithub />
          <a href="https://github.com/Erum-Saeed-88" target="_blank">Github</a>
        </li>
      </ul>
    </div>
  );
};