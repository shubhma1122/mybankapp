export const CaseNumberCellRenderer = (params) => {
  return (
    <span
      style={{
        textAlign: "center",
        paddingLeft: "8px",
        fontWeight: "bold",
        color: "#4A4A4A",
        fontFamily: "Mulish !important",
      }}
    >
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
    <span
      style={{
        fontWeight: "bold",
        color: "#4A4A4A",
        fontFamily: "Mulish !important",
      }}
    >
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
    <span
      style={{
        fontWeight: "bold",
        color: "#4A4A4A",
        fontFamily: "Mulish !important",
      }}
    >
      {params.value}
    </span>
  );
};

export const ActionCellRenderer = (params) => {
  const { bodyActionJSX } = params.context || {};
  return bodyActionJSX
    ? bodyActionJSX(params.data, +params.node.id)
    : params.value;
};

export const DefaultCellRenderer = (params) => {
  return (
    <span
      style={{
        color: "#4A4A4A",
        textAlign: "center",
        fontWeight: "800",
        fontFamily: "Mulish !important",
      }}
    >
      {params.value}
    </span>
  );
};
