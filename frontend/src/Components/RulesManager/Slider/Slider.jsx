import React, { useState, useEffect, useMemo, useRef, memo } from "react";
import Box from "@mui/material/Box";
import Slider from "@mui/material/Slider";
import { styled } from "@mui/material/styles";

// Create marks with labels
const marks = [
  { value: 1, label: "OFF" },
  { value: 2, label: "LOW" },
  { value: 3, label: "MID" },
  { value: 4, label: "HIGH" },
  { value: 5, label: "MAX" },
];

// Color mapping for different slider positions
const thumbColors = {
  1: "#CA1930",
  2: "#CA5419",
  3: "#DEAA1C",
  4: "#91D14D",
  5: "#01AE4D",
};

// Label colors
const labelColors = {
  1: "#CA1930",
  2: "#CA5419",
  3: "#DEAA1B",
  4: "#91D14D",
  5: "#01AE4D",
};

const darkerColor = (hexColor, factor = 0.7) => {
  const hex = hexColor.replace("#", "");
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);
  const dr = Math.max(0, Math.floor(r * factor));
  const dg = Math.max(0, Math.floor(g * factor));
  const db = Math.max(0, Math.floor(b * factor));
  return `#${dr.toString(16).padStart(2, "0")}${dg
    .toString(16)
    .padStart(2, "0")}${db.toString(16).padStart(2, "0")}`;
};

const hexToRgba = (hex, alpha = 1) => {
  const cleanHex = hex.replace("#", "");
  const bigint = parseInt(cleanHex, 16);
  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};

// Map slider index ↔ weight value
const getValueForButton = (buttonNumber) => {
  const valueMap = { 1: 0, 2: 25, 3: 50, 4: 75, 5: 100 };
  return valueMap[buttonNumber] ?? 0;
};

const getIndexValueFromWeight = (weight) => {
  const idxMap = { 0: 1, 25: 2, 50: 3, 75: 4, 100: 5 };
  return idxMap[weight] ?? 1;
};

const SolidColorSlider = styled(Slider, {
  shouldForwardProp: (prop) => prop !== "direction",
})(({ blocker, value, direction }) => {
  const currentColor = thumbColors[value] || "#fff";
  const borderColor = darkerColor(currentColor);
  const shadowColor = hexToRgba(currentColor, 0.45); // Use thumb color with opacity for the ring
  const dropShadow = "0px 6px 8px 0px rgba(0, 0, 0, 0.25)"; // Bigger drop shadow
  const combinedShadow = `0px 0px 0px 4px ${shadowColor}, ${dropShadow}`; // Increased spread from 2px to 4px

  const trackTransition =
    direction === "backward"
      ? "width 150ms cubic-bezier(0.4,0,0.2,1) 80ms"
      : "width 225ms cubic-bezier(0.4,0,0.2,1)";
  const thumbTransition =
    direction === "backward"
      ? "left 150ms cubic-bezier(0.4,0,0.2,1) 80ms"
      : "left 225ms cubic-bezier(0.4,0,0.2,1)";

  return {
    height: 4,
    padding: "8px 0",
    marginBottom: "0px",
    "&.MuiSlider-root": {
      outline: "none !important",
      "&:focus": {
        outline: "none !important",
      },
      "&:focus-visible": {
        outline: "none !important",
      },
    },
    "& .MuiSlider-rail": {
      height: 1,
      borderRadius: 0,
      backgroundColor: "#C0C5CB",
      top: "50%",
      transform: "translateY(-50%)",
    },
    "& .MuiSlider-track": {
      height: 3,
      borderRadius: 2,
      backgroundColor: currentColor,
      top: "50%",
      transform: "translateY(-50%)",
      transition: trackTransition,
      border: "none",
    },
    "& .MuiSlider-thumb": {
      height: blocker ? 6 : 10,
      width: blocker ? 6 : 10,
      backgroundColor: currentColor,
      border: `1.5px solid ${borderColor}`,
      boxShadow: combinedShadow,
      transition: `background-color 0ms,border-color 0ms,box-shadow 0ms,${thumbTransition}`,
      // Remove all outlines and blue borders
      outline: "none !important",
      "&:hover, &.Mui-focusVisible, &.Mui-active": {
        boxShadow: combinedShadow,
        outline: "none !important",
      },
      "&.Mui-focusVisible": {
        outline: "none !important",
        boxShadow: combinedShadow,
        border: `1.5px solid ${borderColor}`,
      },
      "&:focus": {
        outline: "none !important",
      },
      "&:focus-visible": {
        outline: "none !important",
        boxShadow: combinedShadow,
        border: `1.5px solid ${borderColor}`,
      },
    },
    "& .MuiSlider-mark": {
      backgroundColor: "#C0C5CB",
      height: blocker ? 0 : 4,
      width: blocker ? 0 : 4,
      borderRadius: "50%",
      top: "50%",
      transform: "translateY(-50%)",
    },
    "& .MuiSlider-thumb.Mui-disabled": {
      backgroundColor: "#bdbdbd", // grey thumb
      border: "1.5px solid #bdbdbd", // grey border
      boxShadow:
        "0px 0px 0px 4px rgba(189, 189, 189, 0.45), 0px 6px 8px 0px rgba(0, 0, 0, 0.25)", // Bigger grey shadow for disabled state
    },
    "& .MuiSlider-markActive": {
      backgroundColor: currentColor,
    },
    "& .MuiSlider-markLabel": {
      fontSize: "10px",
      fontWeight: "bold",
      fontStyle: "italic",
      top: "18px",
      transform: "translateX(-50%)",
      opacity: 0,
      transition: "opacity 300ms",
      '&[data-index="0"]': { color: blocker ? "transparent" : labelColors[1] },
      '&[data-index="1"]': { color: labelColors[2] },
      '&[data-index="2"]': { color: labelColors[3] },
      '&[data-index="3"]': { color: labelColors[4] },
      '&[data-index="4"]': { color: labelColors[5] },
    },
    [`& .MuiSlider-markLabel[data-index="${value - 1}"]`]: {
      opacity: 1,
    },
  };
});

