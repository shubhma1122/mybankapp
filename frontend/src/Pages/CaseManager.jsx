import React from "react";
import { Box } from "@mui/material";
import Bg from "../Assests/RuleEngineBg.png";
import CaseManagerSection1 from "../Components/CaseManager/CaseManagerSection1";
import CaseManagerSection2 from "../Components/CaseManager/CaseManagerSection2";
// import BlueBg from "../Assests/blueBackground.svg";
import RuleEngineGreen from "../Assests/RuleEngineGreen.svg";

export default function CaseManager() {
  return (
    <Box
      sx={{
        width: "100%",
        height:"92.8vh",
        // backgroundImage: `url(${BlueBg})`,
        backgroundImage: `url(${RuleEngineGreen})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        // paddingTop: "100px",
        // marginTop: "-75px",
        alignItems:"center",
        // justifyContent:"center",
        paddingTop:"40px"
      }}
    >
      <Box
        sx={{
          backgroundColor:"white",
          width:"87vw",
          paddingInline:"1vw",
          borderRadius:"20px",
          paddingBlock:"2vh",
          height:'81vh',
          overflow:"hidden"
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
        {/* <Box
          sx={{
            backgroundColor: "#red",
            width: "100%",
          }}
        > */}
          <CaseManagerSection2 />
        {/* </Box> */}
      </Box>
    </Box>
  );
}
