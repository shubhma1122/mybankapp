import React from "react";
import CaseActionButtons from "../CaseActionButtons";
import CaseNotes from "../CaseNotes";
import {Button} from "@mui/material"

const CaseAside = ({
  xy,
  asideCaseDetails,
  caseData,
  openDialog,
  handleFreezeClick,
  handlePassClick,
  handleHoldClick,
  caseNote,
  setCaseNote,
  setToggleGraph,
  graphState
}) => {
  const renderAside = () => {
    return asideCaseDetails.map((ele, index) => {
      return (
        <div key={index}>
          <p
            style={{ marginBlock: "0px", fontSize: "12px", textAlign: "left" }}
          >
            {ele.label}
          </p>
          <p
            style={{
              marginBlock: "0px",
              fontSize: "14px",
              fontWeight: "bold",
              textAlign: "left",
            }}
          >
            {ele.ans}
          </p>
        </div>
      );
    });
  };

  return (
    <aside
      style={{
        padding: "15px",
        width: xy.x < 800 ? "250px" : "290px",
        border: "1px solid #DEDEDE",
        borderRadius: "10px",
        height: "calc( 82vh - 177px )",
        overflow: "auto",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "15px",
          marginBottom: "15px",
        }}
      >
        {renderAside()}
      </div>

      <Button
        sx={{
          marginTop: "10px",
          bgcolor: caseData.status === "Closed" ? "green" : "white",
          color: "#FFFFFF",
          fontSize: "14px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          width: "100%",
          fontWeight: "bold",
          "&:hover": {
            background:
              "linear-gradient(0deg, rgba(0, 0, 0, 0.20) 0%, rgba(0, 0, 0, 0.20) 100%), #00712D",
            boxShadow: "0px 4px 4px 0px rgba(0, 0, 0, 0.10)",
          },
          marginBottom: "10px",
          "&.Mui-disabled": {
            color: "#FFFFFF",
          },
        }}
        onClick={() =>setToggleGraph()}
        // disabled={caseData.status === "Closed"}
      >
        Relationship Graph
      </Button>

      <CaseNotes
        caseNote={caseNote}
        setCaseNote={setCaseNote}
        caseData={caseData}
      />

      <CaseActionButtons
        caseData={caseData}
        openDialog={openDialog}
        handleFreezeClick={handleFreezeClick}
        handlePassClick={handlePassClick}
        handleHoldClick={handleHoldClick}
      />
    </aside>
  );
};

export default CaseAside;