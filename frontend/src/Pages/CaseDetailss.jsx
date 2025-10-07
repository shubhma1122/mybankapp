import React from "react";
import CaseManagerDetails from "../Components/CaseManager/CaseManagerDetails";
import Bg from "../Assests/RuleEngineBg.png";
// import BlueBg from "../Assests/blueBackground.svg";
import RuleEngineGreen from "../Assests/RuleEngineGreen.svg";

export default function CaseDetails() {
  return (
    <div
      style={{
        backgroundImage: `url(${RuleEngineGreen})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
        height: "92.8vh",
        paddingTop: "30px",
        paddingBottom: "10px",
      }}
    >
      <CaseManagerDetails />
    </div>
  );
}
