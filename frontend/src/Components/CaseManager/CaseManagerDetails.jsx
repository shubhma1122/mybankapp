import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import {
  Box,
  Typography,
  Paper,
  Grid,
  Button,
  Chip,
  Tabs,
  Tab,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  DialogContentText,
} from "@mui/material";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import "primereact/resources/themes/lara-light-indigo/theme.css";
import EFR from "../../Assests/EFR.png";
import SliderTabButton from "../RuleEngine/TabSwitch";

const Countdown = ({ endTime, status }) => {
  const [timeRemaining, setTimeRemaining] = useState("");

  useEffect(() => {
    const calculateTimeDifference = () => {
      const end = new Date(endTime);
      const now = new Date();
      const diff = end - now;

      if (diff <= 0) {
        return "Expired";
      }

      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000); // Calculate remaining seconds
      return `${hours}h ${minutes}m ${seconds}s`;
    };

    const updateCountdown = () => {
      const time = calculateTimeDifference();
      setTimeRemaining(time);
    };

    updateCountdown();

    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, [endTime]);

  return (
    <span style={{ color: timeRemaining === "Expired" ? "red" : "green" }}>
      {status === "Closed" ? "-" : timeRemaining}
    </span>
  );
};

const getRiskCategoryStyle = (category) => {
  const styles = {
    P1: { backgroundColor: "#8B0000", color: "white", label: "High Risky" },
    P2: { backgroundColor: "#FF0000", color: "white", label: "Risky" },
    P3: { backgroundColor: "#FFD700", color: "black", label: "Medium" },
    P4: { backgroundColor: "#90EE90", color: "black", label: "Low Risk" },
    P5: { backgroundColor: "#006400", color: "white", label: "No Risk" },
  };
  return styles[category] || styles.P5;
};

