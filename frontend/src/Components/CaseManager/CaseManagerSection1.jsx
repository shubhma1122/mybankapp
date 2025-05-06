import { Box, MenuItem, Select, Typography } from "@mui/material";
import React, { useState } from "react";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";

export default function CaseManagerSection1() {
  const [company, setCompany] = useState("");

  const handleChange = (event) => {
    setCompany(event.target.value);
  };
  return (
    <Box>
      <Typography variant="h6" gutterBottom component="div">
        <Select
          labelId="company-select-label"
          value={company}
          onChange={handleChange}
          displayEmpty
          IconComponent={() => null}
          sx={{
            border: "none",
            "& .MuiOutlinedInput-notchedOutline": {
              border: "none",
            },
            "&:hover .MuiOutlinedInput-notchedOutline": {
              border: "none",
            },
            "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
              border: "none",
            },
            fontSize: "14px",
            fontFamily: "Mulish, sans-serif", // Applies to the selected value
            "& .MuiSelect-select": {
              fontSize: "14px",
              fontFamily: "Mulish, sans-serif",
            },
          }}
        >
          <MenuItem
            value=""
            sx={{
              fontSize: "14px",
              fontFamily: "Mulish, sans-serif",
            }}
          >
            <>Select Company</>
          </MenuItem>
          <MenuItem
            value="Axis Bank"
            sx={{
              fontSize: "14px",
              fontFamily: "Mulish, sans-serif",
            }}
          >
            Axis Bank
          </MenuItem>
          <MenuItem
            value="Unitrestech"
            sx={{
              fontSize: "14px",
              fontFamily: "Mulish, sans-serif",
            }}
          >
            Unitrestech
          </MenuItem>
          <MenuItem
            value="Unitres"
            sx={{
              fontSize: "14px",
              fontFamily: "Mulish, sans-serif",
            }}
          >
            Unitres
          </MenuItem>
        </Select>
      </Typography>
    </Box>
  );
}
