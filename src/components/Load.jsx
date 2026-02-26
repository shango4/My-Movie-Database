import React from "react";
import Loader from '/Loader.gif' //import karneka alag tareeka

function Load(){
    return(
        <div className="w-screen h-screen flex justify-center items-center bg-zinc-900 ">
            <img className=" rounded-full w-[5vw] h-[5vw] " src={Loader} alt="" />
        </div>
    )
}

export default Load