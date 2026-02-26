import axios from "axios";
import React from "react";

//syntax for api call through axios(baseURL)
//tmdb ke api reference meh jaake authentication section ka code
const instance = axios.create({
  baseURL: "https://api.themoviedb.org/3/",
  headers: {
    accept: "application/json",
    Authorization:
      "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIzYWRlYWZjNTUwNTkzMDQzZjg2YmI0YzQxOTE2Zjk2NSIsIm5iZiI6MTc2MTUwMDgwMS40MTkwMDAxLCJzdWIiOiI2OGZlNWU4MTJhZWNkMGJjN2QzYmZhNDkiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.-s2NF4xZoPbfm32fdSJPM3kTpLYjr2PyHXP_aQcAN00",
  },
});

export default instance