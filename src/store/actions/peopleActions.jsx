import axios from "../../utils/Axios";
import { loadPeople } from "../reducers/peopleSlice";
export { removePeople } from "../reducers/peopleSlice"; //source tak jana na pare isliye yaha se hih direct export mardia //good practice

//iss project meh axios simply postman ka kam kar raha heh bas!

//👇 redux thunk syntax
export const asyncpeopleloading = (id) => async (dispatch, getState) => {
  //remember brackets type //(id) this parameter is used to hold People ids
  try {
    //👇 API Calling
    const details = await axios.get(`person/${id}`); //await axios //syntax
    const externalids = await axios.get(`person/${id}}/external_ids`);
    

    let alldetails = {
      detail: details.data, //.data must //syntax for accessing data
      externalid: externalids.data,
      
    };
    console.log(alldetails); //taaki console meh show kare data
    dispatch(loadPeople(alldetails)); //dispatch from parameter //taaki redux ke console meh data show kare uss particular People jispe click hua heh.

    //loadPeople() means redux calling syntax //dispatch() means Redux store me action bhejne, in short executing purpopse
  } catch (error) {
    console.log(error);
  }
};
