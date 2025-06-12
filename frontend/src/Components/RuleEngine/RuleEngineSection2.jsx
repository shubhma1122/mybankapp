import React, { useState, useEffect, useRef, useMemo } from "react";
import {
  Box,
  TextField,
  Button,
  Stack,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Switch,
  Select,
  MenuItem,
  InputLabel,
  Snackbar,
  Alert,
  Typography,
  RadioGroup,
  Radio,
  IconButton,
  Drawer,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import DownloadIcon from "@mui/icons-material/Download";
import RuleEngineSection3 from "./RuleEngineSection3";
import ScrollableRuleButtons from "./ScrollableRuleButtons";
import TabsOptionsBTN from "./TabsOptionsBTN";
import SearchBox from "./SearchBox";
import TabsComponent from "../TabsComponent";
import AddRuleDialogBox from "../RuleEngine/AddRuleDialogBox";
import ErrorToaster from "../../Components/SharedComponents/Toast/ErrorToaster.jsx";
import { useNavigate } from "react-router-dom";

export default function RuleEngineSection2({
  functionFetch,
  setOpenDialog,
  openDialog,
  data = [],
  setData,
  setRuleSelectedForEditting,
  ruleSelectedForEditting,
  listOfCategories,
  fetchData,
  role,

  // AG TABLE Optimizaton Props 
  allRules_LookUp,
  allCategory_LookUp,
  originalData
}) {

  const parentContainerForTabs = useRef(null);
  const [showMore, setShowMore] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const navigate=useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  let [toggle_Rule, selected_toggle_Rule] = useState("All rules");
  
  // const rules = useMemo(() => {
  //   return Array.isArray(ListOfCategories.current)
  //     ? Array.from(
  //         new Set(
  //           ["All Rules" , "Blocker"].concat([...ListOfCategories.current])))
  //     : ["All Rules"];
  // }, [originalData.current]);

  const [selectedRule, setSelectedRule] = useState("All Rules");
  const [maxDisplayCount, setMaxDisplayCount] = useState(6);
  const [ruleData, setRuleData] = useState({
    name: "",
    description: "",
    category: "",
    identifier: "",
    weightage: 0,
    blocker: false,
    isEditable: false,
    isDeleteable: false,
    isBlocker: false,
    isEnabled: true,
    fileName: "",
    functionName: "",
  });
  const [whitelistedHosts, setWhitelistedHosts] = useState([]);
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const containerRef = useRef(null);
  const inputRef = useRef(null);

  // const handleRadioChange = (event) => {
  //   setRuleData((prevData) => ({
  //     ...prevData,
  //     apiRequestType: event.target.value,
  //   }));
  // };

  const handleAddRule = async () => {
    const {
      name,
      category,
      default_range,
      base_url,
      end_point,
      action,
      api_key,
      apiRequestType,
    } = ruleData;
    let ruleDataWithDefaults = {
      ...ruleData,
      category: category,
      action: 1,
    };
    if (default_range > 200) {
      alert("Default Range can't be greater then 200");
      return;
    }
    let data = JSON.parse(localStorage.getItem("CheckRuleData"));
    // console.log("max_range", data[0]?.Custom_Overall);
    let max_range = data[0]?.Custom_Overall;
    if (max_range) {
      let ans = 200 / default_range;
      ans = max_range / ans;
      let Custom_Individual = ans.toFixed(2);
      let Custom_Overall = max_range;

      ruleDataWithDefaults = {
        ...ruleData,
        Custom_Individual: Custom_Individual,
        Custom_Overall: Custom_Overall,
      };
    }

    if (
      name.trim() &&
      ruleDataWithDefaults.category.trim() &&
      default_range &&
      base_url &&
      end_point &&
      api_key &&
      apiRequestType
    ) {
      const response = await fetch(
        `${process.env.REACT_APP_BASE_URL}/add_rule`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(ruleDataWithDefaults),
        }
      );

      if (!response.ok) {

         if(response.status===401)
          {
            ErrorToaster("Session Expired. Please login again ! ");
            navigate("/",{
              replace:true
            });
          }

        let maxSpeedometerValue = JSON.parse(localStorage.getItem("MaxValue"));
        let speedometerValue = JSON.parse(localStorage.getItem("Value"));
        speedometerValue = speedometerValue + default_range;
        maxSpeedometerValue = maxSpeedometerValue + default_range;
        localStorage.setItem("MaxValue", JSON.stringify(0));
        localStorage.setItem("Value", JSON.stringify(0));
        setOpenSnackbar(true);
        setRuleData({
          name: "",
          category: "",
          default_range: "",
          identifier: "",
          base_url: "",
          end_point: "",
          api_key: "",
          apiRequestType: "",
          url: "",
          action: 0,
        });
        handleClose();
        functionFetch(1);
      }
    } else {
      // console.log("Please fill in all required fields");
      alert("Please fill in all required fields");
    }
  };

  const handleClose = () => {
    setOpenDialog(false);
  };

  // const filteredRules = rules;
  // // .filter((rule) =>
  // //   rule.toLowerCase().includes(searchTerm.toLowerCase())
  // // );

  // const displayedRules = showMore
  //   ? filteredRules
  //   : filteredRules?.slice(0, maxDisplayCount);

  const ruleChangeHandler = (rule) => {
    selected_toggle_Rule(rule);
    // console.log(`rule selcted`, rule);
    setSelectedRule(rule);
  };

  const updateDisplayCount = () => {
    const width = window.innerWidth;
    if (width < 1200) {
      setMaxDisplayCount(4);
    } else if (width < 1500) {
      setMaxDisplayCount(5);
    } else if (width < 1750) {
      setMaxDisplayCount(6);
    } else {
      setMaxDisplayCount(7);
    }
  };

  useEffect(() => {
    // async function fetchWhitelistedHosts() {
    //   const response = await fetch(
    //     `${process.env.REACT_APP_BASE_URL}/get_whitelisted_hosts`
    //   );
    //   const data = await response.json();
    //   setWhitelistedHosts(data);
    // }
    // fetchWhitelistedHosts();
    updateDisplayCount();
    window.addEventListener("resize", updateDisplayCount);

    return () => {
      window.removeEventListener("resize", updateDisplayCount);
    };
  }, [ruleData]);

  // useEffect(() => {
  //   const handleClickOutside = (event) => {
  //     if (
  //       containerRef.current &&
  //       !containerRef.current.contains(event.target) &&
  //       !searchTerm
  //     ) {
  //       setIsOpen(false);
  //     }
  //   };

  //   document.addEventListener("mousedown", handleClickOutside);
  //   return () => {
  //     document.removeEventListener("mousedown", handleClickOutside);
  //   };
  // }, [searchTerm]);

  useEffect(() => {
    if (openDialog && inputRef.current) {
      inputRef.current.focus(); // Focus the TextField when the Drawer opens
    }
  }, [openDialog]);

  return (
    <Box style={{ height: "calc( 63vh - 15px )" }}>
      {/* <Box
        sx={{
          padding: 0,
          paddingBottom: "0px",
          backgroundColor: "#FFFFFF",
          height:'100%'
          // borderRadius: "20px 20px 0 0",
        }}
      > */}
      {/* Main Stack for Tabs and Button */}
      <Stack
        direction="row"
        alignItems="center"
        flexWrap="nowrap"
        marginTop="10px"
        // backgroundColor="#FF0000"
      >
        {/* Left Side: Search and Rules */}
        {/* <Stack
            direction="row"
            spacing={1}
            alignItems="center"
            flexWrap="nowrap"
            marginBottom="0px"
            sx={{ flexGrow: 1 }}
          > */}
        <div
          ref={parentContainerForTabs}
          style={{ width: "calc(100% - 303px)" }}
        >
          <TabsComponent
            parentRef={parentContainerForTabs}
            setSelectedTab={setSelectedRule}
            tabs={listOfCategories}
            selectedTab={selectedRule}
          />
          {/* <TabsOptionsBTN
                items={rules}
                ref={parentContainerForTabs}
                selectedRule={selectedRule}
                setSelectedRule={setSelectedRule}
                selected_toggle_Rule={selected_toggle_Rule}
                ruleChangeHandler={ruleChangeHandler}
              /> */}
        </div>
        {/* </Stack> */}

        {/* Right Side: Generate Report Button */}
        <Box
          sx={{
            display: "flex",
            // justifyContent: "flex-end", // Align the box to the right of the parent
            alignItems: "center", // Center align items inside vertically
            gap: 2, // Add a gap between the child components inside the box
            marginRight: "0px", // Add a little space to the right of the parent box
            width: "303px",
            justifyContent: "right",
          }}
        >
          <SearchBox setSearchTerm={setSearchTerm} searchTerm={searchTerm} />
          {role === "admin" && (
            <Button
              variant="outlined"
              // disabled={true} // use boolean, not string
              onClick={() => setOpenDialog(true)}
              sx={{
                border: "none",
                height: "32px",
                color: "#FFFFFF", // base text color
                fontSize: "15px",
                fontWeight: 600,
                lineHeight: "21px",
                px: 2,
                py: 1,
                borderRadius: "6px",
                backgroundColor: "#156E2D",
                "&:hover": {
                  backgroundColor: "#009F25",
                  boxShadow: "0px 4px 13px 0px rgba(0, 0, 0,0.25)",
                },
                "&.Mui-disabled": {
                  // target the disabled state
                  color: "#FFFFFF", // preserve text color
                  opacity: 0.5, // fade the button
                  backgroundColor: "#364372", // (optionally lock bg)
                },
              }}
            >
              Add Rule
            </Button>
          )}
        </Box>

        {/* <Button
            sx={{
              width: "15%",
              border: "none",
              height: "40px",
              color: "#fff",
              backgroundColor: "#11AF22",
              fontWeight: "600",
              fontSize: "16px",
              borderRadius: "10px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
            endIcon={<DownloadIcon />}
          >
            Generate Report
          </Button> */}
      </Stack>

      <RuleEngineSection3
        role={role}
        data={data}
        setData={setData}
        toggle_Rule={{ toggle_Rule }}
        functionFetch={functionFetch}
        searchTerm={searchTerm}
        selectedTab={selectedRule}
        setOpenDialog={setOpenDialog}
        openDialog={openDialog}
        setRuleSelectedForEditting={setRuleSelectedForEditting}
        ruleSelectedForEditting={ruleSelectedForEditting}
        fetchData={fetchData}

        // AG TABLE Optimizaton Props 
  allRules_LookUp={allRules_LookUp}
  allCategory_LookUp={allCategory_LookUp}
  originalData={originalData}

      />
      {openDialog && (
        <AddRuleDialogBox
          setOpenDialog={setOpenDialog}
          listOfCategories={listOfCategories}
          setRuleSelectedForEditting={setRuleSelectedForEditting}
          ruleSelectedForEditting={ruleSelectedForEditting}
          fetchData={fetchData}
        />
      )}
    </Box>
  );
}

{
  /* <TabsComponent
              parentRef={parentContainerForTabs}
              setSelectedTab={setSelectedRule}
              tabs={rules}
              selectedTab={selectedRule}
            /> */
}
