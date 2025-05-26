import React, {
  useEffect,
  useState,
  useRef,
  useMemo,
  useCallback,
} from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import DataTableLoader from "../CaseDetailsLoader";

import RedirectingComp from "../CaseManager/RedirectingComp.jsx"

// --------------------------->
import { AgGridReact } from "ag-grid-react";
import { AllCommunityModule, ModuleRegistry } from "ag-grid-community";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";

// Register AG Grid modules
ModuleRegistry.registerModules([AllCommunityModule]);

import {
  CategoryCellRenderer,
  IdentifierCellRenderer,
  SubCategoryCellRenderer,
  NameCellRenderer,
  ScoreCellRenderer,
  ValueCellRenderer,
} from "./AgTable.jsx";

// --------------------------->

import { toast } from "react-toastify";
import {
  Box,
  Typography,
  Paper,
  Grid,
  Button,
  Chip,
  Tabs,
  Tab,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  DialogContentText,
} from "@mui/material";

import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import redExclamation from "../../Assests/redExclamation.svg";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import "primereact/resources/themes/lara-light-indigo/theme.css";
import EFR from "../../Assests/EFR.png";
import SliderTabButton from "../RuleEngine/TabSwitch";
import SearchBox from "../RuleEngine/SearchBox";
import InfoComp from "../RuleEngine/InfoComp";
import infoIcon from "../../Assests/infoIcon.svg";
import greenCorrectMark from "../../Assests/greenCorrectMark.svg";
import blackExclamation from "../../Assests/blackExclamation.svg";
import whiteExclamation from "../../Assests/whiteExclamation.svg";
import TabsComponent from "../TabsComponent";
const Countdown = ({ endTime, status }) => {
  const [timeRemaining, setTimeRemaining] = useState("");

  useEffect(() => {
    // console.log(`line 42`);
    const calculateTimeDifference = () => {
      const end = new Date(endTime);
      const now = new Date();
      const diff = end - now;

      if (diff <= 0) {
        return "Expired";
      }

      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000); // Calculate remaining seconds
      return `${hours}h ${minutes}m ${seconds}s`;
    };

    const updateCountdown = () => {
      const time = calculateTimeDifference();
      setTimeRemaining(time);
    };

    updateCountdown();

    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, [endTime]);

  return (
    <span style={{ color: timeRemaining === "Expired" ? "red" : "green" }}>
      {status === "Closed" ? "-" : timeRemaining}
    </span>
  );
};

const stylesRiskCategorization = {
  P1: { backgroundColor: "#8B0000", color: "white", label: "High Risky" },
  P2: { backgroundColor: "#FF0000", color: "white", label: "Risky" },
  P3: { backgroundColor: "#FFD700", color: "black", label: "Medium" },
  P4: { backgroundColor: "#90EE90", color: "black", label: "Low Risk" },
  P5: { backgroundColor: "#006400", color: "white", label: "No Risk" },
};

const getRiskCategoryStyle = (category) => {
  return stylesRiskCategorization[category] || stylesRiskCategorization.P5;
};

// Freeze Toast JSX
const CustomFreezeToast = ({ closeToast }) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: "#F6D9D9",
      color: "black",
      padding: "10px",
      borderRadius: "4px",
      height: "100%",
      width: "100%",
    }}
  >
    <div
      style={{
        display: "flex",
        margin: "0px",
        justifyContent: "center",
        alignItems: "center",
        gap: "10px",
      }}
    >
      {" "}
      <p style={{ margin: "0px" }}>Case is Freezed</p>{" "}
      <img style={{ margin: "0px" }} src={redExclamation} />{" "}
    </div>
  </div>
);
const CustomFreezeToastFailed = ({ closeToast }) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: "#CD5C5C",
      color: "white",
      padding: "10px",
      borderRadius: "4px",
      height: "100%",
      width: "100%",
    }}
  >
    <div
      style={{
        display: "flex",
        margin: "0px",
        justifyContent: "center",
        alignItems: "center",
        gap: "10px",
      }}
    >
      {" "}
      <p style={{ margin: "0px", textWeight: "bold" }}>
        Failed to Freeze Case
      </p>{" "}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        style={{ height: "32px", width: "32px" }}
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
        className="size-2"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z"
        />
      </svg>
    </div>
  </div>
);

// Pass Toast JSX
const CustomPassToast = ({ closeToast }) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: "#CFDFD3",
      color: "black",
      padding: "10px",
      borderRadius: "4px",
      height: "100%",
      width: "100%",
    }}
  >
    <div
      style={{
        display: "flex",
        margin: "0px",
        justifyContent: "center",
        alignItems: "center",
        gap: "10px",
      }}
    >
      {" "}
      <p style={{ margin: "0px" }}>Case is Passed</p>{" "}
      <img style={{ margin: "0px" }} src={greenCorrectMark} />{" "}
    </div>
  </div>
);

