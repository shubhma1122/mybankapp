import React, { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import {
  InputAdornment,
  TextField,
  Button,
  MenuItem,
  Typography,
  Select,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { styled } from "@mui/material/styles";
import SliderTabButton from "../../Components/RuleEngine/TabSwitch";
import { useSearchParams } from "react-router-dom";
import IOSSwitch from "../RuleEngine/IOSSwitchUI"

// AG Grid imports
import { AgGridReact } from "ag-grid-react";
import { AllCommunityModule, ModuleRegistry } from "ag-grid-community";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";

ModuleRegistry.registerModules([AllCommunityModule]);

// Import cell renderers
import {
  RiskCategoryCellRenderer,
  ActionCellRenderer,
  CountdownCellRenderer,
  DateCellRenderer,
  CaseNumberCellRenderer,
  DefaultCellRenderer,
} from "./CaseManagerAgTable";

const Countdown = ({ createdTime, status }) => {
  const [timeRemaining, setTimeRemaining] = useState("");

  useEffect(() => {
    if (!createdTime || status === "Closed") return;

    const timeOnly = createdTime.split(" ")[0];
    const [hours, minutes, seconds] = timeOnly.split(":").map(Number);

    const now = new Date();
    const baseTime = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate(),
      hours,
      minutes,
      seconds || 0
    );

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
    const interval = setInterval(updateCountdown, 60000);

    return () => clearInterval(interval);
  }, [createdTime, status]);

  return (
    <i style={{ color: timeRemaining === "Expired" ? "red" : "green" }}>
      {status === "Closed" ? "-" : timeRemaining}
    </i>
  );
};


export default function CaseManagerSection2({
  casesData=[],
  setCasesData,
  filteredData=[],
  setFilteredData,
  riskFilter="",
  setRiskFilter,
  searchParams="",
  setStatusFilter,
  setSearchParams,
  statusFilter="",
  timer,
  setTimer,
  autoRefresh,
  setAutoRefresh
}) {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 200);
    return () => {
      clearTimeout(handler);
    };
  }, [searchTerm]);

  const renderRiskCategory = (rowData) => {
    const riskColors = {
      P1: "#C60000",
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
          width:'80%',
          display:"flex",
          justifyContent:"center",
          alignItems:"center",
          height: "28px",
        }}
      >
        <p>

        {rowData.riskCategory}
        </p>
      </Button>
    );
  };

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
            width: "100px",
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
          <p style={{ color: "#156E2D", fontSize: "14px" }}>Pass</p>
        </div>
      );
    }
    else if(rowData.lastAction==="Hold")
    {
       return (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "6px",
            alignItems: "center",
            background: "#F7BA0040",
            height: "24px",
            width: "100px",
            borderRadius: "20px",
            marginInline: "auto",
          }}
        >
          <div
            style={{
              height: "6px",
              width: "6px",
              borderRadius: "100%",
              background: "#5F4700",
              position: "relative",
              top: "1px",
            }}
          ></div>
          <p style={{ color: "#5F4700", fontSize: "14px" }}>ON HOLD</p>
        </div>
      );
    }
    else {
      return (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "6px",
            alignItems: "center",
            background: "#F9ECEC",
            height: "24px",
            width: "100px",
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

  // AG Grid column definitions
  const columnDefs = useMemo(
    () => [
      {
        field: "id",
        headerName: "Case Number",
        cellRenderer: CaseNumberCellRenderer,
        sortable: true,
        flex: 1,
        minWidth: 100,
        cellStyle: {
          textAlign: "center",
          padding: "0px",
          paddingLeft: "8px",
          height: "35px", // Explicit cell height
          lineHeight: "35px", // Match line height
        },
      },
      {
        field: "riskCategory",
        headerName: "Risk Category",
        cellRenderer: RiskCategoryCellRenderer,
        sortable: true,
        flex: 1,
        minWidth: 100,
        cellStyle: {
          padding: "0px",
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-start",
          height: "35px", // Explicit cell height
        },
      },
      {
        field: "leadId",
        headerName: "Lead No.",
        cellRenderer: DefaultCellRenderer,
        sortable: true,
        flex: 1,
        minWidth: 100,
        cellStyle: {
          padding: "0px",
          textAlign: "center",
          height: "35px", // Explicit cell height
          lineHeight: "35px", // Match line height
        },
      },
      {
        field: "createdAt",
        headerName: "Created Date",
        cellRenderer: DateCellRenderer,
        sortable: true,
        flex: 1,
        minWidth: 100,
        cellStyle: {
          padding: "0px",
          textAlign: "center",
          height: "35px", // Explicit cell height
          lineHeight: "35px", // Match line height
        },
      },
      {
        field: "balanceTime",
        headerName: "Balance Time",
        cellRenderer: CountdownCellRenderer,
        sortable: true,
        flex: 1,
        minWidth: 100,
        cellStyle: {
          padding: "0px",
          textAlign: "center",
          height: "35px", // Explicit cell height
          lineHeight: "35px", // Match line height
        },
      },
      {
        field: "assignee",
        headerName: "Assignee",
        cellRenderer: DefaultCellRenderer,
        sortable: true,
        flex: 1,
        minWidth: 100,
        cellStyle: {
          padding: "0px",
          textAlign: "center",
          height: "35px", // Explicit cell height
          lineHeight: "35px", // Match line height
        },
      },
      {
        field: "status",
        headerName: "Status",
        cellRenderer: DefaultCellRenderer,
        sortable: true,
        flex: 1,
        minWidth: 100,
        cellStyle: {
          padding: "0px",
          textAlign: "center",
          height: "35px", // Explicit cell height
          lineHeight: "35px", // Match line height
        },
      },
      {
        field: "lastAction",
        headerName: "Action",
        cellRenderer: ActionCellRenderer,
        sortable: true,
        flex: 1,
        minWidth: 100,
        cellStyle: {
          textAlign: "center",
          padding: "0px",
          height: "35px", // Explicit cell height
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        },
      },
    ],
    []
  );

  const defaultColDef = useMemo(
    () => ({
      resizable: true,
      sortable: true,
      filter: false,
      floatingFilter: false,
      suppressMenu: true,
    }),
    []
  );

  const gridOptions = useMemo(
    () => ({
      rowHeight: 35, // Changed from 50 to 35
      headerHeight: 40,
      animateRows: true,
      enableRangeSelection: false,
      suppressRowClickSelection: true,
      suppressCellFocus: true,
      suppressRowHoverHighlight: false,
      rowSelection: "single",
      pagination: true,
      paginationPageSize: 10,
      paginationPageSizeSelector: [10, 20, 50],
      overlayNoRowsTemplate:
        '<span style="padding: 10px;">No data to display</span>',
      onRowClicked: handleRowClick,
      getRowStyle: () => ({
        cursor: "pointer",
        transition: "background-color 0.2s ease-in-out",
      }),
    }),
    []
  );

  // Context to pass functions and data to cell renderers
  const gridContext = useMemo(
    () => ({
      renderRiskCategory: renderRiskCategory,
      bodyActionJSX: bodyActionJSX,
      formatDateToLocal: formatDateToLocal,
      Countdown: Countdown,
    }),
    []
  );

  return (
    <div style={{ paddingInline: "30px" }}>
      <style>
        {`
          .ag-theme-alpine .ag-root-wrapper {
            border: 1px solid #DEDEDE;
            border-radius: 10px;
          }

          .ag-theme-alpine {
            --ag-border-color: #e0e0e0;
            --ag-cell-horizontal-padding: 0px;
            --ag-row-height: 35px;
            font-family: 'Mulish', sans-serif;
          }

          .ag-theme-alpine .ag-row {
            border-bottom: 1px solid #e0e0e0;
            height: 35px !important; /* Force 35px height */
            max-height: 35px;
            min-height: 35px;
            line-height: 35px;
            margin: 0px; /* Remove any margin */
            padding: 0px; /* Remove any padding */
          }

          .ag-theme-alpine .ag-row:hover {
            background-color: #f0f0f0;
          }

          .ag-theme-alpine .ag-header-row {
            border-bottom: 1px solid #ddd;
            background-color: #ffffff;
            height: 40px;
            margin: 0px; /* Remove any margin */
            padding: 0px; /* Remove any padding */
          }

          .ag-theme-alpine .ag-cell {
            border-right: none;
            padding: 0px;
            margin: 0px;
            display: flex;
            align-items: center;
            height: 35px !important; /* Force cell height */
            max-height: 35px;
            min-height: 35px;
            box-sizing: border-box;
          }

          .ag-theme-alpine .ag-header-cell {
            background-color: #ffffff;
            font-weight: 500;
            color: #333;
            padding-left: 0px !important;
            padding-right: 0px !important;
            margin: 0px;
            height: 40px;
            display: flex;
            align-items: center;
          }

          /* Keep 8px left padding for first column header (Case Number) */
          .ag-theme-alpine .ag-header-cell[col-id="id"] {
            padding-left: 8px !important;
          }

          /* Center align the header of the last column (Actions) */
          .ag-theme-alpine .ag-header-cell[col-id="lastAction"] .ag-header-cell-label {
            justify-content: center;
          }

          .ag-theme-alpine .ag-paging-panel {
            border-top: 1px solid #ddd;
            padding: 10px;
          }

          /* Remove any extra spacing between rows */
          .ag-theme-alpine .ag-center-cols-container {
            margin: 0px;
            padding: 0px;
          }

          .ag-theme-alpine .ag-center-cols-viewport {
            margin: 0px;
            padding: 0px;
          }

          /* Ensure no gap between header and first row */
          .ag-theme-alpine .ag-header {
            border-bottom: 1px solid #ddd;
            margin-bottom: 0px;
          }

          .ag-theme-alpine .ag-body-viewport {
            margin-top: 0px;
            padding-top: 0px;
          }
        `}
      </style>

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
          fontSize: '2.96vh',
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
          }}
        >

<IOSSwitch onClick={()=>setAutoRefresh((prev)=>!prev)}/> <span style={{fontSize:"12px" , fontWeight:"bold" , color:"black" , marginLeft:'6px'}}>Auto Refresh</span> {autoRefresh && <span style={{ marginLeft:'6px'}}>00 : {timer< 10 ? `0${timer}`:timer }</span>}

        </div>

        <div
          style={{
            display: "flex",
            gap: "10px",
            alignItems: "center",
            height: "38px",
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
              "& .MuiOutlinedInput-notchedOutline": {
                border: "none",
              },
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

          <Button
            variant="text"
            color="primary"
            onClick={handleResetFilters}
            sx={{
              textTransform: "none",
              color: "#364372",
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
                  <SearchIcon htmlColor="#364372" />
                </InputAdornment>
              ),
            }}
            sx={{
              color: "#364372",
              width: "170px",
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

      <div
        className="ag-theme-alpine"
        style={{
          // height: "55vh",
          height: "calc( 72vh - 140px )",
          width: "100%",
        }}
      >
        <AgGridReact
          rowData={filteredData}
          columnDefs={columnDefs}
          defaultColDef={defaultColDef}
          gridOptions={gridOptions}
          context={gridContext}
          onGridReady={(params) => {
            params.api.sizeColumnsToFit();
          }}
          onFirstDataRendered={(params) => {
            params.api.sizeColumnsToFit();
          }}
        />
      </div>
    </div>
  );
}
