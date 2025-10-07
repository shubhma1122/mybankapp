import CaseManagerDetails from "../../Components/CaseManager/CaseManagerDetails";
import RuleEngineGreen from "../../Assests/RuleEngineGreen.svg";
import CaseDetailsComponent from "../../Components/CaseDetails/CaseDetailsComponent";

const CaseDetailsView = () => {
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
      <CaseDetailsComponent />
    </div>
  );
};

export default CaseDetailsView;