const CustomPassToastFailed = ({ closeToast }) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: "#CD5C5C",
      color: "white",
      padding: "10px",
      borderRadius: "4px",
      height: "100%",
      width: "100%",
    }}
  >
    <div
      style={{
        display: "flex",
        margin: "0px",
        justifyContent: "center",
        alignItems: "center",
        gap: "10px",
      }}
    >
      {" "}
      <p style={{ margin: "0px", textWeight: "bold" }}>
        Failed to Pass Case
      </p>{" "}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        style={{ height: "32px", width: "32px" }}
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
        className="size-2"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z"
        />
      </svg>
    </div>
  </div>
);

// Hold Toast JSZ
const CustomHoldToast = ({ closeToast }) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: "transparent",
      color: "black",
      padding: "10px",
      borderRadius: "4px",
      height: "100%",
      width: "100%",
    }}
  >
    <div
      style={{
        display: "flex",
        margin: "0px",
        justifyContent: "center",
        alignItems: "center",
        gap: "10px",
      }}
    >
      {" "}
      <p style={{ margin: "0px" }}>Case is Kept on HOLD</p>{" "}
      <img style={{ margin: "0px" }} src={blackExclamation} />{" "}
    </div>
  </div>
);

const CustomHoldToastFailed = ({ closeToast }) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: "#CD5C5C",
      color: "white",
      padding: "10px",
      borderRadius: "4px",
      height: "100%",
      width: "100%",
    }}
  >
    <div
      style={{
        display: "flex",
        margin: "0px",
        justifyContent: "center",
        alignItems: "center",
        gap: "10px",
      }}
    >
      {" "}
      <p style={{ margin: "0px", textWeight: "bold" }}>
        Failed to Keep the case on HOLD
      </p>{" "}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        style={{ height: "32px", width: "32px" }}
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
        className="size-2"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z"
        />
      </svg>
    </div>
  </div>
);

// --------------------------------> AG TABLE EXP

const TabsToggleRules_JSONRules = React.memo(
  ({ setTab, tab, setIsDataTableLoading, setSelectedCategory }) => {
    const handleTabChange = useCallback(
      (newTab) => {
        // React 18+ automatically batches these updates
        setSelectedCategory("All Rules");
        if (newTab === "JSON RULES" && tab !== "JSON RULES") {
          // setIsDataTableLoading(true);
        }
        setTab(newTab);
      },
      [setTab, setSelectedCategory, setIsDataTableLoading, tab]
    );

    return (
      <Box
        sx={{
          display: "flex",
          width: "381px",
          height: "41px",
          padding: "2px",
          alignItems: "center",
          borderRadius: "8px",
          background: "rgba(118, 118, 128, 0.12)",
        }}
      >
        <Button
          onClick={() => handleTabChange("RULES")}
          sx={{
            display: "flex",
            height: "37px",
            padding: "4px",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            color: "black",
            backgroundColor: tab === "RULES" ? "white" : "transparent",
            borderRadius: "6px",
            flex: 1,
            textTransform: "none",
            fontSize: "15px",
            fontWeight: "bold",
          }}
        >
          RULES
        </Button>
        <Button
          onClick={() => handleTabChange("JSON RULES")}
          sx={{
            display: "flex",
            height: "37px",
            padding: "4px",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            color: "black",
            backgroundColor: tab === "JSON RULES" ? "white" : "transparent",
            borderRadius: "6px",
            flex: 1,
            textTransform: "none",
            fontSize: "15px",
            fontWeight: "bold",
          }}
        >
          Data
        </Button>
      </Box>
    );
  }
);

// --------------------------------> AG TABLE EXP


// const RedirectingComp=()=>
// {
//   const [timer,setTimer]=useState(5);

//   useEffect(()=>
//   {
//     let timer=setInterval(()=>
//     {
//       if(timer>0)
//       {

//         setTimer((timer)=>--timer);
//       }
//       else
//       {
//         clearInterval(timer)
//       }
//     },1000)


//     return ()=>
//     {
//       clearInterval(timer);
//     }
//   },[])

//    if(timer===0)
//     {
//       return <Navigate to="/casemanager" replace />
//     }

//   return (
//     <div style={{display:"flex" , justifyContent:"center" , alignItems:"center"}}>
//     <div style={{padding:"10px" , height:"200px" , width:"400px" , display:'flex' , flexDirection:'column' , justifyContent:'center' , alignItems:'center' , backgroundColor:"white" , borderRadius:"10px"}}>
//       <p style={{margin:0 , marginBottom:"5px"}}>No Such Case Exists</p>
//       <p  style={{margin:0}} >Redirecting you to Case List page in <span style={{color:'red' , fontSize:"20px" , fontWeight:"bold"}}>{timer}</span> </p>
//     </div>
//     </div>
//   )
// }

