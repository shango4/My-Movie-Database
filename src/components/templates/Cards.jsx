import React from "react";
import { Link } from "react-router-dom";
import noimg from "../../utils/noimg.jpg";

//prop from Trend.jsx
function Cards({ data, Cdata }) {
  return (
    <div className=" p-10 flex items-center justify-center flex-wrap w-full h-full overflow-y-auto gap-5">
      {data.map(
        (
          e,
          i //always ()
        ) => (
          // e.media_type = movie || tv || people/details/e.id = :id = xyz -> new page(Movied.jsx)
          <Link to={`/${e.media_type || Cdata}/details/${e.id}`} className="" key={i}>
            <img
            // shadow property
              className=" shadow-[8px_17px_38px_2px_rgba(0,0,0,.5)] h-[40vh] w-[20vw] object-cover"
              src={
                e.backdrop_path || e.profile_path //dhyaan rakhna, syntax
                  ? `https://image.tmdb.org/t/p/original/${
                      e.backdrop_path || e.poster_path || e.profile_path
                    }`
                  : noimg
              }
              alt=""
            />
            <h1 className="text-xl font-semibold text-zinc-400 my-3">{e.original_title || e.original_name || e.title || e.name}</h1>
          </Link>
        )
      )}
    </div>
  );
}

export default Cards;
