import React, { useEffect, useState } from "react";
import { useLocation, Outlet, Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {
  return <Outlet />;
}

export default ProtectedRoute;
