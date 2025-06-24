  import React, { useEffect, useState , useRef } from "react";
  import { Box, CircularProgress, Typography } from "@mui/material";
  import Bg from "../Assests/RuleEngineBg.png";
  // import BlueBg from "../Assests/blueBackground.svg";
  import RuleEngineGreen from "../Assests/RuleEngineGreen.svg";
  import RuleEngineSection1 from "../Components/RuleEngine/RuleEngineSection1";
  import RuleEngineSection2 from "../Components/RuleEngine/RuleEngineSection2";
  import {useNavigate} from "react-router-dom";
  import bargadLogoTransparent from "../Assests/bargadLogoTransparent.svg";
  import ErrorToaster from "../Components/SharedComponents/Toast/ErrorToaster.jsx";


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


  function getCookieValue(cookieName) {
  const cookies = document.cookie.split(';');
  for (let cookie of cookies) {
    let [name, value] = cookie.trim().split('=');
    if (name === cookieName) {
      return decodeURIComponent(value);
    }
  }
  return null;
}

  export default function RuleEngine() {
    const [refresh, setRefresh] = useState(false);
    const [loading, setLoading] = useState(true);
    const [isInitialLoad, setIsInitialLoad] = useState(true);
    const [data, setData] = useState([]);
    const [openDialog, setOpenDialog] = useState(false);
    const [ruleSelectedForEditting,setRuleSelectedForEditting]=useState(null);
    const [role,setRole]=useState(null);
    const navigate=useNavigate();
    const [listOfCategories,setListOfCategories]=useState([]);

    // const ListOfCategories=useRef(null);
    const originalData=useRef(null);
    const allRules_LookUp=useRef(null);
    const allCategory_LookUp=useRef(null);


    const initializeDataStructure=(rulesData)=>
    {
      originalData.current=rulesData;
      const allRules_LookUp_Obj={};
      const allCategory_LookUp_Obj={};

      allCategory_LookUp_Obj["Blocker"]=[];
      rulesData.forEach((rule)=>
      {
        allRules_LookUp_Obj[rule.id]=rule;

        if(!allCategory_LookUp_Obj[rule.category])
        {
          allCategory_LookUp_Obj[rule.category]=[];
        }

        if(rule.blocker)
        {
          allCategory_LookUp_Obj["Blocker"].push(rule.id);
        }
        allCategory_LookUp_Obj[rule.category].push(rule.id)
      })

      allRules_LookUp.current=allRules_LookUp_Obj;
      allCategory_LookUp.current=allCategory_LookUp_Obj;
      // ListOfCategories.current=Object.keys(allCategory_LookUp_Obj);
      setListOfCategories(Array.from(new Set(["All Rules" , "Blocker",...Object.keys(allCategory_LookUp_Obj)])));
      setData(rulesData);

      console.log(allRules_LookUp.current);
      console.log(allCategory_LookUp.current);
      // console.log(ListOfCategories.current);

    }

    const fetchData = async (val = 0) => {
      try {
        // console.log(val);
        if (val === 1) {
          setLoading(true);
        }
        if (isInitialLoad) {
          setLoading(true);
        }

        let res = await fetch(
          `${process.env.REACT_APP_BASE_URL}/api/v1/rule_configuration`,
          {
            credentials:"include"
          }
        );
        let resData = await res.json();
   
    
        console.log(res);
        if (!res.ok) {
          if(res.status===401)
            {
            ErrorToaster("Session Expired. Please login again ! ");
            navigate("/",{
              replace:true
            });
          }

          throw new Error(resData.message || "Failed to fetch Data");
        }


        // console.log(`res--------->`, resData);
        // and saving it in the localeStorage
        // localStorage.setItem("RuleData", JSON.stringify(resData));
        // localStorage.setItem("ActualRuleData", JSON.stringify(resData));
        // setData(resData);
        // ListOfCategories.current=Array.from(new Set(resData.reduce((acc,elem)=>acc.concat(elem.category),[])));
        localStorage.setItem("CheckRuleData", JSON.stringify(resData));

        initializeDataStructure(resData);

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

    // if (!data || data.length == 0) {
    //   return <Typography>Loading...</Typography>;
    // }

    const logoutHandler = async () => {
      const res = await fetch(`${process.env.REACT_APP_BASE_URL}/auth/logout`, {
        method: "POST",
        credentials: "include",
      });
      const resData = await res.json();
      console.log("resData", resData);

      if (res.status === 200 && resData.message === "Logged out") {
            localStorage.removeItem("role")
        navigate("/",{
          replace:true
        });
      }
      
      if(!res.ok) {
        if (res.status === 401) {
              localStorage.removeItem("role")
            ErrorToaster("Session Expired. Please login again !");
            navigate("/",{
              replace:true
            });
        }
      }

    };

    useEffect(()=>
    {
      const getRole=localStorage.getItem("role");
      // if getRole is does not exist it will return null
      if(!getRole)
      {
        console.log(`role does not exist in localStorage , that why i have directed the page back to login and removed the refresh token`)
        logoutHandler();
      }

      setRole(getRole);
    },[])

  //   useEffect(() => {
  //   const roleValue = getCookieValue('role');
  //   if(!roleValue)
  //   {
  //     logoutHandler();
  //   }
  //   else
  //   {
  //     setRole(roleValue);
  //   }
  // }, []);

    return (
      <Box
        sx={{
          width: "100vw",
          height: "92.8vh",
          // backgroundImage: `url(${BlueBg})`,
          backgroundImage: `url(${RuleEngineGreen})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
          display: "flex",
          flexDirection: "column",
          // paddingTop: "100px",
          // marginTop: "-75px",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
        }}
      >
        {openDialog && (
      <Box
      onClick={()=>{
        setOpenDialog((prev)=>!prev)
        setRuleSelectedForEditting(null);
      }}
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundColor: "rgba(0,0,0,0.8)",
          zIndex: 800, // Ensures it's above the background but below content
        }}
      />
    )}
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
              backgroundColor: "white",
              width: "87vw",
              paddingInline: "1vw",
              borderRadius: "20px",
              paddingBlock: "2vh",
              height: "82vh",
              // overflow: "hidden",
              position:"relative"
            }}
          >
            <RuleEngineSection1 data={data} allRules_LookUp={allRules_LookUp} />
            <RuleEngineSection2
              role={role}
              listOfCategories={listOfCategories}
              setOpenDialog={setOpenDialog}
              openDialog={openDialog}
              data={data}
              setData={setData}
              functionFetch={fetchData}
              setRuleSelectedForEditting={setRuleSelectedForEditting}
              ruleSelectedForEditting={ruleSelectedForEditting}
              fetchData={fetchData}

              // AG TABLE Optimizaton Props
              allRules_LookUp={allRules_LookUp}
              allCategory_LookUp={allCategory_LookUp}
              originalData={originalData}
            />
            <img src={bargadLogoTransparent} style={{position:"absolute" , bottom:"-3%" , right:'0%' , height:'1.57vh'}} />
          </Box>
        )}
      </Box>
    );
  }
