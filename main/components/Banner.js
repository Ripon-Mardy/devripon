import React from "react";
import Link from "next/link";



const Banner = () => {

    const banner = '/background/background.jpg';
    
  return (
    <>
    <main className="h-screen" style={{backgroundImage:`url(${banner})`}}>
       <div className="flex items-center justify-center gap-2 flex-col pt-10">
         <h2 className="text-5xl uppercase">Hello 👋 I'm </h2>
        <h2 className="uppercase text-9xl font-bold">Ripon Mardy Axel</h2>
        <p className="text-gray-400 font-semibold text-4xl">a passonite web Developer </p>
       </div>
    </main>

    </>
  );
};

export default Banner;
