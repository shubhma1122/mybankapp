// src/components/CaseManager/CaseListComponentView.jsx

import React from "react";
import { Button, MenuItem, Select, SvgIcon } from "@mui/material";
import CustomSearchComponent from "../CustomSearchComponent";
import SliderTabButton from "../../SharedComponents/TabSwitch/TabSwitch.jsx";
import IOSSwitch from "../../SharedComponents/IOSSwitchUI/IOSSwitchUI.jsx";

// AG Grid UI Component and module registration
import { AgGridReact } from "ag-grid-react";
import { AllCommunityModule, ModuleRegistry } from "ag-grid-community";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";

// ----->

ModuleRegistry.registerModules([AllCommunityModule]);

// A pure UI helper component for the Select dropdown arrow, exactly as defined in the original file.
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

const CaseListComponentView = ({
  filteredData,
  riskFilter,
  statusFilter,
  timer,
  autoRefresh,
  searchTerm,
  xy,
  setAutoRefresh,
  navigate,
  handleSearchChange,
  handleStatusFilterChange,
  handleRiskFilterChange,
  handleResetFilters,
  columnDefs,
  defaultColDef,
  gridOptions,
  gridContext,
}) => {
  return (
    <div style={{ paddingInline: "30px" }}>
      {/* The entire style block is preserved here to ensure no styles are lost. */}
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

      {/* Header and Breadcrumbs */}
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

      {/* Filters and Controls Section */}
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
          />
          <span
            style={{
              fontSize: "16px",
              fontWeight: "bold",
              color: "black",
              marginLeft: "6px",
            }}
          >
            Auto Refresh
          </span>
          {autoRefresh && (
            <span
              style={{ marginLeft: "6px", fontSize: "16px", color: "#313131" }}
            >
              {" "}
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
          }}
        >
          <Select
            value={statusFilter}
            onChange={handleStatusFilterChange}
            IconComponent={CustomArrowIcon}
            displayEmpty
            size="small"
            variant="outlined"
            sx={{
              fontSize: "16px",
              minWidth: 150,
              color: "#156E2D",
              "& .MuiOutlinedInput-notchedOutline": { border: "none" },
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
            onClick={handleResetFilters}
            sx={{
              fontSize: "16px",
              textTransform: "none",
              fontWeight: "700",
              color: "#626262",
              border: "1px solid #E9ECEF",
              "&:hover": { backgroundColor: "#eeeeee", opacity: "0.5" },
              textWrap: "nowrap",
              width: "110px",
              minWidth: "110px",
              maxWidth: "110px",
              flexShrink: 0,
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

      {/* AG Grid Table */}
      <div
        className="ag-theme-alpine"
        style={{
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
          onGridReady={(params) => params.api.sizeColumnsToFit()}
          onFirstDataRendered={(params) => params.api.sizeColumnsToFit()}
        />
      </div>
    </div>
  );
};

export default CaseListComponentView;
