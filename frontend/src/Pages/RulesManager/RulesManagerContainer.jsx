// src/pages/RuleEngine/RuleEngineContainer.jsx

import React, { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import {ErrorToaster} from "../../Components/SharedComponents/Toast";
import RuleEngineView from "./RulesManagerView.jsx";

const getValueForButton = (buttonNumber) => {
  const valueMap = {
    1: 0,
    2: 25,
    3: 50,
    4: 75,
    5: 100,
  };
  return valueMap[buttonNumber] || 0;
};

function getCookieValue(cookieName) {
  const cookies = document.cookie.split(';');
  for (let cookie of cookies) {
    let [name, value] = cookie.trim().split('=');
    if (name === cookieName) {
      return decodeURIComponent(value);
    }
  }
  return null;
}

export default function RulesManagerContainer() {
  const [refresh, setRefresh] = useState(false);
  const [loading, setLoading] = useState(true);
  const [isInitialLoad, setIsInitialLoad] = useState(true);
  const [data, setData] = useState([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [ruleSelectedForEditting, setRuleSelectedForEditting] = useState(null);
  const [role, setRole] = useState(null);
  const navigate = useNavigate();
  const [listOfCategories, setListOfCategories] = useState([]);

  const originalData = useRef(null);
  const allRules_LookUp = useRef(null);
  const allCategory_LookUp = useRef(null);

  const initializeDataStructure = (rulesData) => {
    originalData.current = rulesData;
    const allRules_LookUp_Obj = {};
    const allCategory_LookUp_Obj = {};

    allCategory_LookUp_Obj["Blocker"] = [];
    rulesData.forEach((rule) => {
      allRules_LookUp_Obj[rule.id] = rule;

      if (!allCategory_LookUp_Obj[rule.category]) {
        allCategory_LookUp_Obj[rule.category] = [];
      }

      if (rule.blocker) {
        allCategory_LookUp_Obj["Blocker"].push(rule.id);
      }
      allCategory_LookUp_Obj[rule.category].push(rule.id);
    });

    allRules_LookUp.current = allRules_LookUp_Obj;
    allCategory_LookUp.current = allCategory_LookUp_Obj;
    setListOfCategories(Array.from(new Set(["All Rules", "Blocker", ...Object.keys(allCategory_LookUp_Obj)])));
    setData(rulesData);

    console.log(allRules_LookUp.current);
    console.log(allCategory_LookUp.current);
  };

  const fetchData = async (val = 0) => {
    try {
      if (val === 1) {
        setLoading(true);
      }
      if (isInitialLoad) {
        setLoading(true);
      }

      let res = await fetch(
        `${process.env.REACT_APP_BASE_URL}/api/v1/rule_configuration`,
        {
          credentials: "include"
        }
      );
      let resData = await res.json();

      console.log(res);
      if (!res.ok) {
        if (res.status === 401) {
          ErrorToaster("Session Expired. Please login again ! ");
          navigate("/", {
            replace: true
          });
        }

        throw new Error(resData.message || "Failed to fetch Data");
      }

      localStorage.setItem("CheckRuleData", JSON.stringify(resData));

      initializeDataStructure(resData);

      if (isInitialLoad) {
        setRefresh(!refresh);
        setIsInitialLoad(false);
      }

      setLoading(false);
    } catch (error) {
      console.error("Error fetching data:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    document.body.style.overflow = "hidden";

    fetchData();
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  const logoutHandler = async () => {
    const res = await fetch(`${process.env.REACT_APP_BASE_URL}/auth/logout`, {
      method: "POST",
      credentials: "include",
    });
    const resData = await res.json();
    console.log("resData", resData);

    if (res.status === 200 && resData.message === "Logged out") {
      localStorage.removeItem("role");
      navigate("/", {
        replace: true
      });
    }

    if (!res.ok) {
      if (res.status === 401) {
        localStorage.removeItem("role");
        ErrorToaster("Session Expired. Please login again !");
        navigate("/", {
          replace: true
        });
      }
    }
  };

  useEffect(() => {
    const getRole = localStorage.getItem("role");
    if (!getRole) {
      console.log(`role does not exist in localStorage , that why i have directed the page back to login and removed the refresh token`);
      logoutHandler();
    }

    setRole(getRole);
  }, []);

  return (
    <RuleEngineView
      // State
      refresh={refresh}
      loading={loading}
      isInitialLoad={isInitialLoad}
      data={data}
      openDialog={openDialog}
      ruleSelectedForEditting={ruleSelectedForEditting}
      role={role}
      listOfCategories={listOfCategories}
      
      // Setters
      setRefresh={setRefresh}
      setLoading={setLoading}
      setIsInitialLoad={setIsInitialLoad}
      setData={setData}
      setOpenDialog={setOpenDialog}
      setRuleSelectedForEditting={setRuleSelectedForEditting}
      setRole={setRole}
      setListOfCategories={setListOfCategories}
      
      // Refs
      originalData={originalData}
      allRules_LookUp={allRules_LookUp}
      allCategory_LookUp={allCategory_LookUp}
      
      // Functions
      fetchData={fetchData}
      logoutHandler={logoutHandler}
      initializeDataStructure={initializeDataStructure}
      getValueForButton={getValueForButton}
      getCookieValue={getCookieValue}
      
      // Navigation
      navigate={navigate}
    />
  );
}
