import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { useNavigate } from "react-router-dom";
import React from "react";

type GalleryItem = {
  id: number;
  title: string;
  image: string;
  category: string;
  likes: number;
  photos: string[];
};

const galleries: GalleryItem[] = [
  {
    id: 1,
    title: "Wedding Stories",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552",
    category: "Wedding",
    likes: 245,
    photos: [
      "https://images.unsplash.com/photo-1523755231516-e43fd2e8dca5",
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab",
      "https://images.unsplash.com/photo-1523755231516-e43fd2e8dca5",
    ],
  },
  {
    id: 2,
    title: "Portrait Collection",
    image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc",
    category: "Portrait",
    likes: 189,
    photos: [
      "https://images.unsplash.com/photo-1534126511673-b6899657816a",
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2",
      "https://images.unsplash.com/photo-1523755231516-e43fd2e8dca5",
    ],
  },
  {
    id: 3,
    title: "Wedding Stories",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552",
    category: "Wedding",
    likes: 245,
    photos: [
      "https://images.unsplash.com/photo-1523755231516-e43fd2e8dca5",
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab",
      "https://images.unsplash.com/photo-1523755231516-e43fd2e8dca5",
    ],
  },
  {
    id: 4,
    title: "Portrait Collection",
    image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc",
    category: "Portrait",
    likes: 189,
    photos: [
      "https://images.unsplash.com/photo-1534126511673-b6899657816a",
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2",
      "https://images.unsplash.com/photo-1523755231516-e43fd2e8dca5",
    ],
  },
  {
    id: 5,
    title: "Wedding Stories",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552",
    category: "Wedding",
    likes: 245,
    photos: [
      "https://images.unsplash.com/photo-1523755231516-e43fd2e8dca5",
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab",
      "https://images.unsplash.com/photo-1523755231516-e43fd2e8dca5",
    ],
  },
  {
    id: 6,
    title: "Portrait Collection",
    image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc",
    category: "Portrait",
    likes: 189,
    photos: [
      "https://images.unsplash.com/photo-1534126511673-b6899657816a",
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2",
      "https://images.unsplash.com/photo-1523755231516-e43fd2e8dca5",
    ],
  },
];

export default function Gallery() {
  const navigate = useNavigate();

  return (
    <div className="py-12 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold text-gray-900 mb-4"
          >
            Our Gallery
          </motion.h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Explore our diverse collection of photographs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {galleries.map((gallery, index) => (
            <motion.div
              key={gallery.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-2xl cursor-pointer"
              onClick={() => navigate(`/gallery/${gallery.id}`)}
            >
              <div className="aspect-w-3 aspect-h-4">
                <img
                  src={gallery.image}
                  alt={gallery.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-xl font-semibold text-white mb-2">
                    {gallery.title}
                  </h3>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-white/80">
                      {gallery.category}
                    </span>
                    <div className="flex items-center space-x-1">
                      <Heart className="h-4 w-4 text-pink-500" />
                      <span className="text-sm text-white/80">
                        {gallery.likes}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
