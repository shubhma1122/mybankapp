import React from "react";
import { Dialog, Button } from "@mui/material";

const ConfirmationDialog = ({
  dialogOpen,
  closeDialog,
  handleConfirm,
  dialogMessage,
}) => {
  return (
    <Dialog
      open={dialogOpen}
      onClose={closeDialog}
      PaperProps={{
        sx: {
          width: "360px",
          height: "190px",
          bgcolor: "#FFF",
          borderRadius: "16x",
          paddingInline: "36px",
          paddingTop: "30px",
        },
      }}
    >
      <p
        style={{
          ...dialogMessage.labelCSS,
          margin: "0px",
          marginBottom: "10px",
          fontSize: "20px",
        }}
      >
        {dialogMessage.label}
      </p>
      <p style={{ fontSize: "14px", margin: "0px", marginBottom: "20px" }}>
        {dialogMessage.value}
      </p>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <Button
          onClick={closeDialog}
          sx={{
            backgroundColor: "#EFEFF0",
            height: "40px",
            width: "130px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            color: "#666666",
            fontSize: "14px",
          }}
        >
          <p>Cancel</p>
        </Button>
        <Button
          onClick={handleConfirm}
          sx={{
            backgroundColor: "#666666",
            height: "40px",
            width: "130px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            color: "#FFFFFF",
            fontSize: "14px",
          }}
        >
          <p>Confirm</p>
        </Button>
      </div>
    </Dialog>
  );
};

export default ConfirmationDialog;
