import { Box, Typography, CircularProgress } from "@mui/material";
import React, { useState, useEffect, useMemo } from "react";
import ReactSpeedometer from "react-d3-speedometer";
import ConcentricSpeedometer from "../RuleEngine/ConcentricSpeedometer";
import SliderTabButton from "../../Components/RuleEngine/TabSwitch";
import useWindow from "../../customHooks/useWindow";

export default function RuleEngineSection1({ data, allRules_LookUp }) {
  // console.log(`RuleEngineSection1`,data )
  const [isSpeedometerVisible, setIsSpeedometerVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const xy = useWindow();
  // console.log(`-------------------------------->>>>>>>>>>>>>>>>>>.`,xy);

  // Calculate speedometer values using useMemo with data dependency
  const speedometerValues = useMemo(() => {
    if (Object.values(allRules_LookUp.current).length == 0)
      return { maxValue: 1, value: 0 };

    // Calculate maximum possible value (sum of all weightages)
    const maxValue =
      Object.values(allRules_LookUp.current).filter((elem) => !elem.blocker)
        ?.length * 100;

    // Calculate current value (sum of active weightages)
    const value = Object.values(allRules_LookUp.current)
      .filter((elem) => !elem.blocker)
      ?.reduce((acc, elem) => {
        return acc + (elem?.isBlocker === true ? 100 : elem?.weightage);
      }, 0);

    return { maxValue, value };
  }, [data]);
  // console.log(`speedometerValues`,speedometerValues);

  // useEffect(() => {
  //   // Simulate loading for visual effect
  //   const timer = setTimeout(() => {
  //     setIsSpeedometerVisible(true);
  //     setIsLoading(false);
  //   }, 2000);

  //   return () => clearTimeout(timer);
  // }, []);

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        height: "17vh",
        overflow: "hidden",
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          // justifyContent: "space-between",
          // paddingTop: "35px",
          // paddingBottom: "22.5px",
          marginLeft: "0px",
          position: "relative",
        }}
      >
        {/* <div style={{position:'absolute' , left:0 , top:0}}> */}
        <div>
          <SliderTabButton />
        </div>
        <Typography
          sx={{
            color: "#000000",
            fontSize: "3.2vh", // 32px converted to vh (32/1080 × 100)
            fontStyle: "normal",
            fontWeight: 700,
            lineHeight: "normal",
            textAlign: "left",
            // marginTop: "1.85vh", // 20px converted to vh (20/1080 × 100),
            marginTop: "auto",
            marginBottom: "auto",
            fontWeight: "800",
          }}
        >
          Manage Rules
        </Typography>
      </Box>
      <Box sx={{}}>
        {/* <Box> */}
        {/* {isLoading ? (
            <CircularProgress
              sx={{
                color: "#00AA00",
                animation: "spin 2s linear infinite",
              }}
              size={100}
              thickness={4}
            />
          ) : (
            isSpeedometerVisible && ( */}

        <ConcentricSpeedometer
          width={250}
          height={150}
          maxValue={speedometerValues?.maxValue || 1}
          value={speedometerValues?.value || 0}
          textColor="transparent"
          labelFontSize="0px"
          valueTextFontSize="0px"
        />

        {/* ) */}
        {/* )} */}
        {/* </Box> */}
      </Box>
    </Box>
  );
}
