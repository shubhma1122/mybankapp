import React from "react";
import { Box, Button } from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";
import useWindow from "../../../customHooks/useWindow";

const TabNavigation = () => {
  let location = useLocation();
  const navigate = useNavigate();
  const xy = useWindow();

  // Check current route
  const isCaseManagerActive =
    location.pathname.toLowerCase().includes("/casemanager") ||
    location.pathname.toLowerCase().includes("/casesummary");

  const isRuleEngineActive = location.pathname.toLowerCase() === "/ruleengine";

  return (
    <Box
      sx={{
        display: "flex",
        width: xy.x > 1290 ? "20vw" : "35vw", // 381px converted to vw
        height: "3.8vh", // 41px converted to vh
        padding: "0.19vh", // 2px converted to vh
        alignItems: "center",
        borderRadius: "0.74vh", // 8px converted to vh
        background: "rgba(118, 118, 128, 0.12)",
        fontFamily: "Mulish",
      }}
    >
      <Button
        onClick={() => navigate("/casesummary")}
        sx={{
          display: "flex",
          height: "3.43vh", // 37px converted to vh
          padding: "0.37vh", // 4px converted to vh
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          color: "black",
          backgroundColor: isCaseManagerActive ? "white" : "transparent",
          borderRadius: "0.56vh", // 6px converted to vh
          flex: 1,
          textTransform: "none",
          fontSize: "1.57vh", // 15px converted to vh
          fontWeight: "bold",
          "&:hover": {
            backgroundColor: isCaseManagerActive
              ? "white"
              : "rgba(255, 255, 255, 0.1)",
          },
        }}
      >
        Case Manager
      </Button>
      <Button
        onClick={() => navigate("/ruleengine")}
        sx={{
          display: "flex",
          height: "3.43vh", // 37px converted to vh
          padding: "0.37vh", // 4px converted to vh
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          color: "black",
          backgroundColor: isRuleEngineActive ? "white" : "transparent",
          borderRadius: "0.56vh", // 6px converted to vh
          flex: 1,
          textTransform: "none",
          fontSize: "1.57vh", // 15px converted to vh
          fontWeight: "bold",
          "&:hover": {
            backgroundColor: isRuleEngineActive
              ? "white"
              : "rgba(255, 255, 255, 0.1)",
          },
        }}
      >
        Rules Manager
      </Button>
    </Box>
  );
};

export default TabNavigation;
