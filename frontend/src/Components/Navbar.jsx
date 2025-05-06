import React from "react";
import { AppBar, Toolbar, Typography, Box } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import logo from "../Assests/BargadLogo.png";
import { useLocation } from "react-router-dom";

const Navbar = () => {
  const theme = useTheme();
  const location=useLocation();
  console.log(location)

  return (
    <AppBar
      position="static"
      sx={{
        backgroundColor:"transparent",
        height: "64px",
        boxShadow: "none",
        width: "100%",
        padding: "1% 0 0 5%",
      }}
    >
      {/* <Toolbar
        sx={{
          backgroundColor: "#999",
          justifyContent: "space-between",
          padding: "0px",
          display: "flex",
          alignItems: "center",
        }}
      > */}
      <Box sx={{ display: "flex", alignItems: "center" }}>
        <img src={"https://whatsloan.com/assets/img/logo.svg"} alt="Logo" style={{ width: "150px" , paddingTop:"10px" , paddingLeft:"10px" }} />
        {/* <Typography
          sx={{
            marginLeft: "8px",
            fontWeight: "bold",
            fontSize: "1.5rem",
            color: "#000",
          }}
        >
          Bargad.ai
        </Typography> */}
      </Box>
      {/* </Toolbar> */}
    </AppBar>
  );
};

export default Navbar;