export default memo(
  function CustomSolidColorSlider({
    width = 316,
    initialWt = 50,
    onChangeHandler,
    ruleObj = { blocker: true },
  }) {
    const computedValue = useMemo(() => {
      if (ruleObj.blocker === true) {
        return 1;
      }
      return getIndexValueFromWeight(initialWt);
    }, [ruleObj.blocker, initialWt]);

    const [sliderValue, setSliderValue] = useState(computedValue);
    const [direction, setDirection] = useState("none");
    const prevRef = useRef(sliderValue);

    useEffect(() => {
      if (ruleObj.blocker === true) {
        setSliderValue(1);
      } else {
        setSliderValue(getIndexValueFromWeight(initialWt));
      }
    }, [ruleObj.blocker, initialWt]);

    const handleChange = (e, newIdx) => {
      const dir = newIdx > prevRef.current ? "forward" : "backward";
      setDirection(dir);
      setSliderValue(newIdx);
      prevRef.current = newIdx;

      const newWeight = getValueForButton(newIdx);

      const RuleDataInLC = JSON.parse(localStorage.getItem("RuleData")) || [];
      const updatedRuleData = RuleDataInLC.map((r) =>
        r.id === ruleObj.id ? { ...r, weightage: newWeight } : r,
      );
      localStorage.setItem("RuleData", JSON.stringify(updatedRuleData));
      // onChangeHandler(updatedRuleData);
      onChangeHandler({ ...ruleObj, weightage: newWeight });
    };

    return (
      <Box
        sx={{
          width,
          marginBlock: "0px",
          padding: "0 8px",
          position: "relative",
          // Add global styles to remove focus outlines
          "& *:focus": {
            outline: "none !important",
          },
          "& *:focus-visible": {
            outline: "none !important",
          },
          paddingLeft: "10px",
        }}
      >
        <SolidColorSlider
          blocker={ruleObj.blocker}
          value={sliderValue}
          onChange={handleChange}
          direction={direction}
          step={1}
          marks={marks}
          min={1}
          max={5}
          disableSwap
          valueLabelDisplay="off"
          disabled={ruleObj.blocker}
          sx={{
            // Additional styles to ensure no outline
            "& .MuiSlider-thumb": {
              outline: "none !important",
            },
            "& .MuiSlider-thumb.Mui-disabled": {
              backgroundColor: "#808080", // Set your desired grey color here
            },
            transform: "translateY(-10%) translateX(-0%)",
          }}
        />
      </Box>
    );
  },
  (prevProps, nextProps) => {
    return (
      prevProps.initialWt === nextProps.initialWt &&
      prevProps.ruleObj.blocker === nextProps.ruleObj.blocker &&
      prevProps.ruleObj.id === nextProps.ruleObj.id &&
      prevProps.width === nextProps.width
    );
  },
);
