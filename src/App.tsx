import { Routes, Route, useLocation } from "react-router-dom";
import React from "react";
import AdminLayout from "./components/layout/AdminLayout";
import Layout from "./components/layout/Layout";
import SignUp from "./pages/Signup";
import GalleryDetails from "./pages/GalleryDetails";
import PhotoDetails from "./pages/PhotoDetails";
import SplashCursor from "./Functions/SplashCursor";
import UserLayout from "./components/layout/UserLayout";
import UserManageBookings from "./pages/user/ManageBookings";
import ManageMyContacts from "./pages/user/ManageContacts";
import ManageMyGalleries from "./pages/user/ManageGalleries";
import ManageMyPhotos from "./pages/user/ManagePhotos";
import ManageMyQueries from "./pages/user/ManageQueries";
import MySettings from "./pages/user/Settings";

// Lazy load pages
const Home = React.lazy(() => import("./pages/Home"));
const About = React.lazy(() => import("./pages/About"));
const Gallery = React.lazy(() => import("./pages/Gallery"));
const Photos = React.lazy(() => import("./pages/Photos"));
const Contact = React.lazy(() => import("./pages/Contact"));
const Login = React.lazy(() => import("./pages/Login"));
const AdminDashboard = React.lazy(() => import("./pages/admin/Dashboard"));
const ManagePhotos = React.lazy(() => import("./pages/admin/ManagePhotos"));
const ManageGalleries = React.lazy(
  () => import("./pages/admin/ManageGalleries")
);
const ManageContacts = React.lazy(() => import("./pages/admin/ManageContacts"));
const ManageBookings = React.lazy(() => import("./pages/admin/ManageBookings"));
const ManageQueries = React.lazy(() => import("./pages/admin/ManageQueries"));
const AdminSettings = React.lazy(() => import("./pages/admin/Settings"));

function App() {
  const location = useLocation(); // Now inside Router context ✅

  const isAdminRoute = location.pathname.startsWith("/admin");
  const isUserRoute = location.pathname.startsWith("/user");

  return (
    <>
      {!isAdminRoute && !isUserRoute && <SplashCursor />}
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
        <React.Suspense
          fallback={
            <div className="flex items-center justify-center min-h-screen">
              <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-indigo-500"></div>
            </div>
          }
        >
          <Layout>
            <main>
              <Routes>
                {/* Public Routes */}
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/gallery" element={<Gallery />} />
                <Route path="/gallery/:id" element={<GalleryDetails />} />
                <Route path="/photos" element={<Photos />} />
                <Route path="/photo/:id" element={<PhotoDetails />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<SignUp />} />

                {/* Admin Routes */}
                <Route path="/admin" element={<AdminLayout />}>
                  <Route index element={<AdminDashboard />} />
                  <Route path="manage/photos" element={<ManagePhotos />} />
                  <Route
                    path="manage/galleries"
                    element={<ManageGalleries />}
                  />
                  <Route path="manage/contacts" element={<ManageContacts />} />
                  <Route path="manage/bookings" element={<ManageBookings />} />
                  <Route path="manage/queries" element={<ManageQueries />} />
                  <Route path="settings" element={<AdminSettings />} />
                </Route>

                {/* User Routes */}
                <Route path="/user" element={<UserLayout />}>
                  <Route index element={<ManageMyPhotos />} />
                  <Route
                    path="manage/galleries"
                    element={<ManageMyGalleries />}
                  />
                  <Route
                    path="manage/contacts"
                    element={<ManageMyContacts />}
                  />
                  <Route
                    path="manage/bookings"
                    element={<UserManageBookings />}
                  />
                  <Route path="manage/queries" element={<ManageMyQueries />} />
                  <Route path="settings" element={<MySettings />} />
                </Route>
              </Routes>
            </main>
          </Layout>
        </React.Suspense>
      </div>
    </>
  );
}

export default App;
