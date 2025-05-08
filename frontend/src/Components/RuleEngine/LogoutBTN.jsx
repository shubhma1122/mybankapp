import React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from '@mui/material';
import LogoutIcon from "../../Assests/logout.png"

function LogoutBTN() {
  const navigate = useNavigate();

  const logoutHandler = async () => {
    const res = await fetch(`http://localhost:8003/auth/logout`, {
      method: "POST",
      credentials: "include",
    });
    const resData = await res.json();
    console.log("resData", resData);

    if (res.status === 200 && resData.message === "Logged out") {
      navigate("/login");
    }
  };

  return (
    <Button
      variant="contained"
      onClick={logoutHandler}
      disableElevation
      sx={{
        width: '110px',
        height: '25px',
        backgroundColor: '#2e3a5c', // Navy blue color from image
        borderRadius: '5px',
        textTransform: 'none',
        fontSize: '16px',
        padding: '2px 12px',
        '&:hover': {
          backgroundColor: '#253150', // Slightly darker shade on hover
        },
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px',
        marginRight:"40px",
      }}
    >
      <img 
        src={LogoutIcon} 
        alt="Logout icon" 
        style={{ 
          height: '16px',
          width: 'auto'
        }} 
      />
      <p>Log out</p>
      
    </Button>
  );
}

export default LogoutBTN;
