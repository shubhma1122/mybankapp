import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import {
  InputAdornment,
  TextField,
  Button,
  MenuItem,
  Typography,
  Select,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import "primereact/resources/themes/saga-blue/theme.css";
import "primereact/resources/primereact.min.css";
import "primeicons/primeicons.css";
import { styled } from "@mui/material/styles";
import SliderTabButton from "../../Components/RuleEngine/TabSwitch";
import { useSearchParams } from "react-router-dom";
import { DashboardCustomize } from "@mui/icons-material";
// import React, { useEffect, useState } from "react";

// import React, { useEffect, useState } from "react";

const Countdown = ({ createdTime, status }) => {
  const [timeRemaining, setTimeRemaining] = useState("");

  useEffect(() => {
    if (!createdTime || status === "Closed") return;

    // Extract time from "19:19:39 GMT+0530" => "19:19:39"
    const timeOnly = createdTime.split(" ")[0]; // handles if timezone is included
    const [hours, minutes, seconds] = timeOnly.split(":").map(Number);

    // Create a date using today's date and the given time
    const now = new Date();
    const baseTime = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate(),
      hours,
      minutes,
      seconds || 0
    );

    // Add 3 hours to createdTime
    baseTime.setHours(baseTime.getHours() + 3);

    const calculateTimeDifference = () => {
      const current = new Date();
      const diff = baseTime - current;

      if (diff <= 0) {
        return "Expired";
      }

      const h = Math.floor(diff / (1000 * 60 * 60));
      const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

      return `${String(h).padStart(2, "0")}h ${String(m).padStart(2, "0")}m`;
    };

    const updateCountdown = () => {
      setTimeRemaining(calculateTimeDifference());
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 60000); // Update every minute

    return () => clearInterval(interval);
  }, [createdTime, status]);

  return (
    <i style={{ color: timeRemaining === "Expired" ? "red" : "green" }}>
      {status === "Closed" ? "-" : timeRemaining}
    </i>
  );
};

// export default Countdown;

export default function CaseManagerSection2() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [riskFilter, setRiskFilter] = useState("");
  const [casesData, setCasesData] = useState(null);
  const [filteredData, setFilteredData] = useState(null);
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
          `${process.env.REACT_APP_BASE_URL}/api/v1/cases?priority=${priority}&status=${status}`,
          {
            method: "GET",
            credentials: "include",
          }
        );
        const data = await response.json();
        if (!response.ok) {
          throw new Error("Error fetching case Data");
        }

        setCasesData(data);
        setFilteredData(data);
        console.log(data);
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
          backgroundColor: riskColors[rowData.riskCategory],
          color:
            rowData.riskCategory === "P3" || rowData.riskCategory === "P5"
              ? "#666666"
              : "#fff",
          fontSize: "12px",
          padding: "5px 50px",
          height: "28px",
        }}
      >
        {rowData.riskCategory}
      </Button>
    );
  };

  // const formatDateToLocal = (dateString) => {
  //   // console.log(`date String`,dateString);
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
    const searchValue = debouncedSearchTerm?.toLowerCase();
    const filtered = casesData?.filter((item) =>
      Object.values(item).some((value) =>
        value?.toString()?.toLowerCase().includes(searchValue)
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
    if (rowData.lastAction === null) {
      return "-";
    } else if (rowData.lastAction === "Pass") {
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

  // if(!casesData || casesData.length==0 || !filteredData || filteredData.length==0)
  // if(!Array.isArray(casesData))
  // {
  //   return <Typography>Loading...</Typography>;
  // }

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
        <p>
          {" "}
          <span
            onClick={() => navigate(`/casesummary`)}
            style={{ cursor: "pointer", fontSize: "12px" }}
          >
            Case Summary
          </span>{" "}
          / <span style={{ fontSize: "12px" }}>Case List</span>
        </p>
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
          field="riskCategory"
          header="Risk Category"
          body={renderRiskCategory}
          style={cellStylePaddingZero}
          sortable
          headerStyle={headerStyle}
        />
        <Column
          field="leadId"
          header="Lead  No."
          style={cellStylePaddingZero}
          headerStyle={headerStyle}
          sortable
        />
        <Column
          field="createdAt"
          header="Created Date"
          sortable
          style={cellStylePaddingZero}
          headerStyle={headerStyle}
          body={(rowData) => formatDateToLocal(rowData.createdAt)}
        />
        <Column
          field="balanceTime"
          header="Balance Time"
          style={cellStylePaddingZero}
          headerStyle={headerStyle}
          body={(rowData) => (
            <Countdown
              createdTime={rowData.createdTime}
              status={rowData.status}
            />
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
          field="lastAction"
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
