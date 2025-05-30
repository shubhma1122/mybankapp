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

import newCasesIcon from "../Assests/newCasesIcon.svg";
import closedCasesIcon from "../Assests/closedCasesIcon.png";
import openCasesIcon from "../Assests/openCasesIcon.png";
import stopWatchIcon from "../Assests/stopWatchIcon.png";
import calenderInfoIcon from "../Assests/calenderInfoIcon.svg";

import SliderTabButton from "../Components/RuleEngine/TabSwitch";

const colorP = {
  P1: "#C60000",
  P2: "#FE0000",
  P3: "#F7BA00",
  P4: "#91D14D",
  P5: "#01AE4D",
};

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

  useEffect(async () => {
    await fetchData();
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

  const gridData = [
    {
      priority: "P1",
      values: [
        caseSummary?.darkRedNew ?? "NA",
        caseSummary?.darkRedOpened ?? "NA",
        caseSummary?.darkRedInProgress ?? "NA",
        caseSummary?.darkRedClosed ?? "NA",
      ],
    },
    {
      priority: "P2",
      values: [
        caseSummary?.redNew ?? "NA",
        caseSummary?.redOpened ?? "NA",
        caseSummary?.redInProgress ?? "NA",
        caseSummary?.redClosed ?? "NA",
      ],
    },
    {
      priority: "P3",
      values: [
        caseSummary?.amberNew ?? "NA",
        caseSummary?.amberOpened ?? "NA",
        caseSummary?.amberInProgress ?? "NA",
        caseSummary?.amberClosed ?? "NA",
      ],
    },
    {
      priority: "P4",
      values: [
        caseSummary?.greenNew ?? "NA",
        caseSummary?.greenOpened ?? "NA",
        caseSummary?.greenInProgress ?? "NA",
        caseSummary?.greenClosed ?? "NA",
      ],
    },
    {
      priority: "P5",
      values: [
        caseSummary?.darkGreenNew ?? "NA",
        caseSummary?.darkGreenOpened ?? "NA",
        caseSummary?.darkGreenInProgress ?? "NA",
        caseSummary?.darkGreenClosed ?? "NA",
      ],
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
          padding: "2.75vh",
          width: "84vw",
          height: "82vh",
          margin: "0 auto",
          bgcolor: "#FAFAFA",
          borderRadius: "8px",
          overflow: "hidden",
          boxShadow: 4,
        }}
      >
        <SliderTabButton />
        <p
          style={{
            fontSize: "3.5vh",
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
            fontSize: "2.1vh",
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
            gap: "0.26vw",
            mb: 4,
            textAlign: "left",
            marginBottom: "0.93vh",
          }}
        >
          {statusData.map((status) => (
            <Paper
              key={status.label}
              sx={{
                flex: 1,
                padding: "0.93vh 1.56vw", // 10px 30px converted
                display: "flex",
                flexDirection: "column",
                alignItems: "left",
                justifyContent: "center",
                gap: "0px",
                border: "1px solid rgb(255,255,255,0.2)",
                textAlign: "left",
                backgroundImage:
                  "linear-gradient(to bottom, #1B8C3A , #16B040)",
                borderRadius: "0.73vw", // 14px converted
                height: "13.43vh", // 145px converted to vh
                color: "white",
                margin: "0px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  gap: "0.26vw", // 5px converted
                  alignItems: "center",
                }}
              >
                <img
                  src={status.icon}
                  style={{
                    height: "4vh",
                    width: "4vh",
                  }}
                />
                <p
                  style={{
                    fontSize: "2.22vh", // Responsive font with limits
                    marginBlock: "0px",
                    marginBottom: "0.46vh", // 5px converted
                  }}
                >
                  {status.label || "label"}
                </p>
              </div>
              <Typography
                variant="h4"
                sx={{
                  fontSize: "2.96vh", // Responsive font with limits
                  fontWeight: "700",
                  marginLeft: "0.31vw", // 6px converted
                }}
              >
                {status.count || 0}
              </Typography>
            </Paper>
          ))}
        </Box>

        <div
          style={{
            height:
              "calc(82vh - 5.5vh - 3.8vh - 3.5vh - 10px - 2.1vh - 10px - 1vh - 13.5vh - 8vh)",
          }}
        >
          {/*  height of this  */}
          <Typography
            variant="h6"
            sx={{ mb: "0px", textAlign: "left", fontSize: "2.2vh" }}
          >
            All cases according to priority
          </Typography>
          {/* -------------------------------------------- */}

          <TableContainer
            sx={{
              height:
                "calc(82vh - 5.5vh - 3.8vh - 3.5vh - 10px - 2.1vh - 10px - 1vh - 13.5vh - 8vh - 3vh)",
              maxHeight:
                "calc(82vh - 5.5vh - 3.8vh - 3.5vh - 10px - 2.1vh - 10px - 1vh - 13.5vh - 8vh - 3vh)",
              overflow: "hidden", // Prevent any overflow
            }}
            component={Paper}
          >
            <Table
              sx={{
                height: "100%",
                minWidth: "100%",
                tableLayout: "fixed", // Fixed layout for exact sizing
              }}
              stickyHeader
            >
              <TableHead>
                <TableRow
                  sx={{
                    height:
                      "calc((82vh - 5.5vh - 3.8vh - 3.5vh - 10px - 2.1vh - 10px - 1vh - 13.5vh - 8vh - 3vh) / 6)",
                    maxHeight:
                      "calc((82vh - 5.5vh - 3.8vh - 3.5vh - 10px - 2.1vh - 10px - 1vh - 13.5vh - 8vh - 3vh) / 6)",
                    "& .MuiTableCell-root": {
                      padding: "0.46vh", // 5px converted to vh
                      backgroundColor: "#f5f5f5",
                      overflow: "hidden",
                      height:
                        "calc((82vh - 5.5vh - 3.8vh - 3.5vh - 10px - 2.1vh - 10px - 1vh - 13.5vh - 8vh - 3vh) / 6)",
                      maxHeight:
                        "calc((82vh - 5.5vh - 3.8vh - 3.5vh - 10px - 2.1vh - 10px - 1vh - 13.5vh - 8vh - 3vh) / 6)",
                    },
                  }}
                >
                  <TableCell
                    sx={{
                      fontWeight: "bold",
                      textAlign: "center",
                      width: "10vw",
                    }}
                  >
                    <Button
                      variant="contained"
                      color="primary"
                      sx={{
                        bgcolor: "#156E2D",
                        width: "100%",
                        height: "100%",
                        fontSize: "1.5vh", // 12px converted to vh
                        maxHeight:
                          "calc((82vh - 5.5vh - 3.8vh - 3.5vh - 10px - 2.1vh - 10px - 1vh - 13.5vh - 8vh - 3vh) / 6 - 0.92vh)", // Subtract padding
                        overflow: "hidden",
                      }}
                      onClick={() => handleCellClick(null, null)}
                    >
                      See All Cases
                    </Button>
                  </TableCell>

                  <TableCell
                    align="center"
                    sx={{
                      fontSize: "1.48vh", // 16px converted to vh
                      fontWeight: "700",
                      cursor: "pointer",
                      width: "15vw",
                    }}
                  >
                    <Button
                      variant="contained"
                      color="primary"
                      sx={{
                        bgcolor: "#156E2D",
                        width: "100%",
                        height: "100%",
                        fontSize: "1.5vh", // 12px converted to vh
                        maxHeight:
                          "calc((82vh - 5.5vh - 3.8vh - 3.5vh - 10px - 2.1vh - 10px - 1vh - 13.5vh - 8vh - 3vh) / 6 - 0.92vh)",
                        overflow: "hidden",
                      }}
                      onClick={() => handleCellClick(null, "New")}
                    >
                      New
                    </Button>
                  </TableCell>

                  <TableCell
                    align="center"
                    sx={{
                      fontSize: "1.48vh", // 16px converted to vh
                      fontWeight: "700",
                      cursor: "pointer",
                      width: "15vw",
                    }}
                  >
                    <Button
                      variant="contained"
                      color="primary"
                      sx={{
                        bgcolor: "#156E2D",
                        width: "100%",
                        height: "100%",
                        fontSize: "1.5vh", // 12px converted to vh
                        maxHeight:
                          "calc((82vh - 5.5vh - 3.8vh - 3.5vh - 10px - 2.1vh - 10px - 1vh - 13.5vh - 8vh - 3vh) / 6 - 0.92vh)",
                        overflow: "hidden",
                      }}
                      onClick={() => handleCellClick(null, "Opened")}
                    >
                      OPENED
                    </Button>
                  </TableCell>

                  <TableCell
                    align="center"
                    sx={{
                      fontSize: "1.48vh", // 16px converted to vh
                      fontWeight: "700",
                      cursor: "pointer",
                      width: "15vw",
                    }}
                  >
                    <Button
                      variant="contained"
                      color="primary"
                      sx={{
                        bgcolor: "#156E2D",
                        width: "100%",
                        height: "100%",
                        fontSize: "1.5vh", // 12px converted to vh
                        maxHeight:
                          "calc((82vh - 5.5vh - 3.8vh - 3.5vh - 10px - 2.1vh - 10px - 1vh - 13.5vh - 8vh - 3vh) / 6 - 0.92vh)",
                        overflow: "hidden",
                      }}
                      onClick={() => handleCellClick(null, "In-Progress")}
                    >
                      IN PROGRESS
                    </Button>
                  </TableCell>

                  <TableCell
                    align="center"
                    sx={{
                      fontSize: "1.48vh", // 16px converted to vh
                      fontWeight: "700",
                      cursor: "pointer",
                      width: "15vw",
                    }}
                  >
                    <Button
                      variant="contained"
                      color="primary"
                      sx={{
                        bgcolor: "#156E2D",
                        width: "100%",
                        height: "100%",
                        fontSize: "1.5vh", // 12px converted to vh
                        maxHeight:
                          "calc((82vh - 5.5vh - 3.8vh - 3.5vh - 10px - 2.1vh - 10px - 1vh - 13.5vh - 8vh - 3vh) / 6 - 0.92vh)",
                        overflow: "hidden",
                      }}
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
                      height:
                        "calc((82vh - 5.5vh - 3.8vh - 3.5vh - 10px - 2.1vh - 10px - 1vh - 13.5vh - 8vh - 3vh) / 6)",
                      maxHeight:
                        "calc((82vh - 5.5vh - 3.8vh - 3.5vh - 10px - 2.1vh - 10px - 1vh - 13.5vh - 8vh - 3vh) / 6)",
                      "& .MuiTableCell-root": {
                        padding: "0.46vh", // 5px converted to vh
                        overflow: "hidden",
                        height:
                          "calc((82vh - 5.5vh - 3.8vh - 3.5vh - 10px - 2.1vh - 10px - 1vh - 13.5vh - 8vh - 3vh) / 6)",
                        maxHeight:
                          "calc((82vh - 5.5vh - 3.8vh - 3.5vh - 10px - 2.1vh - 10px - 1vh - 13.5vh - 8vh - 3vh) / 6)",
                      },
                    }}
                  >
                    <TableCell
                      sx={{
                        textAlign: "center",
                        cursor: "pointer",
                        width: "10vw",
                        backgroundColor: "#FFFFFF",
                      }}
                    >
                      <Button
                        onClick={() => handleCellClick(row.priority, null)}
                        sx={{
                          fontWeight: "bold",
                          width: "100%",
                          height: "100%",
                          textTransform: "none",
                          background: colorP[row.priority],
                          color: "#fff",
                          fontSize: "1.5vh", // 14px converted to vh
                          maxHeight:
                            "calc((82vh - 5.5vh - 3.8vh - 3.5vh - 10px - 2.1vh - 10px - 1vh - 13.5vh - 8vh - 3vh) / 6 - 0.92vh)",
                          overflow: "hidden",
                        }}
                      >
                        {row.priority}
                      </Button>
                    </TableCell>

                    {row.values.map((value, colIndex) => {
                      const status = ["New", "Opened", "In-Progress", "Closed"];
                      return (
                        <TableCell
                          key={colIndex}
                          align="center"
                          sx={{
                            cursor: "pointer",
                            width: "15vw",
                          }}
                          onClick={() =>
                            handleCellClick(row.priority, status[colIndex])
                          }
                        >
                          <Button
                            sx={{
                              "&:hover": {
                                backgroundColor: "#DEDEDE",
                              },
                              fontWeight: "bold",
                              border: "1px solid #DEDEDE",
                              width: "100%",
                              height: "100%",
                              fontSize: "1.5vh", // 14px converted to vh
                              maxHeight:
                                "calc((82vh - 5.5vh - 3.8vh - 3.5vh - 10px - 2.1vh - 10px - 1vh - 13.5vh - 8vh - 3vh) / 6 - 0.92vh)",
                              overflow: "hidden",
                            }}
                          >
                            {value || 0}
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

        {/* <div
          style={{
            height: "50px",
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
        </div> */}
        <div
          style={{
            height: "4.63vh", // 50px converted to vh
            marginTop: "1.39vh", // 15px converted to vh
            borderRadius: "0.52vw", // 10px converted to vw
            overflow: "hidden",
            display: "flex",
          }}
        >
          <div
            style={{
              height: "100%",
              width: "4.58vw", // 88px converted to vw
              paddingInline: "0.78vw", // 15px converted to vw
              paddingBlock: "0.46vh", // 5px converted to vh
              background: "#757575",
              display: "flex",
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
              gap: "0.42vw", // 8px converted to vw
            }}
          >
            <img
              src={calenderInfoIcon}
              style={{
                height: "auto",
                width: "auto",
                maxHeight: "1.85vh", // Optional: limit icon size
                maxWidth: "1.04vw", // Optional: limit icon size
              }}
            />
            <p
              style={{
                fontSize: "1.30vh", // 14px converted to vh
                color: "#fff",
                margin: "0", // Remove default margins
              }}
            >
              Info
            </p>
          </div>
          <div
            style={{
              border: "1px solid #DEDEDE",
              flexGrow: 1,
              borderRadius: "0 0.52vw 0.52vw 0", // 10px converted to vw
              padding: "0.46vh", // 5px converted to vh
            }}
          >
            <ul
              className="myList"
              style={{
                margin: "0",
                color: "#3C4043",
                marginLeft: "-0.94vw", // -18px converted to vw
                marginTop: "-0.19vh", // -2px converted to vh
              }}
            >
              {[
                "P1 & P5 are not actionable.",
                "P2, P3 P4 can be configured.",
                "The Severity of the Risk moves from P1 High Risk cases to P5 Low risk Cases.",
              ].map((ele, index) => (
                <li
                  key={index} // Added missing key prop
                  style={{
                    textAlign: "left",
                    fontSize: "1.02vh", // 11px converted to vh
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
