import { Box, Typography, CircularProgress } from "@mui/material";
import React, { useState, useEffect, useMemo } from "react";
import ReactSpeedometer from "react-d3-speedometer";
import ConcentricSpeedometer from "../RuleEngine/ConcentricSpeedometer"
import SliderTabButton from "../../Components/RuleEngine/TabSwitch";
import useWindow from "../../customHooks/useWindow";


export default function RuleEngineSection1({ data }) {
  // console.log(`RuleEngineSection1`,data )
  const [isSpeedometerVisible, setIsSpeedometerVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const xy=useWindow();
  // console.log(`-------------------------------->>>>>>>>>>>>>>>>>>.`,xy);

  // Calculate speedometer values using useMemo with data dependency
  const speedometerValues = useMemo(() => {
    if (!data || !data?.length) return { maxValue: 1, value: 0 };

    // Calculate maximum possible value (sum of all weightages)
    const maxValue = data.filter((elem)=>!elem.blocker)?.length*100;
    
    // Calculate current value (sum of active weightages)
    const value = data.filter((elem)=>!elem.blocker)?.reduce((acc, elem) => {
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
        height:"17vh",
        overflow:"hidden"
      }}
    >
      <Box
         sx={{
          display: "flex",
          flexDirection: "column",
          // justifyContent: "space-between",
          // paddingTop: "35px",
          // paddingBottom: "22.5px",
          marginLeft:'0px'
        }}
      >
        <SliderTabButton />
        <Typography
          sx={{
            color: '#333',
            fontSize: '32px',
            fontStyle: 'normal',
            fontWeight: 700,
            lineHeight: 'normal',
            textAlign: "left",
            marginTop:"20px"
          }}
        >
          Rules Manager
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
