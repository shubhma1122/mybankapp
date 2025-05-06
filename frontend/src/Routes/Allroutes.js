import React from "react";
import { Routes, Route } from "react-router-dom";
import Form from "../Pages/Form";
import RuleEngine from "../Pages/RuleEngine";
import Result2 from "../Pages/Result2";
import CaseManager from "../Pages/CaseManager";
import CaseDetails from "../Pages/CaseDetails";
import CaseSummary from "../Pages/CaseSummary";
import WeightageComponent from "../Components/RuleEngine/RuleEngineWeightageButton"

const Login = () => {
  return (
    <div style={{ flexGrow: 1 , display:"flex"}} >
      <div style={{width:"75%" , background:"#F9F9F9"}}></div>
      <div style={{width:"25%" , background:"#95CFA5"}}></div>
    </div>
  );
};

export default function Allroutes() {
  return (
    <Routes>
      <Route path="/" element={<Form />} />
      {/* <Route path="/result" element={<Result />} /> */}
      {/* <Route path="/result" element={<Result2 />} /> */}
      <Route path="/ruleEngine" element={<RuleEngine />} />
      <Route path="/caseManager" element={<CaseManager />} />
      <Route path="/caseSummary" element={<CaseSummary />} />
      {/* <Route path="/testing" element={<WeightageComponent initialActive={3} />} /> */}
      <Route
        exact
        path="/caseManager/caseDetails/:caseNo"
        element={<CaseDetails />}
      />
      <Route path="/login" element={<Login/>} />
    </Routes>
  );
}
