import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import {
  InputAdornment,
  TextField,
  Button,
  MenuItem,
  Select,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import "primereact/resources/themes/saga-blue/theme.css";
import "primereact/resources/primereact.min.css";
import "primeicons/primeicons.css";
import { styled } from "@mui/material/styles";
import SliderTabButton from "../../Components/RuleEngine/TabSwitch";
import { useSearchParams } from "react-router-dom";
const Countdown = ({ endTime, status }) => {
  const [timeRemaining, setTimeRemaining] = useState("");

  useEffect(() => {
    const calculateTimeDifference = () => {
      const end = new Date(endTime);
      const now = new Date();
      const diff = end - now;

      if (diff <= 0) {
        return "Expired";
      }
      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      return `${hours}h ${minutes}m `;
    };

    const updateCountdown = () => {
      const time = calculateTimeDifference();
      setTimeRemaining(time);
    };

    updateCountdown();

    const interval = setInterval(updateCountdown, 1000 * 60);
    return () => clearInterval(interval);
  }, [endTime]);

  return (
    <i style={{ color: timeRemaining === "Expired" ? "red" : "green" }}>
      {status === "Closed" ? "-" : timeRemaining}
    </i>
  );
};

export default function CaseManagerSection2() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [riskFilter, setRiskFilter] = useState("");
  const [casesData, setCasesData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [searchParams, setSearchParams] = useSearchParams();

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 200);
    return () => {
      clearTimeout(handler);
    };
  }, [searchTerm]);

  const getQueryParams = () => {
    const priority = searchParams.get("priority");
    const status = searchParams.get("status");
    setRiskFilter(priority || "");
    setStatusFilter(status || "");
    return {
      priority: priority || "",
      status: status || "",
    };
  };

  useEffect(() => {
    const { priority, status } = getQueryParams();

    // const fetchCases = async () => {
    const fetchCases = async () => {
      try {
        const response = await fetch(
          `http://localhost:8003/api/v1/cases?priority=${priority}&status=${status}`
        );
        const data = await response.json();
        console.log(`response-->`, response);
        console.log(`data-->`, data);
        // const data = {
        //   data: [
        //     {
        //       id: 1,
        //       user_name: "hgfbds gfbds gfdsx",
        //       assignee: "Priya Sharma",
        //       risk_category: "P3",
        //       start_date: null,
        //       due_date: null,
        //       unique_Id: "8928723462",
        //       progress_percent: null,
        //       estimated_time: null,
        //       overall_classification: null,
        //       action: null,
        //       status: "Opened",
        //       created_at: "2025-04-15T09:25:45.000Z",
        //       updated_at: null,
        //       description: null,
        //       city: "Navi Mumbai",
        //       countryCode: "+91",
        //       dob: "2025-04-07T18:30:00.000Z",
        //       employmentType: "Full-time",
        //       fatherName: "hgbfds",
        //       firstName: "hgfbds",
        //       fullAddress:
        //         "Saikrupa CHS Ltd., A-1/1-02\nSector 8B, CBD Belapur",
        //       lastName: "gfdsx",
        //       middleName: "gfbds",
        //       motherName: "gfbdsx",
        //       email: "gbfvdc@gmail.com",
        //       pincode: "400614",
        //       state: "Maharashtra",
        //       endTime: "2025-04-15T12:30:00.000Z",
        //       closedTime: null,
        //     },
        //     {
        //       id: 2,
        //       user_name: "gfbvdsa fgvdsx gfvdsx",
        //       assignee: "Rajesh Gupta",
        //       risk_category: "P3",
        //       start_date: null,
        //       due_date: null,
        //       unique_Id: "8928723462",
        //       progress_percent: null,
        //       estimated_time: null,
        //       overall_classification: null,
        //       action: null,
        //       status: "Opened",
        //       created_at: "2025-04-15T09:27:24.000Z",
        //       updated_at: null,
        //       description: null,
        //       city: "gfvdcsx",
        //       countryCode: "+91",
        //       dob: "2025-04-01T18:30:00.000Z",
        //       employmentType: "Full-time",
        //       fatherName: "bgfds",
        //       firstName: "gfbvdsa",
        //       fullAddress: "hngbfvdc",
        //       lastName: "gfvdsx",
        //       middleName: "fgvdsx",
        //       motherName: "fvdcsx",
        //       email: "gfvcx@gmail.com",
        //       pincode: "400104",
        //       state: "Maharashtra",
        //       endTime: "2025-04-15T12:30:00.000Z",
        //       closedTime: null,
        //     },
        //     {
        //       id: 3,
        //       user_name: "Makarand gfvdc Gijam",
        //       assignee: "Smita Nair",
        //       risk_category: "P3",
        //       start_date: null,
        //       due_date: null,
        //       unique_Id: "8928723462",
        //       progress_percent: null,
        //       estimated_time: null,
        //       overall_classification: null,
        //       action: null,
        //       status: "New",
        //       created_at: "2025-04-15T09:31:08.000Z",
        //       updated_at: null,
        //       description: null,
        //       city: "Navi Mumbai",
        //       countryCode: "+91",
        //       dob: "2025-03-31T18:30:00.000Z",
        //       employmentType: "Full-time",
        //       fatherName: "gfvdcss",
        //       firstName: "Makarand",
        //       fullAddress:
        //         "Saikrupa CHS Ltd., A-1/1-02\nSector 8B, CBD Belapur",
        //       lastName: "Gijam",
        //       middleName: "gfvdc",
        //       motherName: "fgvdsx",
        //       email: "makarand.gijam@unitrestech.com",
        //       pincode: "400614",
        //       state: "Maharashtra",
        //       endTime: "2025-04-15T12:30:00.000Z",
        //       closedTime: null,
        //     },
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
        //       status: "Closed",
        //       created_at: "2025-04-15T10:23:37.000Z",
        //       updated_at: null,
        //       description: null,
        //       city: "Navi Mumbai",
        //       countryCode: "+91",
        //       dob: "2025-03-31T18:30:00.000Z",
        //       employmentType: "Full-time",
        //       fatherName: "xdcfvgbh",
        //       firstName: "Makarand",
        //       fullAddress:
        //         "Saikrupa CHS Ltd., A-1/1-02\nSector 8B, CBD Belapur",
        //       lastName: "Gijam",
        //       middleName: "asdf",
        //       motherName: "asd",
        //       email: "makarand.gijam@unitrestech.com",
        //       pincode: "400614",
        //       state: "Maharashtra",
        //       endTime: "2025-04-15T12:30:00.000Z",
        //       closedTime: "2025-04-15T10:31:48.000Z",
        //     },
        //     {
        //       id: 5,
        //       user_name: "Makarand ghj Gijam",
        //       assignee: "Anand Choudhary",
        //       risk_category: "P5",
        //       start_date: null,
        //       due_date: null,
        //       unique_Id: "8355842760",
        //       progress_percent: null,
        //       estimated_time: null,
        //       overall_classification: null,
        //       action: "Freezed",
        //       status: "Closed",
        //       created_at: "2025-04-15T10:32:43.000Z",
        //       updated_at: null,
        //       description: null,
        //       city: "Navi Mumbai",
        //       countryCode: "+91",
        //       dob: "2025-03-31T18:30:00.000Z",
        //       employmentType: "Full-time",
        //       fatherName: "asd",
        //       firstName: "Makarand",
        //       fullAddress:
        //         "Saikrupa CHS Ltd., A-1/1-02\nSector 8B, CBD Belapur",
        //       lastName: "Gijam",
        //       middleName: "ghj",
        //       motherName: "dfghj",
        //       email: "makarand.gijam@unitrestech.com",
        //       pincode: "400614",
        //       state: "Maharashtra",
        //       endTime: "2025-04-15T12:30:00.000Z",
        //       closedTime: "2025-04-15T10:33:30.000Z",
        //     },
        //     {
        //       id: 6,
        //       user_name: "Makarand drftgyhujk Gijam",
        //       assignee: "Suresh Reddy",
        //       risk_category: "P5",
        //       start_date: null,
        //       due_date: null,
        //       unique_Id: "5263417089",
        //       progress_percent: null,
        //       estimated_time: null,
        //       overall_classification: null,
        //       action: null,
        //       status: "Opened",
        //       created_at: "2025-04-15T10:35:50.000Z",
        //       updated_at: null,
        //       description: null,
        //       city: "Navi Mumbai",
        //       countryCode: "+91",
        //       dob: "2025-03-31T18:30:00.000Z",
        //       employmentType: "Full-time",
        //       fatherName: "asd",
        //       firstName: "Makarand",
        //       fullAddress:
        //         "Saikrupa CHS Ltd., A-1/1-02\nSector 8B, CBD Belapur",
        //       lastName: "Gijam",
        //       middleName: "drftgyhujk",
        //       motherName: "cvbnm",
        //       email: "makarand.gijam@unitrestech.com",
        //       pincode: "400614",
        //       state: "Maharashtra",
        //       endTime: "2025-04-15T12:30:00.000Z",
        //       closedTime: null,
        //     },
        //     {
        //       id: 7,
        //       user_name: "Anthony dftghui ghjk",
        //       assignee: "Anand Choudhary",
        //       risk_category: "P4",
        //       start_date: null,
        //       due_date: null,
        //       unique_Id: "9638527410",
        //       progress_percent: null,
        //       estimated_time: null,
        //       overall_classification: null,
        //       action: null,
        //       status: "Opened",
        //       created_at: "2025-04-15T10:50:22.000Z",
        //       updated_at: null,
        //       description: null,
        //       city: "mumbai",
        //       countryCode: "+91",
        //       dob: "2025-03-30T18:30:00.000Z",
        //       employmentType: "Full-time",
        //       fatherName: "kjhgf",
        //       firstName: "Anthony",
        //       fullAddress: "mum",
        //       lastName: "ghjk",
        //       middleName: "dftghui",
        //       motherName: "lkjhgfx",
        //       email: "a@gmail.com",
        //       pincode: "400104",
        //       state: "Maharashtra",
        //       endTime: "2025-04-15T12:30:00.000Z",
        //       closedTime: null,
        //     },
        //     {
        //       id: 8,
        //       user_name: "a a a",
        //       assignee: "Suresh Reddy",
        //       risk_category: "P4",
        //       start_date: null,
        //       due_date: null,
        //       unique_Id: "9987275088",
        //       progress_percent: null,
        //       estimated_time: null,
        //       overall_classification: null,
        //       action: null,
        //       status: "New",
        //       created_at: "2025-04-15T11:27:09.000Z",
        //       updated_at: null,
        //       description: null,
        //       city: "Navi Mumbai",
        //       countryCode: "+91",
        //       dob: "2025-03-31T18:30:00.000Z",
        //       employmentType: "Full-time",
        //       fatherName: "a",
        //       firstName: "a",
        //       fullAddress:
        //         "Saikrupa CHS Ltd., A-1/1-02\nSector 8B, CBD Belapur",
        //       lastName: "a",
        //       middleName: "a",
        //       motherName: "a",
        //       email: "a@gmail.com",
        //       pincode: "400614",
        //       state: "Maharashtra",
        //       endTime: "2025-04-15T12:30:00.000Z",
        //       closedTime: null,
        //     },
        //     {
        //       id: 9,
        //       user_name: "tony asd asd",
        //       assignee: "Neha Agarwal",
        //       risk_category: "P3",
        //       start_date: null,
        //       due_date: null,
        //       unique_Id: "5555544444",
        //       progress_percent: null,
        //       estimated_time: null,
        //       overall_classification: null,
        //       action: null,
        //       status: "New",
        //       created_at: "2025-04-17T11:26:35.000Z",
        //       updated_at: null,
        //       description: null,
        //       city: "asd",
        //       countryCode: "+91",
        //       dob: "2025-04-01T18:30:00.000Z",
        //       employmentType: "Full-time",
        //       fatherName: "AS",
        //       firstName: "tony",
        //       fullAddress: "asd",
        //       lastName: "asd",
        //       middleName: "asd",
        //       motherName: "ASD",
        //       email: "t@gamail.com",
        //       pincode: "456123",
        //       state: "Maharashtra",
        //       endTime: "2025-04-17T12:30:00.000Z",
        //       closedTime: null,
        //     },
        //     {
        //       id: 10,
        //       user_name: "mak asd gijam",
        //       assignee: "Sneha Kulkarni",
        //       risk_category: "P3",
        //       start_date: null,
        //       due_date: null,
        //       unique_Id: "6666677777",
        //       progress_percent: null,
        //       estimated_time: null,
        //       overall_classification: null,
        //       action: null,
        //       status: "New",
        //       created_at: "2025-04-17T11:29:00.000Z",
        //       updated_at: null,
        //       description: null,
        //       city: "asd",
        //       countryCode: "+91",
        //       dob: "2025-04-02T18:30:00.000Z",
        //       employmentType: "Full-time",
        //       fatherName: "asd",
        //       firstName: "mak",
        //       fullAddress: "asd",
        //       lastName: "gijam",
        //       middleName: "asd",
        //       motherName: "dsa",
        //       email: "makarand.gijam22@gmail.com",
        //       pincode: "621345",
        //       state: "Maharashtra",
        //       endTime: "2025-04-17T12:30:00.000Z",
        //       closedTime: null,
        //     },
        //     {
        //       id: 11,
        //       user_name: "mak sd asd",
        //       assignee: "Kiran Rao",
        //       risk_category: "P4",
        //       start_date: null,
        //       due_date: null,
        //       unique_Id: "7021913227",
        //       progress_percent: null,
        //       estimated_time: null,
        //       overall_classification: null,
        //       action: null,
        //       status: "New",
        //       created_at: "2025-04-17T14:37:34.000Z",
        //       updated_at: null,
        //       description: null,
        //       city: "asd",
        //       countryCode: "+91",
        //       dob: "2025-04-02T18:30:00.000Z",
        //       employmentType: "Full-time",
        //       fatherName: "asd",
        //       firstName: "mak",
        //       fullAddress: "asd",
        //       lastName: "asd",
        //       middleName: "sd",
        //       motherName: "dsa",
        //       email: "m@gmail.com",
        //       pincode: "400123",
        //       state: "Maharashtra",
        //       endTime: "2025-04-18T12:30:00.000Z",
        //       closedTime: null,
        //     },
        //     {
        //       id: 12,
        //       user_name: "Makarand asd Gijam",
        //       assignee: "Suresh Reddy",
        //       risk_category: "P5",
        //       start_date: null,
        //       due_date: null,
        //       unique_Id: "8426531970",
        //       progress_percent: null,
        //       estimated_time: null,
        //       overall_classification: null,
        //       action: "Freezed",
        //       status: "Closed",
        //       created_at: "2025-04-22T10:24:38.000Z",
        //       updated_at: null,
        //       description: null,
        //       city: "Navi Mumbai",
        //       countryCode: "+91",
        //       dob: "2025-04-01T18:30:00.000Z",
        //       employmentType: "Full-time",
        //       fatherName: "asdf",
        //       firstName: "Makarand",
        //       fullAddress:
        //         "Saikrupa CHS Ltd., A-1/1-02\nSector 8B, CBD Belapur",
        //       lastName: "Gijam",
        //       middleName: "asd",
        //       motherName: "asdf",
        //       email: "makarand.gijam@unitrestech.com",
        //       pincode: "400614",
        //       state: "Maharashtra",
        //       endTime: "2025-04-22T12:30:00.000Z",
        //       closedTime: "2025-04-22T12:04:46.000Z",
        //     },
        //     {
        //       id: 13,
        //       user_name: "Anmol Dinesh Jain",
        //       assignee: "Meena Iyer",
        //       risk_category: "P4",
        //       start_date: null,
        //       due_date: null,
        //       unique_Id: "9512634870",
        //       progress_percent: null,
        //       estimated_time: null,
        //       overall_classification: null,
        //       action: null,
        //       status: "Opened",
        //       created_at: "2025-04-22T11:32:40.000Z",
        //       updated_at: null,
        //       description: null,
        //       city: "Mumbai",
        //       countryCode: "+91",
        //       dob: "2025-03-31T18:30:00.000Z",
        //       employmentType: "Full-time",
        //       fatherName: "DInesh",
        //       firstName: "Anmol",
        //       fullAddress: "Mumbai",
        //       lastName: "Jain",
        //       middleName: "Dinesh",
        //       motherName: "Anita",
        //       email: "Anmol@gmail.com",
        //       pincode: "400104",
        //       state: "Maharashtra",
        //       endTime: "2025-04-22T12:30:00.000Z",
        //       closedTime: null,
        //     },
        //   ],
        // };
        console.log(`data------->`);
        setCasesData(data.data);
        setFilteredData(data.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchCases();
  }, [statusFilter, riskFilter]);

  const renderRiskCategory = (rowData) => {
    const riskColors = {
      P1: "#76302E",
      P2: "#FE0000",
      P3: "#F7BA00",
      P4: "#91D14D",
      P5: "#01AE4D",
    };
    return (
      <Button
        variant="contained"
        style={{
          backgroundColor: riskColors[rowData.risk_category],
          color:
            rowData.risk_category === "P3" || rowData.risk_category === "P5"
              ? "#666666"
              : "#fff",
          fontSize: "12px",
          padding: "5px 50px",
          height: "28px",
        }}
      >
        {rowData.risk_category}
      </Button>
    );
  };

  // const formatDateToLocal = (dateString) => {
  //   console.log(`date String`,dateString);
  //   if (dateString === null) return "-";
  //   const date = new Date(dateString);
  //   return date.toLocaleString();
  // };

  const formatDateToLocal = (dateString) => {
    const date = new Date(dateString);
    const options = { day: "2-digit", month: "short", year: "numeric" };
    const formatted = date.toLocaleDateString("en-GB", options);
    const parts = formatted.split(" ");
    return `${parts[0]} ${parts[1]}, ${parts[2]}`;
  };

  useEffect(() => {
    const searchValue = debouncedSearchTerm.toLowerCase();
    const filtered = casesData.filter((item) =>
      Object.values(item).some((value) =>
        value?.toString().toLowerCase().includes(searchValue)
      )
    );
    setFilteredData(filtered);
  }, [debouncedSearchTerm, casesData]);

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleActionFilterChange = (e) => {
    const value = e.target.value;
    setStatusFilter(value);
    setSearchParams((prev) => {
      let params = new URLSearchParams(prev);
      if (value === "") {
        params.delete("status");
      } else {
        params.set("status", value);
      }
      return params;
    });
  };

  const bodyActionJSX = (rowData) => {
    if (rowData.action === null) {
      return "-";
    } else if (rowData.action === "No-Action") {
      return (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "6px",
            alignItems: "center",
            background: "#6BD45B33",
            height: "24px",
            width: "190px",
            borderRadius: "20px",
            marginInline: "auto",
          }}
        >
          <div
            style={{
              height: "6px",
              width: "6px",
              borderRadius: "100%",
              background: "green",
              position: "relative",
              top: "1px",
            }}
          ></div>
          <p style={{ color: "#156E2D", fontSize: "14px" }}>No-Action</p>
        </div>
      );
    } else {
      return (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "6px",
            alignItems: "center",
            background: "#F9ECEC",
            height: "24px",
            width: "190px",
            borderRadius: "20px",
            marginInline: "auto",
          }}
        >
          <div
            style={{
              height: "6px",
              width: "6px",
              borderRadius: "100%",
              background: "#D93B50",
              position: "relative",
              top: "1px",
            }}
          ></div>
          <p style={{ color: "#D93B50", fontSize: "14px" }}>Freezed</p>
        </div>
      );
    }
  };

  const handleRiskFilterChange = (e) => {
    const value = e.target.value;
    setRiskFilter(value);
    setSearchParams((prev) => {
      let params = new URLSearchParams(prev);
      if (value === "") {
        params.delete("priority");
      } else {
        params.set("priority", value);
      }
      return params;
    });
  };

  const handleResetFilters = () => {
    setStatusFilter("");
    setRiskFilter("");
    setSearchTerm("");
    setFilteredData(casesData);
    setSearchParams({});
  };

  const handleRowClick = (e) => {
    navigate(`/caseManager/caseDetails/${e.data.id}`);
  };
  const cellStyle = {
    textAlign: "center",
    padding: "0px",
    paddingBlock: "6px",
  };

  const cellStylePaddingZero = {
    padding: "0px",
    paddingBlock: "0px",
  };

  // const cellStyle = {
  //   textAlign: "center",
  //   padding: "0px",
  //   paddingBlock: "6px",
  // };

  // const cellStylePaddingZero = {
  //   padding: "0px",
  //   paddingBlock: "0px",
  // };

  const headerStyle = {
    marginInline: "20px  ",
    backgroundColor: "#ffffff",
    zIndex: 1,
  };

  return (
    <div style={{ paddingInline: "30px" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "15px",
        }}
      >
        <SliderTabButton />
        <p style={{ fontSize: "12px" }}>Case Summary / Case List</p>
      </div>
      <p
        style={{
          fontSize: "36px",
          fontWeight: "bold",
          textAlign: "left",
          marginBlock: "0px",
        }}
      >
        Case Manager
      </p>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBlock: "15px",
        }}
      >
        <div
          style={{
            color: "green",
            cursor: "pointer",
            fontWeight: "bold",
            fontSize: "16px",
          }}
          onClick={() => navigate("/caseSummary")}
        ></div>

        <div
          style={{
            display: "flex",
            gap: "10px",
            alignItems: "center",
            height: "38px ",
          }}
        >
          <Select
            value={statusFilter}
            onChange={handleActionFilterChange}
            displayEmpty
            size="small"
            variant="outlined"
            sx={{
              minWidth: 150,
              color: "#364372",
              // remove the outer border
              "& .MuiOutlinedInput-notchedOutline": {
                border: "none",
              },
              // remove focus ring
              "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                border: "none",
              },
            }}
          >
            <MenuItem value="">All Status</MenuItem>
            <MenuItem value="Opened">Opened</MenuItem>
            <MenuItem value="New">New</MenuItem>
            <MenuItem value="In-Progress">In-Progress</MenuItem>
            <MenuItem value="Closed">Closed</MenuItem>
          </Select>

          {/* RISK SELECT */}
          <Select
            value={riskFilter}
            onChange={handleRiskFilterChange}
            displayEmpty
            size="small"
            variant="outlined"
            sx={{
              minWidth: 150,
              color: "#364372",
              "& .MuiOutlinedInput-notchedOutline": { border: "none" },
              "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                border: "none",
              },
            }}
          >
            <MenuItem value="">All Risk Category</MenuItem>
            {["P1", "P2", "P3", "P4", "P5"].map((p) => (
              <MenuItem key={p} value={p}>
                {p}
              </MenuItem>
            ))}
          </Select>

          {/* RESET BUTTON - use “text” variant to drop the border */}
          <Button
            variant="text"
            color="primary"
            onClick={handleResetFilters}
            sx={{
              textTransform: "none",
              color: "#364372",
              // no border on text button
              border: "1px solid #E9ECEF",
              "&:hover": {
                backgroundColor: "rgba(0,128,0,0.1)",
              },
            }}
          >
            Reset Filter
          </Button>

          {/* SEARCH FIELD */}
          <TextField
            variant="outlined"
            size="small"
            placeholder="Search..."
            value={searchTerm}
            onChange={handleSearchChange}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon htmlColor="#364372" />
                </InputAdornment>
              ),
            }}
            sx={{
              color: "#364372",
              width: "170px",
              // remove the fieldset
              "& .MuiOutlinedInput-notchedOutline": {
                border: "1px solid #E9ECEF",
              },
              "& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline":
                {
                  border: "none",
                },
            }}
          />
        </div>
      </div>
      <StyledDataTable
        value={filteredData}
        responsiveLayout="scroll"
        scrollable
        scrollHeight="55vh"
        style={{ minHeight: "55vh" }}
        onRowClick={handleRowClick}
        paginator
        rows={10}
        currentPageReportTemplate="Showing {first} to {last} of {totalRecords} entries"
      >
        <Column
          field="id"
          header="Case Number"
          sortable
          style={cellStyle}
          headerStyle={headerStyle}
        />
        <Column
          field="risk_category"
          header="Risk Category"
          body={renderRiskCategory}
          style={cellStylePaddingZero}
          sortable
          headerStyle={headerStyle}
        />
        <Column
          field="unique_Id"
          header="Lead  No."
          style={cellStylePaddingZero}
          headerStyle={headerStyle}
          sortable
        />
        <Column
          field="created_at"
          header="Created Date"
          sortable
          style={cellStylePaddingZero}
          headerStyle={headerStyle}
          body={(rowData) => formatDateToLocal(rowData.created_at)}
        />
        <Column
          field="balanceTime"
          header="Balance Time"
          style={cellStylePaddingZero}
          headerStyle={headerStyle}
          body={(rowData) => (
            <Countdown endTime={rowData.endTime} status={rowData.status} />
          )}
          sortable
        />
        {/* <Column
          field="endTime"
          header="End Time"
          body={(rowData) => formatDateToLocal(rowData.endTime)}
        />
        <Column
          field="closedTime"
          header="Closed Time"
          body={(rowData) => formatDateToLocal(rowData.closedTime)}
          sortable
        /> */}
        <Column
          headerStyle={headerStyle}
          field="assignee"
          style={cellStylePaddingZero}
          header="Assignee"
          sortable
        />
        <Column
          headerStyle={headerStyle}
          field="status"
          style={cellStylePaddingZero}
          header="Status"
          sortable
        />
        <Column
          field="action"
          header="Action"
          style={cellStyle}
          headerStyle={headerStyle}
          body={bodyActionJSX}
          sortable
        />
      </StyledDataTable>
    </div>
  );
}

const StyledDataTable = styled(DataTable)(({ theme }) => ({
  "& .p-datatable-tbody > tr": {
    cursor: "pointer",
    transition: "background-color 0.2s ease-in-out",
  },
  "& .p-datatable-tbody > tr:hover": {
    backgroundColor: "#f0f0f0",
  },
}));
