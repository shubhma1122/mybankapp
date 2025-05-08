import React, { useState, useEffect, useRef , useMemo } from "react";
import {
  Box,
  TextField,
  Button,
  Stack,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Switch,
  Select,
  MenuItem,
  InputLabel,
  Snackbar,
  Alert,
  Typography,
  RadioGroup,
  Radio,
  IconButton,
  Drawer,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import DownloadIcon from "@mui/icons-material/Download";
import RuleEngineSection3 from "./RuleEngineSection3";
import ScrollableRuleButtons from "./ScrollableRuleButtons";
import TabsOptionsBTN from "./TabsOptionsBTN";

export default function RuleEngineSection2({ functionFetch , data=[] , setData}) {
  // console.log("selected_toggle_Rule",data.selected_toggle_Rule)
  const [showMore, setShowMore] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [openDialog, setOpenDialog] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  let [toggle_Rule, selected_toggle_Rule] = useState("All rules");
  // const [newRule, setNewRule] = useState('');
  // const [rules, setRules] = useState([
  //   "All rules",
  //   "Email rules",
  //   "IP rules",
  //   "Mobile rules",
  //   "Bot rules",
  //   "Dark Web Rules",
  //   "Custom Rules",
  // ]);
  const rules=useMemo(()=>
  {
    return data?.reduce((acc,elem,index)=>acc.concat(elem.category),[]);
  },[data])

  const [selectedRule, setSelectedRule] = useState("All rules");
  const [maxDisplayCount, setMaxDisplayCount] = useState(6);
  const [ruleData, setRuleData] = useState({
   name: "",
    description: "",
    category: "",
    identifier: "",
    weightage: 0,
    blocker: false,
    isEditable: false,
    isDeleteable: false,
    isBlocker: false,
    isEnabled: true,
    fileName: "",
    functionName: ""
  });
  const [whitelistedHosts, setWhitelistedHosts] = useState([]);
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const containerRef = useRef(null);
  const inputRef = useRef(null);

  // const handleRadioChange = (event) => {
  //   setRuleData((prevData) => ({
  //     ...prevData,
  //     apiRequestType: event.target.value,
  //   }));
  // };

  const handleAddRule = async () => {
    
    const {
      name,
      category,
      default_range,
      base_url,
      end_point,
      action,
      api_key,
      apiRequestType,
    } = ruleData;
    let ruleDataWithDefaults = {
      ...ruleData,
      category: category,
      action: 1,
    };
    if (default_range > 200) {
      alert("Default Range can't be greater then 200");
      return;
    }
    let data = JSON.parse(localStorage.getItem("CheckRuleData"));
    console.log("max_range", data[0].Custom_Overall);
    let max_range = data[0].Custom_Overall;
    if (max_range) {
      let ans = 200 / default_range;
      ans = max_range / ans;
      let Custom_Individual = ans.toFixed(2);
      let Custom_Overall = max_range;

      ruleDataWithDefaults = {
        ...ruleData,
        Custom_Individual: Custom_Individual,
        Custom_Overall: Custom_Overall,
      };
    }

    if (
      name.trim() &&
      ruleDataWithDefaults.category.trim() &&
      default_range &&
      base_url &&
      end_point &&
      api_key &&
      apiRequestType
    ) {
      const response = await fetch("http://localhost:7000/add_rule", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(ruleDataWithDefaults),
      });

      if (response.ok) {
        let maxSpeedometerValue = JSON.parse(localStorage.getItem("MaxValue"));
        let speedometerValue = JSON.parse(localStorage.getItem("Value"));
        speedometerValue = speedometerValue + default_range;
        maxSpeedometerValue = maxSpeedometerValue + default_range;
        localStorage.setItem("MaxValue", JSON.stringify(0));
        localStorage.setItem("Value", JSON.stringify(0));
        setOpenSnackbar(true);
        setRuleData({
          name: "",
          category: "",
          default_range: "",
          identifier: "",
          base_url: "",
          end_point: "",
          api_key: "",
          apiRequestType: "",
          url: "",
          action: 0,
        });
        handleClose();
        functionFetch(1);
      }
    } else {
      console.log("Please fill in all required fields");
      alert("Please fill in all required fields");
    }
  };

  const handleClose = () => {
    setOpenDialog(false);
  };

  const filteredRules = rules;
  // .filter((rule) =>
  //   rule.toLowerCase().includes(searchTerm.toLowerCase())
  // );

  const displayedRules = showMore
    ? filteredRules
    : filteredRules.slice(0, maxDisplayCount);

  
    const ruleChangeHandler=(rule)=>
    {
      selected_toggle_Rule(rule);
      console.log(`rule selcted`,rule)
      setSelectedRule(rule);
    }



  const updateDisplayCount = () => {
    const width = window.innerWidth;
    if (width < 1200) {
      setMaxDisplayCount(4);
    } else if (width < 1500) {
      setMaxDisplayCount(5);
    } else if (width < 1750) {
      setMaxDisplayCount(6);
    } else {
      setMaxDisplayCount(7);
    }
  };

  useEffect(() => {
    async function fetchWhitelistedHosts() {
      const response = await fetch(
        "http://localhost:7000/get_whitelisted_hosts"
      );
      const data = await response.json();
      setWhitelistedHosts(data);
    }
    fetchWhitelistedHosts();
    updateDisplayCount();
    window.addEventListener("resize", updateDisplayCount);

    return () => {
      window.removeEventListener("resize", updateDisplayCount);
    };
  }, [ruleData]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target) &&
        !searchTerm
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [searchTerm]);

  useEffect(() => {
    if (openDialog && inputRef.current) {
      inputRef.current.focus(); // Focus the TextField when the Drawer opens
    }
  }, [openDialog]);

  return (
    <Box>
      <Box
        sx={{
          padding: 2,
          backgroundColor: "#ffffff",
          borderRadius: "20px 20px 0 0",
          boxShadow: 1,
        }}
      >
        {/* Main Stack for Tabs and Button */}
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          flexWrap="wrap"
        >
          {/* Left Side: Search and Rules */}
          <Stack
            direction="row"
            spacing={1}
            alignItems="center"
            flexWrap="wrap"
            marginBottom="5px"
          >
            <Stack direction="row" spacing={0.5} flexWrap="wrap">
              {/* {displayedRules.map((rule, index) => (
                <Button
                  key={index}
                  variant="outlined"
                  sx={{
                    margin: 0.5,
                    marginBottom: "100px",
                    border: "none", // Remove all borders initially
                    borderBottom:
                      selectedRule === rule ? "2px solid #11AF22" : "none", // Add only bottom border when selected
                    color: selectedRule === rule ? "black" : "darkgrey", // Change text color when selected
                    "&:hover": {
                      // border: "1px solid grey", // Optionally keep hover consistent
                      backgroundColor: "#E6E6E6",
                    },
                  }}
                  onClick={() => {
                    selected_toggle_Rule(rule);
                    setSelectedRule(rule);
                  }}
                >
                  {rule}
                </Button>
              ))} */}
              {/* <ScrollableRuleButtons 
              displayedRules={filteredRules}
              selectedRule={selectedRule}
              setSelectedRule={setSelectedRule}
              selected_toggle_Rule={selected_toggle_Rule}
              width={440}
              ruleChangeHandler={ruleChangeHandler} /> */}

              <TabsOptionsBTN 
              displayedRules={filteredRules}
              selectedRule={selectedRule}
              setSelectedRule={setSelectedRule}
              selected_toggle_Rule={selected_toggle_Rule}
         
              ruleChangeHandler={ruleChangeHandler} 
              />

              {/* {filteredRules.length > maxDisplayCount && (
                <Button
                  onClick={() => setShowMore(!showMore)}
                  variant="outlined"
                  sx={{
                    border: "2px solid black",
                    color: "black",
                    margin: 0.5,
                    "&:hover": {
                      border: "2px solid black",
                    },
                  }}
                >
                  {showMore ? "...Less" : "...More"}
                </Button>
              )} */}
            </Stack>
          </Stack>

          {/* Right Side: Generate Report Button */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "flex-end", // Align the box to the right of the parent
              alignItems: "center", // Center align items inside vertically
              gap: 2, // Add a gap between the child components inside the box
              marginRight: "20px", // Add a little space to the right of the parent box
              marginBottom: "5px",
            }}
          >
            <Box
              ref={containerRef}
              sx={{
                display: "flex",
                alignItems: "center",
                position: "relative",
              }}
            >
              {/* Icon Button to open the search box */}
              {!isOpen ? (
                <IconButton
                  onClick={() => setIsOpen(true)} // Open the search box on click
                  sx={{
                    borderRadius: "50%",
                    // backgroundColor: "#f0f0f0",
                    "&:hover": {
                      backgroundColor: "#e6e6e6",
                    },
                  }}
                >
                  <SearchIcon />
                </IconButton>
              ) : (
                <Box
                  sx={{
                    width: isOpen ? "200px" : "0px", // Animate width of the container
                    transition: "width 0.3s ease-in-out", // Animate the container width
                    overflow: "hidden",
                  }}
                >
                  <TextField
                    variant="outlined"
                    placeholder="Search Rule"
                    size="small"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    autoFocus
                    InputProps={{
                      startAdornment: <SearchIcon sx={{ marginRight: 1 }} />,
                    }}
                    sx={{
                      width: isOpen ? "200px" : "0px", // Animate width (opens and closes the search field)
                      opacity: isOpen ? 1 : 0, // Fade effect for the search input
                      transition:
                        "width 0.3s ease-in-out, opacity 0.3s ease-in-out", // Apply transition for both width and opacity
                      borderRadius: "20px", // Add border radius of 20px
                      "& .MuiOutlinedInput-root": {
                        border: "1px solid grey", // Default border for left, right, top, and bottom
                        borderRadius: "20px", // Ensure border-radius of the input field
                        "& .MuiOutlinedInput-notchedOutline": {
                          borderColor: "grey", // Default grey border color
                        },
                        "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                          borderColor: "grey", // Keep grey border color when focused
                          borderWidth: "0px", // Keep consistent border width when focused
                        },
                        "&:hover .MuiOutlinedInput-notchedOutline": {
                          borderColor: "grey", // Grey border on hover
                        },
                      },
                      // Optional: Removing default blue focus border on `TextField`
                      "& .MuiOutlinedInput-notchedOutline": {
                        borderColor: "transparent", // Remove default blue border
                      },
                    }}
                  />
                </Box>
              )}
            </Box>
            <Button
              variant="outlined"
              onClick={() => setOpenDialog(true)}
              sx={{
                border: "none",
                color: "#ffffff",
                fontSize: "15px",
                fontWeight: "600",
                lineHeight: "21px",
                padding: "10px",
                paddingLeft: "15px",
                backgroundColor: "#156E2D",
                borderRadius: "8px",
                "&:hover": {
                  bgcolor: "#135A24", // Slightly darker green on hover
                },
              }}
              // startIcon={"+"}
            >
              Add Rule
            </Button>
          </Box>

          {/* <Button
            sx={{
              width: "15%",
              border: "none",
              height: "40px",
              color: "#fff",
              backgroundColor: "#11AF22",
              fontWeight: "600",
              fontSize: "16px",
              borderRadius: "10px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
            endIcon={<DownloadIcon />}
          >
            Generate Report
          </Button> */}
        </Stack>
        {/* <Dialog open={openDialog} onClose={handleCloseDialog}>
          <DialogTitle>Add New Rule</DialogTitle>
          <DialogContent>
            <InputLabel
              sx={{ marginBottom: "-5px", width: "1000px", color: "#000000" }}
            >
              Rule Name
              <Typography
                component="span"
                sx={{ color: "red", marginLeft: "4px" }}
              >
                *
              </Typography>
            </InputLabel>
            <TextField
              autoFocus
              margin="dense"
              type="text"
              fullWidth
              variant="outlined"
              value={ruleData.name}
              onChange={(e) =>
                setRuleData({ ...ruleData, name: e.target.value })
              }
            />
            <InputLabel
              sx={{ marginBottom: "5px", mt: "10px", color: "#000000" }}
            >
              Category
              <Typography
                component="span"
                sx={{ color: "red", marginLeft: "4px" }}
              >
                *
              </Typography>
            </InputLabel>
            <Select
              margin="dense"
              fullWidth
              variant="outlined"
              label="Category"
              value={ruleData.category}
              onChange={(e) =>
                setRuleData({ ...ruleData, category: e.target.value })
              }
            >
              {rules
                .filter(
                  (rule) => rule !== "All rules" && rule !== "Custom Rules"
                )
                .map((rule, index) => (
                  <MenuItem key={index} value={rule}>
                    {rule}
                  </MenuItem>
                ))}
            </Select>
            <InputLabel
              sx={{ marginBottom: "-5px", mt: "10px", color: "#000000" }}
            >
              Default Range (Overall Range 0 - 200)
              <Typography
                component="span"
                sx={{ color: "red", marginLeft: "4px" }}
              >
                *
              </Typography>
            </InputLabel>
            <Box
              sx={{
                display: "flex",
                gap: "10px",
                alignItems: "center",
                justifyContent: "center",
                width: "50%",
              }}
            >
              <Box sx={{ width: "20%" }}>
                <TextField
                  margin="dense"
                  type="number"
                  fullWidth
                  variant="outlined"
                  value="0"
                  disabled
                />
              </Box>
              <Typography> - </Typography>
              <Box sx={{ width: "70%" }}>
                <TextField
                  margin="dense"
                  type="number"
                  fullWidth
                  variant="outlined"
                  value={ruleData.default_range}
                  onChange={(e) =>
                    setRuleData({
                      ...ruleData,
                      default_range: Number(e.target.value),
                    })
                  }
                />
              </Box>
            </Box>
            <Box sx={{ display: "flex", justifyContent: "space-between" }}>
              <Box sx={{ width: "60%", mt: "-2px" }}>
                <InputLabel
                  sx={{ marginBottom: "5px", mt: "10px", color: "#000000" }}
                >
                  Base URL
                  <Typography
                    component="span"
                    sx={{ color: "red", marginLeft: "4px" }}
                  >
                    *
                  </Typography>
                </InputLabel>
                <Select
                  margin="dense"
                  fullWidth
                  variant="outlined"
                  value={ruleData.base_url}
                  onChange={(e) =>
                    setRuleData({ ...ruleData, base_url: e.target.value })
                  }
                >
                  {whitelistedHosts?.map((host) => (
                    <MenuItem key={host.Id} value={host.Host}>
                      {host.Host}
                    </MenuItem>
                  ))}
                </Select>
              </Box>
              <Box sx={{ width: "35%" }}>
                <InputLabel
                  sx={{ marginBottom: "-5px", mt: "10px", color: "#000000" }}
                >
                  End Point
                  <Typography
                    component="span"
                    sx={{ color: "red", marginLeft: "4px" }}
                  >
                    *
                  </Typography>
                </InputLabel>
                <TextField
                  margin="dense"
                  type="Text"
                  fullWidth
                  variant="outlined"
                  value={ruleData.end_point}
                  onChange={(e) =>
                    setRuleData({ ...ruleData, end_point: e.target.value })
                  }
                />
              </Box>
            </Box>
            <InputLabel
              sx={{
                marginBottom: "-5px",
                width: "100px",
                mt: "10px",
                color: "#000000",
              }}
            >
              API Key
              <Typography
                component="span"
                sx={{ color: "red", marginLeft: "4px" }}
              >
                *
              </Typography>
            </InputLabel>
            <TextField
              autoFocus
              margin="dense"
              type="text"
              fullWidth
              variant="outlined"
              value={ruleData.api_key}
              onChange={(e) =>
                setRuleData({ ...ruleData, api_key: e.target.value })
              }
            />
            <Box
              sx={{
                ml: "-10px",
              }}
            >
              <InputLabel
                sx={{
                  marginBottom: "-5px",
                  mt: "20px",
                  ml: "10px",
                  color: "#000000",
                }}
              >
                Pass API Key using:
                <Typography
                  component="span"
                  sx={{ color: "red", marginLeft: "4px" }}
                >
                  *
                </Typography>
              </InputLabel>
              <RadioGroup
                row
                aria-labelledby="demo-row-radio-buttons-group-label"
                name="row-radio-buttons-group"
                value={ruleData.apiRequestType}
                onChange={handleRadioChange}
              >
                <Box display="flex" alignItems="center" marginRight={2}>
                  <Radio
                    value="param"
                    sx={{
                      "&.Mui-checked": {
                        color: "green",
                      },
                    }}
                  />
                  <Typography>Param</Typography>
                </Box>
                <Box display="flex" alignItems="center">
                  <Radio
                    value="header"
                    sx={{
                      "&.Mui-checked": {
                        color: "green",
                      },
                    }}
                  />
                  <Typography>Header</Typography>
                </Box>
              </RadioGroup>
            </Box>
            <InputLabel
              sx={{ marginBottom: "-5px", mt: "10px", color: "#000000" }}
            >
              URL
            </InputLabel>
            <TextField
              margin="dense"
              type="Text"
              fullWidth
              variant="outlined"
              value={
                ruleData.base_url
                  ? "http:/" +
                    ruleData.base_url +
                    "/" +
                    (ruleData.rule_path ? ruleData.rule_path + "/" : "") +
                    ruleData.end_point
                  : ""
              }
            />

            <Stack direction="row" alignItems="center" spacing={1}>
              <label
                sx={{
                  color: "#000000",
                }}
              >
                Enable:
              </label>
              <Switch
                checked={false}
                sx={{
                  "& .MuiSwitch-switchBase.Mui-checked": {
                    color: "green",
                  },
                  "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": {
                    backgroundColor: "green",
                  },
                }}
              />
            </Stack>
          </DialogContent>
          <DialogActions>
            <Button
              onClick={handleCloseDialog}
              sx={{
                height: "40px",
                color: "#fff",
                backgroundColor: "red",
                fontWeight: "500",
                fontSize: "15px",
                borderRadius: "10px",
              }}
            >
              Cancel
            </Button>
            <Button
              onClick={handleAddRule}
              sx={{
                height: "40px",
                color: "#fff",
                backgroundColor: "#11AF22",
                fontWeight: "500",
                fontSize: "15px",
                borderRadius: "10px",
              }}
            >
              Add
            </Button>
          </DialogActions>
        </Dialog> */}
        <Drawer
          anchor="right"
          open={openDialog} // Whether the Drawer is open
          onClose={handleClose} // Close the Drawer
          sx={{
            width: "30%",
            flexShrink: 0,
            "& .MuiDrawer-paper": {
              width: "30%",
              backgroundColor: "#ffffff",
              padding: "20px",
              boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)",
            },
          }}
        >
          <Box>
            {/* Rule Name */}
            <TextField
              inputRef={inputRef} // Attach the ref to the TextField
              margin="dense"
              type="text"
              fullWidth
              variant="standard" // Standard removes the outlined border
              value={ruleData.name}
              placeholder="Enter Rule Name"
              onChange={(e) =>
                setRuleData({ ...ruleData, name: e.target.value })
              }
              InputProps={{
                disableUnderline: true, // Remove the default underline
                sx: {
                  border: "none", // Remove the default border
                  borderBottom: "1px solid grey", // Add bottom border
                  "&:focus-within": {
                    borderBottom: "2px solid grey", // Keep bottom border on focus
                  },
                },
              }}
              sx={{
                "& .MuiInputBase-input": {
                  padding: "5px 0", // Adjust padding for a cleaner look
                },
              }}
            />

            {/* Category */}
            <InputLabel
              sx={{ marginBottom: "5px", mt: "10px", color: "#000000" }}
            >
              Category
              <Typography
                component="span"
                sx={{ color: "red", marginLeft: "4px" }}
              >
                *
              </Typography>
            </InputLabel>
            <Select
              margin="dense"
              fullWidth
              variant="outlined"
              value={ruleData.category}
              onChange={(e) =>
                setRuleData({ ...ruleData, category: e.target.value })
              }
            >
              {rules
                .filter(
                  (rule) => rule !== "All rules" && rule !== "Custom Rules"
                )
                .map((rule, index) => (
                  <MenuItem key={index} value={rule}>
                    {rule}
                  </MenuItem>
                ))}
            </Select>

            {/* Default Range */}
            <InputLabel
              sx={{ marginBottom: "-5px", mt: "10px", color: "#000000" }}
            >
              Default Range (Overall Range 0 - 200)
              <Typography
                component="span"
                sx={{ color: "red", marginLeft: "4px" }}
              >
                *
              </Typography>
            </InputLabel>
            <Box
              sx={{
                display: "flex",
                gap: "10px",
                alignItems: "center",
                justifyContent: "center",
                width: "50%",
              }}
            >
              <Box sx={{ width: "20%" }}>
                <TextField
                  margin="dense"
                  type="number"
                  fullWidth
                  variant="outlined"
                  value="0"
                  disabled
                />
              </Box>
              <Typography> - </Typography>
              <Box sx={{ width: "70%" }}>
                <TextField
                  margin="dense"
                  type="number"
                  fullWidth
                  variant="outlined"
                  value={ruleData.default_range}
                  onChange={(e) =>
                    setRuleData({
                      ...ruleData,
                      default_range: Number(e.target.value),
                    })
                  }
                />
              </Box>
            </Box>

            {/* Base URL */}
            <InputLabel
              sx={{ marginBottom: "5px", mt: "10px", color: "#000000" }}
            >
              Base URL
              <Typography
                component="span"
                sx={{ color: "red", marginLeft: "4px" }}
              >
                *
              </Typography>
            </InputLabel>
            <Select
              margin="dense"
              fullWidth
              variant="outlined"
              value={ruleData.base_url}
              onChange={(e) =>
                setRuleData({ ...ruleData, base_url: e.target.value })
              }
            >
              {whitelistedHosts?.map((host) => (
                <MenuItem key={host.Id} value={host.Host}>
                  {host.Host}
                </MenuItem>
              ))}
            </Select>

            {/* Endpoint */}
            <InputLabel
              sx={{ marginBottom: "-5px", mt: "10px", color: "#000000" }}
            >
              End Point
              <Typography
                component="span"
                sx={{ color: "red", marginLeft: "4px" }}
              >
                *
              </Typography>
            </InputLabel>
            <TextField
              margin="dense"
              type="text"
              fullWidth
              variant="outlined"
              value={ruleData.endpoint}
              onChange={(e) =>
                setRuleData({ ...ruleData, endpoint: e.target.value })
              }
            />

            {/* API Key */}
            <InputLabel
              sx={{ marginBottom: "-5px", mt: "10px", color: "#000000" }}
            >
              API Key
              <Typography
                component="span"
                sx={{ color: "red", marginLeft: "4px" }}
              >
                *
              </Typography>
            </InputLabel>
            <TextField
              margin="dense"
              type="text"
              fullWidth
              variant="outlined"
              value={ruleData.api_key}
              onChange={(e) =>
                setRuleData({ ...ruleData, api_key: e.target.value })
              }
            />

            {/* Save Button */}
            <Box
              sx={{ display: "flex", justifyContent: "space-between", mt: 2 }}
            >
              <Button
                onClick={handleAddRule}
                sx={{
                  height: "40px",
                  color: "#fff",
                  backgroundColor: "#11AF22",
                  fontWeight: "500",
                  fontSize: "15px",
                  borderRadius: "10px",
                }}
              >
                Save
              </Button>
            </Box>
          </Box>
        </Drawer>
      </Box>
      <Snackbar
        open={openSnackbar}
        autoHideDuration={3000}
        onClose={() => setOpenSnackbar(false)}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert
          onClose={() => setOpenSnackbar(false)}
          severity="success"
          sx={{ width: "100%" }}
        >
          You have Add Rule uploaded successfully!
        </Alert>
      </Snackbar>
      <RuleEngineSection3
        data={data} 
        setData={setData}
        toggle_Rule={{ toggle_Rule }}
        functionFetch={functionFetch}
        searchTerm={searchTerm}
      />
    </Box>
  );
}
