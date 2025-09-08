import React from "react";
import { Box } from "@mui/material";
import bargadLogoTransparent from "../../../Assests/bargadLogoTransparent.svg";
import CaseHeader from "../CaseHeader";
import CaseAside from "../CaseAside";
import CaseDataSection from "../CaseDataSection";
import ConfirmationDialog from "../ConfirmationDialog";
import CaseEFRGraph from "../CaseERFGraph";

const stylesRiskCategorization = {
  P1: { backgroundColor: "#C60000", color: "#000000", label: "High Risky" },
  P2: { backgroundColor: "#FE0000", color: "#000000", label: "Risky" },
  P3: { backgroundColor: "#F7BA00", color: "#000000", label: "Medium" },
  P4: { backgroundColor: "#91D14D", color: "#000000", label: "Low Risk" },
  P5: { backgroundColor: "#01AE4D", color: "#000000", label: "No Risk" },
};

export default function CaseDetailsComponentView(props) {
  const {
    // State
    tab,
    caseData,
    caseNote,
    dialogOpen,
    dialogMessage,
    searchTerm,
    categories,
    JSONRulesCategories,
    selectedCategory,
    isDataTableLoading,
    tableData,
    asideCaseDetails,
    xy,
    tabsParentComponent,
    // Setters
    setTab,
    setCaseNote,
    setSearchTerm,
    setSelectedCategory,
    setIsDataTableLoading,
    // Handlers
    navigate,
    openDialog,
    closeDialog,
    handleConfirm,
    handleHoldClick,
    handleFreezeClick,
    handlePassClick,
    decide,
    // AG Grid configs
    rulesColumnDefs,
    jsonRulesColumnDefs,
    defaultColDef,
    gridOptions,
    // graph
    setToggleGraph,
    graphState,
    graphCaseId
  } = props;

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
      <CaseEFRGraph 
      graphState={graphState} 
      setToggleGraph={setToggleGraph}
      graphCaseId={graphCaseId}
      caseData={caseData}
      />
      <style>
        {`
    #tabsParentComponent::-webkit-scrollbar {
      display: none;
    }

    .ag-theme-alpine {
      border-radius: 10px;
      overflow: hidden;
    }

    .ag-theme-alpine .ag-header-cell {
      padding-left: 0px !important;
      padding-right: 0px !important;
      font-weight: bold;
      font-size: 14px;
      background:#FFFFFF;
    }

    .ag-theme-alpine .ag-root-wrapper {
      border-radius: 10px;
      overflow: hidden;
      border-top: none !important;
    }

    .ag-theme-alpine .ag-root {
      border: none;
      border-radius: 10px;
    }

    .ag-theme-alpine .ag-header-cell[col-id="category"] {
      padding-left: 15px !important;
    }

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

    .ag-theme-alpine .ag-header-cell-menu-button,
    .ag-theme-alpine .ag-column-drop {
      display: none;
    }
  `}
      </style>

      <CaseHeader
        navigate={navigate}
        caseData={caseData}
        stylesRiskCategorization={stylesRiskCategorization}
      />

      <main
        style={{ display: "flex", gap: "12px", height: "calc( 82vh - 177px )" }}
      >
        <CaseAside
          xy={xy}
          asideCaseDetails={asideCaseDetails}
          caseData={caseData}
          openDialog={openDialog}
          handleFreezeClick={handleFreezeClick}
          handlePassClick={handlePassClick}
          handleHoldClick={handleHoldClick}
          caseNote={caseNote}
          setCaseNote={setCaseNote}
          setToggleGraph={setToggleGraph}
        />

        <CaseDataSection
          xy={xy}
          tab={tab}
          setTab={setTab}
          setSelectedCategory={setSelectedCategory}
          setIsDataTableLoading={setIsDataTableLoading}
          categories={categories}
          JSONRulesCategories={JSONRulesCategories}
          selectedCategory={selectedCategory}
          tabsParentComponent={tabsParentComponent}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          isDataTableLoading={isDataTableLoading}
          tableData={tableData}
          rulesColumnDefs={rulesColumnDefs}
          jsonRulesColumnDefs={jsonRulesColumnDefs}
          defaultColDef={defaultColDef}
          gridOptions={gridOptions}
        />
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

      <ConfirmationDialog
        dialogOpen={dialogOpen}
        closeDialog={closeDialog}
        handleConfirm={handleConfirm}
        dialogMessage={dialogMessage}
      />
    </Box>
  );
}
