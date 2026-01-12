import { motion } from "framer-motion";
import { Upload, Trash2, Edit, Search } from "lucide-react";
import React from "react";

function ManageMyPhotos() {
  const photos = [
    {
      id: "1",
      title: "Wedding Ceremony",
      url: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80",
      category: "Wedding",
    },
    {
      id: "2",
      title: "Portrait Session",
      url: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80",
      category: "Portrait",
    },
    {
      id: "3",
      title: "Family Photo",
      url: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&q=80",
      category: "Family",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50  pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="md:flex md:items-center md:justify-between py-6">
          <h2 className="text-2xl font-bold text-gray-900">Manage Photos</h2>
          <button className="mt-4 md:mt-0 inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700">
            <Upload className="h-4 w-4 mr-2" />
            Upload Photos
          </button>
        </div>

        {/* Search and Filter */}
        <div className="mt-4 bg-white p-4 rounded-lg shadow">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search photos..."
              className="pl-10 w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
            />
          </div>
        </div>

        {/* Photos Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {photos.map((photo) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-white rounded-lg shadow overflow-hidden"
            >
              <div className="relative aspect-w-16 aspect-h-9">
                <img
                  src={photo.url}
                  alt={photo.title}
                  className="w-full h-48 object-cover"
                />
              </div>
              <div className="p-4">
                <h3 className="text-lg font-medium text-gray-900">
                  {photo.title}
                </h3>
                <p className="text-sm text-gray-500">{photo.category}</p>
                <div className="mt-4 flex justify-end space-x-2">
                  <button className="p-2 text-gray-400 hover:text-indigo-600">
                    <Edit className="h-5 w-5" />
                  </button>
                  <button className="p-2 text-gray-400 hover:text-red-600">
                    <Trash2 className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ManageMyPhotos;
