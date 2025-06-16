// src/components/RuleManager/RulesManagerSection1Container.jsx
import React, { useState, useMemo } from "react";
import useWindow from "../../../customHooks/useWindow";
import RulesManagerSection1View from "./RulesManagerSection1View";

/*  ------------------------------------------------------------------
    Container keeps ALL logic exactly as it existed in the original file
    ------------------------------------------------------------------ */
const getValueForButton = (buttonNumber) => {
  const valueMap = { 1: 0, 2: 25, 3: 50, 4: 75, 5: 100 };
  return valueMap[buttonNumber] || 0;
};

const RulesManagerSection1Container = ({ data, allRules_LookUp }) => {
  /* local UI state (unchanged) */
  const [isSpeedometerVisible, setIsSpeedometerVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const xy = useWindow();

  /* speedometer calculation (unchanged) */
  const speedometerValues = useMemo(() => {
    if (Object.values(allRules_LookUp.current).length === 0) {
      return { maxValue: 1, value: 0 };
    }

    const maxValue =
      Object.values(allRules_LookUp.current).filter((elem) => !elem.blocker)
        .length * 100;

    const value = Object.values(allRules_LookUp.current)
      .filter((elem) => !elem.blocker)
      .reduce((acc, elem) => {
        return acc + (elem?.isBlocker === true ? 100 : elem?.weightage);
      }, 0);

    return { maxValue, value };
  }, [data, allRules_LookUp]);

  /* render pure View */
  return (
    <RulesManagerSection1View
      /* data */
      speedometerValues={speedometerValues}
      isSpeedometerVisible={isSpeedometerVisible}
      isLoading={isLoading}
      xy={xy}
      /* unused setters left intact in case they’re re-enabled later */
      setIsSpeedometerVisible={setIsSpeedometerVisible}
      setIsLoading={setIsLoading}
    />
  );
};

export default RulesManagerSection1Container;
