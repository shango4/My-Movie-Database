import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  info: null,
};

export const peopleSlice = createSlice({ //createSlice is syntax to make reducers
  name: "people", //syntax
  initialState, //syntax
  reducers: {
    //state = initialState , action = redux console meh ek `action` feature rehta heh,uska access, payload = to take input
    loadPeople: (state, action) => {
      //syntax, remember brackets
      state.info = action.payload; 
    },
    removePeople: (state, action) => {
      //syntax, remember brackets
      state.info = null;
    },
  },
});

export const { loadPeople, removePeople } = peopleSlice.actions;

export default peopleSlice.reducer; 