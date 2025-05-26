import React, { useEffect, useState } from "react";
import { useLocation, Outlet, Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {
  // const [isAuthenticated, setIsAuthenticated] = useState(null);
  // const { pathname } = useLocation();

  // const checkingValidCookies = async () => {
  //   try {
  //     const res = await fetch(`${process.env.REACT_APP_BASE_URL}/api/v1/cases`, {
  //       method: "GET",
  //       credentials: "include",
  //     });

  //     if (!res.ok) {
  //       setIsAuthenticated(false);
  //     } else {
  //       setIsAuthenticated(true);
  //     }
  //   } catch (err) {
  //     // console.log(err);
  //     setIsAuthenticated(false);
  //   }
  // };

  // useEffect(() => {
  //   checkingValidCookies();
  // }, [pathname]);

  // if (isAuthenticated === null) {
  //   return <p>Loading</p>;
  // }

  // if (isAuthenticated === false) {
  //   return <Navigate to="/" replace />;
  // }

  return <Outlet />;
}

export default ProtectedRoute;
