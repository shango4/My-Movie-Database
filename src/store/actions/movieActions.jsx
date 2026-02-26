import axios from "../../utils/Axios";
import { loadMovie } from "../reducers/movieSlice";
export { removeMovie } from "../reducers/movieSlice"; //source tak jana na pare isliye yaha se hih direct export mardia //good practice

//iss project meh axios simply postman ka kam kar raha heh bas!

//👇 redux thunk syntax
export const asyncmovieloading = (id) => async (dispatch, getState) => {
  //remember brackets type //(id) this parameter is used to hold movie ids
  try {
    //👇 API Calling
    const details = await axios.get(`movie/${id}`); //await axios //syntax
    const externalids = await axios.get(`movie/${id}}/external_ids`);
    const recommendations = await axios.get(`movie/${id}}/recommendations`);
    const similar = await axios.get(`movie/${id}}/similar`);
    const videos = await axios.get(`movie/${id}}/videos`);
    const watchproviders = await axios.get(`movie/${id}}/watch/providers`);

    let alldetails = {
      detail: details.data, //.data must //syntax for accessing data
      externalid: externalids.data,
      recommendation: recommendations.data.results, //results ke andar movie ka data heh
      similar: similar.data.results,
      video: videos.data.results.find((m) => m.type === "Trailer"), //to get movies with available trailers only
      watchprovider: watchproviders.data.results.IN, //to get Indian watchprovider platforms(Netflix,Prime etc...) only
    };
    console.log(alldetails); //taaki console meh show kare data
    dispatch(loadMovie(alldetails)); //dispatch from parameter //taaki redux ke console meh data show kare uss particular movie jispe click hua heh.

    //loadMovie() means redux calling syntax //dispatch() means Redux store me action bhejne, in short executing purpopse
  } catch (error) {
    console.log(error);
  }
};
