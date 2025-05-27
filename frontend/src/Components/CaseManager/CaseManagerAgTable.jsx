import React from 'react';
import { Button } from "@mui/material";

export const CaseNumberCellRenderer = (params) => {
  return (
    <span style={{ textAlign: "center" }}>
      {params.value}
    </span>
  );
};

export const RiskCategoryCellRenderer = (params) => {
  const { renderRiskCategory } = params.context || {};
  return renderRiskCategory ? renderRiskCategory(params.data) : params.value;
};

export const DateCellRenderer = (params) => {
  const { formatDateToLocal } = params.context || {};
  return (
    <span>
      {formatDateToLocal ? formatDateToLocal(params.value) : params.value}
    </span>
  );
};

export const CountdownCellRenderer = (params) => {
  const { Countdown } = params.context || {};
  return Countdown ? (
    <Countdown
      createdTime={params.data.createdTime}
      status={params.data.status}
    />
  ) : (
    <span>{params.value}</span>
  );
};

export const ActionCellRenderer = (params) => {
  const { bodyActionJSX } = params.context || {};
  return bodyActionJSX ? bodyActionJSX(params.data) : params.value;
};

export const DefaultCellRenderer = (params) => {
  return (
    <span style={{ textAlign: "center" }}>
      {params.value}
    </span>
  );
};
