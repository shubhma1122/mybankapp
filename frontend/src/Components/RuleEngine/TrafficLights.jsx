import { useState } from "react";
import { Box, keyframes } from "@mui/material";

// Define a blink animation using Material-UI's `keyframes`

export const TrafficLights = ({ color }) => {
  console.log(color);
  return (
    <Box
      display="flex"
      // flexDirection=""
      alignItems="center"
      gap={1}
      sx={{
        backgroundColor: "#555",
        width: 335,
        margin: "auto",
        padding: 2,
        borderRadius: 20,
      }}
    >
      {/* Traffic lights */}
      <Box
        sx={{
          width: 75,
          height: 75,
          backgroundColor: "#8B0000",
          borderRadius: "50%",
          opacity: color === "darkred" ? 1 : 0.3,
          border: color === "darkred" ? "5px solid #fff" : "none",
        }}
      ></Box>
      <Box
        sx={{
          width: 75,
          height: 75,
          backgroundColor: "#FF0000",
          borderRadius: "50%",
          opacity: color === "red" ? 0.7 : 0.3,
          border: color === "red" ? "5px solid #fff" : "none",
        }}
      ></Box>
      <Box
        sx={{
          width: 75,
          height: 75,
          backgroundColor: "#FFC107",
          borderRadius: "50%",
          opacity: color === "orange" ? 1 : 0.3,
          border: color === "orange" ? "5px solid #fff" : "none",
        }}
      ></Box>
      <Box
        sx={{
          width: 75,
          height: 75,
          backgroundColor: "#009000",
          borderRadius: "50%",
          opacity: color === "green" ? 1 : 0.3,
          border: color === "green" ? "5px solid #fff" : "none",
        }}
      ></Box>
    </Box>
  );
};
