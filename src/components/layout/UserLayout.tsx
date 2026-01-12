
import  { useState } from "react";
import { Link, Outlet } from "react-router-dom";
import React from "react";

import {
  Camera,
  Calendar,
  Images,
  Users,
  MessageSquare,
  LogOut,
  Menu,
} from "lucide-react";

const UserLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Mobile Navbar (Separate from Sidebar) */}
      <div className="md:hidden bg-white shadow p-4 flex justify-between items-center w-full fixed top-0 left-0 z-50">
        <button onClick={() => setIsSidebarOpen(true)}>
          <Menu className="h-6 w-6 text-gray-700" />
        </button>
        <Link to="/user" className="flex items-center space-x-2">
          <Camera className="h-8 w-8 text-indigo-600" />
          <span className="text-xl font-bold">User Panel</span>
        </Link>
      </div>

      {/* Sidebar (Initially Hidden on Mobile) */}
      <aside
        className={`fixed top-0 left-0 h-full w-64 bg-white shadow-lg transition-transform transform z-50
          ${
            isSidebarOpen ? "translate-x-0" : "-translate-x-full"
          } md:translate-x-0 md:block`}
      >
        <div className="p-4 border-b flex justify-between items-center">
          <Link to="/user" className="flex items-center space-x-2">
            <Camera className="h-8 w-8 text-indigo-600" />
            <span className="text-xl font-bold">User Panel</span>
          </Link>
          {/* Close Button for Mobile */}
          <button onClick={() => setIsSidebarOpen(false)} className="md:hidden">
            ✕
          </button>
        </div>

        <nav className="p-4">
          <ul className="space-y-2">
            <li>
              <Link
                to="/user/manage/bookings"
                className="flex items-center space-x-2 p-2 hover:bg-gray-100 rounded-lg"
              >
                <Calendar className="h-5 w-5" />
                <span>Bookings</span>
              </Link>
            </li>
            <li>
              <Link
                to="/user/manage/galleries"
                className="flex items-center space-x-2 p-2 hover:bg-gray-100 rounded-lg"
              >
                <Images className="h-5 w-5" />
                <span>Gallery</span>
              </Link>
            </li>
         
            <li>
              <Link
                to="/user/manage/contacts"
                className="flex items-center space-x-2 p-2 hover:bg-gray-100 rounded-lg"
              >
                <Users className="h-5 w-5" />
                <span>Contacts</span>
              </Link>
            </li>
            <li>
              <Link
                to="/user/manage/queries"
                className="flex items-center space-x-2 p-2 hover:bg-gray-100 rounded-lg"
              >
                <MessageSquare className="h-5 w-5" />
                <span>Queries</span>
              </Link>
            </li>
            <li>
              <Link
                to="/user/settings"
                className="flex items-center space-x-2 p-2 hover:bg-gray-100 rounded-lg"
              >
                <MessageSquare className="h-5 w-5" />
                <span>Settings</span>
              </Link>
            </li>
          </ul>

          <div className="absolute bottom-4 left-4 right-4">
            <button className="flex items-center space-x-2 text-red-600 p-2 w-full hover:bg-red-50 rounded-lg">
              <LogOut className="h-5 w-5" />
              <span>Logout</span>
            </button>
          </div>
        </nav>
      </aside>

      {/* Main Content (Push Down on Mobile to Avoid Navbar Overlap) */}
      <main className="md:ml-64 flex-1 p-8 mt-16 md:mt-0">
        <Outlet />
      </main>

      {/* Overlay for Mobile when Sidebar is Open */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        ></div>
      )}
    </div>
  );
};

export default UserLayout;
