import React, { useEffect, useState } from "react";
import ApiService from "../../Service/ApiService";
import { useLocation, useNavigate } from "react-router-dom";
import SuccessFailAlert from "../common/SuccessFailAlert";

export default function TrainsList() {
  const location = useLocation();
  const navigate = useNavigate();
  const [fromInput, setFromInput] = useState(location.state?.from || "");
  const [toInput, setToInput] = useState(location.state?.to || "");
  const [fromStation, setFromStation] = useState(null);
  const [toStation, setToStation] = useState(null);
  const [suggestions, setSuggestions] = useState({ from: [], to: [], single: [] });
  const [showSuggestions, setShowSuggestions] = useState({ from: false, to: false, single: false });
  const [departureDate, setDepartureDate] = useState(location.state?.date || "");
  const [trainData, setTrainData] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedTrain, setSelectedTrain] = useState(null);
  const [singleTrainInput, setSingleTrainInput] = useState("");
  const [singleTrainResult, setSingleTrainResult] = useState(null);

  // Fetch station suggestions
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

  // For single train dropdown suggestions
  useEffect(() => {
    if (!singleTrainInput.trim()) {
      setSuggestions((prev) => ({ ...prev, single: [] }));
      return;
    }
    ApiService.getStations(singleTrainInput).then((res) => {
      setSuggestions((prev) => ({ ...prev, single: res.data }));
    });
  }, [singleTrainInput]);

  // Fetch trains
  const fetchTrainData = async (from, to, date) => {
    try {
      const response = await ApiService.getBtnTwoStations(from, to, date);
      if (response?.data?.length > 0) {
        setTrainData(response.data);
        SuccessFailAlert("success", response.message);
      } else {
        SuccessFailAlert("error", response?.message || "No trains found.");
      }
    } catch (error) {
      console.log(error);
      SuccessFailAlert("error", "Something went wrong while fetching trains.");
    }
  };

  // Initial fetch
  useEffect(() => {
    if (location.state?.from && location.state?.to && location.state?.date) {
      fetchTrainData(location.state.from, location.state.to, location.state.date);
    }
  }, [location.state]);

  // Search handler
  const handleSearch = () => {
    if (!fromStation || !toStation || !departureDate || fromStation.stationCode === toStation.stationCode) {
      SuccessFailAlert("error", "Please select valid and different stations.");
      return;
    }
    fetchTrainData(fromStation.stationCode, toStation.stationCode, departureDate);
  };

  // Swap handler
  const handleSwap = () => {
    const tempStation = fromStation;
    const tempInput = fromInput;
    setFromStation(toStation);
    setFromInput(toInput);
    setToStation(tempStation);
    setToInput(tempInput);
  };

  const openModal = (train) => {
    setSelectedTrain(train);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setSelectedTrain(null);
  };

  const handleSingleTrainSubmit = async () => {
    if (!singleTrainInput.trim()) {
      SuccessFailAlert("error", "Please enter train number or name.");
      return;
    }
    // Filhal train list wali API call kar rahe hain
    try {
      const res = await ApiService.getBtnTwoStations(singleTrainInput, singleTrainInput, departureDate);
      if (res?.data?.length > 0) {
        setSingleTrainResult(res.data[0].train); // Example: pehla train dikha rahe hain
        SuccessFailAlert("success", "Train found!");
      } else {
        setSingleTrainResult(null);
        SuccessFailAlert("error", "No train found.");
      }
    } catch (err) {
      setSingleTrainResult(null);
      SuccessFailAlert("error", "Something went wrong.");
    }
  };

  return (
    <section className="p-6">
      {/* Search Container */}
      <div className="mx-auto mt-16 mb-8 w-full max-w-2xl">
        <div className="bg-white/10 border border-purple-400 rounded-2xl shadow-2xl px-8 py-6 flex flex-wrap items-end gap-4 backdrop-blur-md transition-all duration-300">
          {/* From Station */}
          <div className="relative flex flex-col flex-1 min-w-[160px] overflow-visible">
            <label className="flex items-center gap-2 mb-1 text-purple-200 font-semibold text-sm">
              <img src="/src/assets/from.svg" alt="From" className="w-5 h-5 invert" />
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
              <img src="/src/assets/to.svg" alt="To" className="w-5 h-5 invert" />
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
              <img src="/src/assets/calender.svg" alt="Date" className="w-5 h-5 invert" />
              Departure Date
            </label>
            <input
              className="rounded-full px-4 py-2 bg-white/80 text-gray-800 font-semibold border border-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-400 text-sm shadow transition"
              type="date"
              value={departureDate}
              onChange={(e) => setDepartureDate(e.target.value)}
            />
          </div>
          {/* Search Button */}
          <div className="flex-1 flex justify-end min-w-[120px]">
            <button
              type="button"
              onClick={handleSearch}
              className="bg-gradient-to-r from-purple-500 to-purple-700 hover:from-purple-600 hover:to-purple-800 text-white font-semibold py-2 px-8 rounded-full shadow transition"
            >
              <span className="mr-2">🔍</span> Search
            </button>
          </div>
        </div>
      </div>
      <div className="mx-auto mb-8 w-full max-w-md">
        <div className="bg-white/10 border border-purple-400 rounded-xl shadow-lg px-6 py-5 flex flex-col items-center gap-3">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xl">🚄</span>
            <span className="font-semibold text-white text-lg">Search Train (By Name/Number)</span>
          </div>
          <div className="flex w-full gap-2">
            <div className="relative flex-1">
              <input
                type="text"
                value={singleTrainInput}
                onChange={e => setSingleTrainInput(e.target.value)}
                onFocus={() => setShowSuggestions((prev) => ({ ...prev, single: true }))}
                onBlur={() => setTimeout(() => setShowSuggestions((prev) => ({ ...prev, single: false })), 100)}
                className="w-full rounded-full px-4 py-2 bg-white/80 text-gray-800 font-semibold border border-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-400 text-sm shadow"
                placeholder="Train Number or Name"
              />
              {showSuggestions.single && singleTrainInput.trim() && suggestions.single?.length > 0 && (
                <ul className="absolute z-10 bg-white text-black mt-1 w-full rounded shadow max-h-40 overflow-y-auto left-0">
                  {suggestions.single.map((station) => (
                    <li
                      key={station.stationCode}
                      onMouseDown={() => {
                        setSingleTrainInput(station.stationName);
                        setShowSuggestions((prev) => ({ ...prev, single: false }));
                      }}
                      className="p-2 hover:bg-purple-100 cursor-pointer"
                    >
                      {station.stationName}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <button
              type="button"
              onClick={handleSingleTrainSubmit}
              className="bg-gradient-to-r from-purple-500 to-purple-700 hover:from-purple-600 hover:to-purple-800 text-white font-semibold px-5 py-2 rounded-full shadow"
            >
              Search
            </button>
          </div>
          {singleTrainResult && (
            <div className="mt-4 w-full border border-purple-300 p-4 rounded-lg shadow bg-white/80 text-gray-800">
              <div className="font-semibold text-lg flex items-center gap-2">
                🚆 {singleTrainResult.trainName} <span className="text-purple-700">({singleTrainResult.trainNumber})</span>
              </div>
              <div className="text-sm text-gray-700">
                From: <span className="font-medium">{singleTrainResult.source}</span> → To: <span className="font-medium">{singleTrainResult.destination}</span>
              </div>
              <div className="text-sm text-gray-500">
                Departure: {singleTrainResult.departureTime} | Arrival: {singleTrainResult.arrivalTime}
              </div>
            </div>
          )}
        </div>
      </div>
      <h2 className="text-2xl font-bold text-center text-white pt-10 pb-6">
        Available Trains
      </h2>

      {trainData.length === 0 && (
        <p className="text-center text-gray-500">Loading trains...</p>
      )}

      <div className="flex flex-col items-center gap-6">
        {trainData.map((item, index) => (
          <div
            key={index}
            className="w-full max-w-2xl border border-purple-400 p-6 rounded-2xl shadow-lg bg-white/10 backdrop-blur-md transition hover:scale-[1.01] hover:shadow-2xl"
          >
            <div className="flex justify-between items-start gap-4">
              <div>
                <h3 className="text-xl font-bold text-purple-200 flex items-center gap-2">
                  🚆 {item.train.trainName} <span className="text-purple-400">({item.train.trainNumber})</span>
                </h3>
                <p className="text-purple-100 text-sm">{item.route.routeName}</p>
                <p className="text-sm text-gray-300">
                  From: <span className="font-semibold">{item.train.source}</span> → To: <span className="font-semibold">{item.train.destination}</span>
                </p>
                <p className="text-sm text-gray-400">
                  Departure: {item.train.departureTime} | Arrival: {item.train.arrivalTime}
                </p>
              </div>
              <button
                onClick={() => openModal(item)}
                className="px-4 py-2 text-sm bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full shadow hover:scale-105 transition"
              >
                Show Details
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {modalOpen && selectedTrain && (
        <div className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-2xl w-full shadow-xl overflow-y-auto max-h-[80vh]">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-gray-800">
                {selectedTrain.train.trainName} ({selectedTrain.train.trainNumber}) - Route Details
              </h3>
              <button
                onClick={closeModal}
                className="text-red-500 hover:underline"
              >
                Close
              </button>
            </div>
            <div className="divide-y divide-gray-200">
              {selectedTrain.stations.map((station, idx) => (
                <div
                  key={idx}
                  className="py-3 flex justify-between items-center text-sm"
                >
                  <div className="text-right text-gray-600 w-24">
                    <p>{station.arrives}</p>
                    <p className="text-green-500">{station.arrives}</p>
                  </div>
                  <div className="flex-1 px-4">
                    <div className="font-semibold text-gray-800">
                      {station.stationName}
                    </div>
                    <div className="text-gray-500 text-xs">
                      {station.distance} km &nbsp;|&nbsp; Platform{" "}
                      <span className="bg-gray-200 px-2 py-0.5 rounded text-xs font-medium">
                        {station.platform}
                      </span>
                    </div>
                  </div>
                  <div className="text-left text-gray-600 w-24">
                    <p>{station.departs}</p>
                    <p className="text-green-500">{station.departs}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
