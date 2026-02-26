import React, { useEffect, useState } from "react";
import { Link, Links } from "react-router-dom";
import axios from "../../utils/Axios"; // `../../` 2 level bahar jane k liye
import noimg from "../../../public/noimg.jpg"; //dhyan rakhna

function Topnav() {
  const [val, setVal] = useState("");
  console.log(val);

  const [search, setSearch] = useState([]); //ye useState sirf getSearch k liye, [] is must
  const getSearch = async () => {
    //api request get/fetch/post... karneka syntax, raatlo pura
    try {
      //data sirf obj return na kare isliye {} ye karke destructuring kia
      //***data*** name is must, no other name
      const { data } = await axios.get(`search/multi?query=${val}`); //URL me ${val} likha hai — matlab ye search value ke according API call karega.
      console.log(data);

      setSearch(data.results); //.results api call ke object meh likha aata heh
    } catch (error) {
      console.log("Error", error);
    }
  };

  useEffect(() => {
    //Iska kaam hai kisi variable ke change hone par koi function chalana.
    getSearch();
  }, [val]); //Jab bhi val (search value) change hogi → getSearch() function chalega.

  return (
    // justify-start dena hih parega, nahi toh center likhne se input box hilta heh
    <div className="w-full h-[10vh] relative flex items-center justify-start ml-55 ">
      <i className="ri-search-ai-2-line text-white text-3xl "></i>
      <input
        value={val} //must likhna during using input //input ka data useState meh store karta heh
        onChange={(e) => setVal(e.target.value)} //`(e.target.value)`Ye input box ki current value nikalta hai.
        className=" w-[50%] text-zinc-200 mx-10 p-5 text-xl "
        type="text"
        placeholder="Search"
      />
      {/* agar input meh kuch likha hoh tabhi ye icon show karega 👇, click pe remove bhi kardega input */}
      {val.length > 0 && (
        <i
          onClick={() => setVal("")}
          className="ri-close-large-fill text-white text-3xl "
        ></i>
      )}

      <div className="absolute w-[50%] max-h-[50vh] bg-zinc-100 top-full overflow-auto ml-18 ">
        {search.map(
          //map ka syntax raatlo, items dikhane k liye hamesha map karna parta heh remember
          (
            e,
            i //()=>() arrow func meh () dene se return likhna nahi parta () is must
          ) => (
            //key always index(i) taaki key related error console meh na aye
            <Link
            to={`/${e.media_type}/details/${e.id}`}
              key={i}
              className="hover:bg-zinc-300 font-semibold  w-full p-10 flex justify-start items-center"
            >
              <img
                className="w-[10vw] h-[10vh] object-cover mr-6"
                src={
                  e.backdrop_path || e.profile_path //dhyaan rakhna, syntax
                    ? `https://image.tmdb.org/t/p/original/${
                        e.backdrop_path || e.profile_path
                      }`
                    : noimg
                }
                alt=""
              />
              <span>
                {e.original_title || e.original_name || e.title || e.name}
              </span>
            </Link>
          )
        )}
      </div>
    </div>
  );
}

export default Topnav;
