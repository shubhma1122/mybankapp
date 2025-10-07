import React, { useEffect, useState } from "react";
import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  Button,
  IconButton,
  Tooltip,
  CircularProgress,
} from "@mui/material";
import RuleEngineGreen from "../../Assests/RuleEngineGreen.svg";
import bargadLogoTransparent from "../../Assests/bargadLogoTransparent.svg";
import IOSSwitch from "../../SharedComponent/IOSSwitchUI/IOSSwitchUI.jsx";
import axios from "axios";
import RefreshIcon from "@mui/icons-material/Refresh";
import { keyframes } from "@emotion/react";
import Navbar from "../Navbar.jsx";

const spin = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

const CaseCompleted = () => {
  const [caseCompleted, setCaseCompleted] = useState([]);
  const [autoRefresh, setAutoRefresh] = useState(false);
  const [timer, setTimer] = useState(60);
  const [spinning, setSpinning] = useState(false);
  const [loading, setLoading] = useState(false);

  const fetchCompletedCase = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get(
        `
        ${process.env.REACT_APP_BASE_URL}/data`,
        {
          headers: {
            "x-api-key": process.env.REACT_APP_API_KEY,
          },
        },
      );
      setCaseCompleted(data?.cases || []);
    } catch (error) {
      console.error("Error fetching completed cases:", error);
    } finally {
      setLoading(false); // stop loading
    }
  };

  useEffect(() => {
    fetchCompletedCase();
  }, []);

  useEffect(() => {
    let interval;
    if (autoRefresh) {
      interval = setInterval(() => {
        setTimer((prev) => {
          if (prev === 1) {
            fetchCompletedCase();
            return 60;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      setTimer(60);
    }

    return () => clearInterval(interval);
  }, [autoRefresh]);

  const formatDate = (dateString) => {
    if (!dateString) return "-";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const formatTime = (dateString) => {
    if (!dateString) return "-";
    const date = new Date(dateString);
    return date.toLocaleTimeString("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      // second: "2-digit",
      hour12: false, // Change to true if you want 12-hour format with AM/PM
    });
  };

  const handleRefresh = async () => {
    setSpinning(true);
    try {
      await fetchCompletedCase(); // 👈 refetch cases
    } catch (err) {
      console.error("Error refreshing table:", err);
    } finally {
      setTimeout(() => setSpinning(false), 800); // stop spin after a sec
    }
  };

  const riskCategoryTagStyle = (tagValue) => {
    const colorMap = {
      P1: "#DC2626", // Red
      P2: "#F97316", // Orange
      P3: "#FCD34D", // Yellow
      P4: "#3B82F6", // Blue
      P5: "#16A34A", // Green
    };

    const tag = tagValue?.toUpperCase() || "-";

    return {
      tag,
      style: {
        backgroundColor: colorMap[tag] || "#6B7280", // fallback gray
        color: tag === "P3" ? "#000" : "#FFF",
        borderRadius: "9999px",
        padding: "6px 14px",
        fontWeight: 600,
        fontSize: "13px",
        textTransform: "uppercase",
        display: "inline-block",
        fontFamily: "sans-serif",
        boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
      },
    };
  };

  return (
    <Box
      sx={{
        width: "100%",
        height: "92.8vh",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        position: "relative",
      }}
    >
      <Paper
        elevation={4}
        sx={{
          width: { xs: "95%", sm: "90%", md: "85%" },
          padding: 4,
          borderRadius: 4,
          maxHeight: "90vh",
          overflow: "hidden",
          position: "relative",
        }}
      >
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          mb={3}
          sx={{ position: "sticky", top: 0, backgroundColor: "white" }}
        >
          <Typography variant="h5" fontWeight={"bold"}>
            Event Monitoring
          </Typography>
          <Box display="flex" alignItems="center" gap={2}>
            <Tooltip title="Refresh Table">
              <IconButton color="primary" onClick={handleRefresh}>
                <RefreshIcon
                  sx={{
                    animation: spinning ? `${spin} 1s linear infinite` : "none",
                  }}
                />
              </IconButton>
            </Tooltip>
            {/* <IOSSwitch
              sx={{ transform: "scale(0.75)" }}
              onClick={() => setAutoRefresh((prev) => !prev)}
              checked={autoRefresh}
            /> */}
            <Typography variant="body1" fontWeight={600}>
              Refresh
            </Typography>
            {/* <Typography
              variant="body2"
              color="text.secondary"
              sx={{
                marginLeft: "6px",
                visibility: autoRefresh ? "visible" : "hidden",
              }}
            >
              Refreshing in: {timer}s
            </Typography> */}
          </Box>
        </Box>

        <TableContainer
          component={Paper}
          sx={{
            maxHeight: "70vh",
            overflow: "auto",
            borderRadius: 2,
          }}
          style={{ width: "100%", height: "625px", backgroundColor: "white" }}
        >
          <Table stickyHeader>
            <TableHead>
              <TableRow>
                {[
                  "Event Date & Time",
                  "Event",
                  "Case Number",
                  "Lead ID",
                  "Original Risk Category",
                  "Updated Risk Category",
                  "Score (In Percentage)",
                ].map((heading) => (
                  <TableCell
                    key={heading}
                    align="center"
                    sx={{
                      fontWeight: "bold",
                      backgroundColor: "#f9fafb",
                      fontSize: "14px",
                    }}
                  >
                    {heading}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={7} align="center" sx={{ py: 5 }}>
                    <CircularProgress size={30} color="primary" />
                    <Typography variant="body2" mt={1} color="text.secondary">
                      Refreshing table...
                    </Typography>
                  </TableCell>
                </TableRow>
              ) : caseCompleted?.length ? (
                caseCompleted.map((item, index) => {
                  const { tag, style } = riskCategoryTagStyle(
                    item.data?.org_riskCategory,
                  );
                  const { tag: tag1, style: style1 } = riskCategoryTagStyle(
                    item.data?.updated_riskCategory,
                  );

                  return (
                    <TableRow
                      key={index}
                      hover
                      sx={{
                        transition: "background 0.2s ease",
                        height: 30, // custom row height
                        "& .MuiTableCell-root": {
                          padding: "4px 8px", // reduce padding inside cells
                        },
                      }}
                    >
                      <TableCell align="center">
                        {formatTime(item?.timestamp)} -{" "}
                        {formatDate(item?.timestamp)}
                      </TableCell>
                      <TableCell align="center">{item?.event}</TableCell>
                      <TableCell align="center">{item.data?.caseId}</TableCell>
                      <TableCell align="center">{item.data?.leadId}</TableCell>
                      <TableCell align="center">
                        <span style={style}>{tag}</span>
                      </TableCell>
                      <TableCell align="center">
                        <span style={style1}>{tag1}</span>
                      </TableCell>
                      <TableCell align="center">
                        {item.data?.score !== undefined
                          ? Math.round(item.data.score)
                          : "-"}
                      </TableCell>
                    </TableRow>
                  );
                })
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={7}
                    align="center"
                    sx={{ py: 5, width: "100%", height: "100%" }}
                  >
                    <Typography
                      variant="body1"
                      color="text.secondary"
                      fontWeight={600}
                    >
                      No completed cases found.
                    </Typography>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
      <img
        src={bargadLogoTransparent}
        alt="Logo"
        style={{
          position: "absolute",
          bottom: "20px",
          right: "20px",
          height: "1.57vh",
          zIndex: 1,
        }}
      />
    </Box>
  );
};

export default CaseCompleted;
