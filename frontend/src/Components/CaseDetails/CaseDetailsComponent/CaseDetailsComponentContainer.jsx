import { useEffect, useState, useRef, useMemo, useCallback } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import useWindow from "../../../customHooks/useWindow.js";
import { ErrorToaster, SuccessToaster } from "../../SharedComponents/Toast";
import { CategoryCellRenderer, IdentifierCellRenderer, SubCategoryCellRenderer, NameCellRenderer, ScoreCellRenderer, ValueCellRenderer } from "../CaseDetailsAgTable";
import CaseDetailsComponentView from "./CaseDetailsComponentView";

export default function CaseDetailsComponentContainer() {
  const { caseNo } = useParams();
  const [tab, setTab] = useState("RULES");
  const [caseData, setCaseData] = useState(null);
  const [caseRules, setCaseRules] = useState([]);
  const [filteredRules, setFilteredRules] = useState([]);
  const [activeTab, setActiveTab] = useState(0);
  const [selectedType, setSelectedType] = useState("");
  const [caseNote, setCaseNote] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogMessage, setDialogMessage] = useState("");
  const [confirmAction, setConfirmAction] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [editingRows, setEditingRows] = useState({});
  const containerRef = useRef(null);
  const [height, setHeight] = useState(0);
  const [categories, setCategories] = useState([]);
  const [JSONRulesCategories, setJSONRulesCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All Rules");
  const tabsParentComponent = useRef(null);
  const [jsonRules, setJsonRules] = useState(null);
  const [isDataTableLoading, setIsDataTableLoading] = useState(false);
  const xy = useWindow();
  const navigate = useNavigate();

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  const fetchData = useCallback(async () => {
    try {
      const response = await fetch(
        `${process.env.REACT_APP_BASE_URL}/api/v1/case/${caseNo}`,
        {
          method: "GET",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      const data = await response.json();

      if (!response.ok) {
        if (response.status === 401) {
          ErrorToaster("Session Expired. Please login again ! ");
          navigate("/", {
            replace: true,
          });
        }
        throw new Error("Failed to Get Data");
      }

      setCaseData(data.caseData);
      setCaseNote(data.caseData.caseNote);
      setCaseRules(data.caseRules);
      let allCategories = Array.from(
        new Set(data.caseRules.map((ele) => ele.category.trim().split(" ")[0]))
      );
      setFilteredRules(data.caseRules);
      setCategories(["All Rules", "Blocker", ...allCategories]);

      const processedData = data.aggregatedData.data.map((elem) => {
        const firstKey = Object.keys(elem.data)[0];
        const hasSubCategory =
          firstKey &&
          typeof elem.data[firstKey] === "object" &&
          elem.data[firstKey] !== null &&
          !Array.isArray(elem.data[firstKey]);

        return { ...elem, subCategory: hasSubCategory };
      });

      const categories = [
        ...new Set(data.aggregatedData.data.map((ele) => ele.category)),
      ];
      setJSONRulesCategories(["All Data", ...categories]);

      const checkIfAnObject = (val) =>
        val && typeof val === "object" && val !== null && !Array.isArray(val);

      const checkIfAnArray = (val) =>
        val && typeof val === "object" && val !== null && Array.isArray(val);

      const transformedData = processedData.flatMap((elem) => {
        const rows = [];
        const { category, subCategory, data: elemData } = elem;

        if (subCategory) {
          Object.entries(elemData).forEach(([parentKey, parentValue]) => {
            if (typeof parentValue === "object" && parentValue !== null) {
              Object.entries(parentValue).forEach(([childKey, childValue]) => {
                if (checkIfAnObject(childValue)) {
                  Object.entries(childValue).forEach(
                    ([grandChildKey, grandChildValue]) => {
                      rows.push({
                        category,
                        subCategory: parentKey,
                        name: `${childKey}_${grandChildKey}`,
                        value: grandChildValue ?? "-",
                      });
                    }
                  );
                } else {
                  rows.push({
                    category,
                    subCategory: parentKey,
                    name: childKey,
                    value: childValue ?? "-",
                  });
                }
              });
            }
          });
        } else {
          Object.entries(elemData).forEach(([parentKey, parentValue]) => {
            if (checkIfAnObject(parentValue)) {
              Object.entries(parentValue).forEach(
                ([grandChildKey, grandChildValue]) => {
                  rows.push({
                    category,
                    subCategory: parentKey,
                    name: `${parentKey}_${grandChildKey}`,
                    value: grandChildValue ?? "-",
                  });

                  rows.push({
                    category,
                    subCategory: "-",
                    name: `${parentKey}_${grandChildKey}`,
                    value: grandChildValue ?? "-",
                  });
                }
              );
            } else {
              rows.push({
                category,
                subCategory: "-",
                name: parentKey,
                value: parentValue ?? "-",
              });
            }
          });
        }

        return rows;
      });
      console.log(`transformedData`, transformedData);
      setJsonRules(transformedData);
      setIsDataTableLoading(false);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  }, []);

  const CaseStatusOpen = async () => {
    try {
      const response = await axios.get(
        `${process.env.REACT_APP_BASE_URL}/api/caseisopened/${caseNo}`
      );
    } catch (error) {
      console.error("Error fetching case details:", error);
    }
  };

  const rulesColumnDefs = useMemo(
    () => [
      {
        field: "category",
        resizable: false,
        headerName: "Category",
        cellRenderer: CategoryCellRenderer,
        sortable: false,
        filter: true,
        flex: 1,
        minWidth: 150,
        fontSize: "14px",
        cellStyle: {
          height: "33px",
          padding: "0px",
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-start",
          marginLeft: "7px",
          fontSize: "14px",
        },
      },
      {
        field: "identifier",
        resizable: false,
        headerName: "Identifier",
        cellRenderer: IdentifierCellRenderer,
        sortable: false,
        filter: true,
        flex: 1,
        minWidth: 120,
        fontSize: "14px",
        cellStyle: {
          height: "33px",
          padding: "0px",
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-start",
          fontSize: "14px",
        },
      },
      {
        field: "name",
        headerName: "Name",
        resizable: false,
        cellRenderer: NameCellRenderer,
        sortable: false,
        filter: true,
        flex: 2,
        minWidth: 200,
        fontSize: "14px",
        cellStyle: {
          height: "33px",
          padding: "0px",
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-start",
          fontSize: "14px",
        },
      },
      {
        field: "score",
        resizable: false,
        headerName: "Score",
        cellRenderer: ScoreCellRenderer,
        sortable: true,
        filter: "agNumberColumnFilter",
        width: 80,
        fontSize: "14px",
        suppressSizeToFit: true,
        cellStyle: {
          height: "33px",
          padding: "0px",
          fontSize: "14px",
        },
      },
    ],
    []
  );

  const jsonRulesColumnDefs = useMemo(
    () => [
      {
        field: "category",
        headerName: "Category",
        resizable: false,
        cellRenderer: CategoryCellRenderer,
        sortable: false,
        filter: true,
        flex: 1,
        minWidth: 100,
        fontSize: "14px",
        cellStyle: {
          height: "33px",
          padding: "0px",
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-start",
          marginLeft: "7px",
          fontSize: "14px",
        },
      },
      {
        field: "subCategory",
        resizable: false,
        headerName: "Sub-Category",
        cellRenderer: SubCategoryCellRenderer,
        sortable: false,
        filter: true,
        flex: 1,
        minWidth: 100,
        fontSize: "14px",
        cellStyle: {
          height: "33px",
          padding: "0px",
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-start",
          fontSize: "14px",
        },
      },
      {
        field: "name",
        headerName: "Name",
        resizable: false,
        cellRenderer: NameCellRenderer,
        sortable: false,
        filter: true,
        flex: 2,
        minWidth: 400,
        fontSize: "14px",
        cellStyle: {
          height: "33px",
          padding: "0px",
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-start",
          fontSize: "14px",
        },
      },
      {
        field: "value",
        headerName: "Value",
        resizable: false,
        cellRenderer: ValueCellRenderer,
        sortable: false,
        fontSize: "14px",
        filter: true,
        flex: 2,
        minWidth: 250,
        cellStyle: {
          padding: "0px",
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "flex-start",
          fontSize: "14px",
        },
      },
    ],
    []
  );

  const defaultColDef = useMemo(
    () => ({
      resizable: true,
      sortable: true,
      filter: false,
      floatingFilter: false,
      suppressMenu: true,
      suppressHeaderMenuButton: true,
      suppressHeaderFilterButton: true,
      cellStyle: {
        fontFamily: "Mulish",
        fontSize: "14px",
      },
    }),
    []
  );

  const gridOptions = useMemo(
    () => ({
      rowHeight: null,
      getRowHeight: (params) => {
        if (params.data.value && Array.isArray(params.data.value)) {
          const itemCount = params.data.value.length;
          return Math.max(33, itemCount * 22 + 25) >= 200
            ? 250
            : Math.max(33, itemCount * 22 + 25);
        }
        return 33;
      },
      theme: "ag-theme-alpine",
      themeParams: {},
      unSortIcon: true,
      icons: {
        sortUnSort: `
       <svg xmlns="http://www.w3.org/2000/svg" width="22" height="21" viewBox="0 0 22 21" fill="none">
  <rect width="21" height="21" transform="translate(0.833313)" fill="white"/>
  <path d="M10.4851 13.9727C10.5461 14.0337 10.5945 14.1061 10.6276 14.1857C10.6606 14.2654 10.6776 14.3508 10.6776 14.437C10.6776 14.5233 10.6606 14.6087 10.6276 14.6883C10.5945 14.768 10.5461 14.8404 10.4851 14.9013L7.86011 17.5263C7.79916 17.5874 7.72678 17.6358 7.64712 17.6688C7.56745 17.7018 7.48205 17.7188 7.39581 17.7188C7.30957 17.7188 7.22417 17.7018 7.14451 17.6688C7.06484 17.6358 6.99246 17.5874 6.93151 17.5263L4.30651 14.9013C4.24554 14.8404 4.19718 14.768 4.16418 14.6883C4.13118 14.6087 4.1142 14.5233 4.1142 14.437C4.1142 14.3508 4.13118 14.2654 4.16418 14.1858C4.19718 14.1061 4.24554 14.0337 4.30651 13.9727C4.42965 13.8496 4.59667 13.7804 4.77081 13.7804C4.85704 13.7804 4.94242 13.7974 5.02209 13.8304C5.10175 13.8634 5.17414 13.9118 5.23511 13.9727L6.73956 15.478V3.93704C6.73956 3.76299 6.8087 3.59607 6.93177 3.473C7.05484 3.34993 7.22176 3.28079 7.39581 3.28079C7.56986 3.28079 7.73678 3.34993 7.85985 3.473C7.98292 3.59607 8.05206 3.76299 8.05206 3.93704V15.478L9.55651 13.9727C9.61746 13.9117 9.68984 13.8633 9.76951 13.8303C9.84917 13.7973 9.93457 13.7803 10.0208 13.7803C10.1071 13.7803 10.1924 13.7973 10.2721 13.8303C10.3518 13.8633 10.4242 13.9117 10.4851 13.9727ZM18.3601 6.09774L15.7351 3.47274C15.6742 3.41173 15.6018 3.36332 15.5221 3.3303C15.4424 3.29727 15.3571 3.28027 15.2708 3.28027C15.1846 3.28027 15.0992 3.29727 15.0195 3.3303C14.9398 3.36332 14.8675 3.41173 14.8065 3.47274L12.1815 6.09774C12.0584 6.22088 11.9892 6.38789 11.9892 6.56204C11.9892 6.73618 12.0584 6.9032 12.1815 7.02634C12.3047 7.14948 12.4717 7.21865 12.6458 7.21865C12.82 7.21865 12.987 7.14948 13.1101 7.02634L14.6146 5.52106V17.062C14.6146 17.2361 14.6837 17.403 14.8068 17.5261C14.9298 17.6491 15.0968 17.7183 15.2708 17.7183C15.4449 17.7183 15.6118 17.6491 15.7349 17.5261C15.8579 17.403 15.9271 17.2361 15.9271 17.062V5.52106L17.4315 7.02634C17.5547 7.14948 17.7217 7.21865 17.8958 7.21865C18.07 7.21865 18.237 7.14948 18.3601 7.02634C18.4832 6.9032 18.5524 6.73618 18.5524 6.56204C18.5524 6.38789 18.4832 6.22088 18.3601 6.09774Z" fill="#313131"/>
</svg>
      `,
      },
      defaultColDef: {
        resizable: false,
      },
      headerHeight: 40,
      animateRows: true,
      enableRangeSelection: false,
      suppressRowClickSelection: true,
      suppressCellFocus: true,
      suppressRowHoverHighlight: false,
      rowSelection: "single",
      overlayNoRowsTemplate:
        '<span style="padding: 10px; border: 2px solid #444;">No data to display</span>',
      getRowStyle: () => ({ fontSize: "12px" }),
    }),
    []
  );

  useEffect(() => {
    if (caseNo) {
      fetchData();
    }
  }, [caseNo]);

  const openDialog = (action, message) => {
    setConfirmAction(() => action);
    setDialogMessage(message);
    setDialogOpen(true);
  };

  const closeDialog = () => {
    setDialogOpen(false);
    setConfirmAction(null);
  };

  const handleConfirm = async () => {
    if (confirmAction) {
      await confirmAction();
    }
    closeDialog();
  };

  const handleHoldClick = async () => {
    try {
      const response = await fetch(
        `${process.env.REACT_APP_BASE_URL}/api/v1/case/${caseNo}/setactionandstatus`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            currentStatus: caseData.status,
            updateStatus: "In-Progress",
            updateAction: "Hold",
            riskCategory: caseData.riskCategory,
            caseNote: caseNote,
          }),
          credentials: "include",
        }
      );

      if (!response.ok) {
        if (response.status === 401) {
          ErrorToaster("Session Expired. Please login again ! ");
          navigate("/", {
            replace: true,
          });
        }
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to update case status");
      }
      const data = await response.json();

      setCaseData((data) => ({
        ...data,
        status: "In-Progress",
        lastAction: "Hold",
      }));

      SuccessToaster(
        <>
          Case has been{" "}
          <span style={{ fontWeight: "800" }}>
            <em>put on hold</em>
          </span>{" "}
          successfully
        </>
      );
    } catch (error) {
      ErrorToaster("System Error : Unable to put the case on hold");
      console.error("Error calling the API:", error);
    }
  };

  const handleFreezeClick = async () => {
    try {
      const response = await fetch(
        `${process.env.REACT_APP_BASE_URL}/api/v1/case/${caseNo}/setactionandstatus`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            currentStatus: caseData.status,
            updateStatus: "Closed",
            updateAction: "Freeze",
            riskCategory: caseData.riskCategory,
            caseNote: caseNote,
          }),
          credentials: "include",
        }
      );

      if (!response.ok) {
        if (response.status === 401) {
          ErrorToaster("Session Expired. Please login again ! ");
          navigate("/", {
            replace: true,
          });
        }

        throw new Error("Failed to freeze the case");
      }
      const data = await response.json();
      setCaseData((data) => ({
        ...data,
        status: "Closed",
        lastAction: "Freeze",
      }));

      SuccessToaster(
        <>
          Case has been <span style={{ fontWeight: 700 }}>Freezed</span>{" "}
          successfully
        </>
      );
    } catch (error) {
      ErrorToaster("System Error : Case is not freezed");
      console.error("Error freezing case:", error);
    }
  };

  const tableData = useMemo(() => {
    if (tab === "RULES") {
      if (searchTerm === "") {
        if (
          selectedCategory === "All Rules" ||
          selectedCategory === "All Data"
        ) {
          return caseRules;
        } else if (selectedCategory === "Blocker") {
          return caseRules.filter((elem) => elem.isBlocker);
        } else {
          return caseRules.filter(
            (elem) => elem.category.trim().split(" ")[0] === selectedCategory
          );
        }
      } else {
        if (
          selectedCategory === "All Rules" ||
          selectedCategory === "All Data"
        ) {
          return caseRules.filter((elem) =>
            elem.name?.toLowerCase().includes(searchTerm?.toLowerCase())
          );
        } else if (selectedCategory === "Blocker") {
          return caseRules
            .filter((elem) => elem.isBlocker)
            .filter((elem) =>
              elem.name?.toLowerCase().includes(searchTerm?.toLowerCase())
            );
        } else {
          return caseRules
            .filter(
              (elem) => elem.category.trim().split(" ")[0] === selectedCategory
            )
            .filter((elem) =>
              elem.name?.toLowerCase().includes(searchTerm?.toLowerCase())
            );
        }
      }
    } else {
      if (!jsonRules) return [];

      if (searchTerm === "") {
        if (
          selectedCategory === "All Rules" ||
          selectedCategory === "All Data"
        ) {
          return jsonRules;
        } else {
          return jsonRules.filter((elem) => elem.category === selectedCategory);
        }
      } else {
        if (
          selectedCategory === "All Rules" ||
          selectedCategory === "All Data"
        ) {
          return jsonRules.filter((elem) =>
            elem.name?.toLowerCase().includes(searchTerm?.toLowerCase())
          );
        } else {
          return jsonRules
            .filter((elem) => elem.category === selectedCategory)
            .filter((elem) =>
              elem.name?.toLowerCase().includes(searchTerm?.toLowerCase())
            );
        }
      }
    }
  }, [searchTerm, selectedCategory, caseRules, jsonRules, tab]);

  const handlePassClick = async () => {
    try {
      const response = await fetch(
        `${process.env.REACT_APP_BASE_URL}/api/v1/case/${caseNo}/setactionandstatus`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            currentStatus: caseData.status,
            updateStatus: "Closed",
            updateAction: "Pass",
            riskCategory: caseData.riskCategory,
            caseNote: caseNote,
          }),
          credentials: "include",
        }
      );
      if (!response.ok) {
        if (response.status === 401) {
          ErrorToaster("Session Expired. Please login again ! ");
          navigate("/", {
            replace: true,
          });
        }

        throw new Error("Failed to update case status");
      }
      const data = await response.json();
      setCaseData((data) => ({
        ...data,
        status: "Closed",
        lastAction: "Pass",
      }));

      SuccessToaster(
        <>
          Case has been{" "}
          <span style={{ fontWeight: "800" }}>
            <em>Passed</em>
          </span>{" "}
          successfully
        </>
      );
    } catch (error) {
      ErrorToaster("System Error : Case did not pass");
      console.error("Error updating case status:", error);
    }
  };

  if (caseData === null) {
    return <div>Loading...</div>;
  }

  const asideCaseDetails = [
    { label: "Case No.", ans: caseData?.id || 1 },
    {
      label: "Balanced Time",
      ans:
        caseData?.riskCategory === "P1" || caseData?.riskCategory === "P5"
          ? "-"
          : "03",
    },
    {
      label: "Assignee",
      ans: caseData.assignee ?? `John Doe`,
    },
    {
      label: "Total Score",
      ans: caseData.overAllScore ?? 99,
    },
  ];

  const decide = (val) => {
    if (val >= 90) {
      return "#C60000";
    } else if (val >= 70 && val < 90) {
      return "#FE0000";
    } else if (val >= 50 && val < 70) {
      return "#F7BA00";
    } else if (val >= 40 && val < 50) {
      return "#91D14D";
    } else {
      return "#01AE4D";
    }
  };

  return (
    <CaseDetailsComponentView
      // State
      tab={tab}
      caseData={caseData}
      caseNote={caseNote}
      dialogOpen={dialogOpen}
      dialogMessage={dialogMessage}
      searchTerm={searchTerm}
      categories={categories}
      JSONRulesCategories={JSONRulesCategories}
      selectedCategory={selectedCategory}
      isDataTableLoading={isDataTableLoading}
      tableData={tableData}
      asideCaseDetails={asideCaseDetails}
      xy={xy}
      tabsParentComponent={tabsParentComponent}
      
      // Setters
      setTab={setTab}
      setCaseNote={setCaseNote}
      setSearchTerm={setSearchTerm}
      setSelectedCategory={setSelectedCategory}
      setIsDataTableLoading={setIsDataTableLoading}
      
      // Handlers
      navigate={navigate}
      openDialog={openDialog}
      closeDialog={closeDialog}
      handleConfirm={handleConfirm}
      handleHoldClick={handleHoldClick}
      handleFreezeClick={handleFreezeClick}
      handlePassClick={handlePassClick}
      decide={decide}
      
      // AG Grid configs
      rulesColumnDefs={rulesColumnDefs}
      jsonRulesColumnDefs={jsonRulesColumnDefs}
      defaultColDef={defaultColDef}
      gridOptions={gridOptions}
    />
  );
}