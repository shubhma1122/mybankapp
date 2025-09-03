import React from "react";
import { Box } from "@mui/material";
import Navbar from "../Navbar";
import NavbarTabView from "../NavBarTab/NavbarTabView";
import { Outlet } from "react-router-dom";

const Layout = () => {
  return (
    <>
      <Navbar />
      <NavbarTabView />
      <Box sx={{ mt: "10px", px: 2 }}>
        <Outlet />{" "}
      </Box>
    </>
  );
};

export default Layout;
