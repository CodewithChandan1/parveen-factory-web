import { motion } from "framer-motion";
import { Calendar, Clock, User, MapPin, Check, X } from "lucide-react";
import React from "react";

function ManageBookings() {
  const bookings = [
    {
      id: "1",
      client: "Sarah Wilson",
      type: "Wedding Photography",
      date: "2024-04-15",
      time: "14:00",
      location: "Central Park, NY",
      status: "pending",
    },
    {
      id: "2",
      client: "David Brown",
      type: "Family Portrait",
      date: "2024-04-16",
      time: "10:00",
      location: "Studio 42",
      status: "confirmed",
    },
    {
      id: "3",
      client: "Emma Davis",
      type: "Event Coverage",
      date: "2024-04-17",
      time: "16:00",
      location: "Grand Hotel",
      status: "pending",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50  pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="md:flex md:items-center md:justify-between py-6">
          <h2 className="text-2xl font-bold text-gray-900">Manage Bookings</h2>
        </div>

        <div className="mt-8 bg-white shadow overflow-hidden rounded-lg">
          <ul className="divide-y divide-gray-200">
            {bookings.map((booking) => (
              <motion.li
                key={booking.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="p-6 hover:bg-gray-50"
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center">
                      <h3 className="text-lg font-medium text-gray-900">
                        {booking.client}
                      </h3>
                      <span
                        className={`ml-4 inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                          booking.status === "pending"
                            ? "bg-yellow-100 text-yellow-800"
                            : "bg-green-100 text-green-800"
                        }`}
                      >
                        {booking.status}
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-gray-500">{booking.type}</p>
                    <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
                      <div className="flex items-center text-gray-500">
                        <Calendar className="h-5 w-5 mr-2" />
                        {booking.date}
                      </div>
                      <div className="flex items-center text-gray-500">
                        <Clock className="h-5 w-5 mr-2" />
                        {booking.time}
                      </div>
                      <div className="flex items-center text-gray-500">
                        <MapPin className="h-5 w-5 mr-2" />
                        {booking.location}
                      </div>
                      <div className="flex items-center text-gray-500">
                        <User className="h-5 w-5 mr-2" />
                        Client #{booking.id}
                      </div>
                    </div>
                  </div>
                  <div className="ml-4 flex items-center space-x-2">
                    <button className="p-2 text-gray-400 hover:text-green-600">
                      <Check className="h-5 w-5" />
                    </button>
                    <button className="p-2 text-gray-400 hover:text-red-600">
                      <X className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default ManageBookings;
