import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { asynctvloading, removeTv } from "../../store/actions/tvActions";
import {
  Link,
  Outlet,
  useLocation,
  useNavigate,
  useParams,
} from "react-router-dom";
import Load from "../Load";
import noimg from "../../utils/noimg.jpg";
import Hcards from "./Hcards";

function Tvd() {
  
  const navigate = useNavigate();
  //{ } = destructuring // `info` name hih likhna heh because redux console meh tv->info->detail
  //`info` is from store.jsx `tv` reducer i.e., from tvSlice.jsx ka loadtv i.e., connected with tvSlice.jsx's initialState's `info` jidhar data load hoga uss tv ka jispe click hua heh //inshort `info` humne hih define kara heh tvSlice meh
  const { info } = useSelector((state) => state.tv); //useSelector() is a hook to access the redux store(store.jsx) //.tv means accessing tv reducer in store.jsx i.e., connected with tvSlice.jsx and it is connected with tvActions.jsx taaki tvd.jsx pe ussi tv ka data aaye jis particular tv pe click hua heh
  const { id } = useParams(); //syntax //useParams() = URL(/tv/1234) se id nikalna //{ } -> destructuring //const { id } = useParams() means id = "1234", { id } variable meh URL se uthaya hua dynamic `:id` ka value save hua.
  const dispatch = useDispatch();

  //asynctvloading ko idhar execute karwaya because tvActions.jsx ka koi personal route nahi tha!
  useEffect(() => {
    //useEffect hook is for calling/executing purpose
    //dispatch bhi execution purpose k liye hih use hota heh
    dispatch(asynctvloading(id)); //syntax //URL se id("1234") uthake uss id ka API call karna through `asynctvloading()` redux thunk , Redux store me uss id ka tv data save karna aur console meh show karna

    return () => {
      dispatch(removeTv()); //syntax //👉 Jab user woh page leave karde 👉 purana tv data hata deta heh taaki next tv open karne pe mix na ho
    };
  }, [id]); //empty dependency array //taaki Bas initial load par run hoh ,repeat na hoh //`[id]` must, Taaki jab jab id change ho(jab jab new tv pe click hoh) tab dobara load ho aur uss paricular tv ka data show kare screen meh

  //return info ? (...) : (...); likhna must otherwise error throw karta heh //synta //must
  return info ? (
    <>
      <div
        className="  w-screen h-screen p-7 overflow-y-auto "
        // inline css syntax
        style={{
          //linear gradient(top,mid,bottom)
          background: `linear-gradient(rgba(0,0,0,.4),rgba(0,0,0,.7),rgba(0,0,0,.9)),url(https://image.tmdb.org/t/p/original/${info.detail.backdrop_path})`, //redux console meh tv->info->detail->backdrop_path
          backgroundPosition: "top",
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
        }}
      >
        {/* part 1 navigatiion */}
        <div className="text-2xl font-semibold text-zinc-400 flex gap-10">
          {/* (-1) se pichle page meh jump karta heh */}
          <Link
            onClick={() => {
              navigate(-1);
            }}
            className=" hover:text-[#6556CD] ri-arrow-left-fill "
          ></Link>
          <a target="_blank" href={info.detail.homepage}>
            <i className=" hover:text-[#6556CD] ri-pages-line"></i>
          </a>
          <a
            target="_blank"
            href={`https://www.wikidata.org/wiki/${info.externalid.wikidata_id}`}
          >
            <i className=" hover:text-[#6556CD] ri-earth-line"></i>
          </a>
          <a
            target="_blank"
            href={`https://www.imdb.com/title/${info.externalid.imdb_id}/`}
          >
            <h1 className="hover:text-[#6556CD]">IMDb</h1>
          </a>
        </div>

        {/* part 2 poster & details */}
        <div className="w-full flex p-7">
          <img
            // shadow property
            className=" shadow-[8px_17px_38px_2px_rgba(0,0,0,.5)] h-[40vh] w-[20vw] object-cover"
            src={
              info.detail.backdrop_path || info.detail.profile_path //dhyaan rakhna, syntax
                ? `https://image.tmdb.org/t/p/original/${
                    info.detail.backdrop_path || info.detail.poster_path
                  }`
                : noimg
            }
            alt=""
          />
          <div className="ml-5">
            <h1 className="text-5xl text-white font-bold flex items-center">
              {info.detail.name || info.detail.orginal_name}
              {/* splits the date according to the given element '-',then provides the 0th index element */}
              <small className="ml-1.5 font-semibold text-2xl text-zinc-400 italic ">
                ({info.detail.first_air_date.split("-")[0]})
              </small>
            </h1>

            <div className="flex items-center gap-x-3 text-white">
              <span className=" mt-2 rounded-full text-lg font-semibold bg-amber-400 text-white w-[5vh] h-[5vh] flex justify-center items-center ">
                {/* *10 means decimal ko ek digit right leke jana  */}
                {/* `.toFixed()` Decimal hata deta hai , round-off kardeta heh */}
                {(info.detail.vote_average * 10).toFixed()}
                <sup className="text-xs">%</sup>
              </span>

              <h1>[{info.detail.first_air_date}]</h1>
              {/* genres map kia then joined elements with join() method */}
              <h1>{info.detail.genres.map((g) => g.name).join(", ")}</h1>
              <h1 className=" italic ">
                {info.detail.number_of_episodes} Episodes
              </h1>
            </div>

            <h1 className="text-xl italic font-semibold text-zinc-300 mt-5">
              {info.detail.tagline}
            </h1>

            <h1 className="text-white text-2xl mt-5">Overview</h1>
            <p className="text-white mt-2 text-justify w-[80%] mb-7">
              {info.detail.overview}
            </p>
          </div>
          {/*  */}
        </div>
        {/* part-3 watchprovider */}
        <div className="w-[80%] flex flex-col gap-y-5 ">
          {/* tvActions.jsx aur console meh name `watchprovider heh` */}
          {/* syntax , remember brackets and operators */}
          {info.watchprovider && info.watchprovider.flatrate && (
            <div className="flex gap-x-10 text-white items-center">
              <h1>Streaming on</h1>
              {info.watchprovider.flatrate.map((d, id) => (
                <img
                  key={id}
                  className="w-[7vh] rounded-md object-cover "
                  src={
                    d.logo_path //dhyaan rakhna, syntax
                      ? `https://image.tmdb.org/t/p/original/${d.logo_path}`
                      : noimg
                  }
                  alt=""
                />
              ))}
            </div>
          )}

          {/* syntax , remember brackets and operators */}
          {info.watchprovider && info.watchprovider.rent && (
            <div className="flex gap-x-10 text-white items-center">
              <h1 className="mr-15.5">Rent</h1>
              {info.watchprovider.rent.map((d, id) => (
                <img
                  key={id} //id taaki console meh key error show na kare
                  className="w-[7vh] rounded-md object-cover "
                  src={
                    d.logo_path //dhyaan rakhna, syntax
                      ? `https://image.tmdb.org/t/p/original/${d.logo_path}`
                      : noimg
                  }
                  alt=""
                />
              ))}
            </div>
          )}

          {/* syntax , remember brackets and operators */}
          {info.watchprovider && info.watchprovider.buy && (
            <div className="flex gap-x-10 text-white items-center">
              <h1 className="mr-17">Buy</h1>
              {info.watchprovider.buy.map((d, id) => (
                <img
                  key={id}
                  className="w-[7vh] rounded-md object-cover "
                  src={
                    d.logo_path //dhyaan rakhna, syntax
                      ? `https://image.tmdb.org/t/p/original/${d.logo_path}`
                      : noimg
                  }
                  alt=""
                />
              ))}
            </div>
          )}

          {/*  */}
        </div>

        {/* recommendation & similar */}
        <hr className="text-zinc-300 mt-20 mb-5" />
        <h1 className="text-white text-3xl font-bold">
          Recommendations & Similar
        </h1>
        <div className="mt-4">
          <Hcards
            dataT={
              info.recommendation.length > 0
                ? info.recommendation
                : info.similar
            }
          />
        </div>
      </div>
    </>
  ) : (
    <Load />
  );
}

export default Tvd;
