import React, { useEffect, useState } from "react";
import Skeleton from "@mui/material/Skeleton";
import Box from "@mui/material/Box";
import { TrafficLights } from "../Components/RuleEngine/TrafficLights";
import RuleEngineBg from "../Assests/RuleEngineBg.png";

export default function Result2() {
  const [color, setColor] = useState();
  const data = JSON.parse(localStorage.getItem("ResultData")) || [];

  // Set traffic light color based on percentage
  useEffect(() => {
    if (data.percentage > 90) {
      setColor("darkred");
    } else if (data.percentage > 70) {
      setColor("red");
    } else if (data.percentage > 40) {
      setColor("orange");
    } else {
      setColor("green");
    }
  }, [color]);

  if (!data.data || !data.data.length) {
    return (
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          height: "100vh",
        }}
      >
        <Skeleton variant="text" width={200} height={40} />
        <Skeleton variant="rectangular" width={300} height={100} />
        <Skeleton variant="text" width={200} height={40} />
      </Box>
    );
  }

  // Calculate totals for each column
  const totals = data?.data?.reduce(
    (acc, row) => {
      acc.default_range += row.default_range || 0;
      acc.custom_range += row.custom_range || 0;
      acc.actual_score += row.actual_score || 0;
      acc.generated_score += row.generated_score || 0;
      return acc;
    },
    { default_range: 0, custom_range: 0, actual_score: 0, generated_score: 0 },
  );

  return (
    <Box
      sx={{
        width: "100%",
        minHeight: "89vh",
        backgroundImage: `url(${RuleEngineBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        paddingBottom: "100px",
      }}
    >
      <TrafficLights color={color} />

      {/* Add Custom and Default Overall Range Above the Table */}
      <Box sx={{ textAlign: "center", margin: "20px 0" }}>
        <h3>Default Overall Range : 0 - 200</h3>
        <h3>Custom Overall Range : 0 - {data.custom_overall || 0}</h3>
      </Box>

      <div>
        <h2>Result</h2>
        <table
          border="1"
          style={{
            borderCollapse: "collapse",
            width: "60%",
            margin: "auto",
            backgroundColor: "white",
            boxShadow:
              "rgba(50, 50, 105, 0.15) 0px 2px 5px 0px, rgba(0, 0, 0, 0.05) 0px 1px 1px 0px",
          }}
        >
          <thead>
            <tr>
              <th style={{ padding: "8px" }}>Name</th>
              <th style={{ padding: "8px" }}>Default Range</th>
              <th style={{ padding: "8px" }}>Custom Range</th>
              <th style={{ padding: "8px" }}>Actual Score</th>
              <th style={{ padding: "8px" }}>Calculated Score</th>
            </tr>
          </thead>
          <tbody>
            {data.data.map((row, index) => (
              <tr key={index}>
                <td style={{ padding: "8px" }}>{row.name}</td>
                <td style={{ padding: "8px" }}>{"0-" + row.default_range}</td>
                <td style={{ padding: "8px" }}>
                  {"0-" + (row.custom_range || 0)}
                </td>
                <td style={{ padding: "8px" }}>{row.actual_score}</td>
                <td style={{ padding: "8px" }}>{row.generated_score}</td>
              </tr>
            ))}
            {/* Total Row */}
            <tr>
              <td style={{ padding: "8px", fontWeight: "bold" }}>Total</td>
              <td
                style={{ padding: "8px", fontWeight: "bold" }}
              >{`0-${totals.default_range}`}</td>
              <td
                style={{ padding: "8px", fontWeight: "bold" }}
              >{`0-${totals.custom_range}`}</td>
              <td style={{ padding: "8px", fontWeight: "bold" }}>
                {totals.actual_score}
              </td>
              <td style={{ padding: "8px", fontWeight: "bold" }}>
                {totals.generated_score}
              </td>
            </tr>
            {/* Percentage Row */}
            <tr>
              <td
                style={{
                  padding: "8px",
                  fontWeight: "bold",
                  textAlign: "center",
                }}
              >
                Percentage:
              </td>
              <td
                colSpan="4"
                style={{
                  padding: "8px",
                  fontWeight: "bold",
                  textAlign: "center", // Center-aligns the percentage value
                }}
              >
                {data.percentage || 0}%
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </Box>
  );
}
