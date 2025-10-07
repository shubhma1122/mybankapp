import React, { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import useWindow from "../../../customHooks/useWindow";
import CaseListComponentView from "./CaseListComponentView";
import { Button } from "@mui/material";

import {
  RiskCategoryCellRenderer,
  ActionCellRenderer,
  CountdownCellRenderer,
  DateCellRenderer,
  CaseNumberCellRenderer,
  DefaultCellRenderer,
} from "../CaseListAgTable";

const Countdown = ({ createdTime, status, createdDate }) => {
  const [timeRemaining, setTimeRemaining] = useState("");

  useEffect(() => {
    if (!createdTime || !createdDate || status === "Closed") return;

    // Combine date and time into full Date object
    const timeOnly = createdTime.split(" ")[0]; // e.g., "16:26:40"
    const [year, month, day] = createdDate.split("-").map(Number); // e.g., [2025, 7, 4]
    const [hours, minutes, seconds] = timeOnly.split(":").map(Number); // e.g., [16, 26, 40]

    // Construct the full base time (note: JS months are 0-indexed)
    const baseTime = new Date(
      year,
      month - 1,
      day,
      hours,
      minutes,
      seconds || 0,
    );
    baseTime.setHours(baseTime.getHours() + 3); // Add 3 hours to the base time

    const calculateTimeDifference = () => {
      const current = new Date();
      const diff = baseTime - current;

      if (diff <= 0) return "Expired";

      const h = Math.floor(diff / (1000 * 60 * 60));
      const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      return `${String(h).padStart(2, "0")}h ${String(m).padStart(2, "0")}m`;
    };

    const updateCountdown = () => setTimeRemaining(calculateTimeDifference());

    updateCountdown();
    const interval = setInterval(updateCountdown, 60000); // update every minute

    return () => clearInterval(interval);
  }, [createdTime, createdDate, status]);

  return (
    <i style={{ color: timeRemaining === "Expired" ? "red" : "green" }}>
      {status === "Closed" ? "-" : timeRemaining}
    </i>
  );
};

const CaseListComponentContainer = ({
  casesData,
  filteredData,
  setFilteredData,
  riskFilter,
  setRiskFilter,
  statusFilter,
  setStatusFilter,
  searchParams,
  setSearchParams,
  timer,
  autoRefresh,
  setAutoRefresh,
}) => {
  const navigate = useNavigate();
  const xy = useWindow();
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");

  useEffect(() => {
    const handler = setTimeout(() => setDebouncedSearchTerm(searchTerm), 200);
    return () => clearTimeout(handler);
  }, [searchTerm]);

  useEffect(() => {
    const searchValue = debouncedSearchTerm?.toLowerCase();
    const filtered = casesData?.filter((item) =>
      Object.values(item).some((value) =>
        value?.toString()?.toLowerCase().includes(searchValue),
      ),
    );
    setFilteredData(filtered);
  }, [debouncedSearchTerm, casesData, setFilteredData]);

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

  const bodyActionJSX = (rowData) => {
    if (rowData.lastAction === null) return "-";
    if (rowData.lastAction === "Pass")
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
          <p style={{ color: "#156E2D", fontSize: "14px", fontWeight: "bold" }}>
            Pass
          </p>
        </div>
      );
    if (rowData.lastAction === "Hold")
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
          <p style={{ color: "#5F4700", fontSize: "14px", fontWeight: "bold" }}>
            ON HOLD
          </p>
        </div>
      );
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
        <p style={{ color: "#D93B50", fontSize: "14px", fontWeight: "bold" }}>
          Freezed
        </p>
      </div>
    );
  };

  // --- EVENT HANDLERS ---

  const handleSearchChange = (e) => setSearchTerm(e.target.value);
  const handleStatusFilterChange = (e) => {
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
  const handleRowClick = (e) =>
    navigate(`/caseManager/caseDetails/${e.data.id}`);

  // --- AG GRID CONFIGURATIONS (EXACTLY AS IN ORIGINAL FILE) ---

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
      suppressMovable: true,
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

  return (
    <CaseListComponentView
      // Props from parent
      filteredData={filteredData}
      riskFilter={riskFilter}
      statusFilter={statusFilter}
      timer={timer}
      autoRefresh={autoRefresh}
      setAutoRefresh={setAutoRefresh}
      // State and handlers from this container
      searchTerm={searchTerm}
      xy={xy}
      navigate={navigate}
      handleSearchChange={handleSearchChange}
      handleStatusFilterChange={handleStatusFilterChange}
      handleRiskFilterChange={handleRiskFilterChange}
      handleResetFilters={handleResetFilters}
      // AG Grid configurations
      columnDefs={columnDefs}
      defaultColDef={defaultColDef}
      gridOptions={gridOptions}
      gridContext={gridContext}
    />
  );
};

export default CaseListComponentContainer;
