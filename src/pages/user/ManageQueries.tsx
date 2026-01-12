import { motion } from "framer-motion";
import { MessageSquare, User, Calendar, Check, X } from "lucide-react";
import React from "react";

function ManageMyQueries() {
  const queries = [
    {
      id: "1",
      user: "Alice Cooper",
      message: "I would like to know about your wedding photography packages.",
      date: "2024-03-15",
      status: "new",
    },
    {
      id: "2",
      user: "Bob Martin",
      message: "Do you offer engagement photo sessions?",
      date: "2024-03-14",
      status: "replied",
    },
    {
      id: "3",
      user: "Carol White",
      message: "What is your availability for next month?",
      date: "2024-03-13",
      status: "new",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50  pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="md:flex md:items-center md:justify-between py-6">
          <h2 className="text-2xl font-bold text-gray-900">Manage Queries</h2>
        </div>

        <div className="mt-8 bg-white shadow overflow-hidden rounded-lg">
          <ul className="divide-y divide-gray-200">
            {queries.map((query) => (
              <motion.li
                key={query.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="p-6 hover:bg-gray-50"
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center">
                      <User className="h-5 w-5 text-gray-400 mr-2" />
                      <h3 className="text-lg font-medium text-gray-900">
                        {query.user}
                      </h3>
                      <span
                        className={`ml-4 inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                          query.status === "new"
                            ? "bg-green-100 text-green-800"
                            : "bg-gray-100 text-gray-800"
                        }`}
                      >
                        {query.status}
                      </span>
                    </div>
                    <div className="mt-2 flex items-start">
                      <MessageSquare className="h-5 w-5 text-gray-400 mr-2 mt-1" />
                      <p className="text-gray-600">{query.message}</p>
                    </div>
                    <div className="mt-2 flex items-center text-sm text-gray-500">
                      <Calendar className="h-5 w-5 mr-2" />
                      {query.date}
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

export default ManageMyQueries;
