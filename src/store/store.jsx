import { configureStore } from '@reduxjs/toolkit'

import movieReducer from './reducers/movieSlice'
import tvReducer from './reducers/tvSlice' //importing all reducers export
import pReducer from './reducers/peopleSlice' //import name = any


export const store = configureStore({ //syntax
  reducer: {
    movie: movieReducer,
    tv: tvReducer,
    people: pReducer,
  },
})