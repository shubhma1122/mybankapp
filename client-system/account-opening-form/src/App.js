import React from "react";
import FormSection1 from "../src/Components/Form/FormSection1";
import { Typography } from "@mui/material";

function App() {
  return (
    <div
      style={{
        paddingRight: "10%",
        paddingTop: "3%",
        marginTop: "40px",
      }}
    >
      <Typography
        variant="h4"
        sx={{
          textAlign: "left",
          paddingLeft: {
            xs: "10%",
            sm: "10%",
            md: "6%",
            lg: "6%",
            xl: "6%",
          },
        }}
      >
        Digital Account opening form
      </Typography>
      <Typography
        variant="h6"
        sx={{
          color: "#999999",
          textAlign: "left",
          // marginBottom:"10px"
          paddingLeft: {
            xs: "10%",
            sm: "10%",
            md: "6%",
            lg: "6%",
            xl: "6%",
          },
          marginBottom: {
            xs: "30px",
            sm: "30px",
            md: "50px",
            lg: "70px",
            xl: "30px",
          },
        }}
      >
        Please fill below details
      </Typography>
      <FormSection1
        sx={{
          padding: {
            xs: "0% 10% 0% 10%",
            sm: "0% 10% 0% 10%",
            md: "0% 0% 0% 10%",
            lg: "0% 0% 0% 10%",
            xl: "0% 0% 0% 10%",
          },
        }}
      />
    </div>
  );
}

export default App;
