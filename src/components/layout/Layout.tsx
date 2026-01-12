import React from "react";
import { useLocation } from "react-router-dom";
import { Header } from "./Header";
import SimpleFooter from "./Footers";


interface LayoutProps {
  children: React.ReactNode;
}
const Layout = ({ children }: LayoutProps) => {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith("/admin");
  const isUserRoute = location.pathname.startsWith("/user");
  return (
    <div>
      {!isAdminRoute && !isUserRoute && <Header />}
      {children}
      {!isAdminRoute && !isUserRoute && <SimpleFooter />}
    </div>
  );
};

export default Layout;
