import { motion } from "framer-motion";
import { Heart, Star, Award, Shield, Clock, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import image1 from "../assets/image7.webp"
import React from "react";
import ShuffleHero from "./SuffelGallery";
import TeamSection from "../components/UI/teamSection";
import Faq from "../components/UI/faq";

function Home() {
  const team = [
    {
      name: "Sarah Johnson",
      role: "Lead Photographer",
      image:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80",
      bio: "Specializing in wedding and portrait photography with over 10 years of experience.",
    },
    {
      name: "Michael Chen",
      role: "Creative Director",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80",
      bio: "Award-winning photographer with a unique eye for composition and lighting.",
    },
    {
      name: "Emily Rodriguez",
      role: "Event Photographer",
      image:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80",
      bio: "Capturing the perfect moments at corporate events and celebrations.",
    },
  ];

  const testimonials = [
    {
      name: "Jessica & Tom",
      image:
        "https://images.unsplash.com/photo-1523824921871-d6f1a15151f1?auto=format&fit=crop&q=80",
      quote:
        "They captured our wedding day perfectly. Every photo tells a story!",
      event: "Wedding Photography",
    },
    {
      name: "David Miller",
      image:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80",
      quote: "Professional, creative, and exceeded all our expectations.",
      event: "Corporate Event",
    },
    {
      name: "The Wilson Family",
      image:
        "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&q=80",
      quote: "Amazing family portraits that well cherish forever",
      event: "Family Session",
    },
  ];

  const successStories = [
    {
      title: "Dream Wedding",
      image:
        "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80",
      description: "A magical day captured in timeless photographs.",
    },
    {
      title: "Corporate Excellence",
      image:
        "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80",
      description: "Professional event coverage that exceeded expectations.",
    },
    {
      title: "Family Memories",
      image:
        "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&q=80",
      description: "Beautiful family portraits that tell your story.",
    },
  ];

  return (
    <div className="min-h-screen pt-16">
      <section className="relative pt-16 h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={image1}
            alt="Wedding Photography"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative text-center text-white"
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            Capture Your Perfect Moments
          </h1>
          <p className="text-xl md:text-2xl mb-8">
            Professional photography for your special occasions
          </p>
          <button className="px-8 py-3 bg-purple-500 text-white rounded-lg text-lg hover:bg-purple-700 transition-colors">
            Book Now
          </button>
        </motion.div>
      </section>
      {/* Why Choose Us Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold mb-4">Why Choose Us</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Experience excellence in photography with our professional team
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Award,
                title: "Award Winning",
                text: "Recognized for excellence in photography",
              },
              {
                icon: Shield,
                title: "Professional Team",
                text: "Experienced and dedicated photographers",
              },
              {
                icon: Clock,
                title: "Timely Delivery",
                text: "Quick turnaround on all projects",
              },
              {
                icon: Zap,
                title: "Modern Equipment",
                text: "Latest photography gear and technology",
              },
              {
                icon: Heart,
                title: "Passionate Service",
                text: "We love what we do",
              },
              {
                icon: Star,
                title: "Quality Guaranteed",
                text: "Satisfaction guaranteed on every shoot",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-6 rounded-lg shadow-lg text-center"
              >
                <item.icon className="w-12 h-12 text-purple-500 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Bento Gallery */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold mb-4">Our Gallery</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Explore our diverse portfolio of photography work
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[200px]">
            {[
              {
                url: "https://images.unsplash.com/photo-1519741497674-611481863552",
                span: "md:col-span-2 md:row-span-2",
              },
              {
                url: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc",
              },
              {
                url: "https://images.unsplash.com/photo-1519225421980-715cb0215aed",
              },
              {
                url: "https://images.unsplash.com/photo-1469371670807-013ccf25f16a",
                span: "md:col-span-2",
              },
              {
                url: "https://images.unsplash.com/photo-1509927083803-4bd519298ac4",
              },
              {
                url: "https://images.unsplash.com/photo-1502759683299-cdcd6974244f?auto=format&fit=crop&q=80",
              },
            ].map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: index * 0.1 }}
                className={`relative group overflow-hidden rounded-lg ${
                  image.span || ""
                }`}
              >
                <img
                  src={`${image.url}?auto=format&fit=crop&q=80`}
                  alt={`Gallery Image ${index + 1}`}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <Link
                    to="/gallery"
                    className="text-white text-lg font-semibold hover:underline"
                  >
                    View Gallery
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
        <ShuffleHero/>
        <Faq/>
      {/* Team Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold mb-4">Meet Our Team</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Professional photographers dedicated to capturing your special
              moments
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-lg shadow-lg overflow-hidden"
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-64 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{member.name}</h3>
                  <p className="text-purple-500 mb-4">{member.role}</p>
                  <p className="text-gray-600">{member.bio}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
       {/* <TeamSection/> */}
     
     
      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold mb-4">Client Testimonials</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              What our clients say about their experience with us
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-gray-50 rounded-lg p-6 shadow-lg"
              >
                <div className="flex items-center mb-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h3 className="font-semibold">{testimonial.name}</h3>
                    <p className="text-sm text-gray-500">{testimonial.event}</p>
                  </div>
                </div>
                <p className="text-gray-600 italic">"{testimonial.quote}"</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold mb-4">Success Stories</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Real stories from our amazing clients
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {successStories.map((story, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-lg shadow-lg overflow-hidden"
              >
                <img
                  src={story.image}
                  alt={story.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{story.title}</h3>
                  <p className="text-gray-600">{story.description}</p>
                  <Link
                    to="/gallery"
                    className="inline-block mt-4 text-purple-500 hover:text-purple-400"
                  >
                    View Gallery →
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

     
    </div>
  );
}

export default Home;
