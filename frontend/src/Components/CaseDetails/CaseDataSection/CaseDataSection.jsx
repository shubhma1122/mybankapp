import TabsToggleRules_JSONRules from "../TabsToggleRules_JSONRules";
import TabsComponent from "../../SharedComponents/TabsComponent";
import SearchBox from "../../SharedComponents/SearchBox";
import CaseDataTable from "../CaseDataTable";

const CaseDataSection = ({ 
  xy, 
  tab,
  setTab,
  setSelectedCategory,
  setIsDataTableLoading,
  categories,
  JSONRulesCategories,
  selectedCategory,
  tabsParentComponent,
  searchTerm,
  setSearchTerm,
  isDataTableLoading,
  tableData,
  rulesColumnDefs,
  jsonRulesColumnDefs,
  defaultColDef,
  gridOptions
}) => {
  return (
    <section
      style={{
        padding: "15px",
        width: `calc(100% - ${xy.x < 800 ? "250px" : "290px"} - 12px)`,
        border: "1px solid #DEDEDE",
        borderRadius: "10px",
        height: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <TabsToggleRules_JSONRules
        setSelectedCategory={setSelectedCategory}
        setIsDataTableLoading={setIsDataTableLoading}
        setTab={setTab}
        tab={tab}
      />
      <div
        style={{
          height: xy.x < 800 ? "90px" : "40px",
          display: "flex",
          flexDirection: xy.x < 800 ? "column" : "row",
          gap: xy.x < 800 ? "5px" : "0px",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "5px",
        }}
      >
        <div
          id="tabsParentComponent"
          ref={tabsParentComponent}
          style={{ flexGrow: 1, overflowX: "auto", minWidth: "0px" }}
        >
          <TabsComponent
            parentRef={tabsParentComponent}
            tabs={tab === "RULES" ? categories : JSONRulesCategories}
            setSelectedTab={setSelectedCategory}
            selectedTab={selectedCategory}
          />
        </div>
        {xy.x > 1000 && (
          <div id="left-box-contains-search-Box-add-rule">
            <SearchBox
              setSearchTerm={setSearchTerm}
              searchTerm={searchTerm}
              width={"300px"}
            />
          </div>
        )}
      </div>

      <CaseDataTable 
        tab={tab}
        isDataTableLoading={isDataTableLoading}
        tableData={tableData}
        rulesColumnDefs={rulesColumnDefs}
        jsonRulesColumnDefs={jsonRulesColumnDefs}
        defaultColDef={defaultColDef}
        gridOptions={gridOptions}
      />
    </section>
  );
};

export default CaseDataSection;
