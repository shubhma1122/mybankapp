import React, { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import CaseManagerView from "./CaseListView.jsx";
import ErrorToaster from "../../Components/SharedComponents/Toast/ErrorToaster.jsx";
import useWindow from "../../customHooks/useWindow";

import { api } from "../../Utils/AxiosApi.js";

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
      const { data } = await api.get("/api/v1/cases", {
        params: { priority, status },
      });
      setCasesData(data);
      setFilteredData(data);
    } catch (error) {
      if (error.response?.status === 401) {
        ErrorToaster("Session Expired. Please login again!");
        navigate("/", { replace: true });
      } else {
        console.error("Error fetching data:", error);
      }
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
