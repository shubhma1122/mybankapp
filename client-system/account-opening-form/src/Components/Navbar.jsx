import React from "react";
import B_SECURE from "../Assests/B_SECURE.svg";
import { AppBar, Box, Toolbar, Tabs, Tab } from "@mui/material";

const Navbar = () => {
  return (
    <AppBar
      position="static"
      sx={{
        background: "white",
        height: "52px",
        boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
        borderBottom: "1px solid #eee",
        width: "100%",
        padding: "0 0 0 5%",
        zIndex: "1100",
        display: "flex",
        justifyContent: "center",
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <img src={B_SECURE} alt="Logo" style={{ height: "40px" }} />
      </Box>
    </AppBar>
  );
};

export default Navbar;
