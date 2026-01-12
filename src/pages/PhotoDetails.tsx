import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Download } from "lucide-react";
import React from "react";

const photos = [
  "https://images.unsplash.com/photo-1523755231516-e43fd2e8dca5",
  "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab",
  "https://images.unsplash.com/photo-1519985176271-adb1088fa94c",
  "https://images.unsplash.com/photo-1534126511673-b6899657816a",
  "https://images.unsplash.com/photo-1544005313-94ddf0286df2",
  "https://images.unsplash.com/photo-1517841905240-472988babdf9",
];

export default function PhotoDetails() {
  const { id } = useParams<{ id: string }>();
  const photo = photos[parseInt(id || "0")];

  const downloadImage = () => {
    const link = document.createElement("a");
    link.href = photo;
    link.download = `photo-${id}.jpg`;
    link.click();
  };

  if (!photo) {
    return <p className="text-center text-red-500">Photo not found!</p>;
  }

  return (
    <div className="min-h-svh flex items-center justify-center  pt-16">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative max-w-4xl w-full bg-white p-4 rounded-lg shadow-lg"
      >
        <img src={photo} alt={`Photo ${id}`} className="w-full rounded-lg h-[500px] object-cover" />
        <div className="mt-4 flex justify-between items-center">
          <button
            onClick={downloadImage}
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700"
          >
             <Download/>
          </button>
          <a href="/" className="text-gray-600 hover:text-indigo-600 ">
            Back to Gallery
          </a>
        </div>
      </motion.div>
    </div>
  );
}
