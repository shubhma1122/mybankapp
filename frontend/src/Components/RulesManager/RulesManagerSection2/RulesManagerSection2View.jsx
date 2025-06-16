import React from "react";
import {
  Box,
  Button,
} from "@mui/material";
import DownloadIcon from "@mui/icons-material/Download";
import RuleEngineSection3 from "../RulesManagerSection3";
import SearchBox from "../../SharedComponents/SearchBox";
import TabsComponent from "../../SharedComponents/TabsComponent";
import AddRuleDialogBox from "../../RulesManager/AddRuleDialogBox";

/*  PURE PRESENTATIONAL – identical JSX / styles  */
const RulesManagerSection2View = ({
  /* props from container */
  functionFetch,
  setOpenDialog,
  openDialog,
  data,
  setData,
  setRuleSelectedForEditting,
  ruleSelectedForEditting,
  listOfCategories,
  fetchData,
  role,
  allRules_LookUp,
  allCategory_LookUp,
  originalData,

  parentContainerForTabs,
  searchTerm,
  setSearchTerm,
  selectedRule,
  setSelectedRule,
  navigate,
}) => {
  return (
    <Box style={{ height: "calc( 63vh - 15px )" }}>
      {/* ─────────────────  TOP BAR  ───────────────── */}
      <Box>
        <Box
          sx={{
            display: "flex",
            flexWrap: "nowrap",
            marginTop: "10px",
          }}
        >
          {/* Tabs */}
          <div
            ref={parentContainerForTabs}
            style={{ width: "calc(100% - 303px)" }}
          >
            <TabsComponent
              parentRef={parentContainerForTabs}
              setSelectedTab={setSelectedRule}
              tabs={listOfCategories}
              selectedTab={selectedRule}
            />
          </div>

          {/* Search + Add Rule */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
              width: "303px",
              justifyContent: "right",
            }}
          >
            <SearchBox
              setSearchTerm={setSearchTerm}
              searchTerm={searchTerm}
            />
            {role === "admin" && (
              <Button
                variant="outlined"
                onClick={() => setOpenDialog(true)}
                sx={{
                  border: "none",
                  height: "32px",
                  color: "#FFFFFF",
                  fontSize: "15px",
                  fontWeight: 600,
                  lineHeight: "21px",
                  px: 2,
                  py: 1,
                  borderRadius: "6px",
                  backgroundColor: "#156E2D",
                  "&:hover": {
                    backgroundColor: "#009F25",
                    boxShadow: "0px 4px 13px 0px rgba(0, 0, 0,0.25)",
                  },
                  "&.Mui-disabled": {
                    color: "#FFFFFF",
                    opacity: 0.5,
                    backgroundColor: "#364372",
                  },
                }}
              >
                Add Rule
              </Button>
            )}
          </Box>
        </Box>
      </Box>

      {/* ─────────────────  TABLE SECTION  ───────────────── */}
      <RuleEngineSection3
        role={role}
        data={data}
        setData={setData}
        toggle_Rule={{}}
        functionFetch={functionFetch}
        searchTerm={searchTerm}
        selectedTab={selectedRule}
        setOpenDialog={setOpenDialog}
        openDialog={openDialog}
        setRuleSelectedForEditting={setRuleSelectedForEditting}
        ruleSelectedForEditting={ruleSelectedForEditting}
        fetchData={fetchData}
        allRules_LookUp={allRules_LookUp}
        allCategory_LookUp={allCategory_LookUp}
        originalData={originalData}
      />

      {/* Drawer / Dialog */}
      {openDialog && (
        <AddRuleDialogBox
          setOpenDialog={setOpenDialog}
          listOfCategories={listOfCategories}
          setRuleSelectedForEditting={setRuleSelectedForEditting}
          ruleSelectedForEditting={ruleSelectedForEditting}
          fetchData={fetchData}
        />
      )}
    </Box>
  );
};

export default RulesManagerSection2View;
