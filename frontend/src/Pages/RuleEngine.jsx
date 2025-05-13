import React, { useEffect, useState } from "react";
import { Box, CircularProgress } from "@mui/material";
import Bg from "../Assests/RuleEngineBg.png";
import BlueBg from "../Assests/blueBackground.svg";
import RuleEngineSection1 from "../Components/RuleEngine/RuleEngineSection1";
import RuleEngineSection2 from "../Components/RuleEngine/RuleEngineSection2";

const getValueForButton = (buttonNumber) => {
  const valueMap = {
    1: 0,
    2: 25,
    3: 50,
    4: 75,
    5: 100,
  };
  return valueMap[buttonNumber] || 0;
};

export default function RuleEngine() {
  const [refresh, setRefresh] = useState(false);
  const [loading, setLoading] = useState(true);
  const [isInitialLoad, setIsInitialLoad] = useState(true);
  const [data, setData] = useState([]);

  const fetchData = async (val = 0) => {
    try {
      // console.log(val);
      if (val === 1) {
        setLoading(true);
      }
      if (isInitialLoad) {
        setLoading(true);
      }

      // setTimeout(async () => {
        // fetching rules from backend
        let res = await fetch("http://localhost:8003/api/v1/rule_configuration");
        let resData = await res.json();
        // console.log(`res--------->`,resData);
        // and saving it in the localeStorage
        localStorage.setItem("RuleData", JSON.stringify(resData));
        // localStorage.setItem("ActualRuleData", JSON.stringify(resData));
        setData(resData);
        localStorage.setItem("CheckRuleData", JSON.stringify(resData));

        if (isInitialLoad) {
          setRefresh(!refresh);
          setIsInitialLoad(false);
        }

        setLoading(false);
      // }, 0);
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
      // backgroundImage: `url(${Bg})`,
      backgroundImage: `url(${BlueBg})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundAttachment: "fixed",
      display: "flex",
      flexDirection: "column",
      paddingTop: "100px",
      marginTop: "-75px",
      alignItems:"center",
      justifyContent:"center"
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
          <CircularProgress />
        </Box>
      ) : (
        <Box
        sx={{
          backgroundColor:"white",
          width:"87vw",
          paddingInline:"1vw",
          borderRadius:"20px",
          paddingBlock:"2vh",
          height:'80.5vh',
          overflow:"hidden"
        }}
        >
          <RuleEngineSection1 data={data} />
          <RuleEngineSection2
            data={data}
            setData={setData}
            functionFetch={fetchData}
          />
        </Box>
      )}
    </Box>
  );
}
