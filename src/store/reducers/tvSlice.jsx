import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  info: null,
};

export const tvSlice = createSlice({
  name: "tv", //syntax
  initialState, //syntax
  reducers: {
    //state = initialState , action = redux console meh ek `action` feature rehta heh,uska access, payload = to take input
    loadTv: (state, action) => {
      //syntax, remember brackets
      state.info = action.payload; 
    },
    removeTv: (state, action) => {
      //syntax, remember brackets
      state.info = null;
    },
  },
});

export const { loadTv, removeTv } = tvSlice.actions;

export default tvSlice.reducer; 