import React, { useState, useEffect, useMemo } from "react";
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
  selectedTab="All Rules",
  setRuleSelectedForEditting,
  fetchData
}) {
  // console.log(toggle_Rule)
  // const [data, setData] = useState([]);
  // let [local_data, setlocal_data] = useState([]);
  let [updatedData, setUpdatedData] = useState([]);
  const [editingRows, setEditingRows] = useState({});
  const [openSnackbar, setOpenSnackbar] = useState(false);

  // const fetchData = () => {
  //   const response = JSON.parse(localStorage.getItem("RuleData"));
  //   let filteredData;
  //
  //   // Apply category-based filtering
  //   if (toggle_Rule.toggle_Rule === "Custom Rules") {
  //     filteredData = response.filter((rule) => rule.Identifier === "Custom");
  //   } else {
  //     filteredData =
  //       toggle_Rule.toggle_Rule === "All rules"
  //         ? response
  //         : response.filter(
  //             (rule) => rule.Category === toggle_Rule.toggle_Rule
  //           );
  //   }
  //
  //   // Now filter the data based on the searchTerm
  //   if (searchTerm) {
  //     filteredData = filteredData.filter((rule) => {
  //       return rule.Name.toLowerCase().includes(searchTerm.toLowerCase());
  //     });
  //   }
  //
  //   setData(filteredData);
  // };
  // window.location.reload();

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
    }
  };

  // const cellStyle = {
  //   padding: "0.5rem",
  //   // border: "1px solid #dee2e6", // Original might be something like this
  //   border: "1px solid #dee2e6", // Keep top/bottom if needed from gridlines
  //   borderLeft: "none",        // Remove left border
  //   borderRight: "none",       // Remove right border
  //   textAlign: "left",
  // };

  const handleToggleChange = (rowData) => {
    // rowData with updated/toggled rowData value
    const updatedRowData = {
      ...rowData,
      blocker: !rowData.blocker,
      weightage: 0,
    };

    // Data from LocalStorage
    let DataFromLC = JSON.parse(localStorage.getItem("RuleData")) || [];
    // console.log(`old Data from LC ---->`, DataFromLC);

    // newData -> updating DataFromLC with updatedRowData
    let newData = DataFromLC.map((elem) => {
      if (elem.id === updatedRowData.id) {
        return updatedRowData;
      }
      return elem;
    });
    console.log(`new Data in LC ---->`, newData);

    // Save the updated data to localStorage
    localStorage.setItem("RuleData", JSON.stringify(newData));
    setData(newData);
  };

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
        `http://localhost:8003/api/v1/rule_configuration/ruleid/${id}`
      );
      console.log(deleteRuleData);
      fetchData();
    } catch (error) {}
  };

  const BlockerRuleBodyTemplate = (rowData) => {
    // Assuming handleToggleChange is defined in the parent component's scope
    // and passed down or accessible here.
    // For example:
    // const handleToggleChange = (data) => {
    //   console.log("Toggled:", data);
    //   // Add your logic to update the state based on the toggle
    // };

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
      </div>
    );
  };

  const onChangeHandler = (newData) => {
    // console.log(`State before Updation -->`, data);
    setData(newData);
    // console.log(`State after updation-->`, newData);
  };

  const actionBodyTemplate = (rowData) => (
    // <WeightageComponent
    //   // in the future initialActive will be weightage value
    //   initialWt={rowData.Weightage}
    //   // initialWt={0}
    //   ruleObj={rowData}
    //   onChangeHandler={onChangeHandler}
    // />
    <Slider
      key={`slider-${rowData.id}-${rowData.weightage}`}
      initialWt={rowData.weightage}
      ruleObj={rowData}
      onChangeHandler={onChangeHandler}
    />
  );
  const cellStyle = {
    paddingInline: "8px",
    margin: "0px",
    textAlign: "left",
    height: "38px",
  };

  const headerStyle = {
    textAlign: "left",
    paddingBlock: "5px",
    paddingInline: "10px",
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

  const filteredRulesData = useMemo(() => {
    if (selectedTab === "All Rules"?.toLowerCase()) {
      return data;
    }
    return data.filter(
      (elem) => elem.category?.toLowerCase() === selectedTab?.toLowerCase()
    );
  }, [selectedTab, data]);

  const tableData = useMemo(() => {
    console.log(`searchTerm`, searchTerm);
    console.log(`selectedTab`, selectedTab);
    if (searchTerm == "") {
      return selectedTab === "All Rules" ? data : filteredRulesData;
    } else {
      if (selectedTab === "All Rules") {
        return data.filter((elem) =>
          elem.name?.toLowerCase().includes(searchTerm?.toLowerCase())
        );
      } else {
        return filteredRulesData.filter((elem) =>
          elem.name?.toLowerCase().includes(searchTerm?.toLowerCase())
        );
      }
    }
  }, [selectedTab, data, filteredRulesData, searchTerm]);
  console.log(`tableData`, tableData);

  return (
    <Box>
      <Box
        sx={{
          padding: 0,
          backgroundColor: "#ffffff",
          paddingBottom: "10px",
        }}
      >
        <style>
          {`
    .p-datatable .p-column-header-content {
      display: flex;
      justify-content: flex-start;
    }
    
    /* Add these styles to reduce row spacing */
    .compressed-table .p-datatable-tbody > tr > td {
      padding-top: 0px;
      padding-bottom: 0px;
    }
    
    .compressed-row {
      height: auto;
      line-height: 1;
    }

     .p-datatable .p-datatable-tbody > tr {
      height: 33px !important;
    }

    .css-1344c0x
    {
    box-shadow:"";
    }

  `}
        </style>

        <DataTable
          value={tableData}
          paginator={false}
          showGridlines={false}
          scrollable
          scrollHeight="50vh"
          editingRows={editingRows}
          onRowEditChange={(e) => setEditingRows(e.data)}
          editMode="cell"
          style={{
            width: "100%",
            borderCollapse: "separate",
            borderSpacing: "0px",
            border: "0px",
            height: "50vh",
          }}
          // Add these properties
          rowClassName={() => "compressed-row"}
          className="compressed-table"
        >
          <Column
            field="category"
            header="Category"
            style={cellStyle}
            headerStyle={headerStyle}
            body={categoryBodyTemplate}
            sortable
          />
          <Column
            field="identifier"
            header="Identifier"
            style={cellStyle}
            headerStyle={headerStyle}
            body={IdentifierBodyTemplate}
            sortable
          />
          <Column
            field="name"
            header="Name"
            style={cellStyle}
            headerStyle={headerStyle}
            body={NameBodyTemplate}
            sortable
          />
          <Column
            field="weightage"
            sortable
            header={<WeightageTextUI />}
            body={actionBodyTemplate}
            style={cellStyle}
            headerStyle={headerStyle}
          />
          <Column
            header="Blocker Rule"
            field="blocker"
            sortable
            body={BlockerRuleBodyTemplate}
            style={cellStyle}
            headerStyle={headerStyle}
          />
          <Column
            header="Actions"
            body={EditDeleteBodyTemplate}
            style={cellStyle}
            headerStyle={headerStyle}
          />
        </DataTable>
      </Box>

      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: 2,
          backgroundColor: "#ffffff",
          height: "5.5vh",
          padding: 0,
        }}
      >
        <Button
          onClick={handleSubmit}
          sx={{
            border: "none",
            color: "#ffffff",
            fontSize: "15px",
            fontWeight: 600,
            lineHeight: "21px",
            bgcolor: "#156E2D",
            ml: 2,
            height: "32px",
            borderRadius: "10px",
            backgroundColor: "#364372",
            borderRadius: "8px",
            "&:hover": {
              bgcolor: "#3465C7",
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
