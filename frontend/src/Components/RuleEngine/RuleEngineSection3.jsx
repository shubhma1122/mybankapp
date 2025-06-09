import React, { useState, useEffect, useMemo, useCallback , useRef} from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import {
  Box,
  Button,
  Switch,
  Snackbar,
  Alert,
  IconButton,
} from "@mui/material";
import WeightageTextUI from "../../Components/RuleEngine/WeightageTextUI";
import { styled } from "@mui/material/styles";
import deleteIcon from "../../Assests/deleteIcon.svg";
import editIcon from "../../Assests/editIcon.svg";
import Slider from "../Slider";
import infoIcon from "../../Assests/infoIcon.svg";
import InfoComp from "./InfoComp";
import axios from "axios";

import  useWindow  from "../../customHooks/useWindow";

import { toast } from "react-toastify";

// ----------------------------------------------------> AG TABLE
import { AgGridReact } from "ag-grid-react";
import { AllCommunityModule, ModuleRegistry } from "ag-grid-community";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";

ModuleRegistry.registerModules([AllCommunityModule]);

import {
  CategoryCellRenderer,
  IdentifierCellRenderer,
  NameCellRenderer,
  WeightageCellRenderer,
  BlockerRuleCellRenderer,
  ActionsCellRenderer,
} from "./RuleEngineAgTable";

// ----------------------------------------------------> AG TABLE

const SmallIconButton = styled(IconButton)({
  width: 22,
  height: 22,
  padding: 0,
  scale: "0.8",
  transition: "all 0.3s",
  "&:hover": {
    scale: "1.25",
  },
  "& img": {
    width: "100%",
    height: "100%",
    objectFit: "contain",
  },
});



export default function RuleEngineSection3({
  toggle_Rule,
  functionFetch,
  searchTerm,
  data,
  setOpenDialog,
  openDialog,
  setData,
  selectedTab = "All Rules",
  setRuleSelectedForEditting,
  fetchData,
  role,

  allRules_LookUp,
  allCategory_LookUp

}) {
  // console.log(toggle_Rule)
  // const [data, setData] = useState([]);
  // let [local_data, setlocal_data] = useState([]);
  const [gridRowData, setGridRowData] = useState([]);
  const gridApiRef = useRef(null);
  const onGridReady = useCallback((params) => {
  gridApiRef.current = params.api;
  params.api.sizeColumnsToFit();
}, []);

  let [updatedData, setUpdatedData] = useState([]);
  const [editingRows, setEditingRows] = useState({});
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const xy=useWindow();
  console.log(xy,`refreshing`);

  useEffect(() => {
    // fetchData();
    // console.log(local_data);
  }, [toggle_Rule]);

  const UpdateData = async () => {
    let checkData = JSON.parse(localStorage.getItem("CheckRuleData"));
    let updates = JSON.parse(localStorage.getItem("RuleData"));

    updates = updates.filter((update, index) => {
      const original = checkData[index];
      // Check if any property in `update` differs from the corresponding `original` entry
      return Object.keys(update).some((key) => update[key] !== original[key]);
    });

    // If there are no differences, skip the API call
    if (updates.length === 0) {
      // console.log("No changes detected. Skipping API call.");
      return;
    }

    // console.log(updates);
    let max_val = JSON.parse(localStorage.getItem("max_range"));
    // console.log(max_val)
    updates = updates.map((update) => ({
      ...update,
      Custom_Overall: max_val,
    }));

    try {
      const response = await fetch(
        `${process.env.REACT_APP_BASE_URL}/api/v1/updaterules/rule_configuration`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(updates),
        }
      );
      if (!response.ok) {
        throw new Error("Failed to update data");
      }
      // setData(updates);
      functionFetch();
      // fetchData();
    } catch (error) {
      console.error("Error updating data:", error);
       toast(FailedToastSubmitChanges, {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: true,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
        closeButton: false,
        style: {
          background: "#F6D9D9",
          color: "#C60000",
          paddingBlock: "6px",
          paddingInline: "12px",
          fontWeight: "bold",
        },
      });
    }
  };


  // ✅ REPLACE your existing handleToggleChange with this one.