export default function CaseManagerDetails() {
  const { caseNo } = useParams();
  const [caseData, setCaseData] = useState(null);
  const [caseRules, setCaseRules] = useState([]);
  const [filteredRules, setFilteredRules] = useState([]);
  const [selectedTab, setSelectedTab] = useState("All Rules");
  const [activeTab, setActiveTab] = useState(0);
  const [selectedType, setSelectedType] = useState("");
  const [comments, setComments] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogMessage, setDialogMessage] = useState("");
  const [confirmAction, setConfirmAction] = useState(null);

  const navigate = useNavigate();

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  const tabCategories = {
    "All Rules": null,
    "Email Rules": "Email rules",
    "IP Rules": "IP rules",
    "Mobile Rules": "Mobile rules",
    "Bot Rules": "Bot rules",
    "Dark Web Rules": "Dark Web Rules",
    "Custom Rules": "Custom rules",
  };

  const formatDateToLocal = (dateString) => {
    if (dateString === null) return "-";
    const date = new Date(dateString);
    return date.toLocaleString(undefined, {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false, // Use 24-hour format; set to `true` for 12-hour format
    });
  };

  useEffect(() => {
    if (caseNo) {
      fetchData();
      CaseStatusOpen();
    }
  }, [caseNo, caseData]);

  const fetchData = async () => {
    try {
      const response = await axios.get(
        `http://localhost:7000/api/caseNo/${caseNo}`
      );
      setCaseData(response.data.caseData[0]);
      setCaseRules(response.data.caseRules);
      setFilteredRules(response.data.caseRules);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const CaseStatusOpen = async () => {
    try {
      const response = await axios.get(
        `http://localhost:7000/api/caseisopened/${caseNo}`
      );
      console.log("Case details response:", response.data);
    } catch (error) {
      console.error("Error fetching case details:", error);
    }
  };

  const openDialog = (action, message) => {
    setConfirmAction(() => action);
    setDialogMessage(message);
    setDialogOpen(true);
  };

  const closeDialog = () => {
    setDialogOpen(false);
    setConfirmAction(null);
  };

  const handleConfirm = async () => {
    if (confirmAction) {
      await confirmAction();
    }
    closeDialog();
  };

  const CaseOnHold = async () => {
    try {
      const response = await fetch(
        `http://localhost:7000/api/caseOnHold/${caseNo}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to update case status");
      }

      const data = await response.json();
    } catch (error) {
      console.error("Error calling the API:", error);
    }
  };

  const handleFreezeClick = async () => {
    try {
      const response = await fetch(
        `http://localhost:7000/api/caseOnFrezze/${caseNo}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (!response.ok) {
        throw new Error("Failed to freeze the case");
      }

      const data = await response.json();
      fetchData();
    } catch (error) {
      console.error("Error freezing case:", error);
    }
  };

  const handleNoActionClick = async () => {
    try {
      const response = await fetch(
        `http://localhost:7000/api/caseWithNoAction/${caseNo}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      if (!response.ok) {
        throw new Error("Failed to update case status");
      }
      const data = await response.json();
      fetchData();
    } catch (error) {
      console.error("Error updating case status:", error);
    }
  };

  useEffect(() => {
    if (selectedTab === "All Rules") {
      setFilteredRules(caseRules);
    } else {
      const category = tabCategories[selectedTab];
      setFilteredRules(caseRules?.filter((rule) => rule.category === category));
    }
  }, [selectedTab, caseRules]);

  if (!caseData) return <div>Loading...</div>;

  const riskStyle = getRiskCategoryStyle(caseData.risk_category);

  const renderLeftPanel = () => (
    <Paper elevation={0} sx={{ p: 2, height: "100%" }}>
      <Grid container spacing={2}>
        <Grid container spacing={2}>
          {[
            {
              label: "Risk Category",
              value: (
                <Chip
                  label={getRiskCategoryStyle(caseData.risk_category).label}
                  sx={{
                    borderRadius: "5px",
                    padding: "5px 10px",
                    backgroundColor: getRiskCategoryStyle(
                      caseData.risk_category
                    ).backgroundColor,
                    color: getRiskCategoryStyle(caseData.risk_category).color,
                    mt: 1,
                  }}
                />
              ),
            },
            { label: "Case No.", value: caseData.id },
            {
              label: "Status",
              value: (
                <Typography
                  sx={{
                    fontWeight: "bold",
                    color:
                      caseData.status === "New" || caseData.status === "Opened"
                        ? "green"
                        : caseData.status === "In-Progress"
                        ? "goldenrod"
                        : caseData.status === "Closed"
                        ? "red"
                        : "inherit", // Default color if status is not matched
                  }}
                >
                  {caseData.status || "N/A"}
                </Typography>
              ),
            },
            {
              label: "Action",
              value: caseData.action ? caseData.action : "-",
            },
            {
              label: "Assignee",
              value: <Typography>{caseData.assignee || "N/A"}</Typography>,
            },
            {
              label: "Start Date",
              value: new Date(caseData.created_at).toLocaleDateString(),
            },
            {
              label: "Due Date",
              value: caseData.endTime
                ? new Date(caseData.endTime).toLocaleDateString()
                : "-",
            },
            {
              label: "Case Closed Time",
              value: caseData.closedTime
                ? formatDateToLocal(caseData.closedTime)
                : "-",
            },
            {
              label: "Estimated Time",
              // <Countdown endTime={rowData.endTime} status={rowData.status} />
              value: (
                <>
                  <Countdown
                    endTime={caseData.endTime}
                    status={caseData.status}
                  />
                </>
              ), // Call the function directly
            },
            { label: "Case ID.", value: caseData.unique_Id },
          ].map((item, index) => (
            <Grid item xs={12} key={index}>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  mb: item.mb || -1,
                  color: "#666666",
                }}
              >
                <Typography
                  variant="subtitle2"
                  sx={{
                    fontWeight: "bold",
                    color: "#666666",
                    fontSize: "16px",
                  }}
                >
                  {item.label}
                </Typography>
                <Typography>
                  <Box
                    sx={{
                      width: "150px",
                      alignItems: "left",
                    }}
                  >
                    {item.value}
                  </Box>
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>

        <Grid item xs={12} sx={{ mt: 2 }}>
          <FormControl fullWidth>
            <InputLabel>Select Type</InputLabel>
            <Select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              sx={{ bgcolor: "#fff" }}
            >
              <MenuItem value="">Select Type</MenuItem>
              <MenuItem value="type1">Standard Reason</MenuItem>
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={12}>
          <TextField
            fullWidth
            multiline
            rows={2}
            placeholder="Enter comments/reason"
            required
            value={comments}
            onChange={(e) => setComments(e.target.value)}
            sx={{ bgcolor: "#fff" }}
          />
        </Grid>
        <Grid item xs={12}>
          <Button
            fullWidth
            variant="contained"
            color="error"
            onClick={() =>
              openDialog(
                handleFreezeClick,
                "By this action, the case will be closed, and the onboarding process will be stopped."
              )
            }
            sx={{ mb: 1 }}
            disabled={caseData.status === "Closed"}
          >
            Freeze
          </Button>
          <Button
            fullWidth
            variant="contained"
            color="success"
            onClick={() =>
              openDialog(
                handleNoActionClick,
                "By this action, the case will be proceeded further without any action performed."
              )
            }
            sx={{ mb: 1 }}
            disabled={caseData.status === "Closed"}
          >
            No Action
          </Button>
          <Button
            fullWidth
            variant="outlined"
            onClick={() =>
              openDialog(
                CaseOnHold,
                "By this action, the case will be on hold, and mandatory actions can be performed later."
              )
            }
            disabled={caseData.status === "Closed"}
          >
            Hold
          </Button>
        </Grid>

        {/* Confirmation Dialog */}
        <Dialog open={dialogOpen} onClose={closeDialog}>
          <DialogTitle>Confirm Action</DialogTitle>
          <DialogContent>
            <DialogContentText>{dialogMessage}</DialogContentText>
          </DialogContent>
          <DialogActions>
            <Button onClick={closeDialog} color="primary">
              Cancel
            </Button>
            <Button onClick={handleConfirm} color="secondary">
              Confirm
            </Button>
          </DialogActions>
        </Dialog>
      </Grid>
    </Paper>
  );

  const renderCaseDetails = () => (
    <Box
      sx={{
        width: "100%",
        border: "1px solid #DADADA",
        borderRadius: "10px",
        height: "650px",
      }}
    >
      <Tabs
        value={selectedTab}
        onChange={(e, newValue) => setSelectedTab(newValue)}
        sx={{
          "& .MuiTab-root": {
            color: "#666",
            "&.Mui-selected": {
              color: "#156C2D",
              borderBottom: "2px solid #156C2D",
            },
          },
        }}
      >
        {Object.keys(tabCategories).map((tab) => (
          <Tab key={tab} label={tab} value={tab} />
        ))}
      </Tabs>
      <Box sx={{ mt: 2, bgcolor: "#F5F5F5", borderRadius: "8px", p: 2 }}>
        <DataTable
          value={filteredRules}
          scrollable
          scrollHeight="550px"
          className="custom-datatable"
        >
          <Column field="category" header="Category" />
          <Column field="identifier" header="Identifier" />
          <Column field="rule_name" header="Name" />
          <Column field="custom_max_score" header="Max Score" />
          <Column field="custom_score" header="Score" />
        </DataTable>
      </Box>
    </Box>
  );

  const renderPersonalDetails = () => (
    <Box
      sx={{
        p: 3,
        border: "1px solid #DEDEDE",
        borderRadius: "10px",
        height: "650px",
      }}
    >
      <Typography
        variant="h6"
        sx={{
          mb: 5,
          fontWeight: "bold",
          color: "#000000",
          textAlign: "left",
        }}
      >
        User Details
      </Typography>
      <Grid
        container
        spacing={3}
        sx={{
          border: "1px solid #d2d2d2",
          borderRadius: "10px",
          backgroundColor: "#f2f2f2",
          marginLeft: "-12px",
        }}
      >
        {/* First Box - CONTACT DETAILS */}
        <Grid item xs={6}>
          <Paper elevation={0} sx={{ p: 3, backgroundColor: "#f2f2f2" }}>
            <Typography
              variant="subtitle1"
              sx={{
                mb: 3,
                color: "#000",
                fontWeight: "bold",
                textAlign: "left",
              }}
            >
              CONTACT DETAILS
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <Typography
                  variant="subtitle2"
                  sx={{
                    fontWeight: "bold",
                    color: "#666666",
                    textAlign: "left",
                  }}
                >
                  Full Name
                </Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography
                  sx={{
                    textAlign: "left",
                    color: "#666666",
                  }}
                >
                  {caseData.user_name || "N/A"}
                </Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography
                  variant="subtitle2"
                  sx={{
                    fontWeight: "bold",
                    color: "#666666",
                    textAlign: "left",
                  }}
                >
                  E-Mail
                </Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography
                  sx={{
                    textAlign: "left",
                    color: "#666666",
                  }}
                >
                  {caseData.email || "N/A"}
                </Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography
                  variant="subtitle2"
                  sx={{
                    fontWeight: "bold",
                    color: "#666666",
                    textAlign: "left",
                  }}
                >
                  Primary Phone No
                </Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography
                  sx={{
                    textAlign: "left",
                    color: "#666666",
                  }}
                >
                  {caseData.countryCode + " " + caseData.unique_Id || "N/A"}
                </Typography>
              </Grid>
            </Grid>
          </Paper>
        </Grid>

        {/* Second Box - PERSONAL DATA */}
        <Grid item xs={6}>
          <Paper elevation={0} sx={{ p: 3, backgroundColor: "#f2f2f2" }}>
            <Typography
              variant="subtitle1"
              sx={{
                mb: 3,
                color: "#000",
                fontWeight: "bold",
                textAlign: "left",
              }}
            >
              PERSONAL DATA
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <Typography
                  variant="subtitle2"
                  sx={{
                    fontWeight: "bold",
                    color: "#666666",
                    textAlign: "left",
                  }}
                >
                  Father's Name
                </Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography
                  sx={{
                    textAlign: "left",
                    color: "#666666",
                  }}
                >
                  {caseData.fatherName || "N/A"}
                </Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography
                  variant="subtitle2"
                  sx={{
                    fontWeight: "bold",
                    color: "#666666",
                    textAlign: "left",
                  }}
                >
                  Mother's Name
                </Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography
                  sx={{
                    textAlign: "left",
                    color: "#666666",
                  }}
                >
                  {caseData.motherName || "N/A"}
                </Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography
                  variant="subtitle2"
                  sx={{
                    fontWeight: "bold",
                    color: "#666666",
                    textAlign: "left",
                  }}
                >
                  DOB
                </Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography
                  sx={{
                    textAlign: "left",
                    color: "#666666",
                  }}
                >
                  {new Date(caseData.dob).toLocaleDateString() || "N/A"}
                </Typography>
              </Grid>
            </Grid>
          </Paper>
        </Grid>

        {/* Third Box - RESIDENTIAL DATA */}
        <Grid item xs={6}>
          <Paper elevation={0} sx={{ p: 3, backgroundColor: "#f2f2f2" }}>
            <Typography
              variant="subtitle1"
              sx={{
                mb: 3,
                color: "#000",
                fontWeight: "bold",
                textAlign: "left",
              }}
            >
              RESIDENTIAL DATA
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <Typography
                  variant="subtitle2"
                  sx={{
                    fontWeight: "bold",
                    color: "#666666",
                    textAlign: "left",
                  }}
                >
                  Address
                </Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography
                  sx={{
                    textAlign: "left",
                    color: "#666666",
                  }}
                >
                  {caseData.fullAddress || "N/A"}
                </Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography
                  variant="subtitle2"
                  sx={{
                    fontWeight: "bold",
                    color: "#666666",
                    textAlign: "left",
                  }}
                >
                  State
                </Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography
                  sx={{
                    textAlign: "left",
                    color: "#666666",
                  }}
                >
                  {caseData.state || "N/A"}
                </Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography
                  variant="subtitle2"
                  sx={{
                    fontWeight: "bold",
                    color: "#666666",
                    textAlign: "left",
                  }}
                >
                  Pincode
                </Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography
                  sx={{
                    textAlign: "left",
                    color: "#666666",
                  }}
                >
                  {caseData.pincode || "N/A"}
                </Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography
                  variant="subtitle2"
                  sx={{
                    fontWeight: "bold",
                    color: "#666666",
                    textAlign: "left",
                  }}
                >
                  City
                </Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography
                  sx={{
                    textAlign: "left",
                    color: "#666666",
                  }}
                >
                  {caseData.city || "N/A"}
                </Typography>
              </Grid>
            </Grid>
          </Paper>
        </Grid>

        {/* Fourth Box - Empty Space */}
        <Grid item xs={6}>
          <Paper elevation={0} sx={{ p: 3, backgroundColor: "#f2f2f2" }}>
            {/* This box remains empty */}
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );

  return (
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
      <Box sx={{ display: "flex" }}></Box>
      <Box
        sx={{
          display: "flex",
          alignItems: "center", // Vertically center the items
          justifyContent: "space-between", // Distribute items with space
          // mb: 3, // Margin bottom
        }}
      >
        {/* Button on the left */}
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate(-1)}
          sx={{ color: "#156C2D", fontWeight: "bold", textAlign: "left" }}
        >
          Back to Case list
        </Button>

        {/* Center-aligned Typography */}
        <Typography
          variant="h5"
          sx={{
            textAlign: "center",
            flex: 1, // Takes remaining space for centering
          }}
        >
          {caseData.user_name}
        </Typography>
      </Box>
      <Box
        sx={{
          borderBottom: 1,
          borderColor: "divider",
          mb: 3,
          textAlign: "center",
          padding: "0px 0 0px 46%",
        }}
      >
        <Tabs onChange={handleTabChange}>
          <Tab
            label="Case Details"
            sx={{
              color: activeTab === 0 ? "#156C2D" : "inherit",
              borderBottom: activeTab === 0 ? "2px solid #156C2D" : "none",
            }}
          />
          <Tab
            label="Personal Details"
            sx={{
              color: activeTab === 1 ? "#156C2D" : "inherit",
              borderBottom: activeTab === 1 ? "2px solid #156C2D" : "none",
            }}
          />
          <Tab
            label="EFR"
            sx={{
              color: activeTab === 2 ? "#156C2D" : "inherit",
              borderBottom: activeTab === 2 ? "2px solid #156C2D" : "none",
            }}
          />
        </Tabs>
      </Box>
      <Grid container spacing={3}>
        <Grid item xs={3}>
          {renderLeftPanel()}
        </Grid>
        <Grid item xs={9}>
          {activeTab === 0 && renderCaseDetails()}
          {activeTab === 1 && renderPersonalDetails()}
          {activeTab === 2 && (
            <>
              {activeTab === 2 && (
                <Box
                  sx={{
                    mt: 2,
                    width: "100%",
                    border: "1px solid #DADADA",
                    borderRadius: "10px",
                    height: "650px",
                  }}
                >
                  <img
                    src={EFR}
                    alt="EFR Image"
                    style={{ width: "90%", height: "auto" }}
                  />
                </Box>
              )}
            </>
          )}
        </Grid>
      </Grid>
    </Box>
  );
}
