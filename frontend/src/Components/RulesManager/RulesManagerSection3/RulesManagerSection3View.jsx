import {
  Box,
  Button,
} from "@mui/material";

import { AgGridReact } from "ag-grid-react";
import { AllCommunityModule, ModuleRegistry } from "ag-grid-community";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";

ModuleRegistry.registerModules([AllCommunityModule]);

function RulesManagerSection3View(props) {
  const {
    data,
    columnDefs,
    defaultColDef,
    gridOptions,
    gridContext,
    onGridReady,
    handleSubmit,
  } = props;

  return (
    <Box style={{ height: "calc( 63vh - 60px )", marginTop: "10px" }}>
      <style>
        {`

        
        .ag-theme-alpine .ag-header-cell {
  font-family: 'Mulish' !important;
  font-weight:800;
  color:"#333333";
}

.ag-theme-alpine .ag-header-cell-text {
  font-family: 'Mulish' !important;
  font-weight:800;
    color:"#333333";
}

.ag-theme-alpine .ag-header-group-cell {
  font-family: 'Mulish' !important;
  font-weight:800;
    color:"#333333";
}
        
          
          .ag-theme-alpine .ag-root-wrapper {
           border:  1px solid #DEDEDE;
           border-radius:10px;
           border-top:none !important;
          }
           .ag-theme-alpine .ag-row {
           border-bottom: 10px solid ##DEDEDE;
           }

.ag-theme-alpine {
  --ag-border-color: #e0e0e0;
  font-family: 'Mulish' !important;
  --ag-cell-horizontal-padding: 0px;
}

.ag-theme-alpine .ag-row {
  border-bottom: 1px solid #e0e0e0;
  height: 38px; /* Match your current row height */
}

.ag-theme-alpine .ag-header-row {
  border-bottom: 1px solid #ddd;
  background-color: #ffffff;
}

.ag-theme-alpine .ag-cell {
  border-right: none;
  padding: 0 0px;
  display: flex;
  align-items: center;
}

.ag-theme-alpine .ag-header-cell {
  background-color: #ffffff;
  font-weight: 500;
  color: #333;
  padding-left: 0px !important;
  padding-right: 0px !important;
}

/* Only move Category header text by 8px left padding */
.ag-theme-alpine .ag-header-cell[col-id="category"] {
  padding-left: 8px !important;
}

          `}
      </style>

      <div
        className="ag-theme-alpine"
        style={{
          // height:  'calc( (100% - 17vh - 40px) * 0.70 )',
          height: "calc( ( 63vh - 70px ) * 0.9 )",
          width: "100%",
          borderRadius: "47.5px 47.5px 0 0",
          overflow: "hidden",
          "--ag-header-height": "40px",
          "--ag-row-height": "38px",
          "--ag-font-size": "12px",
          "--ag-header-foreground-color": "#333",
          "--ag-header-background-color": "#ffffff",
          "--ag-odd-row-background-color": "#fafafa",
          "--ag-row-hover-color": "#e3f2fd",
          "--ag-border-color": "#ddd",
        }}
      >
        <AgGridReact
          rowData={data}
          columnDefs={columnDefs}
          defaultColDef={defaultColDef}
          gridOptions={gridOptions}
          context={gridContext}
          onGridReady={onGridReady}
          getRowId={(params) => params.data.id}
          onFirstDataRendered={(params) => {
            params.api.sizeColumnsToFit();
          }}
          suppressRowTransform={true}
        />
      </div>
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: 0,
          // backgroundColor: "#ffffff",
          height: "calc( ( 63vh - 70px ) * 0.1  )",
          marginTop: "4px",
          padding: 0,
        }}
      >
        <Button
          onClick={handleSubmit}
          sx={{
            border: "none",
            color: "#ffffff",
            fontSize: "1.7vh",
            fontWeight: 600,
            lineHeight: "21px",
            bgcolor: "#156E2D",
            ml: 2,
            height: "80%",
            marginBlock: "10%",
            backgroundColor: "#156E2D",
            "&:hover": {
              backgroundColor: "#009F25",
            },
            width: "14.15vw",
            minWidth: "272px",
            height: "3.2vh",
            maxHeight: "3.2vh",
            borderRadius: "6px",
          }}
        >
          Submit Changes
        </Button>
      </Box>
    </Box>
  );
}

export default RulesManagerSection3View;
