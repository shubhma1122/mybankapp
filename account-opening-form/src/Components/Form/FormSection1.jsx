import React, { useEffect, useState } from "react";
import {
  Box,
  TextField,
  Button,
  Checkbox,
  FormControlLabel,
  MenuItem,
  Select,
  FormControl,
  Typography,
} from "@mui/material";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import sideImage from "../../Assests/BargadSideImg.png";
import { validate } from "../../Function/Validate.js";
import { state } from "../../Data/State.js";
// import { Bargad } from "../../Custom-Build/dist2024-02-28/main.js";
// import { Bargad } from "../../Custom-Build/dist2024-02-28/extract/index";
import { Bargad } from "../../bundle.js";
// import { useNavigate } from "react-router-dom";

export default function FormSection1() {
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const [inputValues, setInputValues] = useState({
    firstName: "",
    middleName: "",
    lastName: "",
    mobileNo: "",
    email: "",
    dob: "",
    fatherName: "",
    motherName: "",
    state: "Maharashtra",
    employmentType: "Full-time",
    city: "",
    pincode: "",
    fullAddress: "",
    countryCode: "+91",
  });

  const [errors, setErrors] = useState({
    firstName: "",
    middleName: "",
    lastName: "",
    mobileNo: "",
    email: "",
    dob: "",
    fatherName: "",
    motherName: "",
    state: "",
    employmentType: "",
    city: "",
    pincode: "",
    fullAddress: "",
    termsAccepted: "",
  });
  const [IPAddress, setIPAddress] = useState("");

  const states = state;

  // let navigate = useNavigate();

  function instanceCreation(uniqueId, isEnabled) {
    let apiKey = "xcfgvbjhgfhgjh";

    const bargadInstance = new Bargad(apiKey, uniqueId, isEnabled);

    console.log(bargadInstance);

    bargadInstance.trackOTPAttempts = {
      enabled: true,
      args: [["buttonId1", "buttonId2", ..."buttonIdN"]],
    };

    bargadInstance.trackFormTime = {
      enabled: true,
      args: [
        ["account-opening-form"],
        ["submitBtn"],
        ["email-input"],
        // ["formId1", "formId2", ..."formIdN"],
        // ["submitId1", "submitId2", ..."submitIdN"],s
      ],
    };

    bargadInstance.trackBotRiskAnalysis = {
      enabled: true,
      // args: ["submitBtn"],
      args: ["CheckBox"],
    };

    bargadInstance.trackAllHTMLEvents = isEnabled;

    bargadInstance.customClipboardEvents = isEnabled;

    bargadInstance.trackDoNotTrack = isEnabled;

    bargadInstance.trackKeyEvents = isEnabled;

    bargadInstance.listAllElements = isEnabled;

    bargadInstance.trackMouseEvents = isEnabled;

    bargadInstance.trackAudio = isEnabled;

    bargadInstance.trackCanvas = isEnabled;

    bargadInstance.trackCookiesEnabled = isEnabled;

    bargadInstance.trackDeviceMemory = isEnabled;

    bargadInstance.trackDisplaySettings = isEnabled;

    bargadInstance.trackDynamicScripts = isEnabled;

    bargadInstance.trackFonts = isEnabled;

    bargadInstance.trackGraphicCard = isEnabled;

    bargadInstance.trackIP = isEnabled;

    bargadInstance.trackBrowserLanguages = isEnabled;

    bargadInstance.trackLocalStorageChanges = isEnabled;

    bargadInstance.trackSessionStorageChanges = isEnabled;

    bargadInstance.trackLocation = isEnabled;

    bargadInstance.trackLongPressEvents = isEnabled;

    bargadInstance.trackMediaDevices = isEnabled;

    bargadInstance.trackNetInfo = isEnabled;

    bargadInstance.trackNumberOfCores = isEnabled;

    bargadInstance.trackOrientation = isEnabled;

    bargadInstance.trackOS = isEnabled;

    bargadInstance.trackPermissionsEnabled = isEnabled;

    bargadInstance.trackPinchZoom = isEnabled;

    bargadInstance.trackBrowserPlugins = isEnabled;

    bargadInstance.trackPrintDialog = isEnabled;

    bargadInstance.trackPrivateBrowsing = isEnabled;

    bargadInstance.trackSpecialKeyEvents = isEnabled;

    bargadInstance.trackTabEvents = isEnabled;

    bargadInstance.trackTimeOnAllPages = isEnabled;

    bargadInstance.trackTouchEvents = isEnabled;

    bargadInstance.trackTimezone = isEnabled;

    bargadInstance.trackUserAgent = isEnabled;

    bargadInstance.trackWindowEvents = isEnabled;

    bargadInstance.trackGyroEvents = isEnabled;

    bargadInstance.trackLinearAcceleration = isEnabled;

    bargadInstance.initialize();
    setTimeout(() => {
      setIPAddress(bargadInstance["ipAddress"]);
      console.log("Anmol", bargadInstance["ipAddress"]);
    }, 2000);
  }

  const handleCheckboxChange = () => {
    setTermsAccepted(!termsAccepted);
    if (!termsAccepted) {
      setErrors((prev) => ({ ...prev, termsAccepted: "" }));
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    if (name === "dob") {
      const formattedDate = value;
      setInputValues({
        ...inputValues,
        [name]: formattedDate,
      });
    } else {
      setInputValues((prev) => ({
        ...prev,
        [name]: value,
      }));

      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const handlePhoneChange = (value) => {
    setInputValues((prev) => ({
      ...prev,
      mobileNo: value,
      countryCode: prev?.countryCode,
    }));
    let mobileNumberOnly = value.replace(/\D/g, "");

    let countryCodeLength = inputValues?.countryCode?.length - 1 || 0;

    mobileNumberOnly = mobileNumberOnly.slice(countryCodeLength);
    let result = /^[0-9]{10}$/.test(mobileNumberOnly);
    // console.log(result);

    if (result) {
      let uniqueId = mobileNumberOnly;
      setInputValues((prev) => ({
        ...prev,
        mobileNo: value,
        countryCode: prev?.countryCode,
      }));
      // setisEnabled(true)
      instanceCreation(uniqueId, true);
      return;
    }

    setErrors((prev) => ({
      ...prev,
      mobileNo: "",
    }));
  };

  const employmentTypes = ["Full-time", "Part-time", "Contract", "Internship"];

  const handleSubmit = async (e) => {
    let value = inputValues.mobileNo;
    let code = inputValues.countryCode;

    let mobileNumberOnly = value.replace(/\D/g, "");

    code = inputValues?.countryCode?.length - 1 || 0;

    let countryCode = value.slice(0, code);
    console.log(countryCode);

    let IP_Address = IPAddress;
    console.log(IPAddress);
    let Email = inputValues.email;

    mobileNumberOnly = mobileNumberOnly.slice(code);
    e.preventDefault();
    let data = {
      ...inputValues,
      uniqueId: mobileNumberOnly,
      ipAddress: IP_Address,
      email: Email,
    };
    console.log(data);

    if (validate({ inputValues, setErrors, termsAccepted })) {
      // let res = await fetch("http://127.0.0.1:8003/api/v1/aggregate_by_id", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify(data),
      // });

      // setTimeout(async () => {
      //   try {
      //     let res = await fetch(
      //       "http://127.0.0.1:8003/api/v1/aggregate_by_id",
      //       {
      //         method: "POST",
      //         headers: { "Content-Type": "application/json" },
      //         body: JSON.stringify(data),
      //       }
      //     );

      //     let result = await res.json();
      //     console.log("API response:", result);
      //   } catch (error) {
      //     console.error("API error:", error);
      //   }
      // }, 5000); // 5 seconds delay
      // instanceCreation("000000000", false);

      // console.log("res===>", res);

      // res = await res.json();

      // console.log("res<===", res.body.data?.data);

      // localStorage.setItem("uniqueId", JSON.stringify(mobileNumberOnly));
      // res.body.data.data &&
      //   localStorage.setItem("ResultData", JSON.stringify(res.body.data));
      // res.body.data.result &&
      //   localStorage.setItem(
      //     "ResultScore",
      //     JSON.stringify(res.body.data.result)
      //   );

      // console.log(res.body.data.result);

      // navigate("/result");
      setInputValues({
        firstName: "",
        middleName: "",
        lastName: "",
        mobileNo: "",
        email: "",
        dob: "",
        fatherName: "",
        motherName: "",
        state: "Maharashtra",
        employmentType: "Full-time",
        city: "",
        pincode: "",
        fullAddress: "",
        countryCode: "+91",
        termsAccepted: false,
      });
    }
  };

  const handleSubmit2 = async () => {
    await fetch("http://127.0.0.1:8003/api/v1/aggregate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        uniqueId: null,
      }),
    });
    setInputValues({
      firstName: "",
      middleName: "",
      lastName: "",
      mobileNo: "",
      email: "",
      dob: "",
      fatherName: "",
      motherName: "",
      state: "Maharashtra",
      employmentType: "Full-time",
      city: "",
      pincode: "",
      fullAddress: "",
      countryCode: "+91",
      termsAccepted: false,
    });
  };

  const inputStyles = (value) => ({
    "& .MuiOutlinedInput-root": {
      "& fieldset": {
        borderColor: value ? "transparent" : "lightgrey",
      },
      "&:hover fieldset": {
        borderColor: "#f2f2f2",
      },
      "&.Mui-focused fieldset": {
        borderColor: "#f2f2f2",
      },
    },
    "& .MuiInputBase-input": {
      backgroundColor: value ? "#f2f2f2" : "#fff",
      "&:focus": {
        backgroundColor: "#eee",
      },
    },
  });

  const labelStyles = {
    fontSize: "12px",
    paddingBottom: "50px",
    fontFamily: `'Mulish', sans-serif`,
    fontWeight: 600,
  };

  const CommonInputStyles = {
    backgroundColor: "#fff",
    marginTop: "5px",
  };

  useEffect(() => {
    // localStorage.clear();
    // console.log("clearLocalStorage")
  }, []);

  return (
    <Box sx={{ display: "flex", width: "100%", marginBottom: "30px" }}>
      <Box
        sx={{
          flex: 1.05,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: "80%",
        }}
      >
        <form
          id="account-opening-form"
          style={{ width: "100%", marginLeft: "10%" }}
          onSubmit={handleSubmit}
          noValidate
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "10px",
            }}
          >
            <Box sx={{ width: "48%", textAlign: "left" }}>
              <label style={{ ...labelStyles }}>
                First Name
                <span
                  style={{
                    color: "red",
                  }}
                >
                  *
                </span>
              </label>
              <TextField
                fullWidth
                placeholder="First Name"
                name="firstName"
                required
                value={inputValues.firstName}
                onChange={handleInputChange}
                sx={{
                  ...inputStyles(inputValues.firstName),
                  ...CommonInputStyles,
                }}
                margin="normal"
                error={!!errors.firstName}
                helperText={errors.firstName}
              />
            </Box>
            <Box sx={{ width: "48%", textAlign: "left" }}>
              <label style={{ ...labelStyles }}>
                Middle Name
                <span
                  style={{
                    color: "red",
                  }}
                >
                  *
                </span>
              </label>
              <TextField
                fullWidth
                placeholder="Middle Name"
                name="middleName"
                value={inputValues.middleName}
                onChange={handleInputChange}
                sx={{
                  ...inputStyles(inputValues.middleName),
                  ...CommonInputStyles,
                }}
                margin="normal"
                error={!!errors.middleName}
                helperText={errors.middleName}
              />
            </Box>
          </Box>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "10px",
            }}
          >
            <Box sx={{ width: "48%", textAlign: "left" }}>
              <label style={{ ...labelStyles }}>
                Last Name
                <span
                  style={{
                    color: "red",
                  }}
                >
                  *
                </span>
              </label>
              <TextField
                fullWidth
                placeholder="Last Name"
                name="lastName"
                value={inputValues.lastName}
                onChange={handleInputChange}
                sx={{
                  ...inputStyles(inputValues.lastName),
                  ...CommonInputStyles,
                }}
                margin="normal"
                error={!!errors.lastName}
                helperText={errors.lastName}
              />
            </Box>
            <Box sx={{ width: "48%", alignItems: "center", textAlign: "left" }}>
              <label style={{ ...labelStyles }}>
                Phone Number
                <span
                  style={{
                    color: "red",
                  }}
                >
                  *
                </span>
              </label>
              <PhoneInput
                country={"in"}
                value={inputValues.mobileNo}
                onChange={handlePhoneChange}
                // id="PhoneInput"
                inputStyle={{
                  width: "100%",
                  height: "56px",
                  borderRadius: "4px",
                  paddingLeft: "50px",
                  backgroundColor: errors.mobileNo ? "#f2f2f2" : "#fff",
                  border: errors.mobileNo
                    ? "1px solid red"
                    : "1px solid lightgrey",
                }}
                buttonStyle={{
                  border: errors.mobileNo
                    ? "1px solid red"
                    : "1px solid lightgrey",
                  height: "56px",
                  borderRadius: "4px 0 0 4px",
                  backgroundColor: errors.mobileNo ? "#f2f2f2" : "#fff",
                }}
                containerStyle={{ width: "100%", marginTop: "5px" }}
                inputProps={{
                  name: "mobileNo",
                  required: true,
                }}
              />
              {errors.mobileNo && (
                <Typography
                  variant="body2"
                  color="error"
                  sx={{ mt: "5px", ml: "10px" }}
                >
                  {errors.mobileNo}
                </Typography>
              )}
            </Box>
          </Box>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "10px",
            }}
          >
            <Box sx={{ width: "48%", textAlign: "left" }}>
              <label style={{ ...labelStyles }}>
                Email
                <span
                  style={{
                    color: "red",
                  }}
                >
                  *
                </span>
              </label>
              <TextField
                id="email-input"
                fullWidth
                placeholder="Email"
                name="email"
                value={inputValues.email}
                onChange={handleInputChange}
                sx={{
                  ...inputStyles(inputValues.email),
                  ...CommonInputStyles,
                }}
                margin="normal"
                error={!!errors.email}
                helperText={errors.email}
              />
            </Box>
            <Box sx={{ width: "48%", textAlign: "left" }}>
              <label style={{ ...labelStyles }}>
                Date of Birth
                <span
                  style={{
                    color: "red",
                  }}
                >
                  *
                </span>
              </label>
              <TextField
                fullWidth
                placeholder="YYYY-MM-DD"
                type="date"
                name="dob"
                value={inputValues.dob}
                onChange={handleInputChange}
                sx={{
                  ...inputStyles(inputValues.dob),
                  ...CommonInputStyles,
                }}
                margin="normal"
                error={!!errors.dob}
                helperText={errors.dob}
              />
            </Box>
          </Box>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "10px",
            }}
          >
            <Box sx={{ width: "48%", textAlign: "left" }}>
              <label style={{ ...labelStyles }}>
                Father Name
                <span
                  style={{
                    color: "red",
                  }}
                >
                  *
                </span>
              </label>
              <TextField
                fullWidth
                placeholder="Father Name"
                // placeholder='Father Name'
                name="fatherName"
                value={inputValues.fatherName}
                onChange={handleInputChange}
                sx={{
                  ...inputStyles(inputValues.fatherName),
                  ...CommonInputStyles,
                }}
                margin="normal"
                error={!!errors.fatherName}
                helperText={errors.fatherName}
              />
            </Box>
            <Box sx={{ width: "48%", textAlign: "left" }}>
              <label style={{ ...labelStyles }}>
                Mother Name
                <span
                  style={{
                    color: "red",
                  }}
                >
                  *
                </span>
              </label>
              <TextField
                fullWidth
                name="motherName"
                placeholder="Mother Name"
                value={inputValues.motherName}
                onChange={handleInputChange}
                sx={{
                  ...inputStyles(inputValues.motherName),
                  ...CommonInputStyles,
                }}
                margin="normal"
                error={!!errors.motherName}
                helperText={errors.motherName}
              />
            </Box>
          </Box>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "10px",
            }}
          >
            <Box sx={{ width: "48%", textAlign: "left" }}>
              <label style={{ ...labelStyles }}>
                Select State
                <span
                  style={{
                    color: "red",
                  }}
                >
                  *
                </span>
              </label>
              <FormControl fullWidth error={!!errors.state}>
                <Select
                  name="state"
                  value={inputValues.state}
                  placeholder="Select State"
                  onChange={handleInputChange}
                  sx={{
                    ...inputStyles(inputValues.state),
                    ...CommonInputStyles,
                  }}
                  // InputLabelProps={{ shrink: true }}
                >
                  {states.map((state) => (
                    <MenuItem key={state} value={state}>
                      {state}
                    </MenuItem>
                  ))}
                </Select>
                {errors.state && (
                  <Typography variant="body2" color="error" sx={{ mt: "5px" }}>
                    {errors.state}
                  </Typography>
                )}
              </FormControl>
            </Box>
            <Box sx={{ width: "48%", textAlign: "left" }}>
              <label style={{ ...labelStyles }}>
                Employment Type
                <span
                  style={{
                    color: "red",
                  }}
                >
                  *
                </span>
              </label>
              <FormControl fullWidth error={!!errors.employmentType}>
                <Select
                  name="employmentType"
                  value={inputValues.employmentType}
                  onChange={handleInputChange}
                  sx={{
                    ...inputStyles(inputValues.employmentType),
                    ...CommonInputStyles,
                  }}
                >
                  {employmentTypes.map((type) => (
                    <MenuItem key={type} value={type}>
                      {type}
                    </MenuItem>
                  ))}
                </Select>
                {errors.employmentType && (
                  <Typography variant="body2" color="error" sx={{ mt: "5px" }}>
                    {errors.employmentType}
                  </Typography>
                )}
              </FormControl>
            </Box>
          </Box>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "10px",
            }}
          >
            <Box sx={{ width: "48%", textAlign: "left" }}>
              <label style={{ ...labelStyles }}>
                City
                <span
                  style={{
                    color: "red",
                  }}
                >
                  *
                </span>
              </label>
              <TextField
                fullWidth
                name="city"
                placeholder="City"
                value={inputValues.city}
                onChange={handleInputChange}
                sx={{
                  ...inputStyles(inputValues.city),
                  ...CommonInputStyles,
                }}
                margin="normal"
                // InputLabelProps={{ shrink: true }} // Keep label above
                error={!!errors.city}
                helperText={errors.city}
              />
            </Box>
            <Box sx={{ width: "48%", textAlign: "left" }}>
              <label style={{ ...labelStyles }}>
                Pincode
                <span
                  style={{
                    color: "red",
                  }}
                >
                  *
                </span>
              </label>
              <TextField
                fullWidth
                name="pincode"
                value={inputValues.pincode}
                placeholder="Pincode"
                onChange={handleInputChange}
                sx={{
                  ...inputStyles(inputValues.pincode),
                  ...CommonInputStyles,
                }}
                margin="normal"
                // InputLabelProps={{ shrink: true }} // Keep label above
                error={!!errors.pincode}
                helperText={errors.pincode}
              />
            </Box>
          </Box>
          <Box sx={{ marginBottom: "10px", textAlign: "left" }}>
            <label style={{ ...labelStyles }}>
              Full Address
              <span style={{ color: "red" }}>*</span>
            </label>

            <textarea
              name="fullAddress"
              value={inputValues.fullAddress}
              onChange={handleInputChange}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              placeholder="Enter Full Address..."
              rows={6}
              style={{
                width: "96%",
                fontFamily: "Mulish, sans-serif",
                fontSize: "16px",
                borderColor:
                  isFocused || isHovered
                    ? "lightgrey"
                    : inputValues.fullAddress
                    ? "transparent"
                    : "lightgrey",
                backgroundColor:
                  isFocused || isHovered
                    ? "lightgrey"
                    : inputValues.fullAddress
                    ? "lightgrey"
                    : "#fff",
                borderRadius: "5px",
                padding: "2%",
                outline: "none",
                transition: "border-color 0.3s, background-color 0.3s",
                resize: "none",
                ...CommonInputStyles,
              }}
            />

            {errors.fullAddress && (
              <span style={{ color: "red", fontSize: "12px" }}>
                {errors.fullAddress}
              </span>
            )}
          </Box>

          <Box
            sx={{ marginBottom: "10px", textAlign: "left", color: "#757575" }}
          >
            <FormControlLabel
              control={
                <Checkbox
                  id="CheckBox"
                  checked={termsAccepted}
                  onChange={handleCheckboxChange}
                  color="primary"
                />
              }
              label="I hereby accept terms and conditions of using Digital Scan"
            />
            {errors.termsAccepted && (
              <Typography variant="body2" color="error">
                {errors.termsAccepted}
              </Typography>
            )}
          </Box>
          <Button
            id="submitBtn"
            variant="contained"
            color="primary"
            disabled={!isFormValid()}
            type="submit"
            sx={{
              marginTop: "20px",
              width: "100%",
              borderRadius: "10px",
              marginBottom: "10px",
              backgroundColor: "#156E2D", // Default background color
              "&:hover": {
                backgroundColor: "#01A04A", // Hover background color
              },
            }}
          >
            Submit
          </Button>
          <Button onClick={handleSubmit2}>TEST</Button>
        </form>
      </Box>
      <Box
        sx={{
          width: "100%",
          display: {
            xs: "none",
            sm: "none",
            md: "flex",
            lg: "flex",
            xl: "flex",
          },
          flex: 0.7,
          height: "100%",
          alignItems: "start",
          justifyContent: "flex-end",
        }}
      >
        <img
          src={sideImage}
          alt="Placeholder"
          style={{
            width: "30%",
            height: "100%",
            objectFit: "cover",
            position: "fixed",
            top: 0,
            right: 0,
          }}
        />
      </Box>
    </Box>
  );

  function isFormValid() {
    const noErrors = Object.values(errors).every((error) => error === "");
    const allFilled = Object.entries(inputValues).every(([key, value]) => {
      return value.trim() !== "";
    });
    return noErrors && allFilled && termsAccepted;
  }
}
