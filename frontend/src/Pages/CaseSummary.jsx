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


const colorP={
  "P1":"#C60000",
  "P2":"#FE0000",
  "P3":"#F7BA00",
  "P4":"#91D14D",
  "P5":"#01AE4D"
}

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

   const fetchData = async () => {
      try {
       const response = await axios.get(
  `${process.env.REACT_APP_BASE_URL}/api/v1/casesummaryinfo`,
  { withCredentials: true }
);

        setCaseSummary(response.data);
        console.log(response); // Assuming the first object in the array is needed
      } catch (error) {
        console.error("Error fetching case summary:", error);
      }
    };

  useEffect(() => {
    fetchData();
  }, []);

  if (!caseSummary) {
    return <Typography>Loading...</Typography>;
  }

  const statusData = [
    {
      label: "New Cases",
      count: caseSummary.totalNewCase ?? "NA",
      color: "#DBE5EE",
      textColour: "#3C4043",
      APICall: "New",
      icon: newCasesIcon,
    },
    {
      label: "Open Cases",
      count: caseSummary.totalOpenedCase ?? "NA",
      color: "#DBE5EE",
      textColour: "#3C4043",
      APICall: "Opened",
      icon: openCasesIcon,
    },
    {
      label: "In-Progress Cases",
      count: caseSummary.totalInProgressCase ?? "NA",
      color: "#DBE5EE",
      textColour: "#3C4043",
      APICall: "In-Progress",
      icon: stopWatchIcon,
    },
    {
      label: "Closed Cases",
      count: caseSummary.totalClosedCase ?? "NA",
      color: "#DBE5EE",
      textColour: "#3C4043",
      APICall: "Closed",
      icon: closedCasesIcon,
    },
  ];


  const gridData=[
                  {
                    priority: "P1",
                    values: [
                      caseSummary?.darkRedNew ?? "NA",
                      caseSummary?.darkRedOpened ?? "NA",
                      caseSummary?.darkRedInProgress ?? "NA",
                      caseSummary?.darkRedClosed ??  "NA" ,
                    ],
                  },
                  {
                    priority: "P2",
                    values: [
                      caseSummary?.redNew  ??  "NA" ,
                      caseSummary?.redOpened  ??  "NA" ,
                      caseSummary?.redInProgress  ??  "NA" ,
                      caseSummary?.redClosed  ??  "NA" ,
                    ],
                  },
                  {
                    priority: "P3",
                    values: [
                      caseSummary?.amberNew  ??  "NA" ,
                      caseSummary?.amberOpened  ??  "NA" ,
                      caseSummary?.amberInProgress  ??  "NA" ,
                      caseSummary?.amberClosed  ??  "NA" ,
                    ],
                  },
                  {
                    priority: "P4",
                    values: [
                      caseSummary?.greenNew  ??  "NA" ,
                      caseSummary?.greenOpened  ??  "NA" ,
                      caseSummary?.greenInProgress  ??  "NA" ,
                      caseSummary?.greenClosed  ??  "NA" ,
                    ],
                  },
                  {
                    priority: "P5",
                    values: [
                      caseSummary?.darkGreenNew  ??  "NA" ,
                      caseSummary?.darkGreenOpened  ??  "NA" ,
                      caseSummary?.darkGreenInProgress  ??  "NA" ,
                      caseSummary?.darkGreenClosed  ??  "NA" ,
                    ],
                  },
                ]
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
          overflow: "hidden",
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
                  "linear-gradient(to bottom, #1B8C3A , #16B040)",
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
                  {status.label || "label"}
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
                {status.count || 0}
                {/* 10 */}
              </Typography>
            </Paper>
          ))}
        </Box>

        <div style={{ height: "38vh", overflow: "hidden" }}>
          {/*  height of this  */}
          <Typography
            variant="h6"
            sx={{ mb: 1, textAlign: "left", fontSize: "20px" }}
          >
            All cases according to priority
          </Typography>

          <TableContainer sx={{height:"calc( 38vh - 40px )"}} component={Paper}>
            <Table sx={{}}>
              <TableHead>
                <TableRow
                  sx={{
                    height: "calc((38vh - 40px) / 6)",
                    padding:"0px",
                    width:"100%"
                  }}
                >
                  <TableCell
                    sx={{
                      fontWeight: "bold",
                      textAlign: "center",
                      height: "auto", // Allow cell to inherit row height
                      height: "calc((38vh - 40px) / 6)",
                      padding:"0px",
                      width:"10vw",
                      padding:'5px',
                    }}
                  >
                    <Button
                      variant="contained"
                      color="primary"
                      sx={{ bgcolor: "#156E2D" , width:"100%"}}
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
                      color: "#fff",
                      cursor: "pointer",
                      height: "calc((38vh - 40px) / 6)",
                      padding:"0px",
                      // width:"calc( (100% - 220px)/ 4 )",
                      width:"15vw",
                      padding:'5px'
                    }}
                    // onClick={() => handleCellClick("P1", null)}
                  >
                    
                    <Button
                      variant="contained"
                      color="primary"
                      sx={{ bgcolor: "#156E2D" ,  width:"100%"  }}
                      onClick={() => handleCellClick(null, "New")}
                    >
                      New 
                    </Button>
                  </TableCell>
                  <TableCell
                    align="center"
                    sx={{
                      fontSize: "16px",
                      fontWeight: "700",
                      color: "#fff",
                      cursor: "pointer",
                       height: "calc((38vh - 40px) / 6)",
                      padding:"5px",
                      // width:"calc( (100% - 220px)/ 4 )"
                      width:"15vw",
                    }}
                    // onClick={() => handleCellClick("P2", null)}
                  >
                    <Button
                      variant="contained"
                      color="primary"
                      sx={{ bgcolor: "#156E2D" ,  width:"100%"  }}
                      onClick={() => handleCellClick(null, "Opened")}
                    >
                      OPENED
                    </Button>
                  </TableCell>
                  <TableCell
                    align="center"
                    sx={{
                      fontSize: "16px",
                      fontWeight: "700",
                      color: "#78756E",
                       height: "calc((38vh - 40px) / 6)",
                      cursor: "pointer",
                      padding:"0px",
                      // width:"calc( (100% - 220px)/ 4 )"
                      width:"15vw",
                    }}
                    // onClick={() => handleCellClick("P3", null)}
                  >
                      <Button
                      variant="contained"
                      color="primary"
                      sx={{ bgcolor: "#156E2D" ,  width:"100%"  }}
                      onClick={() => handleCellClick(null, "In-Progress" )}
                    >
                      IN PROGRESS
                    </Button>
                  </TableCell>
                  <TableCell
                    align="center"
                    sx={{
                      fontSize: "16px",
                      fontWeight: "700",
                      color: "#fff",
                       height: "calc((38vh - 40px) / 6)",
                      cursor: "pointer",
                      padding:"5px",
                      // width:"calc( (100% - 220px)/ 4 )"
                      width:"15vw",
                    }}
                    // onClick={() => handleCellClick("P4", null)}
                  >
                     <Button
                      variant="contained"
                      color="primary"
                      sx={{ bgcolor: "#156E2D" ,  width:"100%"  }}
                      onClick={() => handleCellClick(null, "Closed")}
                    >
                      CLOSED
                    </Button>
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {gridData.map((row, rowIndex) => (
                  <TableRow
                    key={rowIndex}
                    sx={{
                      height: "calc((38vh - 40px) / 6)"
                    }}
                  >
                    <TableCell
                      sx={{
                        textAlign: "center",
                        cursor: "pointer",
                        width: "10vw",
                        backgroundColor: "#FFFFFF",
                        height: "auto",
                        padding:"5px",
                      }}
                    >
                      <Button
                        onClick={() => handleCellClick(row.priority,null)}
                        sx={{
                          fontWeight: "bold",
                          width: "100%",
                          textTransform: "none",
                          background:
                            colorP[row.priority],
                          color: "#fff",
                        }}
                      >
                        {row.priority}
                      </Button>
                    </TableCell>
                    {row.values.map((value, colIndex) => {
                      const status = ["New","Opened","In-Progress","Closed"];
                      return (
                        <TableCell
                          key={colIndex}
                          align="center"
                          sx={{
                            cursor: "pointer",
                            width:"15vw",
                            height: "auto", // Allow cell to inherit row height
                            padding:'5px'
                          }}
                          onClick={() =>
                            handleCellClick(row.priority,status[colIndex])
                          }
                        >
                          <Button sx={{
                            "&:hover": {
                              backgroundColor: "#DEDEDE",
                            },
                            fontWeight: "bold",
                            border:"1px solid #DEDEDE",
                            width:"100%"
                          }} >
                          {value || 0 }
                          </Button>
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
              padding: "5px",
            }}
          >
            <ul
              className="myList"
              style={{
                margin: "0",
                color: "#3C4043",
                marginLeft: "-18px",
                marginTop: "-2px",
              }}
            >
              {[
                "P1 & P5 are not actionable.",
                "P2, P3 P4 can be configured.",
                "The Severity of the Risk moves from P1 High Risk cases to P5 Low risk Cases.",
              ].map((ele, index) => (
                <li
                  style={{
                    textAlign: "left",
                    fontSize: "11px",
                    margin: "0px",
                    paddingLeft: "0px",
                  }}
                >
                  {ele}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Box>
    </Box>
  );
}
