import React, { useEffect, useState } from "react";
import ApiService from "../../Service/ApiService";
import SuccessFailAlert from "../common/SuccessFailAlert";
import { useLocation, useNavigate } from "react-router-dom";

export default function Trains() {
  const navigate = useNavigate();
  const [fromInput, setFromInput] = useState("");
  const [toInput, setToInput] = useState("");
  const [fromStation, setFromStation] = useState(null);
  const [toStation, setToStation] = useState(null);
  const [suggestions, setSuggestions] = useState({ from: [], to: [] });
  const [showSuggestions, setShowSuggestions] = useState({ from: false, to: false });
  const [departureDate, setDepartureDate] = useState(null);
  const [currentDate, setCurrentDate] = useState("");

  useEffect(() => {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");
    const formattedDate = `${yyyy}-${mm}-${dd}`;
    setCurrentDate(formattedDate);
    setDepartureDate(formattedDate);
  }, []);

  const fetchSuggestions = (query, field) => {
    if (!query.trim()) {
      setSuggestions((prev) => ({ ...prev, [field]: [] }));
      return;
    }
    ApiService.getStations(query).then((res) => {
      setSuggestions((prev) => ({ ...prev, [field]: res.data }));
    });
  };

  useEffect(() => {
    const delay = setTimeout(() => {
      fetchSuggestions(fromInput, "from");
    }, 300);
    return () => clearTimeout(delay);
  }, [fromInput]);

  useEffect(() => {
    const delay = setTimeout(() => {
      fetchSuggestions(toInput, "to");
    }, 300);
    return () => clearTimeout(delay);
  }, [toInput]);

  const handleSwap = () => {
    const tempStation = fromStation;
    const tempInput = fromInput;
    setFromStation(toStation);
    setFromInput(toInput);
    setToStation(tempStation);
    setToInput(tempInput);
  };

  const handleSearch = () => {
    if (!fromStation || !toStation || !departureDate || fromStation.stationCode === toStation.stationCode) {
      SuccessFailAlert("error", "Please select valid and different stations.");
      return;
    }

    navigate("/train-list", {
      state: {
        from: fromStation.stationCode,
        to: toStation.stationCode,
        date: departureDate,
      },
    });
  };

  return (
    <section className="bg-transparent min-h-screen flex items-center justify-center pt-28 pb-44">
      <div className="w-full max-w-2xl mx-auto bg-white/10 border border-purple-400 rounded-2xl shadow-2xl px-8 py-8 backdrop-blur-sm transition-all duration-300">
        <div className="border-b border-purple-300 mb-6 pb-2">
          <h2 className="text-2xl font-bold font-serif text-purple-200 text-center">
            Train Ticket Booking
          </h2>
          <p className="font-serif text-purple-100 text-center mb-2">Take Your Ticket</p>
        </div>
        <div className="flex flex-wrap items-end gap-4">
          {/* From Station */}
          <div className="relative flex flex-col flex-1 min-w-[160px] overflow-visible">
            <label className="flex items-center gap-2 mb-1 text-purple-200 font-semibold text-sm">
              <img src="src/assets/from.svg" alt="From" className="w-5 h-5 invert" />
              From
            </label>
            <input
              type="text"
              value={fromInput}
              onChange={(e) => {
                setFromInput(e.target.value);
                setFromStation(null);
              }}
              onFocus={() => setShowSuggestions((prev) => ({ ...prev, from: true }))}
              onBlur={() => setTimeout(() => setShowSuggestions((prev) => ({ ...prev, from: false })), 100)}
              className="w-full rounded-full px-4 py-2 bg-white/80 text-gray-800 font-semibold border border-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-400 text-sm shadow transition"
              placeholder="Enter Station"
            />
            {showSuggestions.from && suggestions.from.length > 0 && (
              <ul className="absolute left-0 top-full z-10 bg-white text-black mt-1 w-full rounded shadow max-h-40 overflow-y-auto">
                {suggestions.from.map((station) => (
                  <li
                    key={station.stationCode}
                    onMouseDown={() => {
                      setFromStation(station);
                      setFromInput(station.stationName);
                      setShowSuggestions((prev) => ({ ...prev, from: false }));
                    }}
                    className="p-2 hover:bg-purple-100 cursor-pointer"
                  >
                    {station.stationName}
                  </li>
                ))}
              </ul>
            )}
          </div>
          {/* Swap Button */}
          <div className="flex items-center justify-center">
            <button
              onClick={handleSwap}
              className="rounded-full border border-purple-300 p-2 bg-white/70 hover:bg-purple-100 shadow transition"
              title="Swap"
            >
              <span className="text-xl">🔁</span>
            </button>
          </div>
          {/* To Station */}
          <div className="relative flex flex-col flex-1 min-w-[160px] overflow-visible">
            <label className="flex items-center gap-2 mb-1 text-purple-200 font-semibold text-sm">
              <img src="src/assets/to.svg" alt="To" className="w-5 h-5 invert" />
              To
            </label>
            <input
              type="text"
              value={toInput}
              onChange={(e) => {
                setToInput(e.target.value);
                setToStation(null);
              }}
              onFocus={() => setShowSuggestions((prev) => ({ ...prev, to: true }))}
              onBlur={() => setTimeout(() => setShowSuggestions((prev) => ({ ...prev, to: false })), 100)}
              className="w-full rounded-full px-4 py-2 bg-white/80 text-gray-800 font-semibold border border-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-400 text-sm shadow transition"
              placeholder="Enter Station"
            />
            {showSuggestions.to && suggestions.to.length > 0 && (
              <ul className="absolute left-0 top-full z-10 bg-white text-black mt-1 w-full rounded shadow max-h-40 overflow-y-auto">
                {suggestions.to.map((station) => (
                  <li
                    key={station.stationCode}
                    onMouseDown={() => {
                      setToStation(station);
                      setToInput(station.stationName);
                      setShowSuggestions((prev) => ({ ...prev, to: false }));
                    }}
                    className="p-2 hover:bg-purple-100 cursor-pointer"
                  >
                    {station.stationName}
                  </li>
                ))}
              </ul>
            )}
          </div>
          {/* Date */}
          <div className="flex flex-col flex-1 min-w-[140px]">
            <label className="flex items-center gap-2 mb-1 text-purple-200 font-semibold text-sm">
              <img src="src/assets/calender.svg" alt="Date" className="w-5 h-5 invert" />
              Departure Date
            </label>
            <input
              className="rounded-full px-4 py-2 bg-white/80 text-gray-800 font-semibold border border-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-400 text-sm shadow transition"
              type="date"
              value={departureDate}
              min={currentDate}
              onChange={(e) => setDepartureDate(e.target.value)}
            />
          </div>
          {/* Search Button */}
          <div className="flex-1 flex justify-end min-w-[120px]">
            <button
              type="submit"
              onClick={handleSearch}
              className="bg-gradient-to-r from-purple-500 to-purple-700 hover:from-purple-600 hover:to-purple-800 text-white font-semibold py-2 px-8 rounded-full shadow transition"
            >
              <span className="mr-2">🔍</span> Search
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
