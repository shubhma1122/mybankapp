import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
} from "@mui/material";
import Bg from "../Assests/RuleEngineBg.png";
import axios from "axios";

export default function CaseSummary() {
  const [caseSummary, setCaseSummary] = useState(null);
  const navigate = useNavigate();

  const handleCellClick = (priority, status) => {
    if (status === null && priority === null) {
      navigate(`/casemanager`);
      return;
    } else if (priority === null) {
      navigate(`/casemanager?status=${status}`);
      return;
    } else if (status === null) {
      navigate(`/casemanager?priority=${priority}`);
      return;
    }
    navigate(`/casemanager?priority=${priority}&status=${status}`);
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          "http://localhost:7000/api/caseSummary"
        );
        setCaseSummary(response.data.data[0]);
        console.log(caseSummary); // Assuming the first object in the array is needed
      } catch (error) {
        console.error("Error fetching case summary:", error);
      }
    };

    fetchData();
  }, []);
  if (!caseSummary) {
    return <Typography>Loading...</Typography>;
  }

  const statusData = [
    {
      label: "All New Cases",
      count: caseSummary.Total_New_Case,
      color: "#DBE5EE",
      textColour: "#3C4043",
      APICall: "New",
    },
    {
      label: "All Open Cases",
      count: caseSummary.Total_Opened_Case,
      color: "#DBE5EE",
      textColour: "#3C4043",
      APICall: "Opened",
    },
    {
      label: "All In Progress Cases",
      count: caseSummary.Total_In_Progress_Case,
      color: "#DBE5EE",
      textColour: "#3C4043",
      APICall: "In-Progress",
    },
    {
      label: "All Closed Cases",
      count: caseSummary.Total_Closed_Case,
      color: "#DBE5EE",
      textColour: "#3C4043",
      APICall: "Closed",
    },
  ];

  return (
    <Box
      sx={{
        width: "100%",
        minHeight: "104vh",
        backgroundImage: `url(${Bg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
        marginTop: "-100px",
        padding: "150px 100px 0 100px",
      }}
    >
      <Box
        sx={{
          padding: "30px 150px",
          width: "100%",
          margin: "0 auto",
          bgcolor: "white",
        }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 3,
          }}
        >
          <Typography
            variant="h5"
            sx={{
              fontSize: "22px",
              fontWeight: "700",
              lineHeight: "28px",
              textAlign: "left",
              color: `#3C4043`,
            }}
          >
            Summary
          </Typography>
        </Box>

        <Typography variant="h6" sx={{ mb: 2, textAlign: "left" }}>
          All cases according to status
        </Typography>

        <Box sx={{ display: "flex", gap: 2, mb: 4, textAlign: "left" }}>
          {statusData.map((status) => (
            <Paper
              key={status.label}
              sx={{
                flex: 1,
                padding: "20px 20px 50px 20px",
                bgcolor: "#ffffff",
                display: "flex",
                flexDirection: "column",
                alignItems: "left",
                border: "1px solid #DEDEDE",
                textAlign: "left",
              }}
            >
              <Typography
                variant="subtitle2"
                sx={{
                  width: "200px",
                  textAlign: "center",
                  mb: 1,
                  border: `none`,
                  marginBottom: "20px",
                  bgcolor: status.color,
                  padding: "5px 10px",
                  borderRadius: "20px",
                  color: status.textColour,
                }}
              >
                {status.label}
              </Typography>
              <Typography
                variant="h4"
                sx={{
                  marginLeft: "15px",
                  fontSize: "50px",
                  fontWeight: "700",
                }}
              >
                {status.count}
              </Typography>
            </Paper>
          ))}
        </Box>

        <Typography variant="h6" sx={{ mb: 2, textAlign: "left" }}>
          All cases according to priority
        </Typography>

        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow
                sx={
                  {
                    // Adjust for header row height
                  }
                }
              >
                <TableCell
                  sx={{
                    fontWeight: "bold",
                    textAlign: "center",
                  }}
                >
                  <Button
                    variant="contained"
                    color="primary"
                    sx={{ bgcolor: "rgb(21, 128, 61)" }}
                    onClick={() => handleCellClick(null, null)}
                  >
                    See All Cases
                  </Button>
                </TableCell>
                <TableCell
                  align="center"
                  sx={{
                    fontSize: "16px",
                    fontWeight: "700",
                    bgcolor: "#76302E",
                    color: "#fff",
                    cursor: "pointer",
                    "&:hover": {
                      bgcolor: "#5A2623",
                    },
                  }}
                  onClick={() => handleCellClick("P1", null)}
                >
                  P1
                </TableCell>
                <TableCell
                  align="center"
                  sx={{
                    fontSize: "16px",
                    fontWeight: "700",
                    bgcolor: "#F76561",
                    color: "#fff",
                    cursor: "pointer",
                    "&:hover": {
                      bgcolor: "#D65350",
                    },
                  }}
                  onClick={() => handleCellClick("P2", null)}
                >
                  P2
                </TableCell>
                <TableCell
                  align="center"
                  sx={{
                    fontSize: "16px",
                    fontWeight: "700",
                    bgcolor: "#F2E1A4",
                    color: "#78756E",
                    cursor: "pointer",
                    "&:hover": {
                      bgcolor: "#E0D295",
                    },
                  }}
                  onClick={() => handleCellClick("P3", null)}
                >
                  P3
                </TableCell>
                <TableCell
                  align="center"
                  sx={{
                    fontSize: "16px",
                    fontWeight: "700",
                    bgcolor: "#11AF22",
                    color: "#fff",
                    cursor: "pointer",
                    "&:hover": {
                      bgcolor: "#159A1A",
                    },
                  }}
                  onClick={() => handleCellClick("P4", null)}
                >
                  P4
                </TableCell>
                <TableCell
                  align="center"
                  sx={{
                    fontSize: "16px",
                    fontWeight: "700",
                    bgcolor: "#B2FFC5",
                    color: "#156E2D",
                    cursor: "pointer",
                    "&:hover": {
                      bgcolor: "#9AEFB0",
                    },
                  }}
                  onClick={() => handleCellClick("P5", null)}
                >
                  P5
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {[
                {
                  status: "New",
                  values: [
                    caseSummary.Dark_Red_New,
                    caseSummary.Red_New,
                    caseSummary.Amber_New,
                    caseSummary.Green_New,
                    caseSummary.Light_Green_New,
                  ],
                },
                {
                  status: "Opened",
                  values: [
                    caseSummary.Dark_Red_Opened,
                    caseSummary.Red_Opened,
                    caseSummary.Amber_Opened,
                    caseSummary.Green_Opened,
                    caseSummary.Light_Green_Opened,
                  ],
                },
                {
                  status: "In-Progress",
                  values: [
                    caseSummary.Dark_Red_In_Progress,
                    caseSummary.Red_In_Progress,
                    caseSummary.Amber_In_Progress,
                    caseSummary.Green_In_Progress,
                    caseSummary.Light_Green_In_Progress,
                  ],
                },
                {
                  status: "Closed",
                  values: [
                    caseSummary.Dark_Red_Closed,
                    caseSummary.Red_Closed,
                    caseSummary.Amber_Closed,
                    caseSummary.Green_Closed,
                    caseSummary.Light_Green_Closed,
                  ],
                },
              ].map((row, rowIndex) => (
                <TableRow
                  key={rowIndex}
                  sx={
                    {
                      // Adjust for body row height
                    }
                  }
                >
                  <TableCell
                    sx={{
                      textAlign: "center",
                      cursor: "pointer",
                      width: "250px",
                      backgroundColor: "#FFFFFF",
                    }}
                  >
                    <Button
                      onClick={() => handleCellClick(null, row.status)}
                      sx={{
                        fontWeight: "bold",
                        width: "150px",
                        textTransform: "none",
                        background:
                          "linear-gradient(to right, #77D081, #5D9F64)",
                        color: "#fff",
                        "&:hover": {
                          backgroundColor: "#FFFFFF",
                          border: "1px solid #5D9F29",
                        },
                      }}
                    >
                      {row.status}
                    </Button>
                  </TableCell>
                  {row.values.map((value, colIndex) => {
                    const priorities = ["P1", "P2", "P3", "P4", "P5"];
                    return (
                      <TableCell
                        key={colIndex}
                        align="center"
                        sx={{
                          fontWeight: "bold",
                          cursor: "pointer",
                          "&:hover": {
                            backgroundColor: "#DEDEDE",
                          },
                        }}
                        onClick={() =>
                          handleCellClick(priorities[colIndex], row.status)
                        }
                      >
                        {value}
                      </TableCell>
                    );
                  })}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
    </Box>
  );
}
