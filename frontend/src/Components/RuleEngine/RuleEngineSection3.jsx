import React, { useState, useEffect } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Box, Button, Switch, Snackbar, Alert } from "@mui/material";
import DownloadIcon from "@mui/icons-material/Download";
import WeightageComponent from "../../Components/RuleEngine/RuleEngineWeightageButton";
import WeightageTextUI from "../../Components/RuleEngine/WeightageTextUI";


export default function RuleEngineSection3({
  toggle_Rule,
  functionFetch,
  searchTerm,
}) {
  const [data, setData] = useState([]);
  // let [local_data, setlocal_data] = useState([]);
  let [updatedData, setUpdatedData] = useState([]);
  const [editingRows, setEditingRows] = useState({});
  const [openSnackbar, setOpenSnackbar] = useState(false);

  const fetchData = () => {
    const response = JSON.parse(localStorage.getItem("RuleData"));
    let filteredData;

    // Apply category-based filtering
    if (toggle_Rule.toggle_Rule === "Custom Rules") {
      filteredData = response.filter((rule) => rule.Identifier === "Custom");
    } else {
      filteredData =
        toggle_Rule.toggle_Rule === "All rules"
          ? response
          : response.filter(
              (rule) => rule.Category === toggle_Rule.toggle_Rule
            );
    }

    // Now filter the data based on the searchTerm
    if (searchTerm) {
      filteredData = filteredData.filter((rule) => {
        return rule.Name.toLowerCase().includes(searchTerm.toLowerCase());
      });
    }

    setData(filteredData);
  };
  // window.location.reload();
  useEffect(() => {
    fetchData();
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
      const response = await fetch("http://localhost:7000/update_rule", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ updates }),
      });
      if (!response.ok) {
        throw new Error("Failed to update data");
      }
      functionFetch();
      fetchData();
    } catch (error) {
      console.error("Error updating data:", error);
    }
  };

  // const cellStyle = {
  //   padding: "0.5rem",
  //   // border: "1px solid #dee2e6", // Original might be something like this
  //   border: "1px solid #dee2e6", // Keep top/bottom if needed from gridlines
  //   borderLeft: 'none',        // Remove left border
  //   borderRight: 'none',       // Remove right border
  //   textAlign: "left",
  // };

  const handleToggleChange = (rowData) => {
    // rowData with updated/toggled rowData value
    const updatedRowData = { ...rowData, Action: rowData.Action === 1 ? 0 : 1 };

    // Data from LocalStorage
    let DataFromLC = JSON.parse(localStorage.getItem("RuleData")) || [];
    console.log(`old Data ---->`, DataFromLC);
  

    // newData -> updating DataFromLC with updatedRowData
    let newData=DataFromLC.map((elem)=>
    {
      if(elem.Id===updatedRowData.Id)
      {
        return updatedRowData;
      }
      return elem;
    })
    console.log(`new Data ---->`, newData);

    // Save the updated data to localStorage
    localStorage.setItem("RuleData", JSON.stringify(newData));
    
    setData(newData);
    
  };

  const handleSubmit = () => {
    // Call the update API with the updated data
    UpdateData();

    // Clear the updated data after submission
    // setUpdatedData([]);

    functionFetch();

    // Show the confirmation snackbar
    setOpenSnackbar(true);
  };

  const BlockerRuleBodyTemplate = (rowData) => 
    {
      // console.log(`rowData`,rowData);
      return (
      <Switch
      checked={rowData.Action === 1 ? true : false}
      onChange={() => handleToggleChange(rowData)}
      sx={{
        "& .MuiSwitch-switchBase.Mui-checked": {
          color: "#7F0717",
        },
        "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": {
          backgroundColor: "#7F0717",
        },
      }}
    />)
    };

  const onChangeHandler=()=>
  {
    
  }

  const actionBodyTemplate = (rowData) => (
    <WeightageComponent
    // in the future initialActive will be weightage value
      initialActive={rowData.weightage}
      // initialWt={0}
      ruleObj={rowData}
      onChange={onChangeHandler}
    />
  );

  const cellStyle = {
    // border: "0.5px solid #E9ECEF",
    // borderRadius: "2px",
    padding: "8px",
    margin: "2px",
    marginInline: "auto",
    textAlign: "center",
  };

  const headerStyle = {
    textAlign: "center",
    padding: "10px",
    backgroundColor: "#ffffff",
    zIndex: "1",
  };

  const categoryBodyTemplate=(rowData)=>
  {
    return <p style={{color:rowData.Weightage === 0 ? "#ADA9A9" : "#666666" }}>{rowData.Category}</p>
  }

  const IdentifierBodyTemplate=(rowData)=>
    {
      return <p style={{color:rowData.Weightage === 0 ? "#ADA9A9" : "#666666" }}>{rowData.Identifier}</p>
    }

  const NameBodyTemplate=(rowData)=>
      {
        return <p style={{color:rowData.Weightage === 0 ? "#ADA9A9" : "#666666" }}>{rowData.Name}</p>
      }

  return (
    <Box>
      <Box
        sx={{
          padding: 2,
          backgroundColor: "#ffffff",
          boxShadow: 1,
        }}
      >
        <style>
          {`
            .p-datatable .p-column-header-content {
              display: flex;
              justify-content: center;
            }
          `}
        </style>
        <DataTable
          value={data}
          paginator={false}
          // showGridlines={true}
          showGridlines={false} 
          scrollable
          scrollHeight="420px"
          editingRows={editingRows}
          onRowEditChange={(e) => setEditingRows(e.data)}
          editMode="cell"
          style={{
            width: "100%",
            borderCollapse: "separate", 
            borderSpacing: "0px", 
            border: "0px solid red",
            minHeight: "420px",
          }}
        >
          <Column
            field="Category"
            header="Category"
            style={cellStyle}
            headerStyle={headerStyle}
            body={categoryBodyTemplate}
            sortable
       
          />
          <Column
            field="Identifier"
            header="Identifier"
            style={cellStyle}
            headerStyle={headerStyle}
            body={IdentifierBodyTemplate}
            sortable
          />
          <Column
            field="Name"
            header="Name"
            style={cellStyle}
            headerStyle={headerStyle}
            sortable
            body={NameBodyTemplate}
          />

          <Column
            header={<WeightageTextUI />}
            body={actionBodyTemplate}
            style={cellStyle}
            headerStyle={headerStyle}
          />
          <Column
            header="Blocker Rule"
            body={BlockerRuleBodyTemplate}
            style={cellStyle}
            headerStyle={headerStyle}
          />
        </DataTable>
      </Box>
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          padding: 2,
          backgroundColor: "#ffffff",
          borderRadius: "0 0 20px 20px",
          boxShadow: 1,
        }}
      >
        <Button
          onClick={handleSubmit}
          sx={{
            border: "none",
            color: "#ffffff",
            fontSize: "15px",
            fontWeight: "600",
            lineHeight: "21px",
            // padding:"10px",
            bgcolor: "#156E2D",
            ml: "20px",
            height: "40px",
            borderRadius: "10px",
            // "&:hover": {
            //   color: "white",
            //   bgcolor: "green",
            //   border: "2px solid white",
            // },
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
