import React, { useState } from "react";
import { Button, Menu, MenuItem, Avatar, Box } from "@mui/material";
import PersonIcon from "@mui/icons-material/Person";
import downArrow from "../Assests/downArrow.svg";
import profileIcon from "../Assests/profileIcon.svg";
import { useNavigate } from "react-router-dom";
import ErrorToaster from "../Components/SharedComponents/Toast/ErrorToaster";

const UserDropdown = () => {
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const handleToggle = (event) => {
    // Toggle the menu - if open, close it; if closed, open it
    if (open) {
      setAnchorEl(null);
    } else {
      setAnchorEl(event.currentTarget);
    }
  };

  const handleClose = () => {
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
          localStorage.removeItem("role");
      navigate("/",{
        replace:true
      });
    }

    if (!res.ok) {
      if (res.status === 401) {
            localStorage.removeItem("role");
        ErrorToaster("Session Expired. Please login again !");
        navigate("/",{
          replace:true
        });
      }
    }



    setAnchorEl(null); // Close menu after logout
  };

  return (
    <Box style={{ marginRight: "2.5vw" }}>
      <Button
        aria-controls={open ? "user-menu" : undefined}
        aria-haspopup="true"
        aria-expanded={open ? "true" : undefined}
        onClick={handleToggle} // Changed from onMouseOver to onClick
        sx={{
          textTransform: "none",
          color: "inherit",
          display: "flex",
          alignItems: "center",
          color: "black",
          gap: "5px",
          // Add background color when menu is open
          backgroundColor: open ? "rgba(0, 0, 0, 0.08)" : "transparent",
          borderRadius: "4px",
          padding: "6px 8px",
          transition: "background-color 0.2s ease",
          "&:hover": {
            backgroundColor: open
              ? "rgba(0, 0, 0, 0.12)"
              : "rgba(0, 0, 0, 0.04)",
          },
        }}
      >
        <img src={profileIcon} style={{ height: "30px" }} />

        {/* Arrow with rotation and background change when open */}
        <img
          src={downArrow}
          style={{
            height: "20px",
            transition: "transform 0.2s ease, filter 0.2s ease",
            transform: open ? "rotate(180deg)" : "rotate(0deg)", // Rotate arrow when open
            filter: open ? "brightness(0.7)" : "brightness(1)", // Darken arrow when open
          }}
          alt="downArrow"
        />
      </Button>
      <Menu
        id="user-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose} // Handle clicking outside to close
        MenuListProps={{
          "aria-labelledby": "user-button",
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
