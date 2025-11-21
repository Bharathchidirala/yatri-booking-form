import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  pickup: "",
  destination: "",
  date: "",
  passengers: 1,
};

const bookingSlice = createSlice({
  name: "booking",
  initialState,
  reducers: {
    setPickup: (state, action) => { state.pickup = action.payload; },
    setDestination: (state, action) => { state.destination = action.payload; },
    setDate: (state, action) => { state.date = action.payload; },
    setPassengers: (state, action) => { state.passengers = action.payload; },
  },
});

export const { setPickup, setDestination, setDate, setPassengers } =
  bookingSlice.actions;

export default bookingSlice.reducer;