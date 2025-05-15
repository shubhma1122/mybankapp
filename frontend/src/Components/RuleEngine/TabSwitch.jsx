import React from "react";
import { Box, Button } from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";

const TabNavigation = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Check current route
  const isCaseManagerActive = ['/caseSummary','/caseManager'].includes(location.pathname) ;
  const isRuleEngineActive = location.pathname === '/ruleEngine';
  
  return (
    <Box
      sx={{
        display: "flex",
        width: "381px",
        height: "41px",
        padding: "2px",
        alignItems: "center",
        borderRadius: "8px",
        background: "rgba(118, 118, 128, 0.12)",
      }}
    >
      <Button
        onClick={() => navigate('/caseSummary')}
        sx={{
          display: "flex",
          height: "37px",
          padding: "4px",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          color: "black",
          backgroundColor: isCaseManagerActive ? "white" : "transparent",
          borderRadius: "6px",
          flex: 1,
          textTransform: "none",
          fontSize: "15px",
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
        onClick={() => navigate("/ruleEngine")}
        sx={{
          display: "flex",
          height: "37px",
          padding: "4px",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          color: "black",
          backgroundColor: isRuleEngineActive ? "white" : "transparent",
          borderRadius: "6px",
          flex: 1,
          textTransform: "none",
          fontSize: "15px",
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
