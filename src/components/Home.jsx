import React, { useEffect, useState } from "react";
import Sidenav from "./templates/Sidenav";
import Topnav from "./templates/Topnav";
import axios from "../utils/Axios";
import Header from "./templates/Header";
import Hcard from "./templates/Hcards";
import Ddown from "./templates/Ddown";
import Load from "./Load";

function Home() {
  document.title = "Homepage"; //document ka title dikhayega browser meh
  const [wall, setWall] = useState(null);
  const [trend, setTrend] = useState(null);
  const [cat, setCat] = useState("all"); //'all' small letter meh must

  const getWall = async () => {
    try {
      //{data} destructuring, api(`trending/all/day`) se jo data aya wo destruc hua
      //***data*** name is must, no other name
      const { data } = await axios.get(`trending/all/day`); //axios.get call karta hai API endpoint trending/all/day
      let randomdata =
        //.results api call ke object meh likha aata heh
        data.results[(Math.random() * data.results.length).toFixed()];
      //Math.random() → 0 se 1 ke beech random number deta hai
      //Usse multiply kar rahe hain data.results.length se → taaki random index mile
      //.toFixed() se decimal hata kar string ban jaata hai (lekin better hota Math.floor() use karna 😄)
      //data.results[...] → random index se ek random movie/show object nikal liya
      setWall(randomdata); //👉 State me wo random movie/show store kar di.
    } catch (error) {
      console.log("Error", error);
    }
  };
  // console.log(wall);

  const getTrend = async () => {
    try {
      //jo cat(category) ki value hogi wohi sirf api call karegi
      //`trending/${cat}/day` meh cat ki value agar array meh media_type ki value jo hogi usse match kara toh api call hogi, [tmdb ke api reference meh 4 options heh-movie,tv,people,all]
      let { data } = await axios.get(`trending/${cat}/day`); //***data*** name is must, no other name // /day || /week is allowed in tmbd api reference
      setTrend(data.results);
    } catch (error) {
      console.log("Error", error);
    }
  };
  console.log(trend);

  useEffect(() => {
    //&& (AND operator) tabhi right side ka code chalata hai jab left side true ho.
    !wall && getWall(); // `wall` ka value initially everytime code run / browser refresh hone par null(false) hota heh, toh true karne k liye NOT lagaya plus sirf ek bar hih ye effect chale isliye baad meh jab `wall` null nahi hota tab use false kardeta heh(not imp part)
    getTrend();
  }, [cat]); //[] dependency array ki waje se sirf ek baar hih chalega ye effect, `!wall &&...` na likhe toh bhi chalega
  //cat(category) filter change jab jab hoga tab getTrend bhi change hoga.

  return wall && trend ? (
    <>
      <Sidenav />

      <div className="w-[80%] h-full overflow-y-auto overflow-x-hidden ">
        <Topnav />
        {/* wall prop heh */}
        <Header data={wall} />

        <div className=" ml-5 mt-3 flex justify-between ">
          <h1 className="text-2xl font-semibold text-zinc-400">Trending</h1>
          {/* Ddown ka ye syntax ratlo, ye saare props heh, //small letter must */}
          {/* dropdown ke props ka naam exactly array ke media_type se same hona parega */}
          <Ddown
            name1="Filter"
            drop={["tv", "movie", "all"]}
            func={(e) => {
              setCat(e.target.value);
            }}
          />
          {/* func prop name heh, e.target.value target karega Ddown.jsx ke drop.map meh jo `value` hogi  */}
        </div>

        {/* trend prop heh */}
        <Hcard dataT={trend} Cdata={cat} />
      </div>
    </>
  ) : (
    <Load />
  );
}

export default Home;
