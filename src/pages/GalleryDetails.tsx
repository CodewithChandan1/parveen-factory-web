import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import React from "react";

type GalleryItem = {
  id: number;
  title: string;
  photos: string[];
};

const galleries: GalleryItem[] = [
  {
    id: 1,
    title: "Wedding Stories",
    photos: [
      "https://images.unsplash.com/photo-1523755231516-e43fd2e8dca5",
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab",
      "https://images.unsplash.com/photo-1523755231516-e43fd2e8dca5",
    ],
  },
  {
    id: 2,
    title: "Portrait Collection",
    photos: [
      "https://images.unsplash.com/photo-1534126511673-b6899657816a",
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2",
      "https://images.unsplash.com/photo-1523755231516-e43fd2e8dca5",
    ],
  },
  {
    id: 3,
    title: "Wedding Stories",
    photos: [
      "https://images.unsplash.com/photo-1523755231516-e43fd2e8dca5",
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab",
      "https://images.unsplash.com/photo-1523755231516-e43fd2e8dca5",
    ],
  },
  {
    id: 4,
    title: "Portrait Collection",
    photos: [
      "https://images.unsplash.com/photo-1534126511673-b6899657816a",
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2",
      "https://images.unsplash.com/photo-1523755231516-e43fd2e8dca5",
    ],
  },
  {
    id: 5,
    title: "Wedding Stories",
    photos: [
      "https://images.unsplash.com/photo-1523755231516-e43fd2e8dca5",
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab",
      "https://images.unsplash.com/photo-1523755231516-e43fd2e8dca5",
    ],
  },
  {
    id: 6,
    title: "Portrait Collection",
    photos: [
      "https://images.unsplash.com/photo-1534126511673-b6899657816a",
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2",
      "https://images.unsplash.com/photo-1523755231516-e43fd2e8dca5",
    ],
  },
];

export default function GalleryDetails() {
  const { id } = useParams<{ id: string }>();
  const gallery = galleries.find((g) => g.id === parseInt(id || ""));

  if (!gallery) {
    return <p className="text-center text-red-500">Gallery not found!</p>;
  }

  return (
    <div className="min-h-screen bg-gray-100 py-12 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">
          {gallery.title}
        </h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {gallery.photos.map((photo, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="relative overflow-hidden rounded-lg"
            >
              <img
                src={photo}
                alt={`Photo ${index + 1}`}
                className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
