import React, { useState, useEffect } from 'react';
import { 
  MapPinIcon, 
  CalendarDaysIcon, 
  ClockIcon, 
  TicketIcon,
  UserIcon,
  CurrencyRupeeIcon,
  MagnifyingGlassIcon,
  ChevronRightIcon,
  ExclamationTriangleIcon
} from '@heroicons/react/24/outline';
import { CheckCircleIcon, XCircleIcon, ClockIcon as ClockSolid } from '@heroicons/react/24/solid';
import ApiService from '../../Service/ApiService';

const MyTrips = () => {
  const [trips, setTrips] = useState([]);
  const [filteredTrips, setFilteredTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    // Directly set dummy trips
    const dummyTrips = [
      {
        id: 1,
        pnr: "PNR000000001",
        trainNumber: "12341",
        trainName: "Rajdhani Express",
        from: "New Delhi",
        to: "Mumbai Central",
        date: "2025-08-25",
        departureTime: "20:05",
        arrivalTime: "08:15",
        duration: "12h 10m",
        seat: "A1/21",
        coach: "B1",
        class: "2AC",
        fare: 2500,
        status: "confirmed",
        passengers: [{ name: "Shivam Sharma", age: 25, gender: "Male" }],
        bookingDate: "2025-08-20",
        cancellationAllowed: true,
      },
      {
        id: 2,
        pnr: "PNR000000002",
        trainNumber: "12342",
        trainName: "Duronto Express",
        from: "Mumbai Central",
        to: "New Delhi",
        date: "2025-08-26",
        departureTime: "21:00",
        arrivalTime: "09:00",
        duration: "12h 00m",
        seat: "A1/22",
        coach: "B2",
        class: "3AC",
        fare: 2000,
        status: "completed",
        passengers: [{ name: "Amit Verma", age: 30, gender: "Male" }],
        bookingDate: "2025-08-21",
        cancellationAllowed: false,
      },
      {
        id: 3,
        pnr: "PNR000000003",
        trainNumber: "12343",
        trainName: "Shatabdi Express",
        from: "New Delhi",
        to: "Chandigarh",
        date: "2025-08-27",
        departureTime: "06:00",
        arrivalTime: "09:30",
        duration: "3h 30m",
        seat: "C1/10",
        coach: "C1",
        class: "Chair Car",
        fare: 1200,
        status: "cancelled",
        passengers: [{ name: "Priya Singh", age: 28, gender: "Female" }],
        bookingDate: "2025-08-22",
        cancellationAllowed: false,
      },
    ];
    setTrips(dummyTrips);
    setLoading(false);
  }, []);

  useEffect(() => {
    filterTrips();
  }, [trips, activeFilter, searchTerm]);

  const filterTrips = () => {
    let filtered = trips;
    if (activeFilter !== 'all') {
      filtered = filtered.filter(trip => trip.status === activeFilter);
    }
    if (searchTerm) {
      filtered = filtered.filter(trip =>
        trip.pnr.toLowerCase().includes(searchTerm.toLowerCase()) ||
        trip.trainName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        trip.from.toLowerCase().includes(searchTerm.toLowerCase()) ||
        trip.to.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    setFilteredTrips(filtered);
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'confirmed':
        return <CheckCircleIcon className="h-5 w-5 text-green-500" />;
      case 'completed':
        return <CheckCircleIcon className="h-5 w-5 text-blue-500" />;
      case 'cancelled':
        return <XCircleIcon className="h-5 w-5 text-red-500" />;
      default:
        return <ClockSolid className="h-5 w-5 text-yellow-500" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-800';
      case 'completed':
        return 'bg-blue-100 text-blue-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-yellow-100 text-yellow-800';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-transparent pt-24">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your trips...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-transparent pt-24">
        <div className="text-center">
          <ExclamationTriangleIcon className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-semibold text-gray-700 mb-2">Error Loading Trips</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={fetchTrips}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors duration-200"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-transparent py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">My Trips</h1>
          <p className="text-gray-600">Track and manage your train bookings</p>
        </div>

        {/* Search and Filter */}
        <div className="bg-white rounded-2xl shadow p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="relative flex-1">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by PNR, train name, or station..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            {/* Filter Buttons */}
            <div className="flex space-x-2">
              {['all', 'confirmed', 'completed', 'cancelled'].map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-4 py-3 rounded-lg font-medium capitalize transition-colors duration-200 ${
                    activeFilter === filter
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Trips List */}
        {filteredTrips.length === 0 ? (
          <div className="bg-white rounded-2xl shadow p-12 text-center">
            <TicketIcon className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-700 mb-2">No Trips Found</h3>
            <p className="text-gray-500">
              {searchTerm || activeFilter !== 'all' 
                ? 'Try adjusting your search or filter criteria.' 
                : 'You haven\'t booked any trips yet.'}
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {filteredTrips.map((trip) => (
              <div key={trip.id} className="bg-white rounded-2xl shadow overflow-hidden hover:shadow-lg transition-shadow duration-300">
                {/* Trip Header */}
                <div className="px-6 py-4 border-b border-gray-100 bg-transparent">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="bg-gray-100 rounded-lg p-2">
                        <TicketIcon className="h-6 w-6 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-900">PNR: {trip.pnr}</h3>
                        <p className="text-gray-500">{trip.trainNumber} - {trip.trainName}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      {getStatusIcon(trip.status)}
                      <span className={`px-3 py-1 rounded-full text-sm font-medium capitalize ${getStatusColor(trip.status)}`}>
                        {trip.status}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Trip Details */}
                <div className="p-6">
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Journey Details */}
                    <div className="lg:col-span-2">
                      <h4 className="font-semibold text-gray-900 mb-4">Journey Details</h4>
                      <div className="space-y-4">
                        {/* Route */}
                        <div className="flex items-center space-x-4">
                          <div className="flex items-center space-x-2 flex-1">
                            <MapPinIcon className="h-5 w-5 text-gray-500" />
                            <span className="font-medium text-gray-900">{trip.from}</span>
                          </div>
                          <div className="flex-shrink-0">
                            <ChevronRightIcon className="h-5 w-5 text-gray-400" />
                          </div>
                          <div className="flex items-center space-x-2 flex-1">
                            <MapPinIcon className="h-5 w-5 text-gray-500" />
                            <span className="font-medium text-gray-900">{trip.to}</span>
                          </div>
                        </div>
                        {/* Date and Time */}
                        <div className="grid grid-cols-2 gap-4">
                          <div className="flex items-center space-x-2">
                            <CalendarDaysIcon className="h-5 w-5 text-gray-500" />
                            <span className="text-gray-700">{new Date(trip.date).toLocaleDateString('en-IN')}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <ClockIcon className="h-5 w-5 text-gray-500" />
                            <span className="text-gray-700">{trip.departureTime} - {trip.arrivalTime}</span>
                          </div>
                        </div>
                        {/* Seat and Class */}
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <span className="text-sm text-gray-500">Seat & Coach</span>
                            <p className="font-medium text-gray-900">{trip.seat}, Coach {trip.coach}</p>
                          </div>
                          <div>
                            <span className="text-sm text-gray-500">Class</span>
                            <p className="font-medium text-gray-900">{trip.class}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    {/* Booking Info */}
                    <div className="space-y-4">
                      <h4 className="font-semibold text-gray-900">Booking Information</h4>
                      <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-500">Total Fare</span>
                          <div className="flex items-center space-x-1">
                            <CurrencyRupeeIcon className="h-4 w-4 text-gray-500" />
                            <span className="font-bold text-gray-900">{trip.fare}</span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-500">Passengers</span>
                          <span className="font-medium text-gray-900">{trip.passengers.length}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-500">Booking Date</span>
                          <span className="font-medium text-gray-900">
                            {new Date(trip.bookingDate).toLocaleDateString('en-IN')}
                          </span>
                        </div>
                      </div>
                      {/* Passengers */}
                      <div>
                        <h5 className="font-medium text-gray-900 mb-2">Passengers</h5>
                        <div className="space-y-2">
                          {trip.passengers.map((passenger, index) => (
                            <div key={index} className="flex items-center space-x-2 text-sm">
                              <UserIcon className="h-4 w-4 text-gray-500" />
                              <span className="text-gray-700">
                                {passenger.name} ({passenger.age}, {passenger.gender})
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                      {/* Actions */}
                      <div className="flex space-x-3 pt-4">
                        <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg text-sm font-medium transition-colors duration-200">
                          View Details
                        </button>
                        {trip.status === 'confirmed' && trip.cancellationAllowed && (
                          <button className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 px-4 rounded-lg text-sm font-medium transition-colors duration-200">
                            Cancel
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyTrips;