import React, { useState } from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./components/Home";
import Load from "./components/Load";
import Trend from './components/templates/Trend'
import Popular from "./components/templates/Popular";
import Movie from './components/templates/Movie'
import Tv from './components/templates/Tv'
import People from "./components/templates/People";
import Movied from './components/templates/Movied'
import Tvd from './components/templates/Tvd'
import Peopled from './components/templates/Peopled'



function App() {
  return (
    <>
      <div className=" bg-[#1F1E24] w-full h-screen flex overflow-hidden  ">
        <Routes>
          <Route path="/" element={<Home />}></Route>
          <Route path="/trending" element={<Trend />}></Route>
          <Route path="/popular" element={<Popular />}></Route>
          <Route path="/movies" element={<Movie />}>
          </Route>
          {/* here `/:id` is a dynamic value, /movie write same as Movie.jsx prop Cdata */}
          {/* 👇 these childroutes are linked to Cards.jsx & Hcards.jsx image link */}
          <Route path="/movie/details/:id" element={<Movied />}>
          
          </Route>
          <Route path="/tv" element={<Tv />}>
          </Route>
          <Route path="/tv/details/:id" element={<Tvd />}></Route>
          <Route path="/people" element={<People />}>
          </Route>
          <Route path="/people/details/:id" element={<Peopled />}></Route>
        </Routes>
      </div>
    </>
  );
}

export default App;
