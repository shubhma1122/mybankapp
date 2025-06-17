import React from "react";
import { Routes, Route } from "react-router-dom";

// Refactored Pages
import Login from "../Pages/Login";
import CaseSummary from "../Pages/CaseSummary";
import CaseManager from "../Pages/CaseList";
import CaseDetails from "../Pages/CaseDetails";
import RuleEngine from "../Pages/RulesManager";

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
