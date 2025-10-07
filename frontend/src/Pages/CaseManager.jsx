import React from "react";
import { Box } from "@mui/material";
import Bg from "../Assests/RuleEngineBg.png";
import CaseManagerSection1 from "../Components/CaseManager/CaseManagerSection1";
import CaseManagerSection2 from "../Components/CaseManager/CaseManagerSection2";
import RuleEngineGreen from "../Assests/RuleEngineGreen.svg";
import { useState, useEffect } from "react";
import RedirectingComp from "../Components/CaseManager/RedirectingComp";
import { useNavigate, useSearchParams } from "react-router-dom";
import useWindow from "../customHooks/useWindow";
import bargadLogoTransparent from "../Assests/bargadLogoTransparent.svg";
import ErrorToaster from "../Components/SharedComponents/Toast/ErrorToaster.jsx";

export default function CaseManager() {
  const [casesData, setCasesData] = useState(null);
  const [filteredData, setFilteredData] = useState(null);
  const [statusFilter, setStatusFilter] = useState("");
  const [riskFilter, setRiskFilter] = useState("");
  const [searchParams, setSearchParams] = useSearchParams("");
  const xy = useWindow();
  const navigate = useNavigate();
  const [autoRefresh, setAutoRefresh] = useState(false);
  const [timer, setTimer] = useState(60);

  const getQueryParams = () => {
    const priority = searchParams.get("priority");
    const status = searchParams.get("status");
    setRiskFilter(priority || "");
    setStatusFilter(status || "");
    return {
      priority: priority || "",
      status: status || "",
    };
  };

  const fetchCases = async () => {
    const { priority, status } = getQueryParams();
    try {
      const response = await fetch(
        `${process.env.REACT_APP_BASE_URL}/api/v1/cases?priority=${priority}&status=${status}`,
        {
          method: "GET",
          credentials: "include",
        },
      );
      const data = await response.json();
      if (!response.ok) {
        if (response.status === 401) {
          ErrorToaster("Session Expired. Please login again !");
          navigate("/", {
            replace: true,
          });
        }
        throw new Error("Error fetching case Data");
      }
      setCasesData(data);
      setFilteredData(data);
      console.log(data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    fetchCases();
  }, [statusFilter, riskFilter]);

  useEffect(() => {
    let timerRef;
    if (autoRefresh) {
      timerRef = setInterval(() => {
        if (timer > 0) {
          setTimer((timer) => --timer);
        } else {
          fetchCases();
          setTimer(60);
        }
      }, 1000);
    } else {
      if (timer !== 60) {
        setTimer(60);
      }
    }

    return () => {
      if (timerRef) {
        clearInterval(timerRef);
      }
    };
  }, [autoRefresh, timer]);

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
      {casesData === null ? (
        <div>Loading...</div>
      ) : (
        <Box
          sx={{
            backgroundColor: "white",
            width: xy.x > 1200 ? "87vw" : "92vw",
            paddingInline: "1vw",
            borderRadius: "20px",
            paddingBlock: "2vh",
            height: "82vh",
            position: "relative",
          }}
        >
          <CaseManagerSection2
            riskFilter={riskFilter}
            setRiskFilter={setRiskFilter}
            setStatusFilter={setStatusFilter}
            statusFilter={statusFilter}
            casesData={casesData}
            setCasesData={setCasesData}
            filteredData={filteredData}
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
