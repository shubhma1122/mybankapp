import React, {
  useState,
  useEffect,
  useMemo,
  useCallback,
  useRef,
} from "react";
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
import greenTick from "../../Assests/greenTick.svg";
import systemError from "../../Assests/systemError.svg";
import Slider from "../Slider";
import infoIcon from "../../Assests/infoIcon.svg";
import InfoComp from "./InfoComp";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import useWindow from "../../customHooks/useWindow";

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
import ErrorToaster from "../SharedComponents/Toast/ErrorToaster.jsx";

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

const SuccessToastSubmitChanges = ({
  message = "Changes are successfully made",
}) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: "#CFEFD3",
      color: "#000000",
      padding: "10px",
      borderRadius: "4px",
      height: "100%",
      width: "100%",

      fontSize: "16px",
    }}
  >
    <div
      style={{
        display: "flex",
        margin: "0px",
        justifyContent: "center",
        alignItems: "center",
        gap: "10px",
      }}
    >
      {" "}
      <p style={{ margin: "0px", textAlign: "left" }}>{message}</p>{" "}
      <img style={{ margin: "0px" }} src={greenTick} />{" "}
    </div>
  </div>
);

const FailedToastSubmitChanges = ({
  message = "System Error : Failed to make Changes",
}) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: "#F6D9D9",
      color: "#C60000",
      padding: "10px",
      borderRadius: "4px",
      height: "100%",
      width: "100%",
      fontSize: "16px",
    }}
  >
    <div
      style={{
        display: "flex",
        margin: "0px",
        justifyContent: "center",
        alignItems: "center",
        gap: "10px",
      }}
    >
      {" "}
      <p style={{ margin: "0px", textWeight: "bold", textAlign: "left" }}>
        {message}
      </p>{" "}
      <img src={systemError} />
    </div>
  </div>
);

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
  allCategory_LookUp,
}) {
  // console.log(toggle_Rule)
  // const [data, setData] = useState([]);
  // let [local_data, setlocal_data] = useState([]);
  // const [gridRowData, setGridRowData] = useState([]);
  const gridApiRef = useRef(null);
  const onGridReady = useCallback((params) => {
    gridApiRef.current = params.api;
    params.api.sizeColumnsToFit();
  }, []);

  let [updatedData, setUpdatedData] = useState([]);
  const [editingRows, setEditingRows] = useState({});
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const xy = useWindow();
  const navigate = useNavigate();
  console.log(xy, `refreshing`);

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
        `${process.env.REACT_APP_BASE_URL}/api/v1/updaterules/rule_configuration/v2`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include", // includes cookies for auth
          body: JSON.stringify(updates),
        },
      );

      if (!response.ok) {
        if (response.status === 401) {
          ErrorToaster("Session Expired. Please login again !");
          navigate("/", {
            replace: true,
          });
        }
        throw new Error("Failed to update data");
      }
      // setData(updates);
      functionFetch();
      toast(SuccessToastSubmitChanges, {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: true,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        closeButton: false,
        theme: "light",
        style: {
          background: "#CFEFD3",
          color: "#C60000",
          paddingBlock: "6px",
          paddingInline: "12px",
        },
      });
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
  const handleToggleChange = useCallback(
    (rowDataFromGrid) => {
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
          allCategory_LookUp.current["Blocker"] = allCategory_LookUp.current[
            "Blocker"
          ].filter((id_elem) => id_elem !== id);
        }
        console.log(`Step 2: Category lookup updated.`);
      }

      // 3. INSTANT UI UPDATE via Transaction
      if (gridApiRef.current) {
        gridApiRef.current.applyTransaction({
          update: [updatedRowData],
        });
        console.log(
          `Step 3: AG Grid transaction applied for instant UI change.`,
        );
      }

      // 4. SYNC REACT STATE (For consistency & to enable Delta Updates)
      setData((prevData) => {
        console.log(`Step 4: Syncing React state 'gridRowData'.`);
        return prevData.map((row) => (row.id === id ? updatedRowData : row));
      });

      // 5. FORCE ROW RE-RENDER (The Missing Key)
      if (gridApiRef.current) {
        // This tells AG Grid to re-run all cell renderers for this specific row,
        // ensuring things like color changes in other cells happen immediately.
        // We use a small timeout to ensure the transaction has been processed.
        setTimeout(() => {
          const rowNode = gridApiRef.current.getRowNode(id);
          if (rowNode) {
            console.log(
              `Step 5: Forcing refresh of all cells for row ID ${id}.`,
            );
            gridApiRef.current.refreshCells({
              rowNodes: [rowNode],
              force: true, // `force: true` ignores change detection and just re-renders.
            });
          }
        }, 0);
      }
      console.log(`--- TOGGLE END for ID: ${rowDataFromGrid.id} ---`);
    },
    [allRules_LookUp, allCategory_LookUp],
  );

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
      let resJSON = await axios.delete(
        `${process.env.REACT_APP_BASE_URL}/api/v1/rule_configuration/ruleid/${id}`,
        {
          withCredentials: true,
        },
      );
      // console.log(deleteRuleData);

      if (resJSON.status >= 200 && resJSON.status <= 299) {
        setTimeout(() => {
          fetchData();
        }, 1000);
        toast(
          <SuccessToastSubmitChanges message="Rule has been successfully deleted" />,
          {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: true,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            closeButton: false,
            theme: "light",
            style: {
              background: "#CFEFD3",
              color: "#C60000",
              paddingBlock: "6px",
              paddingInline: "12px",
            },
          },
        );
      } else if (resJSON.status >= 400 && resJSON.status <= 499) {
        toast(
          <FailedToastSubmitChanges message="System Error : This rule cannot be deleted because it has been executed" />,
          {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: true,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            closeButton: false,
            theme: "light",
            style: {
              background: "#F6D9D9",
              color: "#C60000",
              paddingBlock: "6px",
              paddingInline: "12px",
              fontWeight: "bold",
            },
          },
        );
      } else {
        throw new Error(resJSON.data || "Failed to delete Rule");
      }
    } catch (err) {
      toast(
        <FailedToastSubmitChanges message={`System Error :  ${err.message}`} />,
        {
          position: "top-right",
          autoClose: 5000,
          hideProgressBar: true,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          closeButton: false,
          theme: "light",
          style: {
            background: "#F6D9D9",
            color: "#C60000",
            paddingBlock: "6px",
            paddingInline: "12px",
            fontWeight: "bold",
          },
        },
      );
    }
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
        {role === "admin" ? (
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

  const onChangeHandler = useCallback(
    (updatedRuleRow) => {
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
      setData((prevData) =>
        prevData.map((row) => (row.id === id ? updatedRuleRow : row)),
      );

      if (gridApiRef.current) {
        // This tells AG Grid to re-run all cell renderers for this specific row,
        // ensuring things like color changes in other cells happen immediately.
        // We use a small timeout to ensure the transaction has been processed.
        setTimeout(() => {
          const rowNode = gridApiRef.current.getRowNode(id);
          if (rowNode) {
            console.log(
              `Step 5: Forcing refresh of all cells for row ID ${id}.`,
            );
            gridApiRef.current.refreshCells({
              rowNodes: [rowNode],
              force: true, // `force: true` ignores change detection and just re-renders.
            });
          }
        }, 0);
      }
    },
    [allRules_LookUp],
  );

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
        width: 150,
        minWidth: 150,
        // maxWidth: 150,
        cellStyle: {
          fontFamily: "Mulish !important",
          padding: "0px",
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-start",
          marginLeft: "8px",
        },
      },
      {
        field: "isCustom",
        headerName: "Identifier",
        cellRenderer: IdentifierCellRenderer,
        sortable: true,
        filter: false,
        flex: 1,
        width: 150,
        minWidth: 150,
        // maxWidth: 150,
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
        flex: 1,
        minWidth: 250,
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
        flex: 1,
        minWidth: 350,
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
        flex: 1,
        width: 140,
        minWidth: 140,
        // maxWidth: 140,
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
        flex: 1,
        width: 100,
        minWidth: 100,
        // maxWidth: 100,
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
    [],
  );

  const defaultColDef = useMemo(
    () => ({
      resizable: false,
      sortable: true,
      filter: false,
      floatingFilter: false,
      suppressMenu: true,
      cellStyle: {
        fontSize: "12px",
        fontFamily: "Mulish",
      },
    }),
    [],
  );

  const gridOptions = useMemo(
    () => ({
      rowHeight: 38, // Match your current row height
      headerHeight: 40,

      rowBuffer: 15,
      animateRows: false,
      suppressScrollOnNewData: true,
      suppressRowTransform: true,

      unSortIcon: true,

      icons: {
        sortUnSort: `
       <svg xmlns="http://www.w3.org/2000/svg" width="22" height="21" viewBox="0 0 22 21" fill="none">
  <rect width="21" height="21" transform="translate(0.833313)" fill="white"/>
  <path d="M10.4851 13.9727C10.5461 14.0337 10.5945 14.1061 10.6276 14.1857C10.6606 14.2654 10.6776 14.3508 10.6776 14.437C10.6776 14.5233 10.6606 14.6087 10.6276 14.6883C10.5945 14.768 10.5461 14.8404 10.4851 14.9013L7.86011 17.5263C7.79916 17.5874 7.72678 17.6358 7.64712 17.6688C7.56745 17.7018 7.48205 17.7188 7.39581 17.7188C7.30957 17.7188 7.22417 17.7018 7.14451 17.6688C7.06484 17.6358 6.99246 17.5874 6.93151 17.5263L4.30651 14.9013C4.24554 14.8404 4.19718 14.768 4.16418 14.6883C4.13118 14.6087 4.1142 14.5233 4.1142 14.437C4.1142 14.3508 4.13118 14.2654 4.16418 14.1858C4.19718 14.1061 4.24554 14.0337 4.30651 13.9727C4.42965 13.8496 4.59667 13.7804 4.77081 13.7804C4.85704 13.7804 4.94242 13.7974 5.02209 13.8304C5.10175 13.8634 5.17414 13.9118 5.23511 13.9727L6.73956 15.478V3.93704C6.73956 3.76299 6.8087 3.59607 6.93177 3.473C7.05484 3.34993 7.22176 3.28079 7.39581 3.28079C7.56986 3.28079 7.73678 3.34993 7.85985 3.473C7.98292 3.59607 8.05206 3.76299 8.05206 3.93704V15.478L9.55651 13.9727C9.61746 13.9117 9.68984 13.8633 9.76951 13.8303C9.84917 13.7973 9.93457 13.7803 10.0208 13.7803C10.1071 13.7803 10.1924 13.7973 10.2721 13.8303C10.3518 13.8633 10.4242 13.9117 10.4851 13.9727ZM18.3601 6.09774L15.7351 3.47274C15.6742 3.41173 15.6018 3.36332 15.5221 3.3303C15.4424 3.29727 15.3571 3.28027 15.2708 3.28027C15.1846 3.28027 15.0992 3.29727 15.0195 3.3303C14.9398 3.36332 14.8675 3.41173 14.8065 3.47274L12.1815 6.09774C12.0584 6.22088 11.9892 6.38789 11.9892 6.56204C11.9892 6.73618 12.0584 6.9032 12.1815 7.02634C12.3047 7.14948 12.4717 7.21865 12.6458 7.21865C12.82 7.21865 12.987 7.14948 13.1101 7.02634L14.6146 5.52106V17.062C14.6146 17.2361 14.6837 17.403 14.8068 17.5261C14.9298 17.6491 15.0968 17.7183 15.2708 17.7183C15.4449 17.7183 15.6118 17.6491 15.7349 17.5261C15.8579 17.403 15.9271 17.2361 15.9271 17.062V5.52106L17.4315 7.02634C17.5547 7.14948 17.7217 7.21865 17.8958 7.21865C18.07 7.21865 18.237 7.14948 18.3601 7.02634C18.4832 6.9032 18.5524 6.73618 18.5524 6.56204C18.5524 6.38789 18.4832 6.22088 18.3601 6.09774Z" fill="#313131"/>
</svg>
      `,
      },

      enableRangeSelection: false,
      suppressRowClickSelection: true,
      suppressCellFocus: true,
      suppressRowHoverHighlight: false,
      rowSelection: "single",
      overlayNoRowsTemplate:
        '<span style="padding: 0px; border: 2px solid #444;">No data to display</span>',
      getRowStyle: () => ({ fontSize: "12px" }),
    }),
    [],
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
    ],
  );

  const tableData = useMemo(() => {
    let result;
    console.log(`Filtering data for tab: "${selectedTab}"`);

    // ALWAYS use the god object as the single source of truth.
    if (selectedTab === "All Rules") {
      result = Object.values(allRules_LookUp.current ?? {});
    } else if (selectedTab === "Blocker") {
      const blockerIds = allCategory_LookUp.current["Blocker"] || [];
      result = blockerIds
        .map((id) => allRules_LookUp.current[id])
        .filter(Boolean);
    } else {
      const categoryIds = allCategory_LookUp.current[selectedTab] || [];
      result = categoryIds
        .map((id) => allRules_LookUp.current[id])
        .filter(Boolean);
    }

    // Then, apply the search term filter on the result.
    if (searchTerm && searchTerm.trim() !== "") {
      const lowerSearchTerm = searchTerm.toLowerCase();
      result = result.filter(
        (elem) => elem && elem.name?.toLowerCase().includes(lowerSearchTerm),
      );
    }
    return result;
  }, [selectedTab, searchTerm, allRules_LookUp, allCategory_LookUp]);

  //   useEffect(() => {
  //   if (data && data.length > 0) {
  //     // This populates the grid the first time or when a full refresh happens
  //     setGridRowData(data);
  //   }
  // }, [data]);
  // -----------------------> AG TABLE

  // useEffect(()=>
  // {
  //   console.log(`gridRowData`,gridRowData);
  // },[gridRowData]);

  useEffect(() => {
    // We check if gridApi is ready to avoid setting data before initialization.
    if (gridApiRef.current) {
      console.log(
        "Tab or search changed. Updating grid with new filtered data.",
      );
      setData(tableData);
    }
  }, [tableData]);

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
      {/* </Box> */}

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
