import React, { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import CustomSearchComponent from "./CustomSearchComponent";
import {
  InputAdornment,
  TextField,
  Button,
  MenuItem,
  Select,
  SvgIcon,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { styled } from "@mui/material/styles";
import SliderTabButton from "../../Components/RuleEngine/TabSwitch";
import { useSearchParams } from "react-router-dom";
import IOSSwitch from "../RuleEngine/IOSSwitchUI";
import useWindow from "../../customHooks/useWindow";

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
      seconds || 0,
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
  casesData = [],
  setCasesData,
  filteredData = [],
  setFilteredData,
  riskFilter = "",
  setRiskFilter,
  searchParams = "",
  setStatusFilter,
  setSearchParams,
  statusFilter = "",
  timer,
  setTimer,
  autoRefresh,
  setAutoRefresh,
}) {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");
  const xy = useWindow();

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
          color: "#fff",
          fontSize: "12px",
          width: "80%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "28px",
        }}
      >
        <p style={{ fontWeight: "bold" }}>{rowData.riskCategory}</p>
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
        value?.toString()?.toLowerCase().includes(searchValue),
      ),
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

  const bodyActionJSX = (rowData, index) => {
    if (rowData.lastAction === null) {
      return "-";
    } else if (rowData.lastAction === "Pass") {
      return (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "6px",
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
          <p
            style={{
              color: "#156E2D",
              fontSize: "14px",
              fontWeight: "bold",
            }}
          >
            Pass
          </p>
        </div>
      );
    } else if (rowData.lastAction === "Hold") {
      return (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "6px",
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
          <p
            style={{
              color: "#5F4700",
              fontSize: "14px",
              fontWeight: "bold",
            }}
          >
            ON HOLD
          </p>
        </div>
      );
    } else {
      return (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "6px",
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
          <p
            style={{
              color: "#D93B50",
              fontSize: "14px",
              fontWeight: "bold",
            }}
          >
            Freezed
          </p>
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
        headerClass: "custom-header",
        cellRenderer: CaseNumberCellRenderer,
        resizable: false,
        sortable: true,
        flex: 1,
        minWidth: 100,
        cellStyle: {
          textAlign: "center",
          padding: "0px",
          paddingLeft: "8px",
          height: "35px", // Explicit cell height
          lineHeight: "35px", // Match line height
          fontSize: "14px",
        },
      },
      {
        field: "riskCategory",
        headerName: "Risk Category",
        headerClass: "custom-header",
        cellRenderer: RiskCategoryCellRenderer,
        resizable: false,
        sortable: true,
        flex: 1,
        minWidth: 100,
        cellStyle: {
          padding: "0px",
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-start",
          height: "35px", // Explicit cell height
          fontSize: "14px",
        },
      },
      {
        field: "leadId",
        headerName: "Lead No.",
        headerClass: "custom-header",
        cellRenderer: DefaultCellRenderer,
        resizable: false,
        sortable: true,
        flex: 1,
        minWidth: 100,
        cellStyle: {
          padding: "0px",
          textAlign: "center",
          height: "35px", // Explicit cell height
          lineHeight: "35px", // Match line height
          fontSize: "14px",
        },
      },
      {
        field: "createdAt",
        headerClass: "custom-header",
        headerName: "Created Date",
        cellRenderer: DateCellRenderer,
        resizable: false,
        sortable: true,
        flex: 1,
        minWidth: 100,
        cellStyle: {
          padding: "0px",
          textAlign: "center",
          height: "35px", // Explicit cell height
          lineHeight: "35px", // Match line height
          fontSize: "14px",
        },
      },
      {
        field: "balanceTime",
        headerClass: "custom-header",
        headerName: "Balance Time",
        cellRenderer: CountdownCellRenderer,
        resizable: false,
        sortable: true,
        flex: 1,
        minWidth: 100,
        cellStyle: {
          padding: "0px",
          textAlign: "center",
          height: "35px", // Explicit cell height
          lineHeight: "35px", // Match line height
          fontSize: "14px",
        },
      },
      {
        field: "assignee",
        headerName: "Assignee",
        headerClass: "custom-header",
        cellRenderer: DefaultCellRenderer,
        resizable: false,
        sortable: true,
        flex: 1,
        minWidth: 100,
        cellStyle: {
          padding: "0px",
          textAlign: "center",
          height: "35px", // Explicit cell height
          lineHeight: "35px", // Match line height
          fontSize: "14px",
        },
      },
      {
        field: "status",
        headerName: "Status",
        headerClass: "custom-header",
        cellRenderer: DefaultCellRenderer,
        resizable: false,
        sortable: true,
        flex: 1,
        minWidth: 100,
        cellStyle: {
          padding: "0px",
          textAlign: "center",
          height: "35px", // Explicit cell height
          lineHeight: "35px", // Match line height
          fontSize: "14px",
        },
      },
      {
        field: "lastAction",
        headerClass: "custom-header",
        headerName: "Action",
        cellRenderer: ActionCellRenderer,
        resizable: false,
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
          fontSize: "14px",
        },
      },
    ],
    [],
  );

  const defaultColDef = useMemo(
    () => ({
      sortable: true,
      filter: false,
      floatingFilter: false,
      resizable: false,
      suppressMenu: true,
    }),
    [],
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
      // Enable the unsort icon to show when no sort is applied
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
        resizable: false,
      },
      theme: "ag-theme-alpine",
      paginationPageSizeSelector: [10, 20, 50],
      overlayNoRowsTemplate:
        '<span style="padding: 10px;">No data to display</span>',
      onRowClicked: handleRowClick,
      getRowStyle: () => ({
        cursor: "pointer",
        transition: "background-color 0.2s ease-in-out",
      }),
    }),
    [],
  );

  // Context to pass functions and data to cell renderers
  const gridContext = useMemo(
    () => ({
      renderRiskCategory: renderRiskCategory,
      bodyActionJSX: bodyActionJSX,
      formatDateToLocal: formatDateToLocal,
      Countdown: Countdown,
    }),
    [],
  );
  const CustomArrowIcon = (props) => (
    <SvgIcon
      {...props}
      viewBox="0 0 16 16"
      sx={{
        width: 16,
        height: 16,
        position: "absolute",
        right: "8px",
        top: "50%",
        transform: "translateY(-50%)",
        pointerEvents: "none",
        transition: "transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
        ...props.sx,
      }}
    >
      <path
        d="M13.5306 6.53025L8.5306 11.5302C8.46092 11.6002 8.37813 11.6556 8.28696 11.6935C8.1958 11.7314 8.09806 11.7508 7.99935 11.7508C7.90064 11.7508 7.8029 11.7314 7.71173 11.6935C7.62057 11.6556 7.53778 11.6002 7.4681 11.5302L2.4681 6.53025C2.3272 6.38935 2.24805 6.19825 2.24805 5.999C2.24805 5.79974 2.3272 5.60864 2.4681 5.46775C2.60899 5.32685 2.80009 5.2477 2.99935 5.2477C3.19861 5.2477 3.3897 5.32685 3.5306 5.46775L7.99997 9.93712L12.4693 5.46712C12.6102 5.32623 12.8013 5.24707 13.0006 5.24707C13.1999 5.24707 13.391 5.32623 13.5318 5.46712C13.6727 5.60802 13.7519 5.79911 13.7519 5.99837C13.7519 6.19763 13.6727 6.38873 13.5318 6.52962L13.5306 6.53025Z"
        fill="#156E2D"
      />
    </SvgIcon>
  );

  return (
    <div style={{ paddingInline: "30px" }}>
      <style>
        {`
  .ag-theme-alpine .ag-root-wrapper {
    border: 1px solid #DEDEDE;
    border-top: none !important;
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
    height: 35px !important;
    max-height: 35px;
    min-height: 35px;
    line-height: 35px;
    margin: 0px;
    padding: 0px;
  }

  .ag-theme-alpine .ag-row:hover {
    background-color: #f0f0f0;
  }

  .ag-theme-alpine .ag-header-row {
    border-bottom: 0px solid #ddd;
    background-color: white;
    height: 40px;
    margin: 0px;
    padding: 0px;
  }

  .ag-theme-alpine .ag-cell {
    border-right: none;
    padding: 0px;
    margin: 0px;
    display: flex;
    align-items: center;
    height: 35px !important;
    max-height: 35px;
    min-height: 35px;
    box-sizing: border-box;
  }

  .ag-theme-alpine .ag-header-cell {
    font-weight: 500;
    color: #333;
    padding-left: 0px !important;
    padding-right: 0px !important;
    margin: 0px;
    height: 40px;
    display: flex;
    align-items: center;
  }

  .ag-theme-alpine .ag-header-cell[col-id="id"] {
    padding-left: 12px !important;
  }

  .ag-theme-alpine .ag-header-cell[col-id="lastAction"] .ag-header-cell-label {
    justify-content: center;
  }

  .ag-theme-alpine .ag-paging-panel {
    border-top: 1px solid #ddd;
    padding: 10px;
  }

  .ag-theme-alpine .ag-center-cols-container {
    margin: 0px;
    padding: 0px;
  }

  .ag-theme-alpine .ag-center-cols-viewport {
    margin: 0px;
    padding: 0px;
  }

  .ag-theme-alpine .ag-header {
    border-bottom: 1px solid #ddd;
    margin-bottom: 0px;
  }

  .ag-theme-alpine .ag-body-viewport {
    margin-top: 0px;
    padding-top: 0px;
  }

  .ag-header-cell-text {
    font-size: 14px;
    font-weight: 800;
    color: #313131;
  }

  /* FIXED: Complete Select icon positioning and rotation */
  .MuiSelect-root {
    position: relative;
  }

  /* Override Material UI's default icon positioning */
  .MuiSelect-root .MuiSelect-icon {
    display: none !important;
  }

  /* Style our custom icon */
  .MuiSelect-root .MuiSvgIcon-root {
    position: absolute !important;
    right: 8px !important;
    top: 50% !important;
    transform: translateY(-50%) !important;
    transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1) !important;
    transform-origin: center center !important;
    pointer-events: none !important;
    width: 16px !important;
    height: 16px !important;
    z-index: 1;
  }

/* Handle rotation when expanded */
  .MuiSelect-root.Mui-expanded .MuiSvgIcon-root {
    transform: translateY(-50%) rotate(180deg) !important;
  }

  /* Ensure Select input has proper padding for icon */
  .MuiSelect-select {
    padding-right: 32px !important;
  }

  /* Fix for outlined variant */
  .MuiOutlinedInput-root .MuiSvgIcon-root {
    position: absolute !important;
    right: 8px !important;
    top: 50% !important;
    transform: translateY(-50%) !important;
  }

  .MuiOutlinedInput-root.Mui-expanded .MuiSvgIcon-root {
    transform: translateY(-50%) rotate(180deg) !important;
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
        <p style={{ color: "#626262", fontWeight: "bold" }}>
          <span
            onClick={() => navigate(`/casesummary`)}
            style={{ cursor: "pointer", fontSize: "1.25vh", color: "#626262" }}
          >
            Case Summary
          </span>{" "}
          /{" "}
          <span style={{ fontSize: "1.25vh", color: "#626262" }}>
            Case List
          </span>
        </p>
      </div>

      <p
        style={{
          fontSize: "3.77vh",
          fontWeight: "bold",
          textAlign: "left",
          marginBlock: "0px",
        }}
      >
        Case List
      </p>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          flexDirection: xy.x > 1100 ? "row" : "column",

          alignItems: xy.x > 1100 ? "center" : "start",
          marginBlock: "15px",
          gap: xy.x > 1100 ? "0" : "1vh",
        }}
      >
        <div
          style={{
            color: "green",
            fontWeight: "bold",
            display: "flex",
            alignItems: "center",
          }}
        >
          <IOSSwitch
            sx={{ transform: "scale(0.75)" }}
            onClick={() => setAutoRefresh((prev) => !prev)}
          />{" "}
          <span
            style={{
              fontSize: "16px",
              fontWeight: "bold",
              color: "black",
              marginLeft: "6px",
            }}
          >
            Auto Refresh
          </span>{" "}
          {autoRefresh && (
            <span
              style={{ marginLeft: "6px", fontSize: "16px", color: "#313131" }}
            >
              00 : {timer < 10 ? `0${timer}` : timer}
            </span>
          )}
        </div>

        <div
          style={{
            display: "flex",
            gap: "10px",
            alignItems: "center",
            height: "38px",
            width: xy.x > 1100 ? "fit-content" : "100%",
            // background:"red"
          }}
        >
          <Select
            value={statusFilter}
            onChange={handleActionFilterChange}
            IconComponent={CustomArrowIcon}
            displayEmpty
            size="small"
            variant="outlined"
            sx={{
              fontSize: "16px",
              minWidth: 150,
              color: "#156E2D",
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
            value={"All Assignee"}
            IconComponent={CustomArrowIcon}
            size="small"
            variant="outlined"
            renderValue={() => "All Assignee"}
            sx={{
              fontSize: "16px",
              minWidth: 150,
              color: "#156E2D",
              "& .MuiOutlinedInput-notchedOutline": { border: "none" },
              "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                border: "none",
              },
            }}
          >
            <MenuItem value="">All Assignee</MenuItem>
          </Select>

          <Select
            value={riskFilter}
            onChange={handleRiskFilterChange}
            IconComponent={CustomArrowIcon}
            displayEmpty
            size="small"
            variant="outlined"
            sx={{
              fontSize: "16px",
              minWidth: 150,
              color: "#156E2D",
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
              fontSize: "16px",
              textTransform: "none",
              fontWeight: "700",
              color: "#626262",
              border: "1px solid #E9ECEF",
              "&:hover": {
                backgroundColor: "#eeeeee",
                opacity: "0.5",
              },
              textWrap: "nowrap",
              width: "110px",
              minWidth: "110px", // Add this
              maxWidth: "110px", // Add this
              flexShrink: 0, // Add this to prevent compression
            }}
          >
            Reset Filter
          </Button>

          <CustomSearchComponent
            value={searchTerm}
            onChange={handleSearchChange}
            placeholder="Search..."
            xy={xy}
          />
        </div>
      </div>

      <div
        className="ag-theme-alpine"
        style={{
          // height: "55vh",
          height: xy.x > 1100 ? "calc( 72vh - 140px )" : "calc( 68vh - 140px )",
          width: "100%",
          borderRadius: "47px 47px 0 0 ",
          overflow: "hidden",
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
