import React, { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import CaseManagerView from "./CaseListView.jsx";
import ErrorToaster from "../../Components/SharedComponents/Toast/ErrorToaster.jsx";
import useWindow from "../../customHooks/useWindow";

const CaseManagerContainer = () => {
  const [casesData, setCasesData] = useState(null);
  const [filteredData, setFilteredData] = useState(null);
  const [statusFilter, setStatusFilter] = useState("");
  const [riskFilter, setRiskFilter] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();
  const [autoRefresh, setAutoRefresh] = useState(false);
  const [timer, setTimer] = useState(60);
  
  const xy = useWindow();
  const navigate = useNavigate();

  const getQueryParams = () => {
    const priority = searchParams.get("priority");
    const status = searchParams.get("status");
    setRiskFilter(priority || "");
    setStatusFilter(status || "");
    return { priority: priority || "", status: status || "" };
  };

  const fetchCases = async () => {
    const { priority, status } = getQueryParams();
    try {
      const response = await fetch(
        `${process.env.REACT_APP_BASE_URL}/api/v1/cases?priority=${priority}&status=${status}`,
        {
          method: "GET",
          credentials: "include",
        }
      );
      const data = await response.json();
      if (!response.ok) {
        if (response.status === 401) {
          ErrorToaster("Session Expired. Please login again!");
          navigate("/", { replace: true });
        }
        throw new Error("Error fetching case Data");
      }
      setCasesData(data);
      setFilteredData(data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    fetchCases();
  }, [searchParams]); 

  useEffect(() => {
    let timerRef;
    if (autoRefresh) {
      timerRef = setInterval(() => {
        if (timer > 0) {
          setTimer((prevTimer) => prevTimer - 1);
        } else {
          fetchCases();
          setTimer(60);
        }
      }, 1000);
    } else if (timer !== 60) {
      setTimer(60);
    }

    return () => {
      if (timerRef) {
        clearInterval(timerRef);
      }
    };
  }, [autoRefresh, timer]);

  return (
    <CaseManagerView
      isLoading={casesData === null}
      casesData={casesData}
      filteredData={filteredData}
      setFilteredData={setFilteredData}
      riskFilter={riskFilter}
      setRiskFilter={setRiskFilter}
      statusFilter={statusFilter}
      setStatusFilter={setStatusFilter}
      searchParams={searchParams}
      setSearchParams={setSearchParams}
      timer={timer}
      setTimer={setTimer}
      autoRefresh={autoRefresh}
      setAutoRefresh={setAutoRefresh}
      windowSize={xy}
    />
  );
};

export default CaseManagerContainer;
