import { motion } from "framer-motion";
import { Plus, Edit, Trash2, Image } from "lucide-react";
import React from "react";

function ManageMyGalleries() {
  const galleries = [
    {
      id: "1",
      title: "Wedding Collection",
      photoCount: 124,
      coverImage:
        "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80",
    },
    {
      id: "2",
      title: "Portrait Sessions",
      photoCount: 89,
      coverImage:
        "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80",
    },
    {
      id: "3",
      title: "Family Shoots",
      photoCount: 56,
      coverImage:
        "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&q=80",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50  pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="md:flex md:items-center md:justify-between py-6">
          <h2 className="text-2xl font-bold text-gray-900">Manage Galleries</h2>
          <button className="mt-4 md:mt-0 inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700">
            <Plus className="h-4 w-4 mr-2" />
            Create Gallery
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {galleries.map((gallery) => (
            <motion.div
              key={gallery.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-white rounded-lg shadow-lg overflow-hidden"
            >
              <div className="relative">
                <img
                  src={gallery.coverImage}
                  alt={gallery.title}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                  <div className="flex items-center text-white">
                    <Image className="h-5 w-5 mr-2" />
                    <span>{gallery.photoCount} photos</span>
                  </div>
                </div>
              </div>
              <div className="p-4">
                <h3 className="text-lg font-medium text-gray-900">
                  {gallery.title}
                </h3>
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

export default ManageMyGalleries;
