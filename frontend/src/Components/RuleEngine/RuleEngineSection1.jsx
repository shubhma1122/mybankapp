const linearGradientArray=['#CA1930', '#ca1a30', '#ca1c2f', '#ca1d2f', '#ca1e2e', '#ca1f2e', '#ca212d', '#ca222d', '#ca232c', '#ca242c', '#ca262b', '#ca272b', '#ca282a', '#ca292a', '#ca2b29', '#ca2c29', '#ca2d28', '#ca2e28', '#ca3027', '#ca3127', '#ca3226', '#ca3326', '#ca3525', '#ca3625', '#ca3724', '#ca3824', '#ca3a23', '#ca3b23', '#ca3c22', '#ca3d22', '#ca3f21', '#ca4021', '#ca4120', '#ca4220', '#ca441f', '#ca451f', '#ca461e', '#ca471e', '#ca491d', '#ca4a1d', '#ca4b1c', '#ca4c1c', '#ca4e1b', '#ca4f1b', '#ca501a', '#ca511a', '#ca5319', '#ca5419', '#ca551a', '#cb561a', '#cb571b', '#cb581b', '#cc591c', '#cc5a1c', '#cc5a1d', '#cd5b1d', '#cd5c1e', '#cd5d1e', '#ce5e1f', '#ce5f20', '#ce6020', '#cf6121', '#cf6221', '#cf6322', '#d06422', '#d06523', '#d06623', '#d16624', '#d16724', '#d26825', '#d26926', '#d26a26', '#d36b27', '#d36c27', '#d36d28', '#d46e28', '#d46f29', '#d47029', '#d5712a', '#d5722a', '#d5722b', '#d6732c', '#d6742c', '#d6752d', '#d7762d', '#d7772e', '#d7782e', '#d8792f', '#d87a2f', '#d87b30', '#d97c30', '#d97d31', '#d97e31', '#da7f32', '#da7f33', '#da8033', '#db8134', '#db8234', '#db8335', '#dc8435', '#dc8536', '#dc8636', '#dd8737', '#dd8837', '#dd8938', '#de8a39', '#de8b39', '#df8b3a', '#df8c3a', '#df8d3b', '#e08e3b', '#e08f3c', '#e0903c', '#e1913d', '#e1923d', '#e1933e', '#e2943f', '#e2953f', '#e29640', '#e39740', '#e39741', '#e39841', '#e49942', '#e49a42', '#e49b43', '#e59c43', '#e59d44', '#e69e45', '#e6a046', '#e7a147', '#e7a347', '#e8a448', '#e8a649', '#e9a74a', '#e9a94b', '#eaaa4c', '#ebad4d', '#ebaf4e', '#ecb04f', '#ecb150', '#edb351', '#edb452', '#eeb653', '#eeb753', '#efb954', '#efba55', '#f0bc56', '#f0bd57', '#f1bf58', '#f1c059', '#f2c25a', '#f3c35a', '#f3c45b', '#f4c65c', '#f4c75d', '#f5c95e', '#f5ca5f', '#f6cc60', '#f6cd60', '#f7cf61', '#f7d062', '#f8d263', '#f8d364', '#f9d465', '#f9d666', '#fad766', '#fad967', '#fbda68', '#fbdc69', '#fcdf6b', '#fde06c', '#fde26c', '#fee36d', '#fee56e', '#ffe66f', '#fde66f', '#fae56e', '#f9e56e', '#f7e56e', '#f6e46e', '#f4e46e', '#f2e46d', '#f1e46d', '#efe36d', '#eee36d', '#ece36d', '#ebe26c', '#e9e26c', '#e7e26c', '#e6e26c', '#e4e16b', '#e3e16b', '#e1e16b', '#e0e06b', '#dee06b', '#dce06a', '#dbe06a', '#d9df6a', '#d8df6a', '#d6df6a', '#d5df69', '#d3de69', '#d2de69', '#d0de69', '#cedd69', '#cddd68', '#cbdd68', '#cadd68', '#c8dc68', '#c7dc68', '#c5dc67', '#c3dc67', '#c2db67', '#c0db67', '#bfdb67', '#bdda66', '#bcda66', '#bada66', '#b8da66', '#b7d965', '#b5d965', '#b4d965', '#b2d865', '#b1d865', '#afd864', '#add864', '#acd764', '#aad764', '#a9d764', '#a7d763', '#a6d663', '#a4d663', '#a2d663', '#a1d663', '#9fd563', '#9dd562', '#9cd562', '#9ad562', '#98d462', '#97d462', '#95d462', '#94d461', '#92d361', '#90d361', '#8fd361', '#8dd361', '#8bd261', '#8ad260', '#88d260', '#86d260', '#85d260', '#83d160', '#81d160', '#80d15f', '#7ed15f', '#7cd05f', '#7bd05f', '#79d05f', '#78d05f', '#76cf5e', '#74cf5e', '#73cf5e', '#71cf5e', '#6fce5e', '#6ece5e', '#6cce5e', '#6ace5d', '#69ce5d', '#67cd5d', '#65cd5d', '#64cd5d', '#62cd5d', '#60cc5c', '#5fcc5c', '#5dcc5c', '#5ccc5c', '#5acb5c', '#58cb5c', '#57cb5b', '#55cb5b', '#53ca5b', '#52ca5b', '#50ca5b', '#4eca5b', '#4dca5a', '#4bc95a', '#49c95a', '#48c95a', '#46c95a', '#44c85a', '#43c859', '#41c859', '#40c859', '#3ec759', '#3cc759', '#3bc759', '#39c758', '#37c658', '#36c658', '#34c658', '#33c457', '#33c356', '#32c156', '#32c055', '#31be54', '#31bd53', '#30bb53', '#30ba52', '#2fb851', '#2fb750', '#2eb550', '#2db34f', '#2db24e', '#2cb04d', '#2caf4d', '#2bad4c', '#2bac4b', '#2aaa4a', '#2aa94a', '#29a749', '#29a648', '#28a447', '#27a247', '#27a146', '#269f45', '#269e44', '#259c44', '#259b43', '#249942', '#249841', '#239641', '#239540', '#22933f', '#22923e', '#21903e', '#208e3d', '#208d3c', '#1f8b3b', '#1f8a3b', '#1e883a', '#1e8739', '#1d8538', '#1d8438', '#1c8237', '#1c8136', '#1b7f35', '#1a7d35', '#1a7c34', '#197a33', '#197932', '#187732', '#187631', '#177430', '#17732f', '#16712f', '#16702e', '#156E2D'];
const segmentedColor=[
  // 102 times "#DF221E" (34 * 3)
  "#DF221E", "#DF221E", "#DF221E", "#DF221E", "#DF221E", "#DF221E", "#DF221E", "#DF221E", "#DF221E", "#DF221E",
  "#DF221E", "#DF221E", "#DF221E", "#DF221E", "#DF221E", "#DF221E", "#DF221E", "#DF221E", "#DF221E", "#DF221E",
  "#DF221E", "#DF221E", "#DF221E", "#DF221E", "#DF221E", "#DF221E", "#DF221E", "#DF221E", "#DF221E", "#DF221E",
  "#DF221E", "#DF221E", "#DF221E", "#DF221E", "#DF221E", "#DF221E", "#DF221E", "#DF221E", "#DF221E", "#DF221E",
  "#DF221E", "#DF221E", "#DF221E", "#DF221E", "#DF221E", "#DF221E", "#DF221E", "#DF221E", "#DF221E", "#DF221E",
  "#DF221E", "#DF221E", "#DF221E", "#DF221E", "#DF221E", "#DF221E", "#DF221E", "#DF221E", "#DF221E", "#DF221E",
  "#DF221E", "#DF221E", "#DF221E", "#DF221E", "#DF221E", "#DF221E", "#DF221E", "#DF221E", "#DF221E", "#DF221E",
  "#DF221E", "#DF221E", "#DF221E", "#DF221E", "#DF221E", "#DF221E", "#DF221E", "#DF221E", "#DF221E", "#DF221E",
  "#DF221E", "#DF221E", "#DF221E", "#DF221E", "#DF221E", "#DF221E", "#DF221E", "#DF221E", "#DF221E", "#DF221E",
  "#DF221E", "#DF221E", "#DF221E", "#DF221E", "#DF221E", "#DF221E", "#DF221E", "#DF221E", "#DF221E", "#DF221E",
  "#DF221E", "#DF221E",
  // 6 times "#ffffff" (2 * 3)
  "#ffffff", "#ffffff", "#ffffff", "#ffffff", "#ffffff", "#ffffff",
  // 102 times "#FA9A00" (34 * 3)
  "#FA9A00", "#FA9A00", "#FA9A00", "#FA9A00", "#FA9A00", "#FA9A00", "#FA9A00", "#FA9A00", "#FA9A00", "#FA9A00",
  "#FA9A00", "#FA9A00", "#FA9A00", "#FA9A00", "#FA9A00", "#FA9A00", "#FA9A00", "#FA9A00", "#FA9A00", "#FA9A00",
  "#FA9A00", "#FA9A00", "#FA9A00", "#FA9A00", "#FA9A00", "#FA9A00", "#FA9A00", "#FA9A00", "#FA9A00", "#FA9A00",
  "#FA9A00", "#FA9A00", "#FA9A00", "#FA9A00", "#FA9A00", "#FA9A00", "#FA9A00", "#FA9A00", "#FA9A00", "#FA9A00",
  "#FA9A00", "#FA9A00", "#FA9A00", "#FA9A00", "#FA9A00", "#FA9A00", "#FA9A00", "#FA9A00", "#FA9A00", "#FA9A00",
  "#FA9A00", "#FA9A00", "#FA9A00", "#FA9A00", "#FA9A00", "#FA9A00", "#FA9A00", "#FA9A00", "#FA9A00", "#FA9A00",
  "#FA9A00", "#FA9A00", "#FA9A00", "#FA9A00", "#FA9A00", "#FA9A00", "#FA9A00", "#FA9A00", "#FA9A00", "#FA9A00",
  "#FA9A00", "#FA9A00", "#FA9A00", "#FA9A00", "#FA9A00", "#FA9A00", "#FA9A00", "#FA9A00", "#FA9A00", "#FA9A00",
  "#FA9A00", "#FA9A00", "#FA9A00", "#FA9A00", "#FA9A00", "#FA9A00", "#FA9A00", "#FA9A00", "#FA9A00", "#FA9A00",
  "#FA9A00", "#FA9A00", "#FA9A00", "#FA9A00", "#FA9A00", "#FA9A00", "#FA9A00", "#FA9A00", "#FA9A00", "#FA9A00",
  "#FA9A00", "#FA9A00",
  // 6 times "#ffffff" (2 * 3)
  "#ffffff", "#ffffff", "#ffffff", "#ffffff", "#ffffff", "#ffffff",
  // 102 times "#FDB507" (34 * 3)
  "#FDB507", "#FDB507", "#FDB507", "#FDB507", "#FDB507", "#FDB507", "#FDB507", "#FDB507", "#FDB507", "#FDB507",
  "#FDB507", "#FDB507", "#FDB507", "#FDB507", "#FDB507", "#FDB507", "#FDB507", "#FDB507", "#FDB507", "#FDB507",
  "#FDB507", "#FDB507", "#FDB507", "#FDB507", "#FDB507", "#FDB507", "#FDB507", "#FDB507", "#FDB507", "#FDB507",
  "#FDB507", "#FDB507", "#FDB507", "#FDB507", "#FDB507", "#FDB507", "#FDB507", "#FDB507", "#FDB507", "#FDB507",
  "#FDB507", "#FDB507", "#FDB507", "#FDB507", "#FDB507", "#FDB507", "#FDB507", "#FDB507", "#FDB507", "#FDB507",
  "#FDB507", "#FDB507", "#FDB507", "#FDB507", "#FDB507", "#FDB507", "#FDB507", "#FDB507", "#FDB507", "#FDB507",
  "#FDB507", "#FDB507", "#FDB507", "#FDB507", "#FDB507", "#FDB507", "#FDB507", "#FDB507", "#FDB507", "#FDB507",
  "#FDB507", "#FDB507", "#FDB507", "#FDB507", "#FDB507", "#FDB507", "#FDB507", "#FDB507", "#FDB507", "#FDB507",
  "#FDB507", "#FDB507", "#FDB507", "#FDB507", "#FDB507", "#FDB507", "#FDB507", "#FDB507", "#FDB507", "#FDB507",
  "#FDB507", "#FDB507", "#FDB507", "#FDB507", "#FDB507", "#FDB507", "#FDB507", "#FDB507", "#FDB507", "#FDB507",
  "#FDB507", "#FDB507",
  // 6 times "#ffffff" (2 * 3)
  "#ffffff", "#ffffff", "#ffffff", "#ffffff", "#ffffff", "#ffffff",
  // 102 times "#C1D600" (34 * 3)
  "#C1D600", "#C1D600", "#C1D600", "#C1D600", "#C1D600", "#C1D600", "#C1D600", "#C1D600", "#C1D600", "#C1D600",
  "#C1D600", "#C1D600", "#C1D600", "#C1D600", "#C1D600", "#C1D600", "#C1D600", "#C1D600", "#C1D600", "#C1D600",
  "#C1D600", "#C1D600", "#C1D600", "#C1D600", "#C1D600", "#C1D600", "#C1D600", "#C1D600", "#C1D600", "#C1D600",
  "#C1D600", "#C1D600", "#C1D600", "#C1D600", "#C1D600", "#C1D600", "#C1D600", "#C1D600", "#C1D600", "#C1D600",
  "#C1D600", "#C1D600", "#C1D600", "#C1D600", "#C1D600", "#C1D600", "#C1D600", "#C1D600", "#C1D600", "#C1D600",
  "#C1D600", "#C1D600", "#C1D600", "#C1D600", "#C1D600", "#C1D600", "#C1D600", "#C1D600", "#C1D600", "#C1D600",
  "#C1D600", "#C1D600", "#C1D600", "#C1D600", "#C1D600", "#C1D600", "#C1D600", "#C1D600", "#C1D600", "#C1D600",
  "#C1D600", "#C1D600", "#C1D600", "#C1D600", "#C1D600", "#C1D600", "#C1D600", "#C1D600", "#C1D600", "#C1D600",
  "#C1D600", "#C1D600", "#C1D600", "#C1D600", "#C1D600", "#C1D600", "#C1D600", "#C1D600", "#C1D600", "#C1D600",
  "#C1D600", "#C1D600", "#C1D600", "#C1D600", "#C1D600", "#C1D600", "#C1D600", "#C1D600", "#C1D600", "#C1D600",
  "#C1D600", "#C1D600",
  // 6 times "#ffffff" (2 * 3)
  "#ffffff", "#ffffff", "#ffffff", "#ffffff", "#ffffff", "#ffffff",
  // 108 times "#7BBD27" (36 * 3)
  "#7BBD27", "#7BBD27", "#7BBD27", "#7BBD27", "#7BBD27", "#7BBD27", "#7BBD27", "#7BBD27", "#7BBD27", "#7BBD27",
  "#7BBD27", "#7BBD27", "#7BBD27", "#7BBD27", "#7BBD27", "#7BBD27", "#7BBD27", "#7BBD27", "#7BBD27", "#7BBD27",
  "#7BBD27", "#7BBD27", "#7BBD27", "#7BBD27", "#7BBD27", "#7BBD27", "#7BBD27", "#7BBD27", "#7BBD27", "#7BBD27",
  "#7BBD27", "#7BBD27", "#7BBD27", "#7BBD27", "#7BBD27", "#7BBD27", "#7BBD27", "#7BBD27", "#7BBD27", "#7BBD27",
  "#7BBD27", "#7BBD27", "#7BBD27", "#7BBD27", "#7BBD27", "#7BBD27", "#7BBD27", "#7BBD27", "#7BBD27", "#7BBD27",
  "#7BBD27", "#7BBD27", "#7BBD27", "#7BBD27", "#7BBD27", "#7BBD27", "#7BBD27", "#7BBD27", "#7BBD27", "#7BBD27",
  "#7BBD27", "#7BBD27", "#7BBD27", "#7BBD27", "#7BBD27", "#7BBD27", "#7BBD27", "#7BBD27", "#7BBD27", "#7BBD27",
  "#7BBD27", "#7BBD27", "#7BBD27", "#7BBD27", "#7BBD27", "#7BBD27", "#7BBD27", "#7BBD27", "#7BBD27", "#7BBD27",
  "#7BBD27", "#7BBD27", "#7BBD27", "#7BBD27", "#7BBD27", "#7BBD27", "#7BBD27", "#7BBD27", "#7BBD27", "#7BBD27",
  "#7BBD27", "#7BBD27", "#7BBD27", "#7BBD27", "#7BBD27", "#7BBD27", "#7BBD27", "#7BBD27", "#7BBD27", "#7BBD27",
  "#7BBD27", "#7BBD27", "#7BBD27", "#7BBD27", "#7BBD27", "#7BBD27", "#7BBD27", "#7BBD27"
]


import { Box, Typography, CircularProgress } from "@mui/material";
import React, { useState, useEffect, useMemo } from "react";
import ReactSpeedometer from "react-d3-speedometer";
import ConcentricSpeedometer from "../RuleEngine/ConcentricSpeedometer"
import SliderTabButton from "../../Components/RuleEngine/TabSwitch";



export default function RuleEngineSection1({ data }) {
  console.log(`RuleEngineSection1`,data )
  const [isSpeedometerVisible, setIsSpeedometerVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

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
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          paddingTop: "35px",
          paddingBottom: "22.5px"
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
            textAlign: "left"
          }}
        >
          Rules Manager
        </Typography>
      </Box>
      <Box>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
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
        </Box>
        <Box sx={{ display: "flex", gap: "0px", alignItems: "end" }}>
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
                <p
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
                </p>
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
                  segments={540}
                  segmentColors={segmentedColor}
                  needleColor="black"
                  needleHeightRatio={0.6}
                  ringWidth={60}
                  currentValueText=""
                  textColor="transparent"
                  labelFontSize="0px"
                  valueTextFontSize="0px"
                
                />
                <p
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
                </p>
              </>
            )
          )}
        </Box>
      </Box>
    </Box>
  );
}
