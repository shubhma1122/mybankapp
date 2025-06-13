import React from "react";
import CaseActionButtons from "../CaseActionButtons";
import CaseNotes from "../CaseNotes";

const CaseAside = ({ 
  xy, 
  asideCaseDetails, 
  caseData, 
  openDialog, 
  handleFreezeClick, 
  handlePassClick, 
  handleHoldClick,
  caseNote,
  setCaseNote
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

      <CaseActionButtons 
        caseData={caseData}
        openDialog={openDialog}
        handleFreezeClick={handleFreezeClick}
        handlePassClick={handlePassClick}
        handleHoldClick={handleHoldClick}
      />

      <CaseNotes 
        caseNote={caseNote}
        setCaseNote={setCaseNote}
        caseData={caseData}
      />
    </aside>
  );
};

export default CaseAside;