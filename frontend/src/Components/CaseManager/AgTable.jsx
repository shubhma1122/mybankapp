import React from 'react';
import InfoComp from "../RuleEngine/InfoComp";
import infoIcon from "../../Assests/infoIcon.svg"

export const CategoryCellRenderer = (params) => {
  return <p style={{ margin: "0px" }}>{params.value}</p>;
};

export const IdentifierCellRenderer = (params) => {
  return (
    <p style={{ margin: "0px" }}>
      {params.data.isCustom ? "Custom" : "Default"}
    </p>
  );
};

 export const SubCategoryCellRenderer = (params) => {
  return <p style={{ margin: "0px" }}>{params.value}</p>;
};

export const NameCellRenderer = (params) => {
  return <InfoComp rowData={params.data} infoIconSrc={infoIcon} />;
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
        color: "white"
      }}
    >
      <p style={{ margin: "0px" }}>{params.value}</p>
    </div>
  );
};


// AgTable.jsx
export const ValueCellRenderer = (params) => {
  if (Array.isArray(params.value)) {
    // Limit display to prevent excessive height
    const maxItems = 10;
    const displayItems = params.value.slice(0, maxItems);
    const hasMore = params.value.length > maxItems;
    
    return (
      <div style={{
        padding: "4px",
        fontSize: "10px",
        lineHeight: "1.2",
        maxHeight: "60px",
        overflow: "hidden",
        width: "100%"
      }}>
        {displayItems.map((item, index) => (
          <div key={index} style={{
            marginBottom: "2px",
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
            maxWidth: "100%",
            textAlign:"left"
          }}>
            • {item}
          </div>
        ))}
        {hasMore && (
          <div style={{
            color: "#666",
            fontStyle: "italic",
            fontSize: "10px"
          }}>
            +{params.value.length - maxItems} more...
          </div>
        )}
      </div>
    );
  }
  
  const displayValue = params.value === "" ? "-" : JSON.stringify(params.value);
  return (
    <div style={{
      height: "100%",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      padding: "4px"
    }}>
      <span style={{ fontSize: "10px" }}>{displayValue}</span>
    </div>
  );
};


