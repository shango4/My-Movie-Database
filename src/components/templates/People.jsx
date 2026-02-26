import React, { useEffect, useState } from "react";
import axios from "../../utils/Axios";
import { useNavigate } from "react-router-dom";
import InfiniteScroll from "react-infinite-scroll-component";
import Topnav from "./Topnav";
import Ddown from "./Ddown";
import Load from "../Load";
import Cards from "./Cards";

function People() {
  document.title = "People";
  const navigate = useNavigate(); //ye hook page change karne ka control deta heh
  
  const [people, setPeople] = useState([]);

  const [page, setPage] = useState(1); //API ki page number track karega //initial value 1 set kia mene
  const [hasMore, setHasMore] = useState(true); //hasMore ek state hai jo batata hai API meh aur data baki heh ya nahi //initially true dia mene

  const getPeople = async () => {
    try {
      //data hih name likhna heh must
      let { data } = await axios.get(`person/popular?page=${page}`); //? ke baad likhna is page  ka syntax
      //TMDB ya koi bhi API me pagination ke liye `page` naam ka query parameter use hota hai.

      if (data.results.length > 0) {
        //agar API se data aya toh length badegi
        setPeople((preState) => [...preState, ...data.results]);
        //Pehle se jo `pop` array me data hai → preState
        //API se jo naya data aata rehta hai → data.results
        //Dono ko merge karta hai
        setPage((prevPage) => prevPage + 1); //Taaki API call me next page ka data aata rahe aur prevPafw ke saath merge bhi hoh jaye
      } else {
        setHasMore(false); //agar API ne aur data nahi diya toh scroll karne par next page me bhi data nahi hoga
      }
    } catch (error) {
      console.log("Error", error);
    }
  };
  console.log(people);

  useEffect(() => {
    if (page !== 1 || people.length === 0) {
      //pop ki value initially [] aur page ki value initially 1 hogi, then both will change
      getPeople();
    }
    // eslint-disable-next-line
  }, [page]); // jab jab page ki value change hoti rahegi tab tab getPop chalta rahega aur preState and prevPage ka data current data ke saath add hota jayega

  

  return people ? (
    <div className=" p-7 w-screen h-screen overflow-x-hidden overflow-y-auto ">
      <div className="w-full flex ">
        <h1 className="text-2xl font-semibold text-zinc-400">
          {/* (-1) se pichle page meh jump karta heh */}
          <i
            onClick={() => {
              navigate(-1);
            }}
            className=" hover:text-[#6556CD] ri-arrow-left-fill mr-5"
          ></i>
          People
        </h1>
        <Topnav />
        

        
      </div>

      <InfiniteScroll //Ye ek component library package hota heh.
        dataLength={people.length} //dataLength = jitna data api se ayega aur pop meh save hoga
        next={getPeople} //jab user scroll-end ke kareeb pahunchta hai tab getPop() next page ka data fetch karta hai.
        hasMore={hasMore} //Agar hasMore = false hai → next={} call karna band ho jata hai.
        loader={<h1>Loading</h1>}
      >
        <Cards data={people} Cdata='people'  />
      </InfiniteScroll>
    </div>
  ) : (
    <Load />
  );
}

export default People;