const handleToggleChange = useCallback((rowDataFromGrid) => {
  console.log(`--- TOGGLE START for ID: ${rowDataFromGrid.id} ---`);
  console.log(`Data from grid cell before toggle:`, rowDataFromGrid);

  const updatedRowData = {
    ...rowDataFromGrid,
    blocker: !rowDataFromGrid.blocker,
    weightage: 0,
  };
  console.log(`Calculated updatedRowData:`, updatedRowData);

  const { id } = rowDataFromGrid;

  // --- Sequence of Updates ---

  // 1. UPDATE GOD OBJECT (The Single Source of Truth)
  allRules_LookUp.current[id] = updatedRowData;
  console.log(`Step 1: God object for ID ${id} is now updated.`);

  // 2. UPDATE CATEGORY LOOKUP
  if (allCategory_LookUp.current["Blocker"]) {
    if (updatedRowData.blocker) {
      if (!allCategory_LookUp.current["Blocker"].includes(id)) {
        allCategory_LookUp.current["Blocker"].push(id);
      }
    } else {
      allCategory_LookUp.current["Blocker"] = allCategory_LookUp.current["Blocker"]
        .filter((id_elem) => id_elem !== id);
    }
    console.log(`Step 2: Category lookup updated.`);
  }

  // 3. INSTANT UI UPDATE via Transaction
  if (gridApiRef.current) {
    gridApiRef.current.applyTransaction({
      update: [updatedRowData],
    });
    console.log(`Step 3: AG Grid transaction applied for instant UI change.`);
  }

  // 4. SYNC REACT STATE (For consistency & to enable Delta Updates)
  setGridRowData(prevData => {
    console.log(`Step 4: Syncing React state 'gridRowData'.`);
    return prevData.map(row => (row.id === id ? updatedRowData : row));
  });

  // 5. FORCE ROW RE-RENDER (The Missing Key)
  if (gridApiRef.current) {
    // This tells AG Grid to re-run all cell renderers for this specific row,
    // ensuring things like color changes in other cells happen immediately.
    // We use a small timeout to ensure the transaction has been processed.
    setTimeout(() => {
      const rowNode = gridApiRef.current.getRowNode(id);
      if (rowNode) {
        console.log(`Step 5: Forcing refresh of all cells for row ID ${id}.`);
        gridApiRef.current.refreshCells({
          rowNodes: [rowNode],
          force: true // `force: true` ignores change detection and just re-renders.
        });
      }
    }, 0);
  }
  console.log(`--- TOGGLE END for ID: ${rowDataFromGrid.id} ---`);
}, [allRules_LookUp, allCategory_LookUp]);



  const handleSubmit = () => {
    // Call the update API with the updated data
    UpdateData();

    // Clear the updated data after submission
    // setUpdatedData([]);

    // functionFetch();

    // Show the confirmation snackbar
    setOpenSnackbar(true);
  };

  const deleteRule = async (id) => {
    try {
      let deleteRuleData = await axios.delete(
        `${process.env.REACT_APP_BASE_URL}/api/v1/rule_configuration/ruleid/${id}`
      );
      console.log(deleteRuleData);
      fetchData();
      toast.success("Rule has been deleted successfully!", {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: true,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
        style: { zIndex: 100000 },
      });
    } catch (error) {}
  };

  const BlockerRuleBodyTemplate = (rowData) => {
    return (
      <Switch
        size="small"
        // If rowData.blocker is true, switch is NOT disabled (i.e., enabled).
        // If rowData.blocker is false, switch IS disabled.
        // disabled={rowData.blocker == false}
        checked={rowData.blocker} // This condition remains as per your original code
        onChange={() => handleToggleChange(rowData)}
        sx={{
          "& .MuiSwitch-switchBase.Mui-checked": { color: "#7F0717" },
          "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": {
            backgroundColor: "#7F0717",
          },
          // Optional: Style for disabled state if needed, though MUI handles this
          "& .Mui-disabled": {
            // Custom styles for disabled switch if desired
          },
        }}
      />
    );
    // return (
    //   <div>hello</div>
    // )
  };

  const EditDeleteBodyTemplate = (rowData) => {
    return (
      <div style={{ display: "flex", gap: 5 }}>
        {role === "Admin" ? (
          <>
            <SmallIconButton
              aria-label="delete"
              onClick={() => deleteRule(rowData.id)}
            >
              <img src={deleteIcon} alt="Delete" />
            </SmallIconButton>

            <SmallIconButton
              aria-label="edit"
              onClick={() => {
                setOpenDialog(true);
                setRuleSelectedForEditting(() => rowData);
              }}
            >
              <img src={editIcon} alt="Edit" />
            </SmallIconButton>
          </>
        ) : (
          <p style={{ width: "100%", textAlign: "center" }}> - </p>
        )}
      </div>
    );
  };

