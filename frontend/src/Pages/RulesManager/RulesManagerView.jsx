import React from "react";
import { Box, CircularProgress, Typography } from "@mui/material";
import Bg from "../../Assests/RuleEngineBg.png";
import RuleEngineGreen from "../../Assests/RuleEngineGreen.svg";
import RuleEngineSection1 from "../../Components/RulesManager/RulesManagerSection1";
import RuleEngineSection2 from "../../Components/RulesManager/RulesManagerSection2";
// import RuleEngineSection2 from "../../Components/RuleEngine/RuleEngineSection2";
import bargadLogoTransparent from "../../Assests/bargadLogoTransparent.svg";

export default function RulesManagerView({
  // State
  refresh,
  loading,
  isInitialLoad,
  data,
  openDialog,
  ruleSelectedForEditting,
  role,
  listOfCategories,

  // Setters
  setRefresh,
  setLoading,
  setIsInitialLoad,
  setData,
  setOpenDialog,
  setRuleSelectedForEditting,
  setRole,
  setListOfCategories,

  // Refs
  originalData,
  allRules_LookUp,
  allCategory_LookUp,

  // Functions
  fetchData,
  logoutHandler,
  initializeDataStructure,
  getValueForButton,
  getCookieValue,

  // Navigation
  navigate,
}) {
  return (
    <Box
      sx={{
        width: "100vw",
        height: "92.8vh",
        // backgroundImage: `url(${BlueBg})`,
        backgroundImage: `url(${RuleEngineGreen})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
        display: "flex",
        flexDirection: "column",
        // paddingTop: "100px",
        // marginTop: "-75px",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
      }}
    >
      {openDialog && (
        <Box
          onClick={() => {
            setOpenDialog((prev) => !prev);
            setRuleSelectedForEditting(null);
          }}
          sx={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0,0,0,0.8)",
            zIndex: 800, // Ensures it's above the background but below content
          }}
        />
      )}
      {loading ? (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "100%",
          }}
        >
          <CircularProgress />
        </Box>
      ) : (
        <Box
          sx={{
            backgroundColor: "white",
            width: "87vw",
            paddingInline: "1vw",
            borderRadius: "20px",
            paddingBlock: "2vh",
            height: "82vh",
            // overflow: "hidden",
            position: "relative",
          }}
        >
          <RuleEngineSection1 data={data} allRules_LookUp={allRules_LookUp} />
          <RuleEngineSection2
            role={role}
            listOfCategories={listOfCategories}
            setOpenDialog={setOpenDialog}
            openDialog={openDialog}
            data={data}
            setData={setData}
            functionFetch={fetchData}
            setRuleSelectedForEditting={setRuleSelectedForEditting}
            ruleSelectedForEditting={ruleSelectedForEditting}
            fetchData={fetchData}
            // AG TABLE Optimizaton Props
            allRules_LookUp={allRules_LookUp}
            allCategory_LookUp={allCategory_LookUp}
            originalData={originalData}
          />
          <img
            src={bargadLogoTransparent}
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
}
