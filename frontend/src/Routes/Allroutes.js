import React from "react";
import { Routes, Route } from "react-router-dom";
import RuleEngine from "../Pages/RuleEngine";
import CaseManager from "../Pages/CaseManager";
import CaseDetails from "../Pages/CaseDetails";
import CaseSummary from "../Pages/CaseSummary";
import Slider from "../Components/Slider";
import Login from "../Components/Login/Login";
import ProtectedRoute from "../Components/ProtectedRoute";
import { Navigate } from "react-router-dom";

export default function Allroutes() {
  return (
    <Routes>
      {/* Public routes */}
      <Route path="/" element={<Login />} />
       <Route path="*" element={<Navigate to="/" replace />} />
        
      {/* Protected routes */}
      <Route element={<ProtectedRoute />}>
       
        <Route
          path="/casemanager/casedetails/:caseNo"
          element={<CaseDetails />}
        />
        <Route path="/casemanager" element={<CaseManager />} />
        <Route path="/ruleengine" element={<RuleEngine />} />
        <Route path="/casesummary" element={<CaseSummary />} />
      </Route>
  
    </Routes>
  );
}


   {/* <Route
          path="/caseManager"
          element={
            <div style={{ height: "100%", overflow: "hidden" }}>
              <TabSwitch />
              This is case CaseManager screen
            </div>
          }
        /> */}
        {/* <Route path="/caseSummary" element={<CaseSummary />} /> */}
