import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  info: null,
};

export const movieSlice = createSlice({
  name: "movie", //syntax
  initialState, //syntax
  reducers: {
    //state = initialState , action = redux console meh ek `action` feature rehta heh,uska access, payload = to take input
    loadMovie: (state, action) => {
      //syntax, remember brackets
      state.info = action.payload; //ex:dispatch(loadMovie("Departed")) | Toh action.payload = "Departed" //action.payload meh movieActions.jsx ke through jab kisi movie par click hoga tab uss movie ka data load hoh jayega aur redux console meh show karega.
    },
    removeMovie: (state, action) => {
      //syntax, remember brackets
      state.info = null;
    },
  },
});

export const { loadMovie, removeMovie } = movieSlice.actions; //syntax //individual reducer exporting

export default movieSlice.reducer; //syntax //all reducers exporting //only to import in store.jsx
