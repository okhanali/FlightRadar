import { configureStore } from "@reduxjs/toolkit";
import flightsReducer from "./slices/flightSlice.js";
import detailReducer from "./slices/detailSlice.js";

const store = configureStore({
  reducer: {
    flights: flightsReducer,
    detail: detailReducer,
  },
});

export default store;
