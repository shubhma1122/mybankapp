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

import RedirectingComp from "../CaseManager/RedirectingComp.jsx";

// --------------------------->
import { AgGridReact } from "ag-grid-react";
import { AllCommunityModule, ModuleRegistry } from "ag-grid-community";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";
import useWindow from "../../customHooks/useWindow.js";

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
import greenTick from "../../Assests/greenTick.svg";
import systemError from "../../Assests/systemError.svg";
import bargadLogoTransparent from "../../Assests/bargadLogoTransparent.svg";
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
import ErrorToaster from "../SharedComponents/Toast/ErrorToaster.jsx";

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
    <span
      style={{ color: timeRemaining === "Expired" ? "#FF0000" : "#00FF00" }}
    >
      {status === "Closed" ? "-" : timeRemaining}
    </span>
  );
};

const stylesRiskCategorization = {
  P1: { backgroundColor: "#C60000", color: "#000000", label: "High Risky" },
  P2: { backgroundColor: "#FE0000", color: "#000000", label: "Risky" },
  P3: { backgroundColor: "#F7BA00", color: "#000000", label: "Medium" },
  P4: { backgroundColor: "#91D14D", color: "#000000", label: "Low Risk" },
  P5: { backgroundColor: "#01AE4D", color: "#000000", label: "No Risk" },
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
      backgroundColor: "#CFEFD3",
      color: "#000000",
      padding: "10px",
      borderRadius: "4px",
      height: "100%",
      width: "100%",

      fontSize: "16px",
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
      <p style={{ margin: "0px", textAlign: "left" }}>
        Case has been <span style={{ fontWeight: 700 }}>Freezed</span>{" "}
        successfully
      </p>{" "}
      <img style={{ margin: "0px" }} src={greenTick} />{" "}
    </div>
  </div>
);

const CustomFreezeToastFailed = ({ closeToast }) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: "#F6D9D9",
      color: "#C60000",
      padding: "10px",
      borderRadius: "4px",
      height: "100%",
      width: "100%",
      fontSize: "16px",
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
      <p style={{ margin: "0px", textWeight: "bold", textAlign: "left" }}>
        System Error : Case is not freezed
      </p>{" "}
      <img style={{ margin: "0px" }} src={systemError} />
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
      background: "#CFEFD3",
      color: "#000000",
      padding: "10px",
      borderRadius: "4px",
      height: "100%",
      width: "100%",
      fontSize: "16px",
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
      <p style={{ margin: "0px", textAlign: "left" }}>
        Case has been{" "}
        <span style={{ fontWeight: "800" }}>
          <em>Passed</em>
        </span>{" "}
        successfully
      </p>{" "}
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
      backgroundColor: "#F6D9D9",
      color: "#C60000",
      padding: "10px",
      borderRadius: "4px",
      height: "100%",
      width: "100%",
      fontSize: "16px",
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
      <p style={{ margin: "0px", textAlign: "left" }}>
        System Error : Case did not pass
      </p>{" "}
      <img style={{ margin: "0px" }} src={systemError} />{" "}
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
      color: "#000000",
      padding: "10px",
      borderRadius: "4px",
      height: "100%",
      width: "100%",
      fontSize: "16px",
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
      <p style={{ margin: "0px", textAlign: "left", fontWeight: "normal" }}>
        Case has been{" "}
        <span style={{ fontWeight: "800" }}>
          {" "}
          <em>put on hold</em>
        </span>{" "}
        successfully
      </p>{" "}
      <img style={{ margin: "0px" }} src={greenTick} />{" "}
    </div>
  </div>
);

const CustomHoldToastFailed = ({ closeToast }) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: "#F6D9D9",
      color: "#C60000",
      padding: "10px",
      borderRadius: "4px",
      height: "100%",
      width: "100%",
      fontSize: "16px",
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
      <p style={{ margin: "0px", textWeight: "bold", textAlign: "left" }}>
        System Error : Unable to put the case on hold
      </p>{" "}
      <img src={systemError} />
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
      [setTab, setSelectedCategory, setIsDataTableLoading, tab],
    );

    return (
      <Box
        sx={{
          display: "flex",
          width: "100%",
          height: "40px",
          padding: "2px",
          alignItems: "center",
          borderRadius: "8px",
          background: "rgba(118, 118, 128, 0.12)",
        }}
      >
        <Button
          onClick={() => {
            handleTabChange("RULES");
            setSelectedCategory("All Rules");
          }}
          sx={{
            display: "flex",
            height: "90%",
            padding: "4px",
            flexDirection: "row",
            justifyContent: "center",
            alignItems: "center",
            color: tab == "RULES" ? "#000000" : "#808080",
            backgroundColor: tab === "RULES" ? "#FFFFFF" : "transparent",
            borderRadius: "6px",
            flex: 1,
            textTransform: "none",
            fontSize: "16px",
            fontWeight: "bolder",
            width: "50%",
            gap: "10px",
          }}
        >
          <span>Rules</span>
          <svg
            style={{ color: tab == "RULES" ? "#000000" : "#808080" }}
            width="25"
            height="24"
            viewBox="0 0 25 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M21.7501 11.9999C21.7501 12.1988 21.671 12.3896 21.5304 12.5303C21.3897 12.6709 21.199 12.7499 21.0001 12.7499H12.7501C12.5511 12.7499 12.3604 12.6709 12.2197 12.5303C12.0791 12.3896 12.0001 12.1988 12.0001 11.9999C12.0001 11.801 12.0791 11.6103 12.2197 11.4696C12.3604 11.3289 12.5511 11.2499 12.7501 11.2499H21.0001C21.199 11.2499 21.3897 11.3289 21.5304 11.4696C21.671 11.6103 21.7501 11.801 21.7501 11.9999ZM12.7501 6.74993H21.0001C21.199 6.74993 21.3897 6.67091 21.5304 6.53026C21.671 6.38961 21.7501 6.19884 21.7501 5.99993C21.7501 5.80102 21.671 5.61025 21.5304 5.4696C21.3897 5.32895 21.199 5.24993 21.0001 5.24993H12.7501C12.5511 5.24993 12.3604 5.32895 12.2197 5.4696C12.0791 5.61025 12.0001 5.80102 12.0001 5.99993C12.0001 6.19884 12.0791 6.38961 12.2197 6.53026C12.3604 6.67091 12.5511 6.74993 12.7501 6.74993ZM21.0001 17.2499H12.7501C12.5511 17.2499 12.3604 17.3289 12.2197 17.4696C12.0791 17.6103 12.0001 17.801 12.0001 17.9999C12.0001 18.1988 12.0791 18.3896 12.2197 18.5303C12.3604 18.6709 12.5511 18.7499 12.7501 18.7499H21.0001C21.199 18.7499 21.3897 18.6709 21.5304 18.5303C21.671 18.3896 21.7501 18.1988 21.7501 17.9999C21.7501 17.801 21.671 17.6103 21.5304 17.4696C21.3897 17.3289 21.199 17.2499 21.0001 17.2499ZM8.46943 3.9693L6.00005 6.43962L5.03068 5.4693C4.88995 5.32857 4.69907 5.24951 4.50005 5.24951C4.30103 5.24951 4.11016 5.32857 3.96943 5.4693C3.8287 5.61003 3.74963 5.80091 3.74963 5.99993C3.74963 6.19895 3.8287 6.38982 3.96943 6.53055L5.46943 8.03055C5.53908 8.10029 5.6218 8.15561 5.71285 8.19335C5.80389 8.23109 5.90149 8.25052 6.00005 8.25052C6.09861 8.25052 6.19621 8.23109 6.28726 8.19335C6.3783 8.15561 6.46102 8.10029 6.53068 8.03055L9.53068 5.03055C9.67141 4.88982 9.75047 4.69895 9.75047 4.49993C9.75047 4.30091 9.67141 4.11003 9.53068 3.9693C9.38995 3.82857 9.19907 3.74951 9.00005 3.74951C8.80103 3.74951 8.61016 3.82857 8.46943 3.9693ZM8.46943 9.9693L6.00005 12.4396L5.03068 11.4693C4.88995 11.3286 4.69907 11.2495 4.50005 11.2495C4.30103 11.2495 4.11016 11.3286 3.96943 11.4693C3.8287 11.61 3.74963 11.8009 3.74963 11.9999C3.74963 12.0985 3.76904 12.1961 3.80676 12.2871C3.84447 12.3781 3.89974 12.4609 3.96943 12.5306L5.46943 14.0306C5.53908 14.1003 5.6218 14.1556 5.71285 14.1933C5.80389 14.2311 5.90149 14.2505 6.00005 14.2505C6.09861 14.2505 6.19621 14.2311 6.28726 14.1933C6.3783 14.1556 6.46102 14.1003 6.53068 14.0306L9.53068 11.0306C9.67141 10.8898 9.75047 10.699 9.75047 10.4999C9.75047 10.3009 9.67141 10.11 9.53068 9.9693C9.38995 9.82857 9.19907 9.74951 9.00005 9.74951C8.80103 9.74951 8.61016 9.82857 8.46943 9.9693ZM8.46943 15.9693L6.00005 18.4396L5.03068 17.4693C4.96099 17.3996 4.87827 17.3443 4.78722 17.3066C4.69618 17.2689 4.5986 17.2495 4.50005 17.2495C4.4015 17.2495 4.30392 17.2689 4.21288 17.3066C4.12183 17.3443 4.03911 17.3996 3.96943 17.4693C3.89974 17.539 3.84447 17.6217 3.80676 17.7128C3.76904 17.8038 3.74963 17.9014 3.74963 17.9999C3.74963 18.0985 3.76904 18.1961 3.80676 18.2871C3.84447 18.3781 3.89974 18.4609 3.96943 18.5306L5.46943 20.0306C5.53908 20.1003 5.6218 20.1556 5.71285 20.1933C5.80389 20.2311 5.90149 20.2505 6.00005 20.2505C6.09861 20.2505 6.19621 20.2311 6.28726 20.1933C6.3783 20.1556 6.46102 20.1003 6.53068 20.0306L9.53068 17.0306C9.67141 16.8898 9.75047 16.699 9.75047 16.4999C9.75047 16.3009 9.67141 16.11 9.53068 15.9693C9.38995 15.8286 9.19907 15.7495 9.00005 15.7495C8.80103 15.7495 8.61016 15.8286 8.46943 15.9693Z"
              fill="currentColor" // Changed from fill="black"
            />
          </svg>
        </Button>

        <Button
          onClick={() => {
            handleTabChange("JSON RULES");

            setSelectedCategory("All Data");
          }}
          sx={{
            display: "flex",
            height: "90%",
            padding: "4px",
            width: "50%",
            flexDirection: "row",
            justifyContent: "center",
            alignItems: "center",
            color: tab == "JSON RULES" ? "#000000" : "#808080",
            backgroundColor: tab === "JSON RULES" ? "#FFFFFF" : "transparent",
            borderRadius: "6px",
            flex: 1,
            textTransform: "none",
            fontSize: "16px",
            fontWeight: "bolder",
            gap: "10px",
          }}
        >
          <svg
            width="24"
            style={{ color: tab === "JSON RULES" ? "#000000" : "#808080" }}
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M15 10.5H19.5C19.8978 10.5 20.2794 10.342 20.5607 10.0607C20.842 9.77936 21 9.39782 21 9V4.5C21 4.10218 20.842 3.72064 20.5607 3.43934C20.2794 3.15804 19.8978 3 19.5 3H15C14.6022 3 14.2206 3.15804 13.9393 3.43934C13.658 3.72064 13.5 4.10218 13.5 4.5V6H12C11.4033 6 10.831 6.23705 10.409 6.65901C9.98705 7.08097 9.75 7.65326 9.75 8.25V11.25H6.75V10.5C6.75 10.1022 6.59196 9.72064 6.31066 9.43934C6.02936 9.15804 5.64782 9 5.25 9H2.25C1.85218 9 1.47064 9.15804 1.18934 9.43934C0.908035 9.72064 0.75 10.1022 0.75 10.5V13.5C0.75 13.8978 0.908035 14.2794 1.18934 14.5607C1.47064 14.842 1.85218 15 2.25 15H5.25C5.64782 15 6.02936 14.842 6.31066 14.5607C6.59196 14.2794 6.75 13.8978 6.75 13.5V12.75H9.75V15.75C9.75 16.3467 9.98705 16.919 10.409 17.341C10.831 17.7629 11.4033 18 12 18H13.5V19.5C13.5 19.8978 13.658 20.2794 13.9393 20.5607C14.2206 20.842 14.6022 21 15 21H19.5C19.8978 21 20.2794 20.842 20.5607 20.5607C20.842 20.2794 21 19.8978 21 19.5V15C21 14.6022 20.842 14.2206 20.5607 13.9393C20.2794 13.658 19.8978 13.5 19.5 13.5H15C14.6022 13.5 14.2206 13.658 13.9393 13.9393C13.658 14.2206 13.5 14.6022 13.5 15V16.5H12C11.8011 16.5 11.6103 16.421 11.4697 16.2803C11.329 16.1397 11.25 15.9489 11.25 15.75V8.25C11.25 8.05109 11.329 7.86032 11.4697 7.71967C11.6103 7.57902 11.8011 7.5 12 7.5H13.5V9C13.5 9.39782 13.658 9.77936 13.9393 10.0607C14.2206 10.342 14.6022 10.5 15 10.5ZM5.25 13.5H2.25V10.5H5.25V13.5ZM15 15H19.5V19.5H15V15ZM15 4.5H19.5V9H15V4.5Z"
              fill="currentColor" // Changed from fill="#9B9B9B"
            />
          </svg>
          <span>Data</span>
        </Button>
      </Box>
    );
  },
);

// --------------------------------> AG TABLE EXP

export default function CaseManagerDetails() {
  const { caseNo } = useParams();
  const [tab, setTab] = useState("RULES");
  const [caseData, setCaseData] = useState(null);
  const [caseRules, setCaseRules] = useState([]);
  const [filteredRules, setFilteredRules] = useState([]);
  const [activeTab, setActiveTab] = useState(0);
  const [selectedType, setSelectedType] = useState("");
  const [caseNote, setCaseNote] = useState("");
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
  const xy = useWindow();

  const navigate = useNavigate();

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  const fetchData = useCallback(async () => {
    try {
      const response = await fetch(
        `${process.env.REACT_APP_BASE_URL}/api/v1/case/${caseNo}`,
        {
          method: "GET",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
        },
      );
      const data = await response.json();

      if (!response.ok) {
        if (response.status === 401) {
          ErrorToaster("Session Expired. Please login again ! ");
          navigate("/", {
            replace: true,
          });
        }
        throw new Error("Failed to Get Data");
      }

      setCaseData(data.caseData);
      setCaseNote(data.caseData.caseNote);
      setCaseRules(data.caseRules);
      let allCategories = Array.from(
        new Set(data.caseRules.map((ele) => ele.category.trim().split(" ")[0])),
      );
      setFilteredRules(data.caseRules);
      setCategories(["All Rules", "Blocker", ...allCategories]);

      const processedData = data.aggregatedData.data.map((elem) => {
        const firstKey = Object.keys(elem.data)[0];
        const hasSubCategory =
          firstKey &&
          typeof elem.data[firstKey] === "object" &&
          elem.data[firstKey] !== null &&
          !Array.isArray(elem.data[firstKey]);

        return { ...elem, subCategory: hasSubCategory };
      });

      const categories = [
        ...new Set(data.aggregatedData.data.map((ele) => ele.category)),
      ];
      setJSONRulesCategories(["All Data", ...categories]);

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
                    },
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
                },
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
    }
  }, []);
  // -------------------------------------->AG TABLE EXP

  const CaseStatusOpen = async () => {
    try {
      const response = await axios.get(
        `${process.env.REACT_APP_BASE_URL}/api/caseisopened/${caseNo}`,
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
        resizable: false,
        headerName: "Category",
        cellRenderer: CategoryCellRenderer,
        sortable: false,
        filter: true,
        flex: 1,
        minWidth: 150,
        fontSize: "14px",
        cellStyle: {
          height: "33px",
          padding: "0px",
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-start",
          marginLeft: "7px",

          fontSize: "14px",
        },
      },
      {
        field: "identifier",
        resizable: false,
        headerName: "Identifier",
        cellRenderer: IdentifierCellRenderer,
        sortable: false,
        filter: true,
        flex: 1,
        minWidth: 120,

        fontSize: "14px",
        cellStyle: {
          height: "33px",
          padding: "0px",
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-start",

          fontSize: "14px",
        },
      },
      {
        field: "name",
        headerName: "Name",
        resizable: false,
        cellRenderer: NameCellRenderer,
        sortable: false,
        filter: true,
        flex: 2,
        minWidth: 200,
        fontSize: "14px",
        cellStyle: {
          height: "33px",
          padding: "0px",
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-start",
          fontSize: "14px",
        },
      },
      {
        field: "score",
        resizable: false,

        headerName: "Score",
        cellRenderer: ScoreCellRenderer,
        sortable: true,
        filter: "agNumberColumnFilter",
        width: 80,
        fontSize: "14px",
        suppressSizeToFit: true,
        cellStyle: {
          height: "33px",
          padding: "0px",
          fontSize: "14px",
        },
      },
    ],
    [],
  );

  // Column definitions for JSON RULES tab

  const jsonRulesColumnDefs = useMemo(
    () => [
      {
        field: "category",
        headerName: "Category",
        resizable: false,
        cellRenderer: CategoryCellRenderer,
        sortable: false,
        filter: true,
        flex: 1, // 20% (1 out of 5 total flex units)
        minWidth: 100, // Pixel value, not percentage
        fontSize: "14px",
        cellStyle: {
          height: "33px",
          padding: "0px",
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-start",
          marginLeft: "7px",
          fontSize: "14px",
        },
      },
      {
        field: "subCategory",
        resizable: false,
        headerName: "Sub-Category",
        cellRenderer: SubCategoryCellRenderer,
        sortable: false,
        filter: true,
        flex: 1, // 20% (1 out of 5 total flex units)
        minWidth: 100,
        fontSize: "14px",
        cellStyle: {
          height: "33px",
          padding: "0px",
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-start",
          fontSize: "14px",
        },
      },
      {
        field: "name",
        headerName: "Name",
        resizable: false,
        cellRenderer: NameCellRenderer,
        sortable: false,
        filter: true,
        flex: 2, // 20% (1 out of 5 total flex units)
        minWidth: 400,
        fontSize: "14px",
        cellStyle: {
          height: "33px",
          padding: "0px",
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-start",
          fontSize: "14px",
        },
      },
      {
        field: "value",
        headerName: "Value",
        resizable: false,
        cellRenderer: ValueCellRenderer,
        sortable: false,
        fontSize: "14px",
        filter: true,
        flex: 2, // 40% (2 out of 5 total flex units)
        minWidth: 250,
        cellStyle: {
          padding: "0px",
          display: "flex",
          alignItems: "flex-start", // For array content
          justifyContent: "flex-start",
          fontSize: "14px",
        },
      },
    ],
    [],
  );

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
        fontFamily: "Mulish",
        fontSize: "14px",
      },
    }),
    [],
  );

  const gridOptions = useMemo(
    () => ({
      rowHeight: null,
      getRowHeight: (params) => {
        if (params.data.value && Array.isArray(params.data.value)) {
          const itemCount = params.data.value.length;
          return Math.max(33, itemCount * 22 + 25) >= 200
            ? 250
            : Math.max(33, itemCount * 22 + 25);
        }
        return 33;
      },
      theme: "ag-theme-alpine",
      themeParams: {
        // headerRowBorder: false,
        // headerColumnBorder: false,
        // wrapperBorder: true,
      },
      unSortIcon: true,

      // Custom icons for sort states
      icons: {
        sortUnSort: `
       <svg xmlns="http://www.w3.org/2000/svg" width="22" height="21" viewBox="0 0 22 21" fill="none">
  <rect width="21" height="21" transform="translate(0.833313)" fill="white"/>
  <path d="M10.4851 13.9727C10.5461 14.0337 10.5945 14.1061 10.6276 14.1857C10.6606 14.2654 10.6776 14.3508 10.6776 14.437C10.6776 14.5233 10.6606 14.6087 10.6276 14.6883C10.5945 14.768 10.5461 14.8404 10.4851 14.9013L7.86011 17.5263C7.79916 17.5874 7.72678 17.6358 7.64712 17.6688C7.56745 17.7018 7.48205 17.7188 7.39581 17.7188C7.30957 17.7188 7.22417 17.7018 7.14451 17.6688C7.06484 17.6358 6.99246 17.5874 6.93151 17.5263L4.30651 14.9013C4.24554 14.8404 4.19718 14.768 4.16418 14.6883C4.13118 14.6087 4.1142 14.5233 4.1142 14.437C4.1142 14.3508 4.13118 14.2654 4.16418 14.1858C4.19718 14.1061 4.24554 14.0337 4.30651 13.9727C4.42965 13.8496 4.59667 13.7804 4.77081 13.7804C4.85704 13.7804 4.94242 13.7974 5.02209 13.8304C5.10175 13.8634 5.17414 13.9118 5.23511 13.9727L6.73956 15.478V3.93704C6.73956 3.76299 6.8087 3.59607 6.93177 3.473C7.05484 3.34993 7.22176 3.28079 7.39581 3.28079C7.56986 3.28079 7.73678 3.34993 7.85985 3.473C7.98292 3.59607 8.05206 3.76299 8.05206 3.93704V15.478L9.55651 13.9727C9.61746 13.9117 9.68984 13.8633 9.76951 13.8303C9.84917 13.7973 9.93457 13.7803 10.0208 13.7803C10.1071 13.7803 10.1924 13.7973 10.2721 13.8303C10.3518 13.8633 10.4242 13.9117 10.4851 13.9727ZM18.3601 6.09774L15.7351 3.47274C15.6742 3.41173 15.6018 3.36332 15.5221 3.3303C15.4424 3.29727 15.3571 3.28027 15.2708 3.28027C15.1846 3.28027 15.0992 3.29727 15.0195 3.3303C14.9398 3.36332 14.8675 3.41173 14.8065 3.47274L12.1815 6.09774C12.0584 6.22088 11.9892 6.38789 11.9892 6.56204C11.9892 6.73618 12.0584 6.9032 12.1815 7.02634C12.3047 7.14948 12.4717 7.21865 12.6458 7.21865C12.82 7.21865 12.987 7.14948 13.1101 7.02634L14.6146 5.52106V17.062C14.6146 17.2361 14.6837 17.403 14.8068 17.5261C14.9298 17.6491 15.0968 17.7183 15.2708 17.7183C15.4449 17.7183 15.6118 17.6491 15.7349 17.5261C15.8579 17.403 15.9271 17.2361 15.9271 17.062V5.52106L17.4315 7.02634C17.5547 7.14948 17.7217 7.21865 17.8958 7.21865C18.07 7.21865 18.237 7.14948 18.3601 7.02634C18.4832 6.9032 18.5524 6.73618 18.5524 6.56204C18.5524 6.38789 18.4832 6.22088 18.3601 6.09774Z" fill="#313131"/>
</svg>
      `,
        // Let AG Grid use default icons for sorted states
        // sortAscending and sortDescending will use AG Grid defaults
      },
      defaultColDef: {
        resizable: false, // Disable resizing for all columns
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
    [],
  );

  // ------------------------------------------------------> AG TABLE EXP

  useEffect(() => {
    // console.log(`useEffect 656`);
    if (caseNo) {
      fetchData();
      // fetchJSONRulesData();
      // CaseStatusOpen();
    }
  }, [caseNo]);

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
  const handleHoldClick = async () => {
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
            caseNote: caseNote,
          }),
          credentials: "include",
        },
      );

      if (!response.ok) {
        if (response.status === 401) {
          ErrorToaster("Session Expired. Please login again ! ");
          navigate("/", {
            replace: true,
          });
        }
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to update case status");
      }
      const data = await response.json();

      setCaseData((data) => ({
        ...data,
        status: "In-Progress",
        lastAction: "Hold",
      }));

      toast(CustomHoldToast, {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: true,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        closeButton: false,
        theme: "light",
        style: {
          background: "#CFEFD3",
          color: "#C60000",
          paddingBlock: "6px",
          paddingInline: "12px",
        },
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
        closeButton: false,
        style: {
          background: "#F6D9D9",
          color: "#C60000",
          paddingBlock: "6px",
          paddingInline: "12px",
          fontWeight: "bold",
        },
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
            caseNote: caseNote,
          }),
          credentials: "include",
        },
      );

      if (!response.ok) {
        if (response.status === 401) {
          ErrorToaster("Session Expired. Please login again ! ");
          navigate("/", {
            replace: true,
          });
        }

        throw new Error("Failed to freeze the case");
      }
      const data = await response.json();
      setCaseData((data) => ({
        ...data,
        status: "Closed",
        lastAction: "Freeze",
      }));
      toast(CustomFreezeToast, {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: true,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        closeButton: false,
        theme: "light",
        style: {
          background: "#CFEFD3",
          color: "#C60000",
          paddingBlock: "6px",
          paddingInline: "12px",
        },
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
        theme: "light", // Change from "ed" to "light"
        closeButton: false,
        style: {
          background: "#F6D9D9",
          color: "#C60000",
          paddingBlock: "6px",
          paddingInline: "12px",
          fontWeight: "bold",
        },
      });
      console.error("Error freezing case:", error);
    }
  };

  const tableData = useMemo(() => {
    if (tab === "RULES") {
      if (searchTerm === "") {
        if (
          selectedCategory === "All Rules" ||
          selectedCategory === "All Data"
        ) {
          return caseRules;
        } else if (selectedCategory === "Blocker") {
          return caseRules.filter((elem) => elem.isBlocker);
        } else {
          return caseRules.filter(
            (elem) => elem.category.trim().split(" ")[0] === selectedCategory,
          );
        }
      } else {
        if (
          selectedCategory === "All Rules" ||
          selectedCategory === "All Data"
        ) {
          return caseRules.filter((elem) =>
            elem.name?.toLowerCase().includes(searchTerm?.toLowerCase()),
          );
        } else if (selectedCategory === "Blocker") {
          return caseRules
            .filter((elem) => elem.isBlocker)
            .filter((elem) =>
              elem.name?.toLowerCase().includes(searchTerm?.toLowerCase()),
            );
        } else {
          return caseRules
            .filter(
              (elem) => elem.category.trim().split(" ")[0] === selectedCategory,
            )
            .filter((elem) =>
              elem.name?.toLowerCase().includes(searchTerm?.toLowerCase()),
            );
        }
      }
    } else {
      // JSON RULES filtering implementation
      if (!jsonRules) return [];

      if (searchTerm === "") {
        if (
          selectedCategory === "All Rules" ||
          selectedCategory === "All Data"
        ) {
          return jsonRules;
        } else {
          // Filter by specific category for JSON rules
          return jsonRules.filter((elem) => elem.category === selectedCategory);
        }
      } else {
        if (
          selectedCategory === "All Rules" ||
          selectedCategory === "All Data"
        ) {
          // Search across all JSON rules
          return jsonRules.filter((elem) =>
            elem.name?.toLowerCase().includes(searchTerm?.toLowerCase()),
          );
        } else {
          // Filter by category first, then apply search
          return jsonRules
            .filter((elem) => elem.category === selectedCategory)
            .filter((elem) =>
              elem.name?.toLowerCase().includes(searchTerm?.toLowerCase()),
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
            caseNote: caseNote,
          }),
          credentials: "include",
        },
      );
      if (!response.ok) {
        if (response.status === 401) {
          ErrorToaster("Session Expired. Please login again ! ");
          navigate("/", {
            replace: true,
          });
        }

        throw new Error("Failed to update case status");
      }
      const data = await response.json();
      setCaseData((data) => ({
        ...data,
        status: "Closed",
        lastAction: "Pass",
      }));
      toast(CustomPassToast, {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: true,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        closeButton: false,
        theme: "light",
        style: {
          background: "#CFEFD3",
          color: "#C60000",
          paddingBlock: "6px",
          paddingInline: "12px",
        },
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
        theme: "light",
        closeButton: false,
        style: {
          background: "#F6D9D9",
          color: "#C60000",
          paddingBlock: "6px",
          paddingInline: "12px",
          fontWeight: "bold",
        },
      });
      console.error("Error updating case status:", error);
    }
  };

  if (caseData === null) {
    return <div>Loading...</div>;
  }

  const riskStyle = getRiskCategoryStyle(caseData.risk_category);

  const asideCaseDetails = [
    { label: "Case No.", ans: caseData?.id || 1 },
    {
      label: "Balanced Time",
      ans:
        caseData?.riskCategory === "P1" || caseData?.riskCategory === "P5"
          ? "-"
          : "03",
    },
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

  // krishna
  const decide = (val) => {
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
          height: "calc( 82vh - 292px )",
          width: "100%",
          // minHeight: "400px",
          borderRadius: "47px 50px 0 0",
          "--ag-header-height": "40px",
          "--ag-row-height": "33px",
          "--ag-font-size": "12px",
          "--ag-header-foreground-color": "#333",
          "--ag-header-background-color": "#FFFFFF",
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
        width: xy.x > 1200 ? "84vw" : "94vw",
        height: "82vh",
        margin: "0 auto",
        bgcolor: "#FFFFFF",
        borderRadius: "8px",
        fontFamily: "Mulish",
        boxShadow: 2,
        position: "relative",
      }}
    >
      <style>
        {`
    #tabsParentComponent::-webkit-scrollbar {
      display: none;
    }

    /* AG Grid container with rounded corners */
    .ag-theme-alpine {
      border-radius: 10px;
      overflow: hidden;
      // border: 1px solid #ddd;
    }

    /* Remove all borders from header cells except bottom */
    .ag-theme-alpine .ag-header-cell {
      padding-left: 0px !important;
      padding-right: 0px !important;
      font-weight: bold;
      font-size: 14px;
      background:#FFFFFF;
      // border-left: none !important;
      // border-right: none !important;
      // border-top: none !important;
      // border-bottom: 1px solid #ddd !important;
    }

    /* Remove borders from header containers */
    // .ag-theme-alpine .ag-header-row,
    // .ag-theme-alpine .ag-header {
    //   border-left: none !important;
    //   border-right: none !important;
    //   border-top: none !important;
    // }

    /* Ensure grid wrapper has rounded corners */
    .ag-theme-alpine .ag-root-wrapper {
      border-radius: 10px;
      overflow: hidden;
      border-top: none !important;
    }

    .ag-theme-alpine .ag-root {
      border: none;
      border-radius: 10px;
    }

    /* Category column specific padding */
    .ag-theme-alpine .ag-header-cell[col-id="category"] {
      padding-left: 15px !important;
    }

    /* Body styling */
    .ag-theme-alpine .ag-cell {
      padding-left: 4px;
      padding-right: 4px;
      font-size: 14px;
      line-height: 33px;
    }

    .ag-theme-alpine .ag-row {
      border-bottom: 1px solid #ddd;
      min-height: 33px !important;
    }

    /* Hide menu elements */
    .ag-theme-alpine .ag-header-cell-menu-button,
    .ag-theme-alpine .ag-column-drop {
      display: none;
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
        <p style={{ fontSize: "1.26vh", color: "#757575" }}>
          <span
            style={{ cursor: "pointer", fontSize: "1.26vh" }}
            onClick={() => navigate(`/casesummary`)}
          >
            {" "}
            Case Summary{" "}
          </span>{" "}
          /{" "}
          <span
            style={{ cursor: "pointer", fontSize: "1.26vh" }}
            onClick={() => navigate(`/casemanager`)}
          >
            Case List
          </span>{" "}
          / Case Details
        </p>
      </Box>
      {/* .---------------> */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBlock: "15px",
        }}
      >
        <p
          style={{
            fontSize: "3.77vh",
            margin: "0px",
            fontWeight: "bold",
            flexGrow: "1",
            textAlign: "left",
          }}
        >
          Case Details
        </p>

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
                fontSize: "1.26vh",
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

      <main
        style={{ display: "flex", gap: "12px", height: "calc( 82vh - 177px )" }}
      >
        <aside
          style={{
            padding: "15px",
            width: xy.x < 800 ? "250px" : "290px",
            border: "1px solid #DEDEDE",
            borderRadius: "10px",
            height: "calc( 82vh - 177px )",
            overflow: "auto",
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
              marginTop: "10px",
              bgcolor: caseData.status === "Closed" ? "#F3919E" : "#C60000",
              color: "#FFFFFF",
              fontSize: "14px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              width: "100%",
              fontWeight: "bold",
              "&:hover": {
                background:
                  "linear-gradient(0deg, rgba(0, 0, 0, 0.20) 0%, rgba(0, 0, 0, 0.20) 100%), #C60000",
                boxShadow: "0px 4px 4px 0px rgba(0, 0, 0, 0.10)",
              },
              marginBottom: "5px",
              "&.Mui-disabled": {
                color: "#FFFFFF",
              },
            }}
            onClick={() =>
              openDialog(handleFreezeClick, {
                label: "Confirm Freeze ? ",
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
              bgcolor: caseData.status === "Closed" ? "#E1F7E8" : "#156E2D",
              color: "#FFFFFF",
              fontSize: "14px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              width: "100%",
              "&:hover": {
                background:
                  "linear-gradient(0deg, rgba(0, 0, 0, 0.40) 0%, rgba(0, 0, 0, 0.40) 100%), #156E2D",
                boxShadow: "0px 4px 4px 0px rgba(0, 0, 0, 0.10)",
              },
              fontWeight: "bold",
              marginBottom: "5px",
              "&.Mui-disabled": {
                color: "#FFFFFF",
              },
            }}
            onClick={() =>
              openDialog(handlePassClick, {
                label: "Confirm Pass ?",
                labelCSS: { color: "#01AE4D", fontSize: "20px" },
                value: "Note that this action cannot be undone.",
              })
            }
            disabled={caseData.status === "Closed"}
          >
            PASS
          </Button>
          <Button
            sx={{
              bgcolor: caseData.status === "Closed" ? "#D8D8D8" : "#7D7B7B",
              color: "#FFFFFF",
              fontSize: "14px",
              display: "flex",
              justifyContent: "center",
              "&:hover": {
                background:
                  "linear-gradient(0deg, rgba(0, 0, 0, 0.40) 0%, rgba(0, 0, 0, 0.40) 100%), #7D7B7B",
                boxShadow: "1px solid rgba(220, 220, 220, 0.95)",
              },
              alignItems: "center",
              width: "100%",
              fontWeight: "bold",
              marginBottom: "15px",
              "&.Mui-disabled": {
                color: "#FFFFFF",
              },
            }}
            onClick={() =>
              openDialog(handleHoldClick, {
                label: "Confirm Hold ? ",
                labelCSS: { color: "#7D7B7B", fontSize: "20px" },
                value: "You can come back to this case and freeze / pass it.",
              })
            }
            disabled={
              caseData.status === "Closed" || caseData.status == "In-Progress"
            }
          >
            HOLD
          </Button>

          <TextField
            fullWidth
            multiline
            rows={6}
            placeholder="Enter comments/reason"
            required
            value={caseNote}
            onChange={(e) => setCaseNote(e.target.value)}
            disabled={caseData.status === "Closed"}
            sx={{
              bgcolor: "#FAFAFA",
              fontSize: "12px",
              fontFamily: "Mulish",
              "& .MuiOutlinedInput-root": {
                "& fieldset": {
                  borderColor: "#F1F1F1 !important",
                },
                "&:hover fieldset": {
                  borderColor: "#F1F1F1 !important",
                },
                "&.Mui-focused fieldset": {
                  borderColor: "#F1F1F1 !important",
                },
                "&.Mui-disabled fieldset": {
                  borderColor: "#F1F1F1 !important",
                },
              },
            }}
          />
        </aside>
        <section
          style={{
            padding: "15px",
            // flexGrow: 1,
            width: `calc(100% - ${xy.x < 800 ? "250px" : "290px"} - 12px)`,
            border: "1px solid #DEDEDE",
            borderRadius: "10px",
            height: "100%",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <TabsToggleRules_JSONRules
            setSelectedCategory={setSelectedCategory}
            setIsDataTableLoading={setIsDataTableLoading}
            setTab={setTab}
            tab={tab}
          />
          <div
            style={{
              height: xy.x < 800 ? "90px" : "40px",
              display: "flex",
              flexDirection: xy.x < 800 ? "column" : "row",
              gap: xy.x < 800 ? "5px" : "0px",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "5px",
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
            {xy.x > 1000 && (
              <div id="left-box-contains-search-Box-add-rule">
                <SearchBox
                  setSearchTerm={setSearchTerm}
                  searchTerm={searchTerm}
                  width={"300px"}
                />
              </div>
            )}
          </div>

          <div
            style={{
              width: "100%",
              flexGrow: 1,
              height: "calc( 82vh - 292px )",
            }}
          >
            {renderDataTable()}
          </div>
        </section>
      </main>
      <img
        src={bargadLogoTransparent}
        style={{
          position: "absolute",
          bottom: "-3%",
          right: "0%",
          height: "1.57vh",
        }}
      />
      <Dialog
        open={dialogOpen}
        onClose={closeDialog}
        PaperProps={{
          sx: {
            width: "360px",
            height: "190px",
            bgcolor: "#FFF",
            borderRadius: "16x",
            paddingInline: "36px",
            paddingTop: "30px",
          },
        }}
      >
        <p
          style={{
            ...dialogMessage.labelCSS,
            margin: "0px",
            marginBottom: "10px",
            fontSize: "20px",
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
    </Box>
  );
}
