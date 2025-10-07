import React from "react";
import { Button } from "@mui/material";

const CaseActionButtons = ({
  caseData,
  openDialog,
  handleFreezeClick,
  handlePassClick,
  handleHoldClick,
}) => {
  return (
    <>
      <Button
        sx={{
          marginTop: "10px",
          bgcolor: caseData.status === "Closed" ? "#F3919E" : "#C60000",
          color: "#FFFFFF",
          fontSize: "14px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          width: "100%",
          fontWeight: "bold",
          "&:hover": {
            background:
              "linear-gradient(0deg, rgba(0, 0, 0, 0.20) 0%, rgba(0, 0, 0, 0.20) 100%), #C60000",
            boxShadow: "0px 4px 4px 0px rgba(0, 0, 0, 0.10)",
          },
          marginBottom: "5px",
          "&.Mui-disabled": {
            color: "#FFFFFF",
          },
        }}
        onClick={() =>
          openDialog(handleFreezeClick, {
            label: "Confirm Freeze ? ",
            labelCSS: { color: "#C60000", fontSize: "20px" },
            value: "Note that this action cannot be undone.",
          })
        }
        disabled={caseData.status === "Closed"}
      >
        FREEZE
      </Button>
      <Button
        sx={{
          bgcolor: caseData.status === "Closed" ? "#E1F7E8" : "#156E2D",
          color: "#FFFFFF",
          fontSize: "14px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          width: "100%",
          "&:hover": {
            background:
              "linear-gradient(0deg, rgba(0, 0, 0, 0.40) 0%, rgba(0, 0, 0, 0.40) 100%), #156E2D",
            boxShadow: "0px 4px 4px 0px rgba(0, 0, 0, 0.10)",
          },
          fontWeight: "bold",
          marginBottom: "5px",
          "&.Mui-disabled": {
            color: "#FFFFFF",
          },
        }}
        onClick={() =>
          openDialog(handlePassClick, {
            label: "Confirm Pass ?",
            labelCSS: { color: "#01AE4D", fontSize: "20px" },
            value: "Note that this action cannot be undone.",
          })
        }
        disabled={caseData.status === "Closed"}
      >
        PASS
      </Button>
      <Button
        sx={{
          bgcolor: caseData.status === "Closed" ? "#D8D8D8" : "#7D7B7B",
          color: "#FFFFFF",
          fontSize: "14px",
          display: "flex",
          justifyContent: "center",
          "&:hover": {
            background:
              "linear-gradient(0deg, rgba(0, 0, 0, 0.40) 0%, rgba(0, 0, 0, 0.40) 100%), #7D7B7B",
            boxShadow: "1px solid rgba(220, 220, 220, 0.95)",
          },
          alignItems: "center",
          width: "100%",
          fontWeight: "bold",
          marginBottom: "15px",
          "&.Mui-disabled": {
            color: "#FFFFFF",
          },
        }}
        onClick={() =>
          openDialog(handleHoldClick, {
            label: "Confirm Hold ? ",
            labelCSS: { color: "#7D7B7B", fontSize: "20px" },
            value: "You can come back to this case and freeze / pass it.",
          })
        }
        disabled={
          caseData.status === "Closed" || caseData.status == "In-Progress"
        }
      >
        HOLD
      </Button>
    </>
  );
};

export default CaseActionButtons;
