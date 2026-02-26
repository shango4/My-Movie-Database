import React from "react";
import Ddown from "./Ddown";
import { Link } from "react-router-dom";

//prop from Home.jsx
function Hcard({ dataT, Cdata }) {
  //jo prop ka naam heh wohi dalna heh, {} destructuring
  return (
    <>
      <div className="w-full h-[50vh] p-5 pt-3 overflow-x-auto overflow-y-hidden ">
        <div className="w-[300vw] h-[50vh]  flex overflow-x-auto   ">
          {dataT.map((e, i) => (
            //to avoid key error
            
            <Link
              to={`/${e.media_type || Cdata}/details/${e.id}`}
              key={i}
              className="w-full h-full  mr-3 "
            >
              <img
                className="w-full h-[30vh] object-cover object-top"
                src={`https://image.tmdb.org/t/p/original/${
                  e.backdrop_path || e.profile_path
                }`}
                alt=""
              />
              <h1 className="text-xl font-semibold text-white mt-2">
                {e.original_title || e.original_name || e.title || e.name}
              </h1>
              <h4 className="text-white text-xs mt-2 ">
                <i className="ri-megaphone-fill mr-2 text-amber-300"></i>
                {e.first_air_date ? (
                  `${e.first_air_date}`
                ) : (
                  <p>Not available</p>
                )}
              </h4>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}

export default Hcard;
