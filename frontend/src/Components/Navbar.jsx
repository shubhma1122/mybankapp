import React from "react";
import { AppBar, Toolbar, Typography, Box } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import logo from "../Assests/BargadLogo.png";
import { useLocation } from "react-router-dom";
import LogoutBTN from "../Components/RuleEngine/LogoutBTN";
import { useNavigate } from "react-router-dom";
import DropDown from "../Components/DropDown";
import B_SECURE from "../Assests/B_SECURE.svg";
import { useState } from "react";
import ChangePasswordDialog from "../Components/SharedComponents/ChangePasswordDialogBox";

const Navbar = () => {
  const theme = useTheme();
  const location = useLocation();
  let display =
    location.pathname == "/" || location.pathname == "/" ? false : true;

  const [changePasswordDialogBox, setChangePasswordDailogBox] = useState(false);

  const handleOpenChangePasswordDailog = () => setChangePasswordDailogBox(true);
  const handleCloseChangePasswordDailog = () =>
    setChangePasswordDailogBox(false);

  return (
    <AppBar
      position="static"
      sx={{
        background: "white",
        height: "7.2vh",
        boxShadow: "none",
        width: "100%",
        padding: "0 0 0 5%",
        zIndex: "1000",
        display: "flex",
        justifyContent: "center",
        overflow: "hidden",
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
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <img
          // src={"https://whatsloan.com/assets/img/logo.svg"}
          src={B_SECURE}
          alt="Logo"
          // style={{ width: "150px", paddingTop: "10px", paddingLeft: "10px" }}
          style={{ height: "6vh" }}
        />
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
        {display && (
          <DropDown
            handleOpenChangePasswordDailog={handleOpenChangePasswordDailog}
          />
        )}
      </Box>
      {/* </Toolbar> */}
      <ChangePasswordDialog
        open={changePasswordDialogBox}
        onClose={handleCloseChangePasswordDailog}
      />
    </AppBar>
  );
};

export default Navbar;
