import React, { useEffect, useState } from "react";
import { Box, CircularProgress } from "@mui/material";
import Bg from "../Assests/RuleEngineBg.png";
import RuleEngineSection1 from "../Components/RuleEngine/RuleEngineSection1";
import RuleEngineSection2 from "../Components/RuleEngine/RuleEngineSection2";

const getValueForButton = (buttonNumber) => {
  const valueMap = {
      1: 0,
      2: 25,
      3: 50,
      4: 75,
      5: 100
  };
  return valueMap[buttonNumber] || 0;
};

export default function RuleEngine() {
  const [refresh, setRefresh] = useState(false);
  const [loading, setLoading] = useState(true);
  const [isInitialLoad, setIsInitialLoad] = useState(true);

  const fetchData = async (val = 0) => {
    try {
      console.log(val);
      if (val === 1) {
        setLoading(true);
      }
      if (isInitialLoad) {
        setLoading(true);
      }

      setTimeout(async () => {
        let response = await fetch("http://localhost:7000/rule_configuration");
        response = await response.json();

        response.data=response.data.map((ele)=>({...ele,Weightage: ele.Action === 1 ? 100 : getValueForButton(Math.floor(Math.random() * 5) + 1)}))

        localStorage.setItem("RuleData", JSON.stringify(response.data));
        localStorage.setItem("CheckRuleData", JSON.stringify(response.data));

        if (isInitialLoad) {
          setRefresh(!refresh);
          setIsInitialLoad(false);
        }

        setLoading(false);
      }, 0);
    } catch (error) {
      console.error("Error fetching data:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    document.body.style.overflow = "hidden";

    fetchData();
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  return (
    <Box
      sx={{
        width: "100vw",
        height: "100vh",
        backgroundImage: `url(${Bg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
        display: "flex",
        flexDirection: "column",
        paddingTop: "100px",
        marginTop: "-75px",
      }}
    >
      {loading ? (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "100%",
          }}
        >
          hellow  
          <CircularProgress />
        </Box>
      ) : (
        <Box
          sx={{
            padding: "10px 6%",
          }}
        >
          <RuleEngineSection1 />
          <RuleEngineSection2 functionFetch={fetchData} />
        </Box>
      )}
    </Box>
  );
}
