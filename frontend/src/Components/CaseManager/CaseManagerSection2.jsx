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
    <span style={{ color: timeRemaining === "Expired" ? "red" : "green" }}>
      {status === "Closed" ? "-" : timeRemaining}
    </span>
  );
};

export default function CaseManagerSection2() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [riskFilter, setRiskFilter] = useState("");
  const [casesData, setCasesData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);

  const getQueryParams = () => {
    const params = new URLSearchParams(window.location.search);
    setRiskFilter(params.get("priority") || "");
    setStatusFilter(params.get("status") || "");
    return {
      priority: params.get("priority") || "",
      status: params.get("status") || "",
    };
  };

  useEffect(() => {
    const { priority, status } = getQueryParams();

    const fetchCases = async () => {
      try {
        const response = await fetch(
          `http://localhost:7000/api/cases?priority=${priority}&status=${status}`
        );
        const data = await response.json();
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
      P2: "#F76561",
      P3: "#F2E1A4",
      P4: "#156E2D",
      P5: "#98E3AB",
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
        }}
      >
        {rowData.risk_category}
      </Button>
    );
  };

  const formatDateToLocal = (dateString) => {
    if (dateString === null) return "-";
    const date = new Date(dateString);
    return date.toLocaleString();
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    const searchValue = e.target.value.toLowerCase();
    const filtered = casesData.filter((item) =>
      Object.values(item).some((value) =>
        value?.toString().toLowerCase().includes(searchValue)
      )
    );
    setFilteredData(filtered);
  };

  const handleActionFilterChange = (e) => {
    const value = e.target.value;
    setStatusFilter(value);
    const params = new URLSearchParams(window.location.search);
    params.set("status", value);
    navigate(`?${params.toString()}`);
  };

  const handleRiskFilterChange = (e) => {
    const value = e.target.value;
    setRiskFilter(value);
    const params = new URLSearchParams(window.location.search);
    params.set("priority", value);
    navigate(`?${params.toString()}`);
  };

  const handleResetFilters = () => {
    setStatusFilter("");
    setRiskFilter("");
    setSearchTerm("");
    setFilteredData(casesData);
    navigate("/caseManager");
  };

  const handleRowClick = (e) => {
    navigate(`/caseManager/caseDetails/${e.data.id}`);
  };

  return (
    <div style={{ padding: "20px" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "10px",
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
        >
          ← Back to summary page
        </div>

        <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
          <Select
            value={statusFilter}
            onChange={handleActionFilterChange}
            displayEmpty
            size="small"
            style={{
              minWidth: "150px",
              borderColor: "green",
              color: "green",
            }}
          >
            <MenuItem value="">All Status</MenuItem>
            <MenuItem value="Opened">Opened</MenuItem>
            <MenuItem value="New">New</MenuItem>
            <MenuItem value="In-Progress">In-Progress</MenuItem>
            <MenuItem value="Closed">Closed</MenuItem>
          </Select>
          <Select
            value={riskFilter}
            onChange={handleRiskFilterChange}
            displayEmpty
            size="small"
            style={{
              minWidth: "150px",
              borderColor: "green",
              color: "green",
            }}
          >
            <MenuItem value="">All Risk Category</MenuItem>
            <MenuItem value="P1">P1</MenuItem>
            <MenuItem value="P2">P2</MenuItem>
            <MenuItem value="P3">P3</MenuItem>
            <MenuItem value="P4">P4</MenuItem>
            <MenuItem value="P5">P5</MenuItem>
          </Select>

          <Button
            variant="outlined"
            color="primary"
            onClick={handleResetFilters}
            style={{
              textTransform: "none",
              borderColor: "green",
              color: "green",
            }}
          >
            Reset Filter
          </Button>

          <TextField
            variant="outlined"
            size="small"
            placeholder="Search..."
            value={searchTerm}
            onChange={handleSearchChange}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
              style: { borderColor: "green", color: "green" },
            }}
          />
        </div>
      </div>
      <StyledDataTable
        value={filteredData}
        responsiveLayout="scroll"
        scrollable
        scrollHeight="600px"
        style={{ minHeight: "668px" }}
        onRowClick={handleRowClick}
        paginator
        rows={10}
        currentPageReportTemplate="Showing {first} to {last} of {totalRecords} entries"
      >
        <Column field="id" header="Case No" />
        <Column
          field="risk_category"
          header="Risk Category"
          body={renderRiskCategory}
        />
        <Column field="unique_Id" header="Account No" />
        <Column
          field="created_at"
          header="Opened Time"
          body={(rowData) => formatDateToLocal(rowData.created_at)}
        />
        <Column
          field="balanceTime"
          header="Balance Time"
          body={(rowData) => (
            <Countdown endTime={rowData.endTime} status={rowData.status} />
          )}
        />
        <Column
          field="endTime"
          header="End Time"
          body={(rowData) => formatDateToLocal(rowData.endTime)}
        />
        <Column
          field="closedTime"
          header="Closed Time"
          body={(rowData) => formatDateToLocal(rowData.closedTime)}
        />
        <Column field="assignee" header="Assignee" />
        <Column field="status" header="Status" />
        <Column
          field="action"
          header="Action"
          body={(rowData) => (rowData.action ? rowData.action : "-")}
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
    backgroundColor: "#f0f0f0", // Light grey color on hover
  },
}));
