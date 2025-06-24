import React from "react";
import { Box } from "@mui/material";
import SliderTabButton from "../../SharedComponents/TabSwitch";

const CaseHeader = ({ navigate, caseData, stylesRiskCategorization }) => {
  return (
    <>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <SliderTabButton />
        <p style={{ fontSize: "1.26vh", color: "#757575" }}>
          <span
            style={{ cursor: "pointer", fontSize: "1.26vh" }}
            onClick={() => navigate(`/casesummary`)}
          >
            Case Summary
          </span>{" "}
          /{" "}
          <span
            style={{ cursor: "pointer", fontSize: "1.26vh" }}
            onClick={() => navigate(`/casemanager`)}
          >
            Case List
          </span>{" "}
          / Case Details
        </p>
      </Box>

      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBlock: "15px",
        }}
      >
        <p
          style={{
            fontSize: "3.77vh",
            margin: "0px",
            fontWeight: "bold",
            flexGrow: "1",
            textAlign: "left",
          }}
        >
          Case Details
        </p>

        <div
          style={{
            whiteSpace: "nowrap",
            display: "flex",
            height: "45px",
            gap: "10px",
          }}
        >
          <div>
            <p
              style={{
                marginBlock: "0px",
                fontSize: "1.26vh",
                textAlign: "left",
                fontWeight: "bold",
              }}
            >
              LEAD NUMBER
            </p>
            <p
              style={{
                marginBlock: "0px",
                fontSize: "24px",
                fontWeight: "bold",
              }}
            >
              {caseData.leadId}
            </p>
          </div>
          <div
            style={{
              fontSize: "15px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              background:
                stylesRiskCategorization[`${caseData.riskCategory}`]
                  .backgroundColor,
              color: "white",
              width: "45px",
              height: "45px",
              borderRadius: "1000px",
            }}
          >
            <p>{caseData.riskCategory}</p>
          </div>
        </div>
      </Box>
    </>
  );
};

export default CaseHeader;
