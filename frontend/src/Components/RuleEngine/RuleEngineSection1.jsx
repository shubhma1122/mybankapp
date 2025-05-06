import { Box, Typography, Button, CircularProgress } from "@mui/material";
import React, { useEffect, useState } from "react";
import ReactSpeedometer from "react-d3-speedometer";
import SliderTabButton from "../../Components/RuleEngine/TabSwitch";

const linearGradientArray=['#CA1930', '#ca1a30', '#ca1c2f', '#ca1d2f', '#ca1e2e', '#ca1f2e', '#ca212d', '#ca222d', '#ca232c', '#ca242c', '#ca262b', '#ca272b', '#ca282a', '#ca292a', '#ca2b29', '#ca2c29', '#ca2d28', '#ca2e28', '#ca3027', '#ca3127', '#ca3226', '#ca3326', '#ca3525', '#ca3625', '#ca3724', '#ca3824', '#ca3a23', '#ca3b23', '#ca3c22', '#ca3d22', '#ca3f21', '#ca4021', '#ca4120', '#ca4220', '#ca441f', '#ca451f', '#ca461e', '#ca471e', '#ca491d', '#ca4a1d', '#ca4b1c', '#ca4c1c', '#ca4e1b', '#ca4f1b', '#ca501a', '#ca511a', '#ca5319', '#ca5419', '#ca551a', '#cb561a', '#cb571b', '#cb581b', '#cc591c', '#cc5a1c', '#cc5a1d', '#cd5b1d', '#cd5c1e', '#cd5d1e', '#ce5e1f', '#ce5f20', '#ce6020', '#cf6121', '#cf6221', '#cf6322', '#d06422', '#d06523', '#d06623', '#d16624', '#d16724', '#d26825', '#d26926', '#d26a26', '#d36b27', '#d36c27', '#d36d28', '#d46e28', '#d46f29', '#d47029', '#d5712a', '#d5722a', '#d5722b', '#d6732c', '#d6742c', '#d6752d', '#d7762d', '#d7772e', '#d7782e', '#d8792f', '#d87a2f', '#d87b30', '#d97c30', '#d97d31', '#d97e31', '#da7f32', '#da7f33', '#da8033', '#db8134', '#db8234', '#db8335', '#dc8435', '#dc8536', '#dc8636', '#dd8737', '#dd8837', '#dd8938', '#de8a39', '#de8b39', '#df8b3a', '#df8c3a', '#df8d3b', '#e08e3b', '#e08f3c', '#e0903c', '#e1913d', '#e1923d', '#e1933e', '#e2943f', '#e2953f', '#e29640', '#e39740', '#e39741', '#e39841', '#e49942', '#e49a42', '#e49b43', '#e59c43', '#e59d44', '#e69e45', '#e6a046', '#e7a147', '#e7a347', '#e8a448', '#e8a649', '#e9a74a', '#e9a94b', '#eaaa4c', '#ebad4d', '#ebaf4e', '#ecb04f', '#ecb150', '#edb351', '#edb452', '#eeb653', '#eeb753', '#efb954', '#efba55', '#f0bc56', '#f0bd57', '#f1bf58', '#f1c059', '#f2c25a', '#f3c35a', '#f3c45b', '#f4c65c', '#f4c75d', '#f5c95e', '#f5ca5f', '#f6cc60', '#f6cd60', '#f7cf61', '#f7d062', '#f8d263', '#f8d364', '#f9d465', '#f9d666', '#fad766', '#fad967', '#fbda68', '#fbdc69', '#fcdf6b', '#fde06c', '#fde26c', '#fee36d', '#fee56e', '#ffe66f', '#fde66f', '#fae56e', '#f9e56e', '#f7e56e', '#f6e46e', '#f4e46e', '#f2e46d', '#f1e46d', '#efe36d', '#eee36d', '#ece36d', '#ebe26c', '#e9e26c', '#e7e26c', '#e6e26c', '#e4e16b', '#e3e16b', '#e1e16b', '#e0e06b', '#dee06b', '#dce06a', '#dbe06a', '#d9df6a', '#d8df6a', '#d6df6a', '#d5df69', '#d3de69', '#d2de69', '#d0de69', '#cedd69', '#cddd68', '#cbdd68', '#cadd68', '#c8dc68', '#c7dc68', '#c5dc67', '#c3dc67', '#c2db67', '#c0db67', '#bfdb67', '#bdda66', '#bcda66', '#bada66', '#b8da66', '#b7d965', '#b5d965', '#b4d965', '#b2d865', '#b1d865', '#afd864', '#add864', '#acd764', '#aad764', '#a9d764', '#a7d763', '#a6d663', '#a4d663', '#a2d663', '#a1d663', '#9fd563', '#9dd562', '#9cd562', '#9ad562', '#98d462', '#97d462', '#95d462', '#94d461', '#92d361', '#90d361', '#8fd361', '#8dd361', '#8bd261', '#8ad260', '#88d260', '#86d260', '#85d260', '#83d160', '#81d160', '#80d15f', '#7ed15f', '#7cd05f', '#7bd05f', '#79d05f', '#78d05f', '#76cf5e', '#74cf5e', '#73cf5e', '#71cf5e', '#6fce5e', '#6ece5e', '#6cce5e', '#6ace5d', '#69ce5d', '#67cd5d', '#65cd5d', '#64cd5d', '#62cd5d', '#60cc5c', '#5fcc5c', '#5dcc5c', '#5ccc5c', '#5acb5c', '#58cb5c', '#57cb5b', '#55cb5b', '#53ca5b', '#52ca5b', '#50ca5b', '#4eca5b', '#4dca5a', '#4bc95a', '#49c95a', '#48c95a', '#46c95a', '#44c85a', '#43c859', '#41c859', '#40c859', '#3ec759', '#3cc759', '#3bc759', '#39c758', '#37c658', '#36c658', '#34c658', '#33c457', '#33c356', '#32c156', '#32c055', '#31be54', '#31bd53', '#30bb53', '#30ba52', '#2fb851', '#2fb750', '#2eb550', '#2db34f', '#2db24e', '#2cb04d', '#2caf4d', '#2bad4c', '#2bac4b', '#2aaa4a', '#2aa94a', '#29a749', '#29a648', '#28a447', '#27a247', '#27a146', '#269f45', '#269e44', '#259c44', '#259b43', '#249942', '#249841', '#239641', '#239540', '#22933f', '#22923e', '#21903e', '#208e3d', '#208d3c', '#1f8b3b', '#1f8a3b', '#1e883a', '#1e8739', '#1d8538', '#1d8438', '#1c8237', '#1c8136', '#1b7f35', '#1a7d35', '#1a7c34', '#197a33', '#197932', '#187732', '#187631', '#177430', '#17732f', '#16712f', '#16702e', '#156E2D'];


export default function RuleEngineSection1() {


  let data = JSON.parse(localStorage.getItem("RuleData"));
  const [secondValue, setSecondValue] = useState(
    JSON.parse(localStorage.getItem("RuleData"))[0]?.Custom_Overall || 0
  );
  const [speed, setSpeed] = useState(1);
  const [maxValue, setMaxValue] = useState(1);
  const [isSpeedometerVisible, setIsSpeedometerVisible] = useState(false); // State to control visibility
  const [isLoading, setIsLoading] = useState(true); // Loading state to control loading indicator visibility

  // Store original methods with binding to avoid "Illegal invocation" errors
  const originalSetItem = localStorage.setItem.bind(localStorage);
  const originalRemoveItem = localStorage.removeItem.bind(localStorage);

  const handleSecondValueChange = (e) => {
    const value = e.target.value;
    setSecondValue(value);
  };

  const setRangeFun = (val) => {
    let ans = 200 / val;
    ans = secondValue / ans;
    return ans.toFixed(2);
  };

  const handle_Set = () => {
    localStorage.removeItem("max_range");
    originalSetItem("max_range", JSON.stringify(secondValue));
    let alldata = JSON.parse(localStorage.getItem("RuleData"));

    let update_alldata = alldata.map((ele) => {
      ele.Custom_Individual = setRangeFun(ele.Default_Individual);
      return ele;
    });

    originalSetItem("RuleData", JSON.stringify(update_alldata));
    calculateSpeedometerValues();
  };

  const calculateSpeedometerValues = () => {
    const data = JSON.parse(localStorage.getItem("RuleData")) || [];
    const totalDefaultRange = data.reduce(
      (acc, item) => acc + item.Default_Individual,
      0
    );
    setMaxValue(totalDefaultRange);
    originalSetItem("MaxValue", JSON.stringify(totalDefaultRange));

    const totalValue = data.reduce(
      (acc, item) => acc + (item.Action === 1 ? item.Default_Individual : 0),
      0
    );
    setSpeed(totalValue);

    originalSetItem("Value", JSON.stringify(totalValue));
  };

  useEffect(() => {
    setTimeout(() => {
      setIsSpeedometerVisible(true); // Show speedometer after 1 second
      setIsLoading(false); // Hide loading indicator after speedometer is visible
    }, 2000);

    calculateSpeedometerValues();

    localStorage.setItem = function (...args) {
      originalSetItem.apply(this, args);
      window.dispatchEvent(new Event("storage"));
    };

    localStorage.removeItem = function (...args) {
      originalRemoveItem.apply(this, args);
      window.dispatchEvent(new Event("storage"));
    };

    const handleStorageChange = () => calculateSpeedometerValues();
    window.addEventListener("storage", handleStorageChange);

    return () => {
      localStorage.setItem = originalSetItem;
      localStorage.removeItem = originalRemoveItem;
      window.removeEventListener("storage", handleStorageChange);
    };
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
          paddingTop:"35px",
          paddingBottom:"22.5px"
        }}
      >

        <SliderTabButton/>
       <Typography
        sx={{
        color: '#333',
        fontSize: '32px',
        fontStyle: 'normal',
        fontWeight: 700,
        lineHeight: 'normal',
        textAlign:"left"
      }}
    >
      Rules Manager
    </Typography>
        {/* <Typography
          variant="h4"
          sx={{ textAlign: "left", lineHeight: "70px", fontSize: "32px" }}
        >
          Safety Dashboard
        </Typography> */}
        {/* <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <Typography
            sx={{
              textAlign: "left",
              fontSize: 20,
              marginRight: 2,
              width: "140px",
            }}
          >
            Default Score
          </Typography>
          <input
            type="number"
            value=""
            style={{
              width: "50px",
              padding: "8px",
              fontSize: "16px",
              color: "grey",
              backgroundColor: "rgb(242,242,242)",
              borderRadius: "4px",
              border: "1px solid #ccc",
              textAlign: "center",
            }}
            disabled
            // placeholder="Minimum Range"
          />
          -
          <input
            type="number"
            value="200"
            style={{
              width: "50px",
              padding: "8px",
              backgroundColor: "rgb(242,242,242)",
              fontSize: "16px",
              borderRadius: "4px",
              border: "1px solid #ccc",
              color: "grey",
              textAlign: "center",
            }}
            disabled
            placeholder="Maximum Range"
          />
        </Box> */}
        {/* <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "start",
            gap: "48px",
          }}
        >
          <Typography
            sx={{ fontSize: "16px", color: "#757575", fontWeight: "400" }}
          >
            Score
          </Typography>
          <Box
            sx={{
              height: "40px",
              width: "160px",
              alignItems: "center",
              border: "1px solid #DCDCDC",
              borderRadius: "5px",
              backgroundColor: "#F7F8F8",
              display: "flex",
              justifyContent: "space-evenly",
              "& p": {
                fontWeight: "400",
                fontSize: "14px",
                color: "#A1A1A1",
                textAlign: "center",
              },
            }}
          >
            <p>0</p>
            <p>to</p>
            <p>100</p>
          </Box>
        </Box> */}
        {/* <br /> */}
        {/* <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <Typography
            sx={{
              textAlign: "left",
              fontSize: 20,
              marginRight: 2,
              width: "140px",
            }}
          >
            Custom Score
          </Typography>
          <input
            type="number"
            value=""
            style={{
              width: "50px",
              padding: "8px",
              backgroundColor: "rgb(242,242,242)",
              fontSize: "16px",
              color: "gray",
              borderRadius: "4px",
              border: "1px solid #ccc",
              textAlign: "center",
            }}
            disabled
            // placeholder="Minimum Range"
          />
          -
          <select
            value={secondValue}
            onChange={handleSecondValueChange}
            style={{
              width: "120px", // Adjusted width for dropdown
              padding: "8px",
              fontSize: "16px",
              borderRadius: "4px",
              border: "1px solid #ccc",
            }}
          >
            <option value="" disabled>
              Select Score
            </option>
            <option value="25">25</option>
            <option value="50">50</option>
            <option value="75">75</option>
            <option value="100">100</option>
            <option value="125">125</option>
            <option value="150">150</option>
            <option value="200">200</option>
          </select>
          <Button
            onClick={handle_Set}
            sx={{
              // border: "2px solid rgba(220, 220, 220, 0.95)",
              color: "#ffffff",
              fontSize: "15px",
              fontWeight: "600",
              lineHeight: "21px",
              // padding:"10px",
              bgcolor: "#156E2D",
              ml: "20px",
              height: "40px",
              borderRadius: "10px",
              //   "&:hover": {
              //   color:"white",
              //   bgcolor:"green",
              //   border:"2px solid white"
              // },
            }}
          >
            Set
          </Button>
        </Box> */}
      </Box>
      <Box
   
      >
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
            Total Risk Calculated from Weightage
          </p>
        </Box>
        <Box sx={{ display: "flex", gap: "0px", alignItems: "end" }}>
          {/* Show loading indicator while the speedometer is not visible */}
          {isLoading ? (
            <CircularProgress
              sx={{
                color: "#00AA00", // Color similar to speedometer's green section
                animation: "spin 2s linear infinite", // Adds a spin effect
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
                <ReactSpeedometer
                width={250}
                height={150}
                maxValue={JSON.parse(localStorage.getItem("MaxValue")) || 1}
                value={JSON.parse(localStorage.getItem("Value")) || 0}
                segments={360}
                segmentColors={linearGradientArray}
                needleColor="black"
                needleHeightRatio={0.6}
                ringWidth={30}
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
