import React from "react";
import { Routes, Route } from "react-router-dom";
import Form from "../Pages/Form";
import RuleEngine from "../Pages/RuleEngine";
import Result2 from "../Pages/Result2";
import CaseManager from "../Pages/CaseManager";
import CaseDetails from "../Pages/CaseDetails";
import CaseSummary from "../Pages/CaseSummary";

import WeightageComponent from "../Components/RuleEngine/RuleEngineWeightageButton";
import Slider from "../Components/Slider";
import Login from "../Components/Login/Login";
import ProtectedRoute from "../Components/ProtectedRoute";
import { Navigate } from "react-router-dom";

export default function Allroutes() {
  return (
    <Routes>
      {/* Public routes */}
      {/* <Route path="/login" element={<Login />} /> */}
      <Route path="/" element={<Login />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
      <Route path="/testing" element={<Slider />} />
      {/* Protected routes */}
      <Route element={<ProtectedRoute />}>
        <Route path="/ruleEngine" element={<RuleEngine />} />
        {/* <Route path="/caseManager" element={<CaseManager />} /> */}
        <Route
          path="/caseManager"
          element={
            <div style={{ height: "100%", overflow: "hidden" }}>
              case CaseManager
            </div>
          }
        />
        <Route path="/caseSummary" element={<CaseSummary />} />
        <Route
          path="/caseManager/caseDetails/:caseNo"
          element={<CaseDetails />}
        />
      </Route>
    </Routes>
  );
}