const onChangeHandler = useCallback((updatedRuleRow) => {
  // This function is now designed to receive a SINGLE updated row from the slider
  const { id } = updatedRuleRow;

  // 1. UPDATE GOD OBJECT
  allRules_LookUp.current[id] = updatedRuleRow;

  // 2. INSTANT UI UPDATE
  if (gridApiRef.current) {
    gridApiRef.current.applyTransaction({
      update: [updatedRuleRow],
    });
  }

  // 3. SYNC REACT STATE
  setGridRowData(prevData =>
    prevData.map(row => (row.id === id ? updatedRuleRow : row))
  );

   if (gridApiRef.current) {
    // This tells AG Grid to re-run all cell renderers for this specific row,
    // ensuring things like color changes in other cells happen immediately.
    // We use a small timeout to ensure the transaction has been processed.
    setTimeout(() => {
      const rowNode = gridApiRef.current.getRowNode(id);
      if (rowNode) {
        console.log(`Step 5: Forcing refresh of all cells for row ID ${id}.`);
        gridApiRef.current.refreshCells({
          rowNodes: [rowNode],
          force: true // `force: true` ignores change detection and just re-renders.
        });
      }
    }, 0);
  }

}, [allRules_LookUp]);

  const actionBodyTemplate = (rowData) => (
    <Slider
      key={`slider-${rowData.id}-${rowData.weightage}`}
      initialWt={rowData.weightage}
      ruleObj={rowData}
      onChangeHandler={onChangeHandler}
    />
  );
  const cellStyle = {
    paddingInline: "0px",
    margin: "0px",
    textAlign: "left",
    height: "38px",
  };

  const headerStyle = {
    textAlign: "left",
    paddingBlock: "5px",
    paddingInline: "0px",
    backgroundColor: "#ffffff",
    zIndex: 1,
  };

  const categoryBodyTemplate = (rowData) => {
    return (
      <p
        style={{
          fontWeight: "bold",
          color: rowData.weightage === 0 ? "#ADA9A9" : "#666666",
          fontSize: "14px",
        }}
      >
        {rowData.category}
      </p>
    );
  };

  const IdentifierBodyTemplate = (rowData) => {
    return (
      <p
        style={{
          fontWeight: "bold",
          color: rowData.weightage === 0 ? "#ADA9A9" : "#666666",
          fontSize: "14px",
        }}
      >
        {rowData.isCustom ? "Custom" : "Default"}
        {/* {rowData.id} */}
      </p>
    );
  };

  const NameBodyTemplate = (rowData) => {
    return <InfoComp rowData={rowData} infoIconSrc={infoIcon} />;
  };

  
  // -----------------------> AG TABLE
  const columnDefs = useMemo(
    () => [
      {
        field: "category",
        headerName: "Category",
        cellRenderer: CategoryCellRenderer,
        sortable: true,
        filter: false,
        flex: 1,
        minWidth: 100,
        cellStyle: {
          padding: "0px",
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-start",
          marginLeft:'8px'
        },
      },
      {
        field: "identifier",
        headerName: "Identifier",
        cellRenderer: IdentifierCellRenderer,
        sortable: true,
        filter: false,
        flex: 1,
        minWidth: 100,
        cellStyle: {
          padding: "0px",
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-start",
        },
      },
      {
        field: "name",
        headerName: "Name",
        cellRenderer: NameCellRenderer,
        sortable: true,
        filter: false,
        flex: 1.5,
        minWidth: 150,
        cellStyle: {
          padding: "0px",
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-start",
        },
      },
      {
        field: "weightage",
        headerName: "Weightage",
        cellRenderer: WeightageCellRenderer,
        sortable: true,
        filter: false,
        flex: 4,
        minWidth: 400,
        cellStyle: {
          padding: "0px",
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-start",
        },
      },
      {
        field: "blocker",
        headerName: "Blocker Rule",
        cellRenderer: BlockerRuleCellRenderer,
        sortable: true,
        flex:1,
        minWidth: 100,
        cellStyle: {
          padding: "0px",
          display: "flex",
           alignItems: "center",
          justifyContent: "flex-start",
        },
      },
      {
        headerName: "Actions",
        cellRenderer: ActionsCellRenderer,
        flex:1,
        minWidth: 100,
        sortable: false,
        filter: false,
        cellStyle: {
          padding: "0px",
          display: "flex",
           alignItems: "center",
          justifyContent: "flex-start",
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
      cellStyle: {
        fontSize: "12px",
        fontFamily: "Mulish",
      },
    }),
    []
  );

  const gridOptions = useMemo(
    () => ({
      rowHeight: 38, // Match your current row height
      headerHeight: 40,

      rowBuffer:15,
      animateRows: false,
      suppressScrollOnNewData:true,
      suppressRowTransform:true,

      enableRangeSelection: false,
      suppressRowClickSelection: true,
      suppressCellFocus: true,
      suppressRowHoverHighlight: false,
      rowSelection: "single",
      overlayNoRowsTemplate:
        '<span style="padding: 0px; border: 2px solid #444;">No data to display</span>',
      getRowStyle: () => ({ fontSize: "12px" }),
    }),
    []
  );

  // Context to pass functions to cell renderers
  const gridContext = useMemo(
    () => ({
      onChangeHandler: onChangeHandler,
      handleToggleChange: handleToggleChange,
      deleteRule: deleteRule,
      setOpenDialog: setOpenDialog,
      setRuleSelectedForEditting: setRuleSelectedForEditting,
      role: role,
    }),
    [
      onChangeHandler,
      handleToggleChange,
      deleteRule,
      setOpenDialog,
      setRuleSelectedForEditting,
      role,
    ]
  );

const tableData = useMemo(() => {
  let result;
  console.log(`Filtering data for tab: "${selectedTab}"`);

  // ALWAYS use the god object as the single source of truth.
  if (selectedTab === "All Rules") {
    result = Object.values(allRules_LookUp.current ?? {});
  } else if (selectedTab === "Blocker") {
    const blockerIds = allCategory_LookUp.current["Blocker"] || [];
    result = blockerIds.map(id => allRules_LookUp.current[id]).filter(Boolean);
  } else {
    const categoryIds = allCategory_LookUp.current[selectedTab] || [];
    result = categoryIds.map(id => allRules_LookUp.current[id]).filter(Boolean);
  }

  // Then, apply the search term filter on the result.
  if (searchTerm && searchTerm.trim() !== "") {
    const lowerSearchTerm = searchTerm.toLowerCase();
    result = result.filter((elem) =>
      elem && elem.name?.toLowerCase().includes(lowerSearchTerm)
    );
  }
  return result;
}, [selectedTab, searchTerm, allRules_LookUp, allCategory_LookUp]);



  useEffect(() => {
  if (data && data.length > 0) {
    // This populates the grid the first time or when a full refresh happens
    setGridRowData(data);
  }
}, [data]);
  // -----------------------> AG TABLE

  useEffect(()=>
  {
    console.log(`gridRowData`,gridRowData);
  },[gridRowData]);

  useEffect(() => {
  // We check if gridApi is ready to avoid setting data before initialization.
  if (gridApiRef.current) {
    console.log("Tab or search changed. Updating grid with new filtered data.");
    setGridRowData(tableData);
  }
}, [tableData]);


  return (
    <Box style={{height:"calc( 63vh - 60px )" , marginTop:"10px"}}>
      <style>
        {`
          
          .ag-theme-alpine .ag-root-wrapper {
           border:  1px solid #DEDEDE;
           border-radius:10px;
          }
           .ag-theme-alpine .ag-row {
           border-bottom: 10px solid ##DEDEDE;
           }

           /* Add this to match your image exactly */
.ag-theme-alpine {
  --ag-border-color: #e0e0e0;
  font-family: 'Mulish', sans-serif;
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

      {/* <Box
        sx={{
          padding: 0,
          backgroundColor: "#ffffff",
          paddingBottom: "10px",
          height:""
        }}
      > */}
      <div
        className="ag-theme-alpine"
        style={{
          // height:  'calc( (100% - 17vh - 40px) * 0.70 )',
          height: "calc( ( 63vh - 70px ) * 0.9 )",
          width: "100%",
           borderRadius: "47.5px 47.5px 0 0",
           overflow:'hidden',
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
          rowData={gridRowData}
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
      {/* </Box> */}

      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: 0,
          // backgroundColor: "#ffffff",
           height:  'calc( ( 63vh - 70px ) * 0.1  )',
           marginTop:"4px",
          padding: 0,
        }}
      >
        <Button
          onClick={handleSubmit}
          sx={{
            border: "none",
            color: "#ffffff",
            fontSize: "1.5vh",
            fontWeight: 600,
            lineHeight: "21px",
            bgcolor: "#156E2D",
            ml: 2,
            height: "80%",
            marginBlock:'10%',
            backgroundColor: "#156E2D",
              "&:hover": {
                backgroundColor: "#009F25",
              },
          }}
        >
          Submit Changes
        </Button>
      </Box>

      {/* Snackbar to confirm successful submission */}
      <Snackbar
        open={openSnackbar}
        autoHideDuration={3000}
        onClose={() => setOpenSnackbar(false)}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert
          onClose={() => setOpenSnackbar(false)}
          severity="success"
          sx={{ width: "100%" }}
        >
          Your changes have been uploaded successfully!
        </Alert>
      </Snackbar>
    </Box>
  );
}
