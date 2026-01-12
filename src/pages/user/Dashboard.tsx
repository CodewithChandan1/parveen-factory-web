import { Link } from "react-router-dom";
import React from "react";

import {
  Camera,
  Users,
  Calendar,
  Mail,
  Image,
  Grid,
  MessageSquare,
  Settings,
  TrendingUp,
  ChevronRight,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";


const data = [
  { name: "Jan", bookings: 4 },
  { name: "Feb", bookings: 3 },
  { name: "Mar", bookings: 6 },
  { name: "Apr", bookings: 8 },
  { name: "May", bookings: 7 },
  { name: "Jun", bookings: 9 },
];
function AdminDashboard() {
  const stats = [
    { label: "Total Bookings", value: "124", icon: Calendar, trend: "+12%" },
    { label: "Active Galleries", value: "38", icon: Grid, trend: "+5%" },
    { label: "Total Photos", value: "2,847", icon: Image, trend: "+18%" },
    { label: "New Messages", value: "28", icon: Mail, trend: "+7%" },
  ];

  const managementLinks = [
    {
      name: "Manage Photos",
      icon: Camera,
      path: "/admin/manage/photos",
      color: "bg-blue-500",
    },
    {
      name: "Manage Galleries",
      icon: Grid,
      path: "/admin/manage/galleries",
      color: "bg-purple-500",
    },
    {
      name: "Manage Contacts",
      icon: Users,
      path: "/admin/manage/contacts",
      color: "bg-pink-500",
    },
    {
      name: "Manage Bookings",
      icon: Calendar,
      path: "/admin/manage/bookings",
      color: "bg-green-500",
    },
    {
      name: "Manage Queries",
      icon: MessageSquare,
      path: "/admin/manage/queries",
      color: "bg-yellow-500",
    },
    {
      name: "Settings",
      icon: Settings,
      path: "/admin/settings",
      color: "bg-gray-500",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50  pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="md:flex md:items-center md:justify-between py-6">
          <div className="flex-1 min-w-0">
            <h2 className="text-2xl font-bold leading-7 text-gray-900 sm:text-3xl sm:truncate">
              Dashboard
            </h2>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-white overflow-hidden shadow rounded-lg"
            >
              <div className="p-5">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <stat.icon className="h-6 w-6 text-gray-400" />
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">
                        {stat.label}
                      </dt>
                      <dd className="flex items-baseline">
                        <div className="text-2xl font-semibold text-gray-900">
                          {stat.value}
                        </div>
                        <div className="ml-2 flex items-baseline text-sm font-semibold text-green-600">
                          <TrendingUp
                            className="self-center flex-shrink-0 h-5 w-5 text-green-500"
                            aria-hidden="true"
                          />
                          <span className="ml-1">{stat.trend}</span>
                        </div>
                      </dd>
                    </dl>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Management Links */}
        <div className="mt-8 grid gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {managementLinks.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className="relative group bg-white p-6 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-500 rounded-lg shadow hover:shadow-lg transition-shadow duration-200"
            >
              <div>
                <span
                  className={`inline-flex p-3 rounded-lg ${item.color} text-white`}
                >
                  <item.icon className="h-6 w-6" aria-hidden="true" />
                </span>
              </div>
              <div className="mt-4">
                <h3 className="text-lg font-medium">
                  <span className="absolute inset-0" aria-hidden="true" />
                  {item.name}
                </h3>
                <p className="mt-2 text-sm text-gray-500">
                  Manage and organize your {item.name.toLowerCase()}
                </p>
              </div>
              <span
                className="pointer-events-none absolute top-6 right-6 text-gray-300 group-hover:text-gray-400"
                aria-hidden="true"
              >
                <ChevronRight className="h-6 w-6" />
              </span>
            </Link>
          ))}
        </div>

        {/* Bookings Chart */}
        <div className="bg-white p-6 rounded-lg shadow-sm mb-8">
          <h2 className="text-xl font-semibold mb-4">Booking Trends</h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="bookings" fill="#4f46e5" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <h2 className="text-xl font-semibold mb-4">Recent Activity</h2>
          <div className="space-y-4">
            {[
              {
                icon: Calendar,
                text: "New booking from John Doe for Wedding Photography",
                time: "2 hours ago",
              },
              {
                icon: MessageSquare,
                text: "New inquiry about Family Portrait Session",
                time: "4 hours ago",
              },
              {
                icon: Image,
                text: 'Wedding album "Smith Wedding" uploaded',
                time: "5 hours ago",
              },
            ].map((activity, index) => (
              <div key={index} className="flex items-center">
                <activity.icon className="h-8 w-8 text-gray-400 mr-3" />
                <div>
                  <p className="text-gray-800">{activity.text}</p>
                  <p className="text-sm text-gray-500">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
