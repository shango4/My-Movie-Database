import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  asyncpeopleloading,
  removePeople,
} from "../../store/actions/peopleActions";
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

function Peopled() {
  const navigate = useNavigate();
  //{ } = destructuring // `info` name hih likhna heh because redux console meh movie->info->detail
  //`info` is from store.jsx `movie` reducer i.e., from movieSlice.jsx ka loadMovie i.e., connected with movieSlice.jsx's initialState's `info` jidhar data load hoga uss movie ka jispe click hua heh //inshort `info` humne hih define kara heh movieSlice meh
  const { info } = useSelector((state) => state.people); //useSelector() is a hook to access the redux store(store.jsx) //.movie means accessing movie reducer in store.jsx i.e., connected with movieSlice.jsx and it is connected with movieActions.jsx taaki Movied.jsx pe ussi movie ka data aaye jis particular movie pe click hua heh
  const { id } = useParams(); //syntax //useParams() = URL(/movie/1234) se id nikalna //{ } -> destructuring //const { id } = useParams() means id = "1234", { id } variable meh URL se uthaya hua dynamic `:id` ka value save hua.
  const dispatch = useDispatch();

  //asyncmovieloading ko idhar execute karwaya because movieActions.jsx ka koi personal route nahi tha!
  useEffect(() => {
    //useEffect hook is for calling/executing purpose
    //dispatch bhi execution purpose k liye hih use hota heh
    dispatch(asyncpeopleloading(id)); //syntax //URL se id("1234") uthake uss id ka API call karna through `asyncmovieloading()` redux thunk , Redux store me uss id ka movie data save karna aur console meh show karna

    return () => {
      dispatch(removePeople()); //syntax //👉 Jab user woh page leave karde 👉 purana movie data hata deta heh taaki next movie open karne pe mix na ho
    };
  }, [id]); //empty dependency array //taaki Bas initial load par run hoh ,repeat na hoh //`[id]` must, Taaki jab jab id change ho(jab jab new movie pe click hoh) tab dobara load ho aur uss paricular movie ka data show kare screen meh

  return info ? (<>
  

  
  </>) : (<Load />);
}

export default Peopled;