export default function CaseManagerDetails() {
  const { caseNo } = useParams();
  const [tab, setTab] = useState("RULES");
  const [caseData, setCaseData] = useState(null);
  const [caseRules, setCaseRules] = useState([]);
  const [filteredRules, setFilteredRules] = useState([]);
  const [activeTab, setActiveTab] = useState(0);
  const [selectedType, setSelectedType] = useState("");
  const [comments, setComments] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogMessage, setDialogMessage] = useState("");
  const [confirmAction, setConfirmAction] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [editingRows, setEditingRows] = useState({});
  const containerRef = useRef(null);
  const [height, setHeight] = useState(0);
  const [categories, setCategories] = useState([]);
  const [JSONRulesCategories, setJSONRulesCategories] = useState([]);
  // for selected Category
  const [selectedCategory, setSelectedCategory] = useState("All Rules");
  // Ref to tabs parent component
  const tabsParentComponent = useRef(null);
  const [jsonRules, setJsonRules] = useState(null);
  const [isDataTableLoading, setIsDataTableLoading] = useState(false);

  const navigate = useNavigate();

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  const fetchData = async () => {
    try {
      const response = await fetch(
        `${process.env.REACT_APP_BASE_URL}/api/v1/case/${caseNo}`,
        {
          method: "GET",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      const data = await response.json();

      if (!response.ok) {
        throw new Error("Failed to Get Data");
      }
      setCaseData(data.caseData);
      setCaseRules(data.caseRules);
      let allCategories = Array.from(
        new Set(data.caseRules.map((ele) => ele.category.trim().split(" ")[0]))
      );
      setFilteredRules(data.caseRules);
      setCategories(["All Rules", "Blocker", ...allCategories]);



    } catch (error) {
      setCaseData("redirect");
      console.error("Error fetching data:", error);
    }
  };

  // -------------------------------------->AG TABLE EXP

  

  const fetchJSONRulesData = useCallback(async () => {
    try {
      const response = await fetch(
        `${process.env.REACT_APP_BASE_URL}/dummy-for-testing/data`,
        {
          method: "GET",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      let data = await response.json();

      if (!response.ok) {
        throw new Error(data.message);
      }

      //  marking wheather subCategory exists or not
      const processedData = data.map((elem) => {
        const firstKey = Object.keys(elem.data)[0];
        const hasSubCategory =
          firstKey &&
          typeof elem.data[firstKey] === "object" &&
          elem.data[firstKey] !== null &&
          !Array.isArray(elem.data[firstKey]);

        return { ...elem, subCategory: hasSubCategory };
      });

      const categories = [...new Set(data.map((ele) => ele.category))];
      setJSONRulesCategories(["All Rules", ...categories]);

      const checkIfAnObject = (val) =>
        val && typeof val === "object" && val !== null && !Array.isArray(val);

      const checkIfAnArray = (val) =>
        val && typeof val === "object" && val !== null && Array.isArray(val);

      // Transform data more efficiently
      const transformedData = processedData.flatMap((elem) => {
        const rows = [];
        const { category, subCategory, data: elemData } = elem;

        if (subCategory) {
          Object.entries(elemData).forEach(([parentKey, parentValue]) => {
            if (typeof parentValue === "object" && parentValue !== null) {
              Object.entries(parentValue).forEach(([childKey, childValue]) => {
                if (checkIfAnObject(childValue)) {
                  Object.entries(childValue).forEach(
                    ([grandChildKey, grandChildValue]) => {
                      rows.push({
                        category,
                        subCategory: parentKey,
                        name: `${childKey}_${grandChildKey}`,
                        value: grandChildValue ?? "-",
                      });
                    }
                  );
                } else {
                  rows.push({
                    category,
                    subCategory: parentKey,
                    name: childKey,
                    value: childValue ?? "-",
                  });
                }
              });
            }
          });
        } else {
          Object.entries(elemData).forEach(([parentKey, parentValue]) => {
            if (checkIfAnObject(parentValue)) {
              Object.entries(parentValue).forEach(
                ([grandChildKey, grandChildValue]) => {
                  rows.push({
                    category,
                    subCategory: parentKey,
                    name: `${parentKey}_${grandChildKey}`,
                    value: grandChildValue ?? "-",
                  });

                  rows.push({
                    category,
                    subCategory: "-",
                    name: `${parentKey}_${grandChildKey}`,
                    value: grandChildValue ?? "-",
                  });
                }
              );
            } else {
              rows.push({
                category,
                subCategory: "-",
                name: parentKey,
                value: parentValue ?? "-",
              });
            }
          });
        }

        return rows;
      });
      console.log(`transformedData`, transformedData);
      setJsonRules(transformedData);
      setIsDataTableLoading(false);
    } catch (error) {
      console.error("Error fetching data:", error);
      setIsDataTableLoading(false);
    }
  }, []);

  // -------------------------------------->AG TABLE EXP

  const CaseStatusOpen = async () => {
    try {
      const response = await axios.get(
        `${process.env.REACT_APP_BASE_URL}/api/caseisopened/${caseNo}`
      );
      // console.log("Case details response:", response.data);
    } catch (error) {
      console.error("Error fetching case details:", error);
    }
  };

  // ------------------------------------------------------> AG TABLE EXP
  // Column definitions for RULES tab
  const rulesColumnDefs = useMemo(
    () => [
      {
        field: "category",
        headerName: "Category",
        cellRenderer: CategoryCellRenderer,
        sortable: true,
        filter: true,
        flex: 1,
        minWidth: 150,
        cellStyle: {
          height: "33px",
          padding: "0px",
          display: "flex",
          alignItems: "center",
         justifyContent: "flex-start",
         marginLeft:"7px"
        },
      },
      {
        field: "identifier",
        headerName: "Identifier",
        cellRenderer: IdentifierCellRenderer,
        sortable: true,
        filter: true,
        flex: 1,
        minWidth: 120,
        cellStyle: {
          height: "33px",
          padding: "0px",
          display: "flex",
          alignItems: "center",
      justifyContent: "flex-start"
        },
      },
      {
        field: "name",
        headerName: "Name",
        cellRenderer: NameCellRenderer,
        sortable: true,
        filter: true,
        flex: 2,
        minWidth: 200,
        cellStyle: {
          height: "33px",
          padding: "0px",
          display: "flex",
          alignItems: "center",
         justifyContent: "flex-start"
        },
      },
      {
        field: "score",
        headerName: "Score",
        cellRenderer: ScoreCellRenderer,
        sortable: true,
        filter: "agNumberColumnFilter",
        width: 80,
        suppressSizeToFit: true,
        cellStyle: {
          height: "33px",
          padding: "0px",
        },
      },
    ],
    []
  );

  // Column definitions for JSON RULES tab
const jsonRulesColumnDefs = useMemo(() => [
  {
    field: "category",
    headerName: "Category",
    cellRenderer: CategoryCellRenderer,
    sortable: true,
    filter: true,
    flex: 1, // 20% (1 out of 5 total flex units)
    minWidth: 100, // Pixel value, not percentage
    cellStyle: {
      height: "33px",
      padding: "0px",
      display: "flex",
      alignItems: "center",
  justifyContent: "flex-start",
  marginLeft:"7px"
    },
  },
  {
    field: "subCategory", 
    headerName: "Sub-Category",
    cellRenderer: SubCategoryCellRenderer,
    sortable: true,
    filter: true,
    flex: 1, // 20% (1 out of 5 total flex units)
    minWidth: 100,
    cellStyle: {
      height: "33px",
      padding: "0px",
      display: "flex",
      alignItems: "center", 
      justifyContent: "flex-start"
    },
  },
  {
    field: "name",
    headerName: "Name",
    cellRenderer: NameCellRenderer,
    sortable: true,
    filter: true,
    flex: 2, // 20% (1 out of 5 total flex units)
    minWidth: 250,
    cellStyle: {
      height: "33px",
      padding: "0px",
      display: "flex",
      alignItems: "center",
      justifyContent: "flex-start"
    },
  },
  {
    field: "value",
    headerName: "Value", 
    cellRenderer: ValueCellRenderer,
    sortable: true,
    filter: true,
    flex: 2, // 40% (2 out of 5 total flex units)
    minWidth: 250,
    cellStyle: {
      padding: "0px",
      display: "flex",
      alignItems: "flex-start", // For array content
    justifyContent: "flex-start"
    },
  },
], []);


const defaultColDef = useMemo(
  () => ({
    resizable: true,
    sortable: true,
    filter: false, // Changed from true to false - removes filter icons
    floatingFilter: false,
    suppressMenu: true, // Already there - removes menu icons
    suppressHeaderMenuButton: true, // Add this - extra assurance
    suppressHeaderFilterButton: true, // Add this - removes filter button
    cellStyle: {
      fontSize: "10px",
      fontFamily: "Mulish",
    },
  }),
  []
);


  const gridOptions = useMemo(
    () => ({
      rowHeight: null,
  getRowHeight: (params) => {
    if (params.data.value && Array.isArray(params.data.value)) {
      const itemCount = params.data.value.length;
      return Math.max(33, itemCount * 16 + 10); // 25px per item 
    }
    return 33; 
  },
  headerHeight: 40,
  animateRows: true,
      enableRangeSelection: false,
      suppressRowClickSelection: true,
      suppressCellFocus: true,
      suppressRowHoverHighlight: false,
      rowSelection: "single",
      overlayNoRowsTemplate:
        '<span style="padding: 10px; border: 2px solid #444;">No data to display</span>',
      getRowStyle: () => ({ fontSize: "12px" }),
    }),
    []
  );

  // ------------------------------------------------------> AG TABLE EXP

  useEffect(() => {
    // console.log(`useEffect 656`);
    if (caseNo) {
      fetchData();
      fetchJSONRulesData();
      // CaseStatusOpen();
    }
  }, [caseNo]);

  // useEffect(() => {
  //   if (tab === "JSON RULES" && isDataTableLoading) {
  //     const timer = setTimeout(() => {
  //       setIsDataTableLoading(false);
  //     }, 2000);

  //     return () => clearTimeout(timer);
  //   }
  // }, [tab, jsonRules, isDataTableLoading]);

  const openDialog = (action, message) => {
    setConfirmAction(() => action);
    setDialogMessage(message);
    setDialogOpen(true);
  };

  const closeDialog = () => {
    setDialogOpen(false);
    setConfirmAction(null);
  };

  const handleConfirm = async () => {
    if (confirmAction) {
      await confirmAction();
    }
    closeDialog();
  };

  // EXECUTED ON HOLD CLICK------------------------------------------------------->
  const CaseOnHold = async () => {
    try {
     const response = await fetch(
        `${process.env.REACT_APP_BASE_URL}/api/v1/case/${caseNo}/setactionandstatus`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            currentStatus: caseData.status,
            updateStatus: "In-Progress",
            updateAction: "Hold",
            riskCategory: caseData.riskCategory,
          }),
          credentials:'include'
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to update case status");
      }
      const data = await response.json();

      setCaseData((data)=>
      ({...data,status:"In-Progress" ,lastAction:"Hold" }))
      

      toast(CustomHoldToast, {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: true,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
        style: { background: "#CFDFD3", color: "black" },
      });
    } catch (error) {
      toast(CustomHoldToastFailed, {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: true,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
        style: { background: "#CD5C5C", color: "black" },
      });

      console.error("Error calling the API:", error);
    }
  };

  // EXECUTED ON FREEEZE CLICK ----------------------------------------------->
  const handleFreezeClick = async () => {
    try {
      const response = await fetch(
        `${process.env.REACT_APP_BASE_URL}/api/v1/case/${caseNo}/setactionandstatus`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            currentStatus: caseData.status,
            updateStatus: "Closed",
            updateAction: "Freeze",
            riskCategory: caseData.riskCategory,
          }),
          credentials:'include'
        }
      );

      if (!response.ok) {
        throw new Error("Failed to freeze the case");
      }
      const data = await response.json();
      setCaseData((data)=>
      ({...data,status:"Closed" ,lastAction:"Freeze" }))
      toast(CustomFreezeToast, {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: true,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light", // Change from "colored" to "light"
        style: { background: "#F6D9D9", color: "#C60000" },
      });
    } catch (error) {
      toast(CustomFreezeToastFailed, {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: true,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light", // Change from "colored" to "light"

        style: { background: "#CD5C5C", color: "#C60000", fontWeight: "bold" },
      });
      console.error("Error freezing case:", error);
    }
  };

  const tableData = useMemo(() => {
  if (tab === "RULES") {
    if (searchTerm === "") {
      if (selectedCategory === "All Rules") {
        return caseRules;
      } else if (selectedCategory === "Blocker") {
        return caseRules.filter((elem) => elem.isBlocker);
      } else {
        return caseRules.filter(
          (elem) => elem.category.trim().split(" ")[0] === selectedCategory
        );
      }
    } else {
      if (selectedCategory === "All Rules") {
        return caseRules.filter((elem) =>
          elem.name?.toLowerCase().includes(searchTerm?.toLowerCase())
        );
      } else if (selectedCategory === "Blocker") {
        return caseRules
          .filter((elem) => elem.isBlocker)
          .filter((elem) =>
            elem.name?.toLowerCase().includes(searchTerm?.toLowerCase())
          );
      } else {
        return caseRules
          .filter(
            (elem) => elem.category.trim().split(" ")[0] === selectedCategory
          )
          .filter((elem) =>
            elem.name?.toLowerCase().includes(searchTerm?.toLowerCase())
          );
      }
    }
  } else {
    // JSON RULES filtering implementation
    if (!jsonRules) return [];
    
    if (searchTerm === "") {
      if (selectedCategory === "All Rules") {
        return jsonRules;
      } else {
        // Filter by specific category for JSON rules
        return jsonRules.filter(
          (elem) => elem.category === selectedCategory
        );
      }
    } else {
      if (selectedCategory === "All Rules") {
        // Search across all JSON rules
        return jsonRules.filter((elem) =>
          elem.name?.toLowerCase().includes(searchTerm?.toLowerCase())
        );
      } else {
        // Filter by category first, then apply search
        return jsonRules
          .filter((elem) => elem.category === selectedCategory)
          .filter((elem) =>
            elem.name?.toLowerCase().includes(searchTerm?.toLowerCase())
          );
      }
    }
  }
}, [searchTerm, selectedCategory, caseRules, jsonRules, tab]);

  // EXECUTED ON PASS CLICK ----------------------------------------------------------->
  const handlePassClick = async () => {
    try {
      const response = await fetch(
        `${process.env.REACT_APP_BASE_URL}/api/v1/case/${caseNo}/setactionandstatus`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            currentStatus: caseData.status,
            updateStatus: "Closed",
            updateAction: "Pass",
            riskCategory: caseData.riskCategory,
          }),
          credentials:"include"
        }
      );
      if (!response.ok) {
        throw new Error("Failed to update case status");
      }
      const data = await response.json();
      setCaseData((data)=>
      ({...data,status:"Closed" ,lastAction:"Pass" }))
      toast(CustomPassToast, {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: true,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
        style: { background: "#CFDFD3", color: "black" },
      });
    } catch (error) {
      toast(CustomPassToastFailed, {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: true,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light", // Change from "colored" to "light"
        style: { background: "#CD5C5C", color: "#C60000", fontWeight: "bold" },
      });
      console.error("Error updating case status:", error);
    }
  };

  if (caseData===null) 
    {
      return <div>Loading...</div>;
    }
    else if(caseData==="redirect")
      {
      return <RedirectingComp/>;
    }

  const riskStyle = getRiskCategoryStyle(caseData.risk_category);

  const asideCaseDetails = [
    { label: "Case No.", ans: caseData?.id || 1 },
    { label: "Balanced Time", ans: "Expired" },
    {
      label: "Assignee",
      ans: caseData.assignee ?? `John Doe`,
    },
    {
      label: "Total Score",
      ans:
        // caseRules?.reduce((acc, elem, index) => acc + (elem?.score || 0), 0)
        caseData.overAllScore ?? 99,
    },
  ];

  const renderAside = () => {
    return asideCaseDetails.map((ele) => {
      return (
        <div>
          <p
            style={{ marginBlock: "0px", fontSize: "12px", textAlign: "left" }}
          >
            {" "}
            {ele.label}
          </p>
          <p
            style={{
              marginBlock: "0px",
              fontSize: "14px",
              fontWeight: "bold",
              textAlign: "left",
            }}
          >
            {ele.ans}
          </p>
        </div>
      );
    });
  };

  const categoryBodyTemplate = (rowData) => {
    return <p style={{ margin: "0px" }}>{rowData.category}</p>;
  };

  const IdentifierBodyTemplate = (rowData) => {
    return (
      <p style={{ margin: "0px" }}>{rowData.isCustom ? "Custom" : "Default"}</p>
    );
  };

  const subCategoryBodyTemplate = (rowData) => {
    return <p style={{ margin: "0px" }}>{rowData.subCategory}</p>;
  };

  // krishna
  const NameBodyTemplate = (rowData) => {
    // return <p style={{margin:"0px"}}>{rowData.name}</p>;
    return <InfoComp rowData={rowData} infoIconSrc={infoIcon} />;
  };

  // krishna
  const decideColor = (val) => {
    if (val >= 90) {
      return "#C60000";
    } else if (val >= 70 && val < 90) {
      return "#FE0000";
    } else if (val >= 50 && val < 70) {
      return "#F7BA00";
    } else if (val >= 40 && val < 50) {
      return "#91D14D";
    } else {
      return "#01AE4D";
    }
  };

  // krishna
  const scoreBodyTemplate = (rowData) => {
    return (
      <div
        style={{
          margin: "0px",
          background: decideColor(rowData.score),
          height: "100%",
          width: "100%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <p style={{ margin: "0px" }}>{rowData.score}</p>
      </div>
    );
  };

  const ValueBodyTemplate = (rowData) => {
    let displayValue;
    if (rowData.value === "") {
      displayValue = "-";
    } else {
      displayValue = JSON.stringify(rowData.value);
    }
    return (
      <div
        style={{
          margin: "0px",
          background: "transparent",
          height: "100%",
          width: "100%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <p style={{ margin: "0px" }}>{displayValue}</p>
      </div>
    );
  };

  // krishna
  const cellStyle = {
    height: "33px",
    padding: "0px",
  };

  // krishna
  //  const renderDataTable = () => {
  //   // Show loading for JSON RULES when switching tabs
  //   // if (tab === "JSON RULES" && isDataTableLoading) {
  //   //   return <DataTableLoader />;
  //   // }

  //   // Define common cell style
  //   const cellStyle = {
  //     height: "33px",
  //     padding: "0px",
  //   };

  //   if (tab === "RULES") {

  //     return (
  //       <DataTable
  //         value={tableData}
  //         paginator={false}
  //         showGridlines={false}
  //         scrollable
  //         scrollHeight={`48vh`}
  //         editingRows={editingRows}
  //         onRowEditChange={(e) => setEditingRows(e.data)}
  //         style={{
  //           width: "100%",
  //           borderCollapse: "separate",
  //           borderSpacing: "0px",
  //           border: "0px",
  //           minHeight: `48vh`,
  //         }}
  //         rowClassName={() => "compressed-row"}
  //         className="compressed-table"
  //       >
  //         <Column
  //           field="category"
  //           header="Category"
  //           style={cellStyle}
  //           body={categoryBodyTemplate}
  //           sortable
  //         />
  //         <Column
  //           field="identifier"
  //           header="Identifier"
  //           style={cellStyle}
  //           body={IdentifierBodyTemplate}
  //           sortable
  //         />
  //         <Column
  //           field="name"
  //           header="Name"
  //           style={cellStyle}
  //           body={NameBodyTemplate}
  //           sortable
  //         />
  //         <Column
  //           field="score"
  //           header="Score"
  //           body={scoreBodyTemplate}
  //           bodyStyle={{
  //             ...cellStyle,
  //             width: "80px",
  //             color: "white",
  //             marginRight: "1px",
  //           }}
  //         />
  //       </DataTable>
  //     );
  //   } else {
  //     // JSON RULES tab
  //     return (
  //       <DataTable
  //         value={tableData}
  //         paginator={false}
  //         showGridlines={false}
  //         scrollable
  //         scrollHeight={`48vh`}
  //         editingRows={editingRows}
  //         onRowEditChange={(e) => setEditingRows(e.data)}
  //         style={{
  //           width: "100%",
  //           borderCollapse: "separate",
  //           borderSpacing: "0px",
  //           border: "0px",
  //           minHeight: `48vh`,
  //         }}
  //         rowClassName={() => "compressed-row"}
  //         className="compressed-table"
  //       >
  //         <Column
  //           field="category"
  //           header="Category"
  //           style={cellStyle}
  //           body={categoryBodyTemplate}
  //           sortable
  //         />
  //         <Column
  //           field="subCategory"
  //           header="Sub-Category"
  //           style={cellStyle}
  //           body={subCategoryBodyTemplate}
  //           sortable
  //         />
  //         <Column
  //           field="name"
  //           header="Name"
  //           style={cellStyle}
  //           body={NameBodyTemplate}
  //           sortable
  //         />
  //         <Column
  //           field="score"
  //           header="Score"
  //           body={ValueBodyTemplate}
  //           bodyStyle={{
  //             ...cellStyle,
  //             width: "150px",
  //             marginRight: "1px",
  //           }}
  //         />
  //       </DataTable>
  //     );
  //   }
  // };

  // -------------------------->AG TABLE EXP

  const renderDataTable = () => {
    // Show loading for JSON RULES when switching tabs
    if (tab === "JSON RULES" && isDataTableLoading) {
      return <DataTableLoader />;
    }

    // Get current column definitions and data
    const currentColumnDefs =
      tab === "RULES" ? rulesColumnDefs : jsonRulesColumnDefs;
    const currentData = tableData || [];

    return (
      <div
        className="ag-theme-alpine"
        style={{
          height: "48vh",
          width: "100%",
          minHeight: "400px",
          "--ag-header-height": "40px",
          "--ag-row-height": "33px",
          "--ag-font-size": "12px",
          "--ag-header-foreground-color": "#333",
          "--ag-header-background-color": "#f8f9fa",
          "--ag-odd-row-background-color": "#fafafa",
          "--ag-row-hover-color": "#e3f2fd",
          "--ag-border-color": "#ddd",
        }}
      >
        <AgGridReact
          rowData={currentData}
          columnDefs={currentColumnDefs}
          defaultColDef={defaultColDef}
          gridOptions={gridOptions}
          onGridReady={(params) => {
            params.api.sizeColumnsToFit();
          }}
          onFirstDataRendered={(params) => {
            params.api.sizeColumnsToFit();
          }}
          suppressRowTransform={true}
        />
      </div>
    );
  };

  // -------------------------->AG TABLE EXP

  return (
    <Box
      sx={{
        padding: "30px",
        width: "84vw",
        height: "82vh",
        margin: "0 auto",
        bgcolor: "#FAFAFA",
        borderRadius: "8px",
        overflow: "hidden",
        fontFamily: "Mulish",
      }}
    >
      <style>
        {`
            #tabsParentComponent::-webkit-scrollbar {
              display: none;
            }

            /* AG Grid custom styles */
.ag-theme-alpine .ag-header-cell {
  padding-left: 8px;
  padding-right: 8px;
  font-weight: bold;
  font-size: 12px;
}

.ag-theme-alpine .ag-cell {
  padding-left: 4px;
  padding-right: 4px;
  font-size: 12px;
}

.ag-theme-alpine .ag-row {
  border-bottom: 1px solid #ddd;
}

.ag-theme-alpine .ag-header-cell-menu-button {
  display: none;
}

.ag-theme-alpine .ag-column-drop {
  display: none;
}

/* Compressed row styling similar to your original */
.ag-theme-alpine .ag-row {
  min-height: 33px !important;
}

.ag-theme-alpine .ag-cell {
  line-height: 33px;
}

          `}
      </style>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <SliderTabButton />
        <p style={{ fontSize: "12px", color: "#757575" }}>
          <span
            style={{ cursor: "pointer" }}
            onClick={() => navigate(`/casesummary`)}
          >
            {" "}
            Case Summary{" "}
          </span>{" "}
          /{" "}
          <span
            style={{ cursor: "pointer" }}
            onClick={() => navigate(`/casemanager`)}
          >
            Case List
          </span>{" "}
          / Case Details
        </p>
      </Box>
      <Box
        sx={{
          display: "flex",
          // justifyContent: "",
          alignItems: "center",
          marginBlock: "15px",
        }}
      >
        <p
          style={{
            fontSize: "36px",
            margin: "0px",
            fontWeight: "bold",
            width: "290px",
          }}
        >
          Case Details
        </p>
        <div style={{ marginRight: "auto", marginLeft: "12px" }}>
          <TabsToggleRules_JSONRules
            setSelectedCategory={setSelectedCategory}
            setIsDataTableLoading={setIsDataTableLoading}
            setTab={setTab}
            tab={tab}
          />
        </div>

        <div
          style={{
            whiteSpace: "nowrap",
            display: "flex",
            height: "45px",
            gap: "10px",
          }}
        >
          <div>
            <p
              style={{
                marginBlock: "0px",
                fontSize: "12px",
                textAlign: "left",
                fontWeight: "bold",
              }}
            >
              LEAD NUMBER
            </p>
            <p
              style={{
                marginBlock: "0px",
                fontSize: "24px",
                fontWeight: "bold",
              }}
            >
              {caseData.leadId}
            </p>
          </div>
          <div
            style={{
              fontSize: "15px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              background:
                stylesRiskCategorization[`${caseData.riskCategory}`]
                  .backgroundColor,
              color: "white",
              width: "45px",
              height: "45px",
              borderRadius: "1000px",
            }}
          >
            <p>{caseData.riskCategory}</p>
          </div>
        </div>
      </Box>

      <main style={{ display: "flex", gap: "12px" }}>
        <aside
          style={{
            padding: "15px",
            width: "290px",
            border: "1px solid #DEDEDE",
            borderRadius: "10px",
            height: "55vh",
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "15px",
              marginBottom: "15px",
            }}
          >
            {renderAside()}
          </div>
          <Button
            sx={{
              bgcolor: "#C60000",
              color: "#FFFFFF",
              fontSize: "14px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              width: "100%",
              fontWeight: "bold",
              marginBottom: "5px",
              "&.Mui-disabled": {
                color: "#CCCCCC",
              },
            }}
            onClick={() =>
              openDialog(handleFreezeClick, {
                label: "Confirm Freeze!",
                labelCSS: { color: "#C60000", fontSize: "20px" },
                value: "Note that this action cannot be undone.",
              })
            }
            disabled={caseData.status === "Closed"}
          >
            FREEZE
          </Button>
          <Button
            sx={{
              bgcolor: "#364372",
              color: "#FFFFFF",
              fontSize: "14px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              width: "100%",
              fontWeight: "bold",
              marginBottom: "5px",
              "&.Mui-disabled": {
                color: "#CCCCCC",
              },
            }}
            onClick={() =>
              openDialog(handlePassClick, {
                label: "Confirm Pass !",
                labelCSS: { color: "#01AE4D", fontSize: "20px" },
                value: "Note that this action cannot be undone.",
              })
            }
            disabled={
              caseData.status === "Closed"
            }
          >
            PASS
          </Button>
          <Button
            sx={{
              bgcolor: "#7D7B7B",
              color: "#FFFFFF",
              fontSize: "14px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              width: "100%",
              fontWeight: "bold",
              marginBottom: "15px",
              "&.Mui-disabled": {
                color: "#CCCCCC",
              },
            }}
            onClick={() =>
              openDialog(CaseOnHold, {
                label: "Confirm Hold!",
                labelCSS: { color: "#7D7B7B", fontSize: "20px" },
                value: "You can come back to this case and freeze / pass it.",
              })
            }
            disabled={caseData.status === "Closed" || caseData.status == "In-Progress"}
          >
            HOLD
          </Button>
          <TextField
            fullWidth
            multiline
            rows={6}
            placeholder="Enter comments/reason"
            required
            value={comments}
            onChange={(e) => setComments(e.target.value)}
            sx={{ bgcolor: "#FBFBFB", fontSize: "100px" }}
          />
        </aside>
        <section
          style={{
            padding: "15px",
            // flexGrow: 1,
            width: "calc(100% - 290px - 12px)",
            border: "1px solid #DEDEDE",
            borderRadius: "10px",
            height: "55vh",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div
            style={{
              height: "40px",
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "10px",
            }}
          >
            <div
              id="tabsParentComponent"
              ref={tabsParentComponent}
              style={{ flexGrow: 1, overflowX: "auto", minWidth: "0px" }}
            >
              <TabsComponent
                parentRef={tabsParentComponent}
                tabs={tab === "RULES" ? categories : JSONRulesCategories}
                setSelectedTab={setSelectedCategory}
                selectedTab={selectedCategory}
              />
            </div>
            <div id="left-box-contains-search-Box-add-rule">
              <SearchBox
                setSearchTerm={setSearchTerm}
                searchTerm={searchTerm}
                width="300px"
              />
            </div>
          </div>
          <div style={{ width: "100%", flexGrow: 1 }}>{renderDataTable()}</div>
        </section>
      </main>

      <Dialog
        open={dialogOpen}
        onClose={closeDialog}
        PaperProps={{
          sx: {
            width: "360px",
            height: "190px",
            bgcolor: "#FFF",
            borderRadius: "16x",
            paddingInline: "40px",
            paddingTop: "30px",
          },
        }}
      >
        <p
          style={{
            ...dialogMessage.labelCSS,
            margin: "0px",
            marginBottom: "10px",
          }}
        >
          {dialogMessage.label}
        </p>
        <p style={{ fontSize: "14px", margin: "0px", marginBottom: "20px" }}>
          {dialogMessage.value}
        </p>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <Button
            onClick={closeDialog}
            sx={{
              backgroundColor: "#EFEFF0",
              height: "40px",
              width: "130px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              color: "#666666",
              fontSize: "14px",
            }}
          >
            <p>Cancel</p>
          </Button>
          <Button
            onClick={handleConfirm}
            sx={{
              backgroundColor: "#666666",
              height: "40px",
              width: "130px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              color: "#FFFFFF",
              fontSize: "14px",
            }}
          >
            <p>Confirm</p>
          </Button>
        </div>
      </Dialog>
      <button
        onClick={() => {
          toast(CustomHoldToastFailed, {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: true,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light",
            style: { background: "#CD5C5C", color: "black" },
          });
        }}
      >
        ewfwef
      </button>
    </Box>
  );
}