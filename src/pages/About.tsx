import { motion } from "framer-motion";
import { Camera, Heart, Award, Coffee } from "lucide-react";
import React from "react";

const team = [
  {
    name: "John Doe",
    role: "Lead Photographer",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e",
    bio: "Specializing in wedding and portrait photography with over 10 years of experience.",
  },
  {
    name: "Jane Smith",
    role: "Creative Director",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80",
    bio: "Award-winning photographer with a passion for capturing genuine emotions.",
  },
  {
    name: "Mike Johnson",
    role: "Event Photographer",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
    bio: "Expert in event photography, bringing stories to life through his lens.",
  },
];

export default function About() {
  return (
    <div className="py-12 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            About Our Studio
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We are a team of passionate photographers dedicated to capturing
            life's most precious moments with creativity and excellence.
          </p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {[
            { icon: Camera, label: "Photos Taken", value: "50K+" },
            { icon: Heart, label: "Happy Clients", value: "1000+" },
            { icon: Award, label: "Awards Won", value: "25+" },
            { icon: Coffee, label: "Coffee Consumed", value: "∞" },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="backdrop-blur-md bg-white/30 rounded-2xl p-6 text-center"
            >
              <stat.icon className="h-8 w-8 mx-auto text-purple-600 mb-4" />
              <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
              <p className="text-gray-600">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Team Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">
            Meet Our Team
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="backdrop-blur-md bg-white/30 rounded-2xl p-6 text-center"
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {member.name}
                </h3>
                <p className="text-purple-600 mb-4">{member.role}</p>
                <p className="text-gray-600">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mission Statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="backdrop-blur-md bg-white/30 rounded-2xl p-8 text-center"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            To create timeless photographs that capture the essence of every
            moment, telling stories that will be cherished for generations to
            come. We believe in the power of photography to preserve memories
            and emotions, making them last forever.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
