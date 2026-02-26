import React from "react";
import { Link } from "react-router-dom";

function Header({ data }) {
  //destructuring prop , data prop from Home.jsx
  // console.log(data);

  return (
    <div
      // inline css syntax
      style={{
        //linear gradient(top,mid,bottom)
        background: `linear-gradient(rgba(0,0,0,.4),rgba(0,0,0,.7),rgba(0,0,0,.9)),url(https://image.tmdb.org/t/p/original/${
          data.backdrop_path || data.profile_path
        })`,
        backgroundPosition: "top",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
      }}
      className="w-full h-[50vh] flex flex-col justify-end items-start p-5" //items-start must
    >
      <h1 className="text-4xl font-bold text-white">
        {data.original_title.toUpperCase() ||
          data.original_name.toUpperCase() ||
          data.title.toUpperCase() ||
          data.name.toUpperCase()}
      </h1>
      {/* .slice(x,y) range of jitna content dalna heh */}
      <p className="w-[70%] mt-3 text-white ">
        {data.overview.slice(0, 200)}...
        <Link to={`/${data.media_type}/details/${data.id}`} className="text-blue-500"> more</Link>
      </p>
      
    </div>
  );
}

export default Header;
