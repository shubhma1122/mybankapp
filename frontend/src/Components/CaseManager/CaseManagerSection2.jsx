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
    <span style={{ color: timeRemaining === "Expired" ? "red" : "green" }}>
      {status === "Closed" ? "-" : timeRemaining}
    </span>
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

    const fetchCases = async () => {
      try {
        const response = await fetch(
          `http://localhost:7000/api/cases?priority=${priority}&status=${status}``http://localhost:8003/api/v1/cases?priority=${priority}&status=${status}`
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

  const formatDateToLocal = (dateString) => {
    if (dateString === null) return "-";
    const date = new Date(dateString);
    return date.toLocaleString();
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

  const headerStyle = {
    marginInline: "20px  ",
    backgroundColor: "#ffffff",
    zIndex: 1,
  };
  return (
    <div style={{ paddingInline: "30px" }}>
      {`
        `}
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
          marginBottom: "15px",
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
        scrollHeight="44vh"
        style={{ minHeight: "44vh" }}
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
    backgroundColor: "#f0f0f0",
  },
}));
