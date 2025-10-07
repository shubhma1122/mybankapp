import React from "react";
import InfoComp from "../../SharedComponents/InfoComp";
import infoIcon from "../../../Assests/infoIcon.svg";

export const CategoryCellRenderer = (params) => {
  return (
    <p
      style={{
        margin: "0px",
        paddingLeft: "8px",
        fontSize: "14px",
        color: "#626262",
      }}
    >
      {params.value}
    </p>
  );
};

export const IdentifierCellRenderer = (params) => {
  return (
    <p style={{ margin: "0px", fontSize: "14px", color: "#626262" }}>
      {params.data.isCustom ? "Custom" : "Default"}
    </p>
  );
};

export const SubCategoryCellRenderer = (params) => {
  return (
    <p style={{ margin: "0px", fontSize: "14px", color: "#626262" }}>
      {params.value}
    </p>
  );
};

export const NameCellRenderer = (params) => {
  return (
    <InfoComp color="#626262" rowData={params.data} infoIconSrc={infoIcon} />
  );
};

export const ScoreCellRenderer = (params) => {
  const decideColor = (val) => {
    if (val >= 90) {
      return "#C60000";
    } else if (val >= 70 && val < 90) {
      return "#FE0000";
    } else if (val >= 50 && val < 70) {
      return "#F7BA00";
    } else if (val >= 40 && val < 50) {
      return "#91D14D";
    } else {
      return "#01AE4D";
    }
  };

  return (
    <div
      style={{
        margin: "0px",
        background: decideColor(params.value),
        height: "100%",
        width: "100%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        color: "white",
      }}
    >
      <p style={{ margin: "0px", fontSize: "14px" }}>{params.value}</p>
    </div>
  );
};

// Updated ValueCellRenderer for content-fit height
export const ValueCellRenderer = (params) => {
  if (Array.isArray(params.value) && params.value.length > 0) {
    const displayItems = params.value;

    return (
      <div
        style={{
          padding: "4px",
          fontSize: "14px",
          lineHeight: "1.2",
          width: "100%",
          wordBreak: "break-word",
          minHeight: "35px", // Ensure minimum height
          maxHeight: "250px", // Respect maximum height
          overflowY: "auto", // Scroll if content exceeds max height
        }}
      >
        {displayItems.map((item, index) => (
          <div
            key={index}
            style={{
              marginBottom: "3px",
              whiteSpace: "normal",
              textAlign: "left",
              border: "1px solid #eee",
              padding: "2px 4px",
              borderRadius: "2px",
              backgroundColor: "#f9f9f9",
              wordWrap: "break-word",
            }}
          >
            • {JSON.stringify(item)}
          </div>
        ))}
      </div>
    );
  }

  // Handle non-arrays
  const displayValue =
    params.value === "" || params.value == null
      ? "-"
      : typeof params.value === "object"
        ? JSON.stringify(params.value)
        : String(params.value);

  return (
    <div
      style={{
        minHeight: "35px", // Minimum height for consistency
        display: "flex",
        justifyContent: "flex-start",
        alignItems: "center",
        padding: "4px",
      }}
    >
      <span
        style={{
          fontSize: "14px",
          textAlign: "left",
          whiteSpace: "wrap",
          wordBreak: "break-all",
          color: "#626262",
        }}
      >
        {displayValue}
      </span>
    </div>
  );
};
