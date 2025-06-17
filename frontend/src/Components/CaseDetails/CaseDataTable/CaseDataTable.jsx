import React from "react";
import DataTableLoader from "../../SharedComponents/DataTableLoader";
import { AgGridReact } from "ag-grid-react";
import { AllCommunityModule, ModuleRegistry } from "ag-grid-community";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";

ModuleRegistry.registerModules([AllCommunityModule]);

const CaseDataTable = ({ 
  tab, 
  isDataTableLoading, 
  tableData, 
  rulesColumnDefs, 
  jsonRulesColumnDefs, 
  defaultColDef, 
  gridOptions 
}) => {
  const renderDataTable = () => {
    if (tab === "JSON RULES" && isDataTableLoading) {
      return <DataTableLoader />;
    }

    const currentColumnDefs =
      tab === "RULES" ? rulesColumnDefs : jsonRulesColumnDefs;
    const currentData = tableData || [];

    return (
      <div
        className="ag-theme-alpine"
        style={{
          height: "calc( 82vh - 292px )",
          width: "100%",
          borderRadius: "47px 50px 0 0",
          "--ag-header-height": "40px",
          "--ag-row-height": "33px",
          "--ag-font-size": "12px",
          "--ag-header-foreground-color": "#333",
          "--ag-header-background-color": "#FFFFFF",
          "--ag-odd-row-background-color": "#fafafa",
          "--ag-row-hover-color": "#e3f2fd",
          "--ag-border-color": "#ddd",
        }}
      >
        <AgGridReact
          rowData={currentData}
          columnDefs={currentColumnDefs}
          defaultColDef={defaultColDef}
          gridOptions={gridOptions}
          onGridReady={(params) => {
            params.api.sizeColumnsToFit();
          }}
          onFirstDataRendered={(params) => {
            params.api.sizeColumnsToFit();
          }}
          suppressRowTransform={true}
        />
      </div>
    );
  };

  return (
    <div
      style={{
        width: "100%",
        flexGrow: 1,
        height: "calc( 82vh - 292px )",
      }}
    >
      {renderDataTable()}
    </div>
  );
};

export default CaseDataTable;
