import React from "react";
import CaseManagerDetails from "../Components/CaseManager/CaseManagerDetails";
import Bg from "../Assests/RuleEngineBg.png";

export default function CaseDetails() {
  return (
    <div
      style={{
        backgroundImage: `url(${Bg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
        minHeight: "104vh",
        marginTop: "-100px",
        paddingTop: "110px",
      }}
    >
      <CaseManagerDetails />
    </div>
  );
}
