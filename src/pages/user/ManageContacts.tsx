import { motion } from "framer-motion";
import { Mail, Phone, Calendar, Check, X } from "lucide-react";
import React from "react";

function ManageMyContacts() {
  const contacts = [
    {
      id: "1",
      name: "John Doe",
      email: "john@example.com",
      phone: "+1 234 567 8900",
      date: "2024-03-15",
      status: "new",
    },
    {
      id: "2",
      name: "Jane Smith",
      email: "jane@example.com",
      phone: "+1 234 567 8901",
      date: "2024-03-14",
      status: "replied",
    },
    {
      id: "3",
      name: "Mike Johnson",
      email: "mike@example.com",
      phone: "+1 234 567 8902",
      date: "2024-03-13",
      status: "new",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50  pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="md:flex md:items-center md:justify-between py-6">
          <h2 className="text-2xl font-bold text-gray-900">Manage Contacts</h2>
        </div>

        <div className="mt-8 bg-white shadow overflow-hidden rounded-lg">
          <ul className="divide-y divide-gray-200">
            {contacts.map((contact) => (
              <motion.li
                key={contact.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="p-6 hover:bg-gray-50"
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h3 className="text-lg font-medium text-gray-900">
                      {contact.name}
                    </h3>
                    <div className="mt-2 flex flex-col sm:flex-row sm:space-x-4">
                      <div className="flex items-center text-gray-500">
                        <Mail className="h-5 w-5 mr-2" />
                        {contact.email}
                      </div>
                      <div className="flex items-center text-gray-500 mt-2 sm:mt-0">
                        <Phone className="h-5 w-5 mr-2" />
                        {contact.phone}
                      </div>
                      <div className="flex items-center text-gray-500 mt-2 sm:mt-0">
                        <Calendar className="h-5 w-5 mr-2" />
                        {contact.date}
                      </div>
                    </div>
                  </div>
                  <div className="ml-4 flex items-center space-x-2">
                    <span
                      className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                        contact.status === "new"
                          ? "bg-green-100 text-green-800"
                          : "bg-gray-100 text-gray-800"
                      }`}
                    >
                      {contact.status === "new" ? "New" : "Replied"}
                    </span>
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

export default ManageMyContacts;
