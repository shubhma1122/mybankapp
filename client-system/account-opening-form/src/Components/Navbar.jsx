import React from "react";
import B_SECURE from "../Assests/B_SECURE.svg";
import { AppBar, Box, Toolbar, Tabs, Tab } from "@mui/material";
import { Link, useLocation } from "react-router-dom";
import CaseCompleteComp from "../Components/CaseComplete/CaseCompletedContainer";
import AccountOpeningForm from "../App";

const Navbar = () => {
  const location = useLocation();

  const getValueFromPath = (path) => {
    if (path === "/casecomplete") return 1;
    return 0;
  };

  const [value, setValue] = React.useState(0);

  React.useEffect(() => {
    setValue(getValueFromPath(location.pathname));
  }, [location.pathname]);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <AppBar
      position="absolute"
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
        <Toolbar
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            px: { xs: 2, md: 6 },
          }}
        >
          <Tabs
            value={value}
            onChange={handleChange}
            textColor="primary"
            indicatorColor="primary"
            aria-label="navigation tabs"
            x={{
              "& .MuiTab-root": {
                textTransform: "none",
                fontSize: "16px",
                fontWeight: 700,
                fontFamily: "'Poppins', sans-serif",
                color: "#555",
                mx: 1.5,
              },
              "& .Mui-selected": {
                color: "#2e7d32",
                fontWeight: 600,
              },
              "& .MuiTabs-indicator": {
                height: "3px",
                borderRadius: "2px",
              },
            }}
          >
            <Tab
              label="Account Opening Form"
              component={Link}
              to="/"
              sx={{ textTransform: "none" }}
            />
            <Tab
              label="Case Completed"
              component={Link}
              to="/casecomplete"
              sx={{ textTransform: "none" }}
            />
          </Tabs>
        </Toolbar>
      </Box>
    </AppBar>
  );
};

export default Navbar;
