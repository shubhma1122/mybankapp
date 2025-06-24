import React from "react";
import { TextField } from "@mui/material";

const CaseNotes = ({ caseNote, setCaseNote, caseData }) => {
  return (
    <TextField
      fullWidth
      multiline
      rows={6}
      placeholder="Enter comments/reason"
      required
      value={caseNote}
      onChange={(e) => setCaseNote(e.target.value)}
      disabled={caseData.status === "Closed"}
      sx={{
        bgcolor: "#FAFAFA",
        fontSize: "12px",
        fontFamily: "Mulish",
        "& .MuiOutlinedInput-root": {
          "& fieldset": {
            borderColor: "#F1F1F1 !important",
          },
          "&:hover fieldset": {
            borderColor: "#F1F1F1 !important",
          },
          "&.Mui-focused fieldset": {
            borderColor: "#F1F1F1 !important",
          },
          "&.Mui-disabled fieldset": {
            borderColor: "#F1F1F1 !important",
          },
        },
      }}
    />
  );
};

export default CaseNotes;
