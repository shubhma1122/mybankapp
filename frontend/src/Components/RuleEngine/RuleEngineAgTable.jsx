// RuleEngineAgTable.jsx
import React from 'react';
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

export const CategoryCellRenderer = (params) => {
  return (
    <p
      style={{
        fontWeight: "bold",
        color: params.data.weightage === 0 ? "#ADA9A9" : "#666666",
        fontSize: "14px",
        margin: "0px",
      }}
    >
      {params.value}
    </p>
  );
};

export const IdentifierCellRenderer = (params) => {
  return (
    <p
      style={{
        fontWeight: "bold",
        color: params.data.weightage === 0 ? "#ADA9A9" : "#666666",
        fontSize: "14px",
        margin: "0px"
      }}
    >
      {params.data.isCustom ? "Custom" : "Default"}
    </p>
  );
};

export const NameCellRenderer = (params) => {
  return <InfoComp rowData={params.data} infoIconSrc={infoIcon} />;
};

export const WeightageCellRenderer = (params) => {
  // You'll need to pass these functions from the parent component
  const { onChangeHandler } = params.context || {};
  
  return (
    <Slider
      key={`slider-${params.data.id}-${params.data.weightage}`}
      initialWt={params.data.weightage}
      ruleObj={params.data}
      onChangeHandler={onChangeHandler}
    />
  );
};

export const BlockerRuleCellRenderer = (params) => {
  // You'll need to pass this function from the parent component
  const { handleToggleChange } = params.context || {};
  
  return (

    <box sx={{paddingBlock:"20px"}}>

    <Switch
      size="small"
      checked={params.data.blocker}
      onChange={() => handleToggleChange && handleToggleChange(params.data)}
      sx={{
          "& .MuiSwitch-switchBase.Mui-checked": { color: "#7F0717" },
          "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": {
              backgroundColor: "#7F0717",
            },
        }}
        />
        </box>
  );
};

export const ActionsCellRenderer = (params) => {
  // You'll need to pass these functions and role from the parent component
  const { deleteRule, setOpenDialog, setRuleSelectedForEditting, role } = params.context || {};
  
  return (
    <div style={{ display: "flex", gap: 5 }}>
      {role === "Admin" ? (
        <>
          <SmallIconButton
            aria-label="delete"
            onClick={() => deleteRule && deleteRule(params.data.id)}
          >
            <img src={deleteIcon} alt="Delete" />
          </SmallIconButton>

          <SmallIconButton
            aria-label="edit"
            onClick={() => {
              setOpenDialog && setOpenDialog(true);
              setRuleSelectedForEditting && setRuleSelectedForEditting(() => params.data);
            }}
          >
            <img src={editIcon} alt="Edit" />
          </SmallIconButton>
        </>
      ) : (
        <p style={{ width: "100%", textAlign: "center", margin: "0px" }}> </p>
      )}
    </div>
  );
};
