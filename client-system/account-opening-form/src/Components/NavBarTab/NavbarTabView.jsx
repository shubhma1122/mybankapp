import { Box, Button } from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";

const NavbarTabView = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const isAccountOpeningActive = location.pathname === "/";
  const isCaseCompleteActive = location.pathname === "/casecomplete";

  return (
    <Box
      sx={{
        display: "flex",
        mt: 3,
        ml: 15,
        // ml: 4,
        width: "20vw",
        height: "3.8vh",
        padding: "0.19vh",
        alignItems: "center",
        borderRadius: "0.74vh",
        background: "rgba(118, 118, 128, 0.12)",
        fontFamily: "Mulish",
        position: "relative",
        // zIndex: 10,
      }}
    >
      <Button
        onClick={() => navigate("/account")}
        sx={{
          height: "3.43vh",
          padding: "0.37vh",
          justifyContent: "center",
          alignItems: "center",
          color: "black",
          backgroundColor: isAccountOpeningActive ? "white" : "transparent",
          borderRadius: "0.56vh",
          flex: 1,
          textTransform: "none",
          fontSize: "1.57vh",
          fontWeight: "bold",
          "&:hover": {
            backgroundColor: isAccountOpeningActive
              ? "white"
              : "rgba(255, 255, 255, 0.1)",
          },
        }}
      >
        Account Opening
      </Button>

      <Button
        onClick={() => navigate("/casecomplete")}
        sx={{
          height: "3.43vh",
          padding: "0.37vh",
          justifyContent: "center",
          alignItems: "center",
          color: "black",
          backgroundColor: isCaseCompleteActive ? "white" : "transparent",
          borderRadius: "0.56vh",
          flex: 1,
          textTransform: "none",
          fontSize: "1.57vh",
          fontWeight: "bold",
          "&:hover": {
            backgroundColor: isCaseCompleteActive
              ? "white"
              : "rgba(255, 255, 255, 0.1)",
          },
        }}
      >
        Case Complete
      </Button>
    </Box>
  );
};

export default NavbarTabView;
