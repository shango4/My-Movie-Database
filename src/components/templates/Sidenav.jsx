import React from "react";
import { Link } from "react-router-dom";

function Sidenav() {
  return (
    <div className="w-[20%] min-h-screen border-r border-zinc-400 p-5 ">
      <h1 className=" text-2xl text-white font-bold ">
        <i className=" text-[#6556CD] ri-tv-2-fill "></i>
        <span className="text-2xl"> My DB</span>
      </h1>

      <nav className="flex flex-col text-zinc-400 text-xl">
        <h1 className=" text-white font-semibold text-xl my-5 ">
          New Feeds
        </h1>
        <Link to={'/trending'} className="hover:bg-[#6556CD] hover:text-white duration-200 rounded-lg p-5 ">
          <i className="ri-blaze-fill"></i> Trending
        </Link>
        <Link to={'/popular'} className="hover:bg-[#6556CD] hover:text-white duration-200 rounded-lg p-5 ">
          <i className="ri-sparkling-2-fill"></i> Popular
        </Link>
        <Link to={'/movies'} className="hover:bg-[#6556CD] hover:text-white duration-200 rounded-lg p-5 ">
          <i className="ri-film-ai-line"></i> Movies
        </Link>
        <Link to={'/tv'} className="hover:bg-[#6556CD] hover:text-white duration-200 rounded-lg p-5 ">
          <i className="ri-tv-line"></i> TV Shows
        </Link>
        <Link to={'/people'} className="hover:bg-[#6556CD] hover:text-white duration-200 rounded-lg p-5 ">
          <i className="ri-team-fill"></i> People
        </Link>

        <hr className="my-5" />

        <h1 className=" text-white font-semibold text-xl my-5 ">
          Web Info
        </h1>
        <Link className="hover:bg-[#6556CD] hover:text-white duration-200 rounded-lg p-5 ">
          <i className="ri-information-2-fill"></i> About
        </Link>
        <Link className="hover:bg-[#6556CD] hover:text-white duration-200 rounded-lg p-5 ">
          <i className="ri-customer-service-2-line"></i> Contact
        </Link>
      </nav>
    </div>
  );
}

export default Sidenav;
