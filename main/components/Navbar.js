import React from 'react'
import Link from 'next/link'

import { CodeXml } from "lucide-react";

const Navbar = () => {
  return (
    <>
     <nav className=" backdrop-blur-xl w-full ">
        <div className=" w-full flex items-center justify-between gap-3 p-2 backdrop-blur-lg" >
          {/* logo  */}
          <div className="flex items-center justify-center gap-1">
            <CodeXml
              strokeWidth={"3px"}
              className="w-8 h-8 font-bold text-blue-700"
            />
            <h2 className="text-2xl font-bold">DevRipon</h2>
          </div>
          {/* menus  */}
          <div className="flex items-center justify-between gap-10 ">
            <Link href={"/"} className="text-lg font-medium">
              Home
            </Link>
            <Link href={"/about"} className="text-lg font-medium">
              About
            </Link>
            <Link href={"/projects"} className="text-lg font-medium">
              Projects
            </Link>
            <Link href={"/contact-me"} className="text-lg font-medium">
              Contact Me
            </Link>
          </div>

          <button className="bg-blue-800 text-white text-sm font-bold px-5 py-2 rounded-xl">Message Me</button>
        </div>
      </nav>
    </>
  )
}

export default Navbar