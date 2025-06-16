import React, {
  useState,
  useEffect,
  useMemo,
  useRef,
  useCallback,
} from "react";
import { useNavigate } from "react-router-dom";
import {ErrorToaster} from "../../../Components/SharedComponents/Toast";
import RulesManagerSection2View from "./RulesManagerSection2View";

/* -------------  CONTAINER (all state / handlers) ---------------- */

const RulesManagerSection2Container = ({
  /* props coming from parent (RuleEngine container) */
  functionFetch,
  setOpenDialog,
  openDialog,
  data = [],
  setData,
  setRuleSelectedForEditting,
  ruleSelectedForEditting,
  listOfCategories,
  fetchData,
  role,

  // optimisation props
  allRules_LookUp,
  allCategory_LookUp,
  originalData,
}) => {
  /* --------------------  local state & refs  -------------------- */
  const parentContainerForTabs = useRef(null);
  const containerRef = useRef(null);
  const inputRef = useRef(null);

  const [showMore, setShowMore] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [toggle_Rule, selected_toggle_Rule] = useState("All rules");
  const [selectedRule, setSelectedRule] = useState("All Rules");
  const [maxDisplayCount, setMaxDisplayCount] = useState(6);
  const [openSnackbar, setOpenSnackbar] = useState(false);

  /* ruleData exactly as in original */
  const [ruleData, setRuleData] = useState({
    name: "",
    description: "",
    category: "",
    identifier: "",
    weightage: 0,
    blocker: false,
    isEditable: false,
    isDeleteable: false,
    isBlocker: false,
    isEnabled: true,
    fileName: "",
    functionName: "",
  });

  const [whitelistedHosts, setWhitelistedHosts] = useState([]);

  const navigate = useNavigate();

  /* ---------------------  handlers (unaltered)  ------------------ */

  const handleAddRule = async () => {
    const {
      name,
      category,
      default_range,
      base_url,
      end_point,
      action,
      api_key,
      apiRequestType,
    } = ruleData;

    let ruleDataWithDefaults = {
      ...ruleData,
      category: category,
      action: 1,
    };

    if (default_range > 200) {
      alert("Default Range can't be greater then 200");
      return;
    }

    const dataLocal = JSON.parse(localStorage.getItem("CheckRuleData"));
    let max_range = dataLocal[0]?.Custom_Overall;
    if (max_range) {
      let ans = 200 / default_range;
      ans = max_range / ans;
      let Custom_Individual = ans.toFixed(2);
      let Custom_Overall = max_range;

      ruleDataWithDefaults = {
        ...ruleData,
        Custom_Individual: Custom_Individual,
        Custom_Overall: Custom_Overall,
      };
    }

    if (
      name.trim() &&
      ruleDataWithDefaults.category.trim() &&
      default_range &&
      base_url &&
      end_point &&
      api_key &&
      apiRequestType
    ) {
      const response = await fetch(
        `${process.env.REACT_APP_BASE_URL}/add_rule`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(ruleDataWithDefaults),
        }
      );

      if (!response.ok) {
        if (response.status === 401) {
          ErrorToaster("Session Expired. Please login again ! ");
          navigate("/", { replace: true });
        }
        return;
      }

      /* reset speedometer local-storage values – identical logic */
      let maxSpeedometerValue = JSON.parse(localStorage.getItem("MaxValue"));
      let speedometerValue = JSON.parse(localStorage.getItem("Value"));
      speedometerValue = speedometerValue + default_range;
      maxSpeedometerValue = maxSpeedometerValue + default_range;
      localStorage.setItem("MaxValue", JSON.stringify(0));
      localStorage.setItem("Value", JSON.stringify(0));

      setOpenSnackbar(true);
      setRuleData({
        name: "",
        category: "",
        default_range: "",
        identifier: "",
        base_url: "",
        end_point: "",
        api_key: "",
        apiRequestType: "",
        url: "",
        action: 0,
      });
      handleClose();
      functionFetch(1);
    } else {
      alert("Please fill in all required fields");
    }
  };

  const handleClose = () => {
    setOpenDialog(false);
  };

  const ruleChangeHandler = (rule) => {
    selected_toggle_Rule(rule);
    setSelectedRule(rule);
  };

  const updateDisplayCount = useCallback(() => {
    const width = window.innerWidth;
    if (width < 1200) setMaxDisplayCount(4);
    else if (width < 1500) setMaxDisplayCount(5);
    else if (width < 1750) setMaxDisplayCount(6);
    else setMaxDisplayCount(7);
  }, []);

  /* --------------------  side-effects  --------------------------- */

  useEffect(() => {
    updateDisplayCount();
    window.addEventListener("resize", updateDisplayCount);
    return () => window.removeEventListener("resize", updateDisplayCount);
  }, [updateDisplayCount]);

  useEffect(() => {
    if (openDialog && inputRef.current) {
      inputRef.current.focus();
    }
  }, [openDialog]);

  /* ---------------------  render view  --------------------------- */
  return (
    <RulesManagerSection2View
      /* props FROM PARENT */
      functionFetch={functionFetch}
      setOpenDialog={setOpenDialog}
      openDialog={openDialog}
      data={data}
      setData={setData}
      setRuleSelectedForEditting={setRuleSelectedForEditting}
      ruleSelectedForEditting={ruleSelectedForEditting}
      listOfCategories={listOfCategories}
      fetchData={fetchData}
      role={role}
      allRules_LookUp={allRules_LookUp}
      allCategory_LookUp={allCategory_LookUp}
      originalData={originalData}
      /* local state / refs */
      parentContainerForTabs={parentContainerForTabs}
      showMore={showMore}
      setShowMore={setShowMore}
      searchTerm={searchTerm}
      setSearchTerm={setSearchTerm}
      isOpen={isOpen}
      setIsOpen={setIsOpen}
      toggle_Rule={toggle_Rule}
      selectedRule={selectedRule}
      setSelectedRule={setSelectedRule}
      maxDisplayCount={maxDisplayCount}
      ruleData={ruleData}
      setRuleData={setRuleData}
      whitelistedHosts={whitelistedHosts}
      setWhitelistedHosts={setWhitelistedHosts}
      openSnackbar={openSnackbar}
      setOpenSnackbar={setOpenSnackbar}
      containerRef={containerRef}
      inputRef={inputRef}
      /* handlers */
      handleAddRule={handleAddRule}
      handleClose={handleClose}
      ruleChangeHandler={ruleChangeHandler}
      /* navigation */
      navigate={navigate}
    />
  );
};

export default RulesManagerSection2Container;
