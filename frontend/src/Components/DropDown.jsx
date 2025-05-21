import React, { useState } from "react";
import { Button, Menu, MenuItem, Avatar, Box } from "@mui/material";
import PersonIcon from "@mui/icons-material/Person";
import downArrow from "../Assests/downArrow.svg";
import profileIcon from "../Assests/profileIcon.svg";
import { useNavigate } from "react-router-dom";

const UserDropdown = () => {
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const handleMouseOver = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMouseLeave = () => {
    setAnchorEl(null);
  };

  console.log(process.env.REACT_APP_BASE_URL);

  const handleLogout = async () => {
    const res = await fetch(`${process.env.REACT_APP_BASE_URL}/auth/logout`, {
      method: "POST",
      credentials: "include",
    });
    const resData = await res.json();
    // console.log("resData", resData);

    if (res.status === 200 && resData.message === "Logged out") {
      navigate("/");
    }
    setAnchorEl(null);
  };

  return (
    <Box onMouseLeave={handleMouseLeave} style={{ marginRight: "2.5vw" }}>
      <Button
        aria-controls={open ? "user-menu" : undefined}
        aria-haspopup="true"
        aria-expanded={open ? "true" : undefined}
        onMouseOver={handleMouseOver}
        sx={{
          textTransform: "none",
          color: "inherit",
          display: "flex",
          alignItems: "center",
          color: "black",
          gap: "5px",
        }}
      >
        {/* <Avatar sx={{ width: 30, height: 30, bgcolor: '' }}> */}
        <img src={profileIcon} style={{ height: "30px" }} />
        {/* </Avatar> */}

        <img src={downArrow} style={{ height: "20px" }} alt="downArrow" />
      </Button>
      <Menu
        id="user-menu"
        anchorEl={anchorEl}
        open={open}
        MenuListProps={{
          "aria-labelledby": "user-button",
          onMouseLeave: handleMouseLeave,
          sx: { minWidth: "120px", padding: "4px 0" },
        }}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "right",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
        sx={{
          "& .MuiPaper-root": {
            borderRadius: "4px",
            boxShadow: "0px 2px 8px rgba(0,0,0,0.15)",
            marginTop: "4px",
          },
        }}
      >
        <MenuItem onClick={handleLogout} sx={{ fontSize: "0.875rem" }}>
          Logout
        </MenuItem>
      </Menu>
    </Box>
  );
};

export default UserDropdown;
