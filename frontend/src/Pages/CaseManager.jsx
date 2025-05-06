import React from "react";
import { Box } from "@mui/material";
import Bg from "../Assests/RuleEngineBg.png";
import CaseManagerSection1 from "../Components/CaseManager/CaseManagerSection1";
import CaseManagerSection2 from "../Components/CaseManager/CaseManagerSection2";

export default function CaseManager() {
  return (
    <Box
      sx={{
        width: "100%",
        minHeight: "104vh",
        backgroundImage: `url(${Bg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
        overflow: "auto",
        display: "flex",
        flexDirection: "column",
        marginTop: "-100px",
        padding: "0 5%",
      }}
    >
      <Box
        sx={{
          width: "100%",
          // justifyContent: "center",
          // paddingTop: "150px",
          display: "flex",
          textAlign: "center",
          marginTop: "150px",
        }}
      >
        {/* <Box
          sx={{
            backgroundColor: "#F4F9F5",
            width: "30%",
          }}
        >
          <CaseManagerSection1 />
        </Box> */}
        <Box
          sx={{
            backgroundColor: "#ffffff",
            width: "100%",
          }}
        >
          <CaseManagerSection2 />
        </Box>
      </Box>
    </Box>
  );
}
