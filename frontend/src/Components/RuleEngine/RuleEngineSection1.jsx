import { Box, Typography, CircularProgress } from "@mui/material";
import React, { useState, useEffect, useMemo } from "react";
import ReactSpeedometer from "react-d3-speedometer";
import ConcentricSpeedometer from "../RuleEngine/ConcentricSpeedometer"
import SliderTabButton from "../../Components/RuleEngine/TabSwitch";
import useWindow from "../../customHooks/useWindow";


export default function RuleEngineSection1({ data }) {
  console.log(`RuleEngineSection1`,data )
  const [isSpeedometerVisible, setIsSpeedometerVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const xy=useWindow();
  console.log(`-------------------------------->>>>>>>>>>>>>>>>>>.`,xy);

  // Calculate speedometer values using useMemo with data dependency
  const speedometerValues = useMemo(() => {
    if (!data || !data.length) return { maxValue: 1, value: 0 };

    // Calculate maximum possible value (sum of all weightages)
    const maxValue = data.length*100;
    
    // Calculate current value (sum of active weightages)
    const value = data.reduce((acc, elem) => {
      return acc + (elem.isBlocker === true ? 100 : elem.weightage);
    }, 0);

    return { maxValue, value };
  }, [data]);
  console.log(`speedometerValues`,speedometerValues);

  useEffect(() => {
    // Simulate loading for visual effect
    const timer = setTimeout(() => {
      setIsSpeedometerVisible(true);
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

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
        {/* <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            marginBlock:"10px"
          }}
        >
          <p
              style={{
                textAlign: "center",
                fontSize: "16px",
                margin: 0,
                color: "#757575",
                fontWeight: "700",
              }}
          >
            Risk Indicator
          </p>
          <p
            style={{
              textAlign: "center",
              fontSize: "13px",
              margin: 0,
              color: "#757575",
            }}
          >
            Total Risk Calculated from weightage
          </p>
        </Box> */}
        <Box  sx={{ display: "flex", gap: "0px", alignItems: "end" }}>
          {isLoading ? (
            <CircularProgress
              sx={{
                color: "#00AA00",
                animation: "spin 2s linear infinite",
              }}
              size={100}
              thickness={4}
            />
          ) : (
            isSpeedometerVisible && (
              <>
                {/* <p
                  style={{
                    textAlign: "center",
                    fontSize: "16px",
                    margin: 0,
                    color: "#757575",
                    fontWeight: "400",
                    marginBottom: "25px",
                  }}
                >
                  Low
                </p> */}
                {/* <ReactSpeedometer
                  width={250}
                  height={150}
                  maxValue={speedometerValues.maxValue}
                  value={speedometerValues.value}
                  segments={5}
                  segmentColors={["red","orange","yellow","green","darkGreen"]}
                  needleColor="black"
                  needleHeightRatio={0.6}
                  ringWidth={60}
                  currentValueText=""
                  textColor="transparent"
                  labelFontSize="0px"
                  valueTextFontSize="0px"
                /> */}
                 <ConcentricSpeedometer
                  width={250}
                  height={150}
                  maxValue={speedometerValues.maxValue}
                  value={speedometerValues.value}
                  textColor="transparent"
                  labelFontSize="0px"
                  valueTextFontSize="0px"
                
                />
                {/* <p
                  style={{
                    textAlign: "center",
                    fontSize: "16px",
                    margin: 0,
                    color: "#757575",
                    fontWeight: "400",
                    marginBottom: "25px",
                  }}
                >
                  High
                </p> */}
              </>
            )
          )}
        </Box>
      </Box>
    </Box>
  );
}
