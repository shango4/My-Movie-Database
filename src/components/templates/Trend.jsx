import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Topnav from "./Topnav";
import Ddown from "./Ddown";
import axios from "../../utils/Axios";
import Cards from "./Cards";
import Load from "../Load";
import InfiniteScroll from "react-infinite-scroll-component";


function Trend() {
  document.title = 'Trending'
  const navigate = useNavigate(); //ye hook page change karne ka control deta heh

  const [trend, setTrend] = useState(null);
  const [cat, setCat] = useState("all");
  const [time, setTime] = useState("week");

  const getTrend = async () => {
    try {
      //data hih name likhna heh must
      let { data } = await axios.get(`trending/${cat}/${time}`);
      setTrend(data.results); //results console k array meh likha ata heh
    } catch (error) {
      console.log("Error", error);
    }
  };
  console.log(trend);

  useEffect(() => {
    getTrend();
  }, [cat, time]);

  return trend ? (
    <div className=" p-7 w-screen h-screen ">
      <div className="w-full flex ">
        <h1 className="text-2xl font-semibold text-zinc-400">
          {/* (-1) se pichle page meh jump karta heh */}
          <i
            onClick={() => {
              navigate(-1);
            }}
            className=" hover:text-[#6556CD] ri-arrow-left-fill mr-5"
          ></i>
          Trending
        </h1>
        <Topnav />
        <Ddown
          name1="Category"
          drop={["movie", "tv", "all"]}
          func={(e) => {
            setCat(e.target.value);
          }}
        />
        <div className="w-[2%]"></div>
        {/* func prop name heh, e.target.value target karega Ddown.jsx ke drop.map meh jo `value` hogi  */}
        <Ddown
          name1="Time-Frame"
          drop={["day", "week"]}
          func={(e) => {
            setTime(e.target.value);
          }}
        />
      </div>
      <Cards data={trend} Cdata={cat} />
    </div>
  ) : (
    <Load />
  );
}

export default Trend;
