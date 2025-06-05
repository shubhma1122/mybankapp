import React, { memo, useCallback } from "react";
import { Switch, IconButton } from "@mui/material";
import { styled } from "@mui/material/styles";
import deleteIcon from "../../Assests/deleteIcon.svg";
import editIcon from "../../Assests/editIcon.svg";
import Slider from "../Slider";
import InfoComp from "./InfoComp";
import infoIcon from "../../Assests/infoIcon.svg";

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

// OPTIMIZED: Added memo to prevent unnecessary re-renders
export const CategoryCellRenderer = memo((params) => {
  return (
    <p
      style={{
        fontWeight: "bold",
        color: params.data.weightage === 0 ? "#ADA9A9" : "#666666",
        fontSize: "14px",
        margin: "0px",
        fontFamily:'Mulish',
        fontWeight:800
      }}
    >
      {params.value}
    </p>
  );
});

// OPTIMIZED: Added memo
export const IdentifierCellRenderer = memo((params) => {
  return (
    <p
      style={{
        fontWeight: "bold",
        color: params.data.weightage === 0 ? "#ADA9A9" : "#666666",
        fontSize: "14px",
        margin: "0px",
        fontFamily:'Mulish',
        fontWeight:800
      }}
    >
      {params.data.isCustom ? "Custom" : "Default"}
    </p>
  );
});

// OPTIMIZED: Added memo
export const NameCellRenderer = memo((params) => {
  return <InfoComp rowData={params.data} infoIconSrc={infoIcon} />;
});

// OPTIMIZED: Added memo and stable key
export const WeightageCellRenderer = memo((params) => {
  const { onChangeHandler } = params.context || {};

  return (
    <Slider
      key={params.data.id} // More stable key
      initialWt={params.data.weightage}
      ruleObj={params.data}
      onChangeHandler={onChangeHandler}
    />
  );
});

// OPTIMIZED: Added memo and useCallback for event handler
export const BlockerRuleCellRenderer = memo((params) => {
  const { handleToggleChange } = params.context || {};

  // Memoize the callback to prevent recreation on every render
  const handleChange = useCallback(() => {
    if (handleToggleChange) {
      handleToggleChange(params.data);
    }
  }, [handleToggleChange, params.data.id]); // Only recreate if ID changes

  return (
    <Switch
      size="small"
      checked={params.data.blocker}
      onChange={handleChange}
      sx={{
        "& .MuiSwitch-switchBase.Mui-checked": { color: "#7F0717" },
        "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": {
          backgroundColor: "#7F0717",
        },
      }}
    />
  );
});

// OPTIMIZED: Added memo and useCallback for both event handlers
export const ActionsCellRenderer = memo((params) => {
  const { deleteRule, setOpenDialog, setRuleSelectedForEditting, role } =
    params.context || {};

  // Memoize delete handler
  const handleDelete = useCallback(() => {
    if (deleteRule) {
      deleteRule(params.data.id);
    }
  }, [deleteRule, params.data.id]);

  // Memoize edit handler
  const handleEdit = useCallback(() => {
    if (setOpenDialog && setRuleSelectedForEditting) {
      setOpenDialog(true);
      setRuleSelectedForEditting(params.data);
    }
  }, [setOpenDialog, setRuleSelectedForEditting, params.data.id]);

  return role === "Admin" ? (
    <div style={{ display: "flex", width:"100%" , gap:"10px" , paddingRight:"10px"}}>
      <div>
        <SmallIconButton aria-label="delete" onClick={handleDelete}>
          <img src={deleteIcon} alt="Delete" />
        </SmallIconButton>
      </div>
      <div>
        <SmallIconButton aria-label="edit" onClick={handleEdit}>
          <img src={editIcon} alt="Edit" />
        </SmallIconButton>
      </div>
    </div>
  ) : (
    <p style={{ width: "100%", textAlign: "center", margin: "0px" }}> </p>
  );
});
