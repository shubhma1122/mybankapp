import { Box } from "@mui/material";
import CaseManagerSection2 from "../../Components/CaseManager/CaseManagerSection2";
import CaseListComponent from "../../Components/CaseList/CaseListComponent";
import RuleEngineGreen from "../../Assests/RuleEngineGreen.svg";
import bargadLogoTransparent from "../../Assests/bargadLogoTransparent.svg";

const CaseManagerView = ({
  isLoading,
  casesData,
  filteredData,
  setFilteredData,
  riskFilter,
  setRiskFilter,
  statusFilter,
  setStatusFilter,
  searchParams,
  setSearchParams,
  timer,
  setTimer,
  autoRefresh,
  setAutoRefresh,
  windowSize,
}) => {
  return (
    <Box
      sx={{
        width: "100%",
        height: "92.8vh",
        backgroundImage: `url(${RuleEngineGreen})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        paddingTop: "40px",
      }}
    >
      {isLoading ? (
        <div>Loading...</div>
      ) : (
        <Box
          sx={{
            backgroundColor: "white",
            width: windowSize.x > 1200 ? "87vw" : "92vw",
            paddingInline: "1vw",
            borderRadius: "20px",
            paddingBlock: "2vh",
            height: "82vh",
            position: "relative",
          }}
        >
          <CaseListComponent
            riskFilter={riskFilter}
            filteredData={filteredData}
            setRiskFilter={setRiskFilter}
            setStatusFilter={setStatusFilter}
            statusFilter={statusFilter}
            casesData={casesData}
            setFilteredData={setFilteredData}
            searchParams={searchParams}
            setSearchParams={setSearchParams}
            timer={timer}
            setTimer={setTimer}
            autoRefresh={autoRefresh}
            setAutoRefresh={setAutoRefresh}
          />
          <img
            src={bargadLogoTransparent}
            alt="Bargad Logo"
            style={{
              position: "absolute",
              bottom: "-3%",
              right: "0%",
              height: "1.57vh",
            }}
          />
        </Box>
      )}
    </Box>
  );
};

export default CaseManagerView;
