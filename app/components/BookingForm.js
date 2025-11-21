"use client";

import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  setPickup,
  setDestination,
  setDate,
  setPassengers,
} from "../../redux/bookingSlice";
import "./BookingForm.css";

// Search cities using OpenStreetMap API
async function searchCities(query) {
  if (!query) return [];
  const res = await fetch(
    `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}`
  );
  const data = await res.json();
  return data;
}

export default function BookingForm() {
  const dispatch = useDispatch();
  const booking = useSelector((state) => state.booking);

  const [pickupSuggestions, setPickupSuggestions] = useState([]);
  const [destinationSuggestions, setDestinationSuggestions] = useState([]);

  const handlePickupSearch = async (text) => {
    dispatch(setPickup(text));
    const results = await searchCities(text);
    setPickupSuggestions(results.slice(0, 5));
  };

  const handleDestinationSearch = async (text) => {
    dispatch(setDestination(text));
    const results = await searchCities(text);
    setDestinationSuggestions(results.slice(0, 5));
  };

  const handleSubmit = () => {
    if (!booking.pickup || !booking.destination || !booking.date) {
      alert("Please fill all required fields!");
      return;
    }
    alert(`Booking Details:
Pickup: ${booking.pickup}
Destination: ${booking.destination}
Date: ${booking.date}
Passengers: ${booking.passengers}`);
  };

  return (
    <div className="booking-container">
      <h1>Yatri Booking Form</h1>

      {/* Pickup */}
      <label>Pickup City</label>
      <input
        type="text"
        value={booking.pickup}
        onChange={(e) => handlePickupSearch(e.target.value)}
        placeholder="Search Pickup City"
      />
      {pickupSuggestions.length > 0 && (
        <ul className="suggestions">
          {pickupSuggestions.map((item) => (
            <li
              key={item.place_id}
              onClick={() => {
                dispatch(setPickup(item.display_name));
                setPickupSuggestions([]);
              }}
            >
              {item.display_name}
            </li>
          ))}
        </ul>
      )}

      {/* Destination */}
      <label>Destination City</label>
      <input
        type="text"
        value={booking.destination}
        onChange={(e) => handleDestinationSearch(e.target.value)}
        placeholder="Search Destination"
      />
      {destinationSuggestions.length > 0 && (
        <ul className="suggestions">
          {destinationSuggestions.map((item) => (
            <li
              key={item.place_id}
              onClick={() => {
                dispatch(setDestination(item.display_name));
                setDestinationSuggestions([]);
              }}
            >
              {item.display_name}
            </li>
          ))}
        </ul>
      )}

      {/* Date */}
      <label>Date</label>
      <input
        type="date"
        value={booking.date}
        onChange={(e) => dispatch(setDate(e.target.value))}
      />

      {/* Passengers */}
      <label>Passengers</label>
      <input
        type="number"
        min="1"
        value={booking.passengers}
        onChange={(e) => dispatch(setPassengers(e.target.value))}
      />

      <button onClick={handleSubmit} className="submit-btn">
        Book Now
      </button>
    </div>
  );
}