import React, { useEffect, useState, useRef, useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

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

// Hold Toast JSZ
const CustomHoldToast = ({ closeToast }) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: "#CBCACA",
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
      <p style={{ margin: "0px" }}>Case is on hold</p>{" "}
      <img style={{ margin: "0px" }} src={blackExclamation} />{" "}
    </div>
  </div>
);

export default function CaseManagerDetails() {
  const { caseNo } = useParams();
  const [caseData, setCaseData] = useState(null);
  const [caseRules, setCaseRules] = useState([]);
  const [filteredRules, setFilteredRules] = useState([]);
  const [selectedTab, setSelectedTab] = useState("All Rules");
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
  // for selected Category
  const [selectedCategory, setSelectedCategory] = useState("All Rules");
  // Ref to tabs parent component
  const tabsParentComponent = useRef(null);

  const navigate = useNavigate();

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };
  // console.log(`line 206`);
  const tabCategories = {
    "All Rules": null,
    "Email Rules": "Email rules",
    "IP Rules": "IP rules",
    "Mobile Rules": "Mobile rules",
    "Bot Rules": "Bot rules",
    "Dark Web Rules": "Dark Web Rules",
    "Custom Rules": "Custom rules",
  };

  const formatDateToLocal = (dateString) => {
    if (dateString === null) return "-";
    const date = new Date(dateString);
    return date.toLocaleString(undefined, {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false, // Use 24-hour format; set to `true` for 12-hour format
    });
  };

  const fetchData = async () => {
    try {
      const response = await fetch(
        `${process.env.REACT_APP_BASE_URL}/api/v1/case/${caseNo}`
      );
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message);
      }
      // let data = {
      //   message: "Case and associated rules fetched successfully",
      //   caseData: [
      //     {
      //       id: 4,
      //       user_name: "Makarand asdf Gijam",
      //       assignee: "Deepa Joshi",
      //       risk_category: "P5",
      //       start_date: null,
      //       due_date: null,
      //       unique_Id: "8928723615",
      //       progress_percent: null,
      //       estimated_time: null,
      //       overall_classification: null,
      //       action: "No-Action",
      //       // status: "Closed",
      //       status: "",
      //       created_at: "2025-04-15T10:23:37.000Z",
      //       updated_at: null,
      //       description: null,
      //       city: "Navi Mumbai",
      //       countryCode: "+91",
      //       dob: "2025-03-31T18:30:00.000Z",
      //       employmentType: "Full-time",
      //       fatherName: "xdcfvgbh",
      //       firstName: "Makarand",
      //       fullAddress: "Saikrupa CHS Ltd., A-1/1-02\nSector 8B, CBD Belapur",
      //       lastName: "Gijam",
      //       middleName: "asdf",
      //       motherName: "asd",
      //       email: "makarand.gijam@unitrestech.com",
      //       pincode: "400614",
      //       state: "Maharashtra",
      //       endTime: "2025-04-15T12:30:00.000Z",
      //       closedTime: "2025-04-15T10:31:48.000Z",
      //     },
      //   ],
      //   caseRules: [
      //     {
      //       id: 13,
      //       case_id: 4,
      //       rule_id: 1,
      //       custom_max_score: 25,
      //       default_score: 1,
      //       custom_score: 1,
      //       name: "Email Rule",
      //       category: "Email rules",
      //       identifier: "Default",
      //       custom_individual: 25,
      //       default_individual: 50,
      //       score: 95,
      //       description: "bla bla bla bla bla bla bla bla bla bla bla bla",
      //     },
      //     {
      //       id: 14,
      //       case_id: 4,
      //       rule_id: 2,
      //       custom_max_score: 50,
      //       default_score: 1,
      //       custom_score: 1,
      //       name: "Mobile Rule",
      //       category: "Mobile rules",
      //       identifier: "Default",
      //       custom_individual: 50,
      //       default_individual: 100,
      //       score: 75,
      //       description: "bla bla bla bla bla bla bla bla bla bla bla bla",
      //     },
      //     {
      //       id: 15,
      //       case_id: 4,
      //       rule_id: 3,
      //       custom_max_score: 75,
      //       default_score: 150,
      //       custom_score: 75,
      //       name: "Ip Rule",
      //       category: "IP rules",
      //       identifier: "Default",
      //       custom_individual: 75,
      //       default_individual: 150,
      //       score: 65,
      //       description: "bla bla bla bla bla bla bla bla bla bla bla bla",
      //     },
      //     {
      //       id: 16,
      //       case_id: 4,
      //       rule_id: 4,
      //       custom_max_score: 100,
      //       default_score: 1,
      //       custom_score: 1,
      //       name: "Dark Web Rule",
      //       category: "Dark Web Rules",
      //       identifier: "Default",
      //       custom_individual: 100,
      //       default_individual: 200,
      //       score: 45,
      //       description: "bla bla bla bla bla bla bla bla bla bla bla bla",
      //     },
      //     {
      //       id: 17,
      //       case_id: 4,
      //       rule_id: 7,
      //       custom_max_score: 100,
      //       default_score: 1,
      //       custom_score: 1,
      //       name: "Using BOT Traffic Network",
      //       category: "Bot rules",
      //       identifier: "Default",
      //       custom_individual: 100,
      //       score: 0,
      //       default_individual: 200,
      //       description: "bla bla bla bla bla bla bla bla bla bla bla bla",
      //     },
      //     {
      //       id: 18,
      //       case_id: 4,
      //       rule_id: 8,
      //       custom_max_score: 75,
      //       default_score: 1,
      //       custom_score: 1,
      //       name: "Resolution Rule",
      //       category: "Device rules",
      //       identifier: "Default",
      //       custom_individual: 75,
      //       default_individual: 150,
      //       score: 59,
      //       description: "bla bla bla bla bla bla bla bla bla bla bla bla",
      //     },
      //     {
      //       id: 13,
      //       case_id: 4,
      //       rule_id: 1,
      //       custom_max_score: 25,
      //       default_score: 1,
      //       custom_score: 1,
      //       name: "Email Rule",
      //       category: "Email rules",
      //       identifier: "Default",
      //       custom_individual: 25,
      //       default_individual: 50,
      //       score: 10,
      //       description: "bla bla bla bla bla bla bla bla bla bla bla bla",
      //     },
      //     {
      //       id: 14,
      //       case_id: 4,
      //       rule_id: 2,
      //       custom_max_score: 50,
      //       default_score: 1,
      //       custom_score: 1,
      //       name: "Mobile Rule",
      //       category: "Mobile rules",
      //       identifier: "Default",
      //       custom_individual: 50,
      //       default_individual: 100,
      //       score: 23,
      //       description: "bla bla bla bla bla bla bla bla bla bla bla bla",
      //     },
      //     {
      //       id: 15,
      //       case_id: 4,
      //       rule_id: 3,
      //       custom_max_score: 75,
      //       default_score: 150,
      //       custom_score: 75,
      //       name: "Ip Rule",
      //       category: "IP rules",
      //       identifier: "Default",
      //       custom_individual: 75,
      //       default_individual: 150,
      //       score: 13,
      //       description: "bla bla bla bla bla bla bla bla bla bla bla bla",
      //     },
      //     {
      //       id: 16,
      //       case_id: 4,
      //       rule_id: 4,
      //       custom_max_score: 100,
      //       default_score: 1,
      //       custom_score: 1,
      //       name: "Dark Web Rule",
      //       category: "Dark Web Rules",
      //       identifier: "Default",
      //       custom_individual: 100,
      //       default_individual: 200,
      //       score: 154,
      //       description: "bla bla bla bla bla bla bla bla bla bla bla bla",
      //     },
      //     {
      //       id: 17,
      //       case_id: 4,
      //       rule_id: 7,
      //       custom_max_score: 100,
      //       default_score: 1,
      //       custom_score: 1,
      //       name: "Using BOT Traffic Network",
      //       category: "Bot rules",
      //       identifier: "Default",
      //       custom_individual: 100,
      //       default_individual: 200,
      //       score: 59,
      //       description: "bla bla bla bla bla bla bla bla bla bla bla bla",
      //     },
      //     {
      //       id: 18,
      //       case_id: 4,
      //       rule_id: 8,
      //       custom_max_score: 75,
      //       default_score: 1,
      //       custom_score: 1,
      //       name: "Resolution Rule",
      //       category: "Device rules",
      //       identifier: "Default",
      //       custom_individual: 75,
      //       default_individual: 150,
      //       score: 59,
      //       description: "bla bla bla bla bla bla bla bla bla bla bla bla",
      //     },
      //     {
      //       id: 13,
      //       case_id: 4,
      //       rule_id: 1,
      //       custom_max_score: 25,
      //       default_score: 1,
      //       custom_score: 1,
      //       name: "Email Rule",
      //       category: "Email rules",
      //       identifier: "Default",
      //       custom_individual: 25,
      //       default_individual: 50,
      //       score: 10,
      //       description: "bla bla bla bla bla bla bla bla bla bla bla bla",
      //     },
      //     {
      //       id: 14,
      //       case_id: 4,
      //       rule_id: 2,
      //       custom_max_score: 50,
      //       default_score: 1,
      //       custom_score: 1,
      //       name: "Mobile Rule",
      //       category: "Mobile rules",
      //       identifier: "Default",
      //       custom_individual: 50,
      //       default_individual: 100,
      //       score: 23,
      //       description: "bla bla bla bla bla bla bla bla bla bla bla bla",
      //     },

      //     {
      //       id: 15,
      //       case_id: 4,
      //       rule_id: 3,
      //       custom_max_score: 75,
      //       default_score: 150,
      //       custom_score: 75,
      //       name: "Ip Rule",
      //       category: "IP rules",
      //       identifier: "Default",
      //       custom_individual: 75,
      //       default_individual: 150,
      //       score: 13,
      //       description: "bla bla bla bla bla bla bla bla bla bla bla bla",
      //     },
      //     {
      //       id: 16,
      //       case_id: 4,
      //       rule_id: 4,
      //       custom_max_score: 100,
      //       default_score: 1,
      //       custom_score: 1,
      //       name: "Dark Web Rule",
      //       category: "Dark Web Rules",
      //       identifier: "Default",
      //       custom_individual: 100,
      //       default_individual: 200,
      //       score: 154,
      //       description: "bla bla bla bla bla bla bla bla bla bla bla bla",
      //     },
      //     {
      //       id: 17,
      //       case_id: 4,
      //       rule_id: 7,
      //       custom_max_score: 100,
      //       default_score: 1,
      //       custom_score: 1,
      //       name: "Using BOT Traffic Network",
      //       category: "Bot rules",
      //       identifier: "Default",
      //       custom_individual: 100,
      //       default_individual: 200,
      //       score: 59,
      //       description: "bla bla bla bla bla bla bla bla bla bla bla bla",
      //     },
      //     {
      //       id: 18,
      //       case_id: 4,
      //       rule_id: 8,
      //       custom_max_score: 75,
      //       default_score: 1,
      //       custom_score: 1,
      //       name: "Resolution Rule",
      //       category: "Device rules",
      //       identifier: "Default",
      //       custom_individual: 75,
      //       default_individual: 150,
      //       score: 59,
      //       description: "bla bla bla bla bla bla bla bla bla bla bla bla",
      //     },
      //     {
      //       id: 13,
      //       case_id: 4,
      //       rule_id: 1,
      //       custom_max_score: 25,
      //       default_score: 1,
      //       custom_score: 1,
      //       name: "Email Rule",
      //       category: "Email rules",
      //       identifier: "Default",
      //       custom_individual: 25,
      //       default_individual: 50,
      //       score: 10,
      //       description: "bla bla bla bla bla bla bla bla bla bla bla bla",
      //     },
      //     {
      //       id: 14,
      //       case_id: 4,
      //       rule_id: 2,
      //       custom_max_score: 50,
      //       default_score: 1,
      //       custom_score: 1,
      //       name: "Mobile Rule",
      //       category: "Mobile rules",
      //       identifier: "Default",
      //       custom_individual: 50,
      //       default_individual: 100,
      //       score: 23,
      //       description: "bla bla bla bla bla bla bla bla bla bla bla bla",
      //     },
      //     {
      //       id: 15,
      //       case_id: 4,
      //       rule_id: 3,
      //       custom_max_score: 75,
      //       default_score: 150,
      //       custom_score: 75,
      //       name: "Ip Rule",
      //       category: "IP rules",
      //       identifier: "Default",
      //       custom_individual: 75,
      //       default_individual: 150,
      //       score: 13,
      //       description: "bla bla bla bla bla bla bla bla bla bla bla bla",
      //     },
      //     {
      //       id: 16,
      //       case_id: 4,
      //       rule_id: 4,
      //       custom_max_score: 100,
      //       default_score: 1,
      //       custom_score: 1,
      //       name: "Dark Web Rule",
      //       category: "Dark Web Rules",
      //       identifier: "Default",
      //       custom_individual: 100,
      //       default_individual: 200,
      //       score: 154,
      //       description: "bla bla bla bla bla bla bla bla bla bla bla bla",
      //     },
      //     {
      //       id: 17,
      //       case_id: 4,
      //       rule_id: 7,
      //       custom_max_score: 100,
      //       default_score: 1,
      //       custom_score: 1,
      //       name: "Using BOT Traffic Network",
      //       category: "Bot rules",
      //       identifier: "Default",
      //       custom_individual: 100,
      //       score: 59,
      //       default_individual: 200,
      //       description: "bla bla bla bla bla bla bla bla bla bla bla bla",
      //     },
      //     {
      //       id: 18,
      //       case_id: 4,
      //       rule_id: 8,
      //       custom_max_score: 75,
      //       default_score: 1,
      //       custom_score: 1,
      //       name: "Resolution Rule",
      //       category: "Device rules",
      //       identifier: "Default",
      //       custom_individual: 75,
      //       default_individual: 150,
      //       score: 59,
      //       description: "bla bla bla bla bla bla bla bla bla bla bla bla",
      //     },
      //   ],
      // };
      // // console.log(data);
      setCaseData(data.data.caseData);
      setCaseRules(data.data.caseRules);
      let allCategories = Array.from(
        new Set(
          data.data.caseRules.map((ele) => ele.category.trim().split(" ")[0])
        )
      );
      // // console.log(`allCategories --------->`, allCategories);
      setFilteredRules(data.data.caseRules);
      setCategories(["All Rules", "Blocker", ...allCategories]);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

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

  useEffect(() => {
    // console.log(`useEffect 656`);
    if (caseNo) {
      fetchData();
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

  // EXECUTED ON HOLD CLICK
  const CaseOnHold = async () => {
    try {
      const response = await fetch(
        `${process.env.REACT_APP_BASE_URL}/api/caseOnHold/${caseNo}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to update case status");
      }

      const data = await response.json();
    } catch (error) {
      console.error("Error calling the API:", error);
    }
  };

  // EXECUTED ON FREEEZE CLICK
  const handleFreezeClick = async () => {
    try {
      const response = await fetch(
        `${process.env.REACT_APP_BASE_URL}/api/caseOnFrezze/${caseNo}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (!response.ok) {
        throw new Error("Failed to freeze the case");
      }

      const data = await response.json();
      fetchData();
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
      console.error("Error freezing case:", error);
    }
  };

  const tableData = useMemo(() => {
    // console.log(`searchTerm--->`, searchTerm);
    // console.log(`selectedCategory-->`, selectedCategory);
    if (searchTerm === "") {
      // console.log(`11111111`)
      if (selectedCategory === "All Rules") {
        // console.log(`222222222222`)
        return caseRules;
      } else if (selectedCategory === "Blocker") {
        // console.log(`33333333333333`)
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
  }, [searchTerm, selectedCategory, caseRules]);

  // EXECUTED ON PASS CLICK
  const handlePassClick = async () => {
    try {
      const response = await fetch(
        `${process.env.REACT_APP_BASE_URL}/api/caseWithNoAction/${caseNo}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      if (!response.ok) {
        throw new Error("Failed to update case status");
      }
      const data = await response.json();
      fetchData();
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
      console.error("Error updating case status:", error);
    }
  };

  if (!caseData) return <div>Loading...</div>;

  const riskStyle = getRiskCategoryStyle(caseData.risk_category);

  const renderLeftPanel = () => (
    <Paper elevation={0} sx={{ p: 2, height: "100%" }}>
      <Grid container spacing={2}>
        <Grid container spacing={2}>
          {[
            {
              label: "Risk Category",
              value: (
                <Chip
                  label={getRiskCategoryStyle(caseData.risk_category).label}
                  sx={{
                    borderRadius: "5px",
                    padding: "5px 10px",
                    backgroundColor: getRiskCategoryStyle(
                      caseData.risk_category
                    ).backgroundColor,
                    color: getRiskCategoryStyle(caseData.risk_category).color,
                    mt: 1,
                  }}
                />
              ),
            },
            { label: "Case No.", value: caseData.id },
            {
              label: "Status",
              value: (
                <Typography
                  sx={{
                    fontWeight: "bold",
                    color:
                      caseData.status === "New" || caseData.status === "Opened"
                        ? "green"
                        : caseData.status === "In-Progress"
                        ? "goldenrod"
                        : caseData.status === "Closed"
                        ? "red"
                        : "inherit", // Default color if status is not matched
                  }}
                >
                  {caseData.status || "N/A"}
                </Typography>
              ),
            },
            {
              label: "Action",
              value: caseData.action ? caseData.action : "-",
            },
            {
              label: "Assignee",
              value: <Typography>{caseData.assignee || "N/A"}</Typography>,
            },
            {
              label: "Start Date",
              value: new Date(caseData.created_at).toLocaleDateString(),
            },
            {
              label: "Due Date",
              value: caseData.endTime
                ? new Date(caseData.endTime).toLocaleDateString()
                : "-",
            },
            {
              label: "Case Closed Time",
              value: caseData.closedTime
                ? formatDateToLocal(caseData.closedTime)
                : "-",
            },
            {
              label: "Estimated Time",
              // <Countdown endTime={rowData.endTime} status={rowData.status} />
              value: (
                <>
                  <Countdown
                    endTime={caseData.endTime}
                    status={caseData.status}
                  />
                </>
              ), // Call the function directly
            },
            { label: "Case ID.", value: caseData.unique_Id },
          ].map((item, index) => (
            <Grid item xs={12} key={index}>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  mb: item.mb || -1,
                  color: "#666666",
                }}
              >
                <Typography
                  variant="subtitle2"
                  sx={{
                    fontWeight: "bold",
                    color: "#666666",
                    fontSize: "16px",
                  }}
                >
                  {item.label}
                </Typography>
                <Typography>
                  <Box
                    sx={{
                      width: "150px",
                      alignItems: "left",
                    }}
                  >
                    {item.value}
                  </Box>
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>

        <Grid item xs={12} sx={{ mt: 2 }}>
          <FormControl fullWidth>
            <InputLabel>Select Type</InputLabel>
            <Select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              sx={{ bgcolor: "#fff" }}
            >
              <MenuItem value="">Select Type</MenuItem>
              <MenuItem value="type1">Standard Reason</MenuItem>
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={12}>
          <TextField
            fullWidth
            multiline
            rows={2}
            placeholder="Enter comments/reason"
            required
            value={comments}
            onChange={(e) => setComments(e.target.value)}
            sx={{ bgcolor: "#fff" }}
          />
        </Grid>
        <Grid item xs={12}>
          <Button
            fullWidth
            variant="contained"
            color="error"
            onClick={() =>
              openDialog(handleFreezeClick, {
                label: "Confirm Hold!",
                vaue: "You can come back to this case and freeze / pass it.",
              })
            }
            sx={{ mb: 1 }}
            disabled={caseData.status === "Closed"}
          >
            Freeze
          </Button>
          <Button
            fullWidth
            variant="contained"
            color="success"
            onClick={() =>
              openDialog(handleNoActionClick, {
                label: "Confirm Hold!",
                vaue: "You can come back to this case and freeze / pass it.",
              })
            }
            sx={{ mb: 1 }}
            disabled={caseData.status === "Closed"}
          >
            No Action
          </Button>
          <Button
            fullWidth
            variant="outlined"
            onClick={() =>
              openDialog(
                CaseOnHold,
                "By this action, the case will be on hold, and mandatory actions can be performed later."
              )
            }
            disabled={caseData.status === "Closed"}
          >
            Hold
          </Button>
        </Grid>

        {/* Confirmation Dialog */}
        <Dialog open={dialogOpen} onClose={closeDialog}>
          <DialogTitle>Confirm Action</DialogTitle>
          <DialogContent>
            <DialogContentText>{dialogMessage}</DialogContentText>
          </DialogContent>
          <DialogActions>
            <Button onClick={closeDialog} color="primary">
              Cancel
            </Button>
            <Button onClick={handleConfirm} color="secondary">
              Confirm
            </Button>
          </DialogActions>
        </Dialog>
      </Grid>
    </Paper>
  );

  const renderCaseDetails = () => (
    <Box
      sx={{
        width: "100%",
        border: "1px solid #DADADA",
        borderRadius: "10px",
        height: "650px",
      }}
    >
      <Tabs
        value={selectedTab}
        onChange={(e, newValue) => setSelectedTab(newValue)}
        sx={{
          "& .MuiTab-root": {
            color: "#666",
            "&.Mui-selected": {
              color: "#156C2D",
              borderBottom: "2px solid #156C2D",
            },
          },
        }}
      >
        {Object.keys(tabCategories).map((tab) => (
          <Tab key={tab} label={tab} value={tab} />
        ))}
      </Tabs>
      <Box sx={{ mt: 2, bgcolor: "#F5F5F5", borderRadius: "8px", p: 2 }}>
        <DataTable
          value={filteredRules}
          scrollable
          scrollHeight="550px"
          className="custom-datatable"
        >
          <Column field="category" header="Category" />
          <Column field="identifier" header="Identifier" />
          <Column field="name" header="Name" />
          <Column field="custom_max_score" header="Max Score" />
          <Column field="custom_score" header="Score" />
        </DataTable>
      </Box>
    </Box>
  );

  const renderPersonalDetails = () => (
    <Box
      sx={{
        p: 3,
        border: "1px solid #DEDEDE",
        borderRadius: "10px",
        height: "650px",
      }}
    >
      <Typography
        variant="h6"
        sx={{
          mb: 5,
          fontWeight: "bold",
          color: "#000000",
          textAlign: "left",
        }}
      >
        User Details
      </Typography>
      <Grid
        container
        spacing={3}
        sx={{
          border: "1px solid #d2d2d2",
          borderRadius: "10px",
          backgroundColor: "#f2f2f2",
          marginLeft: "-12px",
        }}
      >
        {/* First Box - CONTACT DETAILS */}
        <Grid item xs={6}>
          <Paper elevation={0} sx={{ p: 3, backgroundColor: "#f2f2f2" }}>
            <Typography
              variant="subtitle1"
              sx={{
                mb: 3,
                color: "#000",
                fontWeight: "bold",
                textAlign: "left",
              }}
            >
              CONTACT DETAILS
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <Typography
                  variant="subtitle2"
                  sx={{
                    fontWeight: "bold",
                    color: "#666666",
                    textAlign: "left",
                  }}
                >
                  Full Name
                </Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography
                  sx={{
                    textAlign: "left",
                    color: "#666666",
                  }}
                >
                  {caseData.user_name || "N/A"}
                </Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography
                  variant="subtitle2"
                  sx={{
                    fontWeight: "bold",
                    color: "#666666",
                    textAlign: "left",
                  }}
                >
                  E-Mail
                </Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography
                  sx={{
                    textAlign: "left",
                    color: "#666666",
                  }}
                >
                  {caseData.email || "N/A"}
                </Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography
                  variant="subtitle2"
                  sx={{
                    fontWeight: "bold",
                    color: "#666666",
                    textAlign: "left",
                  }}
                >
                  Primary Phone No
                </Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography
                  sx={{
                    textAlign: "left",
                    color: "#666666",
                  }}
                >
                  {caseData.countryCode + " " + caseData.unique_Id || "N/A"}
                </Typography>
              </Grid>
            </Grid>
          </Paper>
        </Grid>

        {/* Second Box - PERSONAL DATA */}
        <Grid item xs={6}>
          <Paper elevation={0} sx={{ p: 3, backgroundColor: "#f2f2f2" }}>
            <Typography
              variant="subtitle1"
              sx={{
                mb: 3,
                color: "#000",
                fontWeight: "bold",
                textAlign: "left",
              }}
            >
              PERSONAL DATA
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <Typography
                  variant="subtitle2"
                  sx={{
                    fontWeight: "bold",
                    color: "#666666",
                    textAlign: "left",
                  }}
                >
                  Father's Name
                </Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography
                  sx={{
                    textAlign: "left",
                    color: "#666666",
                  }}
                >
                  {caseData.fatherName || "N/A"}
                </Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography
                  variant="subtitle2"
                  sx={{
                    fontWeight: "bold",
                    color: "#666666",
                    textAlign: "left",
                  }}
                >
                  Mother's Name
                </Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography
                  sx={{
                    textAlign: "left",
                    color: "#666666",
                  }}
                >
                  {caseData.motherName || "N/A"}
                </Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography
                  variant="subtitle2"
                  sx={{
                    fontWeight: "bold",
                    color: "#666666",
                    textAlign: "left",
                  }}
                >
                  DOB
                </Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography
                  sx={{
                    textAlign: "left",
                    color: "#666666",
                  }}
                >
                  {new Date(caseData.dob).toLocaleDateString() || "N/A"}
                </Typography>
              </Grid>
            </Grid>
          </Paper>
        </Grid>

        {/* Third Box - RESIDENTIAL DATA */}
        <Grid item xs={6}>
          <Paper elevation={0} sx={{ p: 3, backgroundColor: "#f2f2f2" }}>
            <Typography
              variant="subtitle1"
              sx={{
                mb: 3,
                color: "#000",
                fontWeight: "bold",
                textAlign: "left",
              }}
            >
              RESIDENTIAL DATA
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <Typography
                  variant="subtitle2"
                  sx={{
                    fontWeight: "bold",
                    color: "#666666",
                    textAlign: "left",
                  }}
                >
                  Address
                </Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography
                  sx={{
                    textAlign: "left",
                    color: "#666666",
                  }}
                >
                  {caseData.fullAddress || "N/A"}
                </Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography
                  variant="subtitle2"
                  sx={{
                    fontWeight: "bold",
                    color: "#666666",
                    textAlign: "left",
                  }}
                >
                  State
                </Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography
                  sx={{
                    textAlign: "left",
                    color: "#666666",
                  }}
                >
                  {caseData.state || "N/A"}
                </Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography
                  variant="subtitle2"
                  sx={{
                    fontWeight: "bold",
                    color: "#666666",
                    textAlign: "left",
                  }}
                >
                  Pincode
                </Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography
                  sx={{
                    textAlign: "left",
                    color: "#666666",
                  }}
                >
                  {caseData.pincode || "N/A"}
                </Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography
                  variant="subtitle2"
                  sx={{
                    fontWeight: "bold",
                    color: "#666666",
                    textAlign: "left",
                  }}
                >
                  City
                </Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography
                  sx={{
                    textAlign: "left",
                    color: "#666666",
                  }}
                >
                  {caseData.city || "N/A"}
                </Typography>
              </Grid>
            </Grid>
          </Paper>
        </Grid>

        {/* Fourth Box - Empty Space */}
        <Grid item xs={6}>
          <Paper elevation={0} sx={{ p: 3, backgroundColor: "#f2f2f2" }}>
            {/* This box remains empty */}
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );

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
        caseData.overAllScore || 99,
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
  // krishna
  const cellStyle = {
    height: "33px",
    padding: "0px",
  };

  // krishna
  const renderDataTable = () => {
    // console.log(`-------------> tableData`,tableData);
    return (
      <DataTable
        value={tableData}
        paginator={false}
        showGridlines={false}
        scrollable
        scrollHeight={`48vh`}
        editingRows={editingRows}
        onRowEditChange={(e) => setEditingRows(e.data)}
        // editMode="cell"
        style={{
          width: "100%",
          borderCollapse: "separate",
          borderSpacing: "0px",
          border: "0px",
          minHeight: `48vh`,
        }}
        // Add these properties
        rowClassName={() => "compressed-row"}
        className="compressed-table"
      >
        <Column
          field="category"
          header="Category"
          style={cellStyle}
          // headerStyle={headerStyle}
          body={categoryBodyTemplate}
          sortable
        />
        <Column
          field="identifier"
          header="Identifier"
          style={cellStyle}
          // headerStyle={headerStyle}
          body={IdentifierBodyTemplate}
          sortable
        />
        <Column
          field="name"
          header="Name"
          style={cellStyle}
          // headerStyle={headerStyle}
          body={NameBodyTemplate}
          sortable
        />
        <Column
          field="score"
          header="Score"
          body={scoreBodyTemplate}
          bodyStyle={{
            ...cellStyle,
            width: "80px",
            // background: "green",
            color: "white",
            marginRight: "1px",
          }}
          // headerStyle={{background:"white" , textAlign:"center" , color:"black"}}
        />
      </DataTable>
    );
  };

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
          justifyContent: "space-between",
          alignItems: "center",
          marginBlock: "15px",
        }}
      >
        <p style={{ fontSize: "36px", margin: "0px", fontWeight: "bold" }}>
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
            disabled={caseData.status === "Closed"}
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
            disabled={caseData.status === "Closed"}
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
            <style>
              {`
            #tabsParentComponent::-webkit-scrollbar {
              display: none;
            }
          `}
            </style>
            <div
              id="tabsParentComponent"
              ref={tabsParentComponent}
              style={{ flexGrow: 1, overflowX: "auto", minWidth: "0px" }}
            >
              <TabsComponent
                parentRef={tabsParentComponent}
                tabs={categories}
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
    </Box>
  );
}
