import axios from "../../utils/Axios";
import { loadTv } from "../reducers/tvSlice";
export { removeTv } from "../reducers/tvSlice"; //source tak jana na pare isliye yaha se hih direct export mardia //good practice

//iss project meh axios simply postman ka kam kar raha heh bas!

//👇 redux thunk syntax
export const asynctvloading = (id) => async (dispatch, getState) => {
  //remember brackets type //(id) this parameter is used to hold tv ids
  try {
    //👇 API Calling
    const details = await axios.get(`tv/${id}`); //await axios //syntax
    const externalids = await axios.get(`tv/${id}}/external_ids`);
    const recommendations = await axios.get(`tv/${id}}/recommendations`);
    const similar = await axios.get(`tv/${id}}/similar`);
    const videos = await axios.get(`tv/${id}}/videos`);
    const watchproviders = await axios.get(`tv/${id}}/watch/providers`);

    let alldetails = {
      detail: details.data, //.data must //syntax for accessing data
      externalid: externalids.data,
      recommendation: recommendations.data.results, //results ke andar tv ka data heh
      similar: similar.data.results,
      video: videos.data.results.find((t) => t.type === "Trailer"), //to get tvs with available trailers only
      watchprovider: watchproviders.data.results.IN, //to get Indian watchprovider platforms(Netflix,Prime etc...) only
    };
    console.log(alldetails); //taaki console meh show kare data
    dispatch(loadTv(alldetails)); //dispatch from parameter //taaki redux ke console meh data show kare uss particular tv jispe click hua heh.

    //loadTv() means redux calling syntax //dispatch() means Redux store me action bhejne, in short executing purpopse
  } catch (error) {
    console.log(error);
  }
};
