import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
// import BlueBg from "../Assests/blueBackground.svg";
import RuleEngineGreen from "../Assests/RuleEngineGreen.svg";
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

import newCasesIcon from "../Assests/newCasesIcon.png";
import closedCasesIcon from "../Assests/closedCasesIcon.png";
import openCasesIcon from "../Assests/openCasesIcon.png";
import stopWatchIcon from "../Assests/stopWatchIcon.png";
import calenderInfoIcon from "../Assests/calenderInfoIcon.svg";

import SliderTabButton from "../Components/RuleEngine/TabSwitch";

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
          `${process.env.REACT_APP_BASE_URL}/api/caseSummary`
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
      label: "New Cases",
      count: caseSummary.Total_New_Case,
      color: "#DBE5EE",
      textColour: "#3C4043",
      APICall: "New",
      icon: newCasesIcon,
    },
    {
      label: "Open Cases",
      count: caseSummary.Total_Opened_Case,
      color: "#DBE5EE",
      textColour: "#3C4043",
      APICall: "Opened",
      icon: openCasesIcon,
    },
    {
      label: "In-Progress Cases",
      count: caseSummary.Total_In_Progress_Case,
      color: "#DBE5EE",
      textColour: "#3C4043",
      APICall: "In-Progress",
      icon: stopWatchIcon,
    },
    {
      label: "Closed Cases",
      count: caseSummary.Total_Closed_Case,
      color: "#DBE5EE",
      textColour: "#3C4043",
      APICall: "Closed",
      icon: closedCasesIcon,
    },
  ];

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
        // display: "flex",
        // flexDirection: "column",
        // paddingTop: "100px",
        // marginTop: "-75px",
        // alignItems: "center",
        // justifyContent:"center",
        paddingTop: "30px",
        paddingBottom: "10px",
      }}
    >
      <Box
        sx={{
          padding: "30px",
          width: "84vw",
          height: "82vh",
          margin: "0 auto",
          bgcolor: "#FAFAFA",
          borderRadius: "8px",
          overflow:"hidden"
        }}
      >
        <SliderTabButton />
        <p
          style={{
            fontSize: "32px",
            fontWeight: "bold",
            marginBlock: "10px",
            textAlign: "left",
            fontFamily: "Mulish",
          }}
        >
          Summary
        </p>

        <p
          style={{
            fontSize: "20px",
            textAlign: "left",
            marginBlock: "0px",
            marginBottom: "10px",
          }}
        >
          All cases according to status
        </p>

        <Box
          sx={{
            display: "flex",
            gap: 2,
            mb: 4,
            textAlign: "left",
            marginBottom: "10px",
          }}
        >
          {statusData.map((status) => (
            <Paper
              key={status.label}
              sx={{
                flex: 1,
                padding: "10px 30px",
                // bgcolor: "#ffffff",
                display: "flex",
                flexDirection: "column",
                alignItems: "left",
                justifyContent: "center",
                gap: "0px",
                border: "1px solid rgb(255,255,255,0.2)",
                textAlign: "left",
                backgroundImage:
                  "linear-gradient(to bottom, #536298 , #364372)",
                borderRadius: "14px",
                height: "145px",
                color: "white",
                margin: "0px",
              }}
            >
              {/* <Typography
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
              </Typography> */}
              <div
                style={{ display: "flex", gap: "5px", alignItems: "center" }}
              >
                <img
                  src={status.icon}
                  style={{ height: "fit-content", width: "fit-content" }}
                />
                <p
                  style={{
                    fontSize: "24px",
                    marginBlock: "0px",
                    marginBottom: "5px",
                  }}
                >
                  {status.label}
                </p>
              </div>
              <Typography
                variant="h4"
                sx={{
                  fontSize: "32px",
                  fontWeight: "700",
                  marginLeft: "6px",
                }}
              >
                {status.count}
                {/* 10 */}
              </Typography>
            </Paper>
          ))}
        </Box>

        <div style={{ height: "38vh", overflow: "hidden" }}>
          <Typography
            variant="h6"
            sx={{ mb: 2, textAlign: "left", fontSize: "20px" }}
          >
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
        </div>
        <div
          style={{
            height: "52px",
            marginTop: "15px",
            borderRadius: "10px",
            overflow: "hidden",
            display: "flex",
          }}
        >
          <div
            style={{
              height: "100%",
              width: "88px",
              paddingInline: "15px",
              paddingBlock: "5px",
              background: "#757575",
              display: "flex",
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <img src={calenderInfoIcon} />
            <p style={{ fontSize: "14px", color: "#fff" }}>Info</p>
          </div>
          <div
            style={{
              border: "1px solid #DEDEDE",
              flexGrow: 1,
              borderRadius: "0 10px 10px 0",
              padding:"5px"
            }}
          >
            <ul className="myList" style={{margin:"0" , color:'#3C4043' , marginLeft:'-18px' , marginTop:"-2px"}}>
              {[
                "P1 & P5 are not actionable.",
                "P2, P3 P4 can be configured.",
                "The Severity of the Risk moves from P1 High Risk cases to P5 Low risk Cases.",
              ].map((ele, index) => (
                <li style={{ textAlign: "left" , fontSize:"11px" , margin:"0px" , paddingLeft:'0px' }}>{ele}</li>
              ))}
            </ul>
          </div>
        </div>
      </Box>
    </Box>
  );
}
