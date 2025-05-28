import React, { useEffect, useState } from "react";
import {
  Button,
  Typography,
  Box,
  IconButton,
  InputAdornment,
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { styled } from "@mui/system";
import { useNavigate } from "react-router-dom";
// import blueMan from "../../Assests/blueMan.svg";
import loginPage from "../../Assests/loginPage.svg";
import pattern from "../../Assests/pattern.svg";
import BargadLogo from "../../Assests/BargadLogo.png";
import bargadLogoTransparent from "../../Assests/bargadLogoTransparent.svg";

const StyledLabel = styled("label")({
  fontSize: "16px",
  width: "100%",
  display: "block",
  textAlign: "left",
  marginBottom: "8px",
  fontWeight: 400,
  color: "#333",
});

const StyledInput = styled("input")({
  padding: "14px 16px",
  fontSize: "16px",
  border: "1px solid #dcdcdc",
  borderRadius: "4px",
  width: "100%",
  outline: "none",
  boxSizing: "border-box",
  "&:focus": {
    borderColor: "#80bdff",
  },
});

const PasswordInputWrapper = styled("div")({
  position: "relative",
  width: "100%",
});

const Login = () => {
  const initialData = {
    email: "",
    password: "",
  };
  const [data, setData] = useState(initialData);
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState(false);
  const [scale, setScale] = useState(0.5);

  const handleClickShowPassword = () => {
    setShowPassword(!showPassword);
  };

  const performLogin = async (formData) => {
    setLoginError(false);
    try {
      const res = await fetch(`${process.env.REACT_APP_BASE_URL}/auth/login`, {
        body: JSON.stringify(formData),
        headers: {
          "Content-Type": "application/json",
        },
        method: "POST",
        credentials: "include",
      });
      const resData = await res.json();

      const data = { role: "Admin" };

      if (!res.ok) {
        throw new Error(resData.message);
      }

      let roleSavedInLC = localStorage.getItem("role");
      if (roleSavedInLC) {
        localStorage.removeItem("role");
      }

      localStorage.setItem("role", data.role);

      if (res.status === 201 && resData.message === "login done") {
        navigate("/ruleEngine");
      }
    } catch (err) {
      setLoginError(true);
      // console.log(err, "err");
    }
  };

  const onSubmitHandler = (e) => {
    e.preventDefault();
    performLogin(data);
  };

  const onChangeHandler = (e) => {
    const { name, value } = e.target;
    setData((data) => ({ ...data, [name]: value }));
  };

  useEffect(() => {
    const updateScale = () => {
      const screenWidth = window.innerWidth;
      const baseWidth = 1800;

      // Calculate scale factor
      const newScale = screenWidth / baseWidth;

      // Optional: clamp scale between min and max
      const clampedScale = Math.max(0.1, Math.min(newScale, 0.9));

      setScale(clampedScale);
    };

    updateScale(); // Initial run
    window.addEventListener("resize", updateScale);

    return () => window.removeEventListener("resize", updateScale);
  }, []);

  return (
    <main style={{ display: "flex", height: "92.8%", overflow: "hidden" }}>
      <Box
        sx={{
          height: "100%",
          width:
            window.innerHeight > 600 || window.innerWidth > 800
              ? "75%"
              : "100%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          // bgcolor: "#D0E7ED",
          bgcolor: "#E5F1E8",
          position: "relative",
        }}
      >
        {/* <img
          src={pattern}
          style={{ position: "absolute", top: "-200px", left: "-200px" }}
        /> */}
        <form
          onSubmit={onSubmitHandler}
          style={{
            width: "440px",
            marginTop: "50px",
            // height: "50vh",
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            justifyContent: "center",
            paddingBlock: "2%",
            paddingInline: "4%",
            boxShadow: "0px 0px 10px rgba(0, 0, 0, 0.1)",
            borderRadius: "20px",
            backgroundColor: "white",
            transform: "translateY(-10%)",
          }}
        >
          <p></p>
          <Typography
            variant="h4"
            component="h1"
            sx={{
              fontSize: "28px",
              marginBottom: "30px",
              fontWeight: "bold",
              width: "100%",
              textAlign: "left",
            }}
          >
            Login to your account
          </Typography>

          <div style={{ marginBottom: "20px", width: "100%" }}>
            <StyledLabel htmlFor="email-input">Email</StyledLabel>
            <StyledInput
              id="email-input"
              type="email"
              name="email"
              required
              placeholder="JohnDoe@gmail.com"
              onChange={onChangeHandler}
            />
          </div>

          <div style={{ marginBottom: "30px", width: "100%" }}>
            <StyledLabel htmlFor="password-input">Password</StyledLabel>
            <PasswordInputWrapper>
              <StyledInput
                id="password-input"
                required
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                style={{
                  paddingRight: "40px",
                  border: loginError ? "1px solid red" : "1px solid #dcdcdc",
                }}
                onChange={onChangeHandler}
              />
              <IconButton
                aria-label="toggle password visibility"
                onClick={handleClickShowPassword}
                style={{
                  position: "absolute",
                  right: "8px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  color: "#757575",
                }}
              >
                {showPassword ? <VisibilityOff /> : <Visibility />}
              </IconButton>
            </PasswordInputWrapper>
            {loginError && (
              <p
                style={{
                  margin: 0,
                  marginTop: "5px",
                  textAlign: "left",
                  color: "red",
                }}
              >
                Invalid Email or Password. Please try again.{" "}
              </p>
            )}
          </div>

          <Button
            variant="contained"
            sx={{
              width: "100%",
              fontSize: "16px",
              padding: "12px",
              color: "white",
              backgroundColor: "#156E2D",
              "&:hover": {
                backgroundColor: "#009F25",
              },
              textTransform: "none",
              boxShadow: "none",
              borderRadius: "8px",
            }}
            type="submit"
          >
            Login now
          </Button>
        </form>

        <img
          style={{
            position: "absolute",
            bottom: "5%",
            left: "50%",
            transform: "translateX(-50%)",
            fontSize: "15px",
            fontWeight: "bold",
            color: "black",
          }}
          src={bargadLogoTransparent}
        />
      </Box>
      {/* <Box> */}
      {(window.innerHeight > 600 || window.innerWidth > 800) && (
        <div
          style={{
            border: "1px solid #000",
            width: "25%",
            height: "100%",
            background: "linear-gradient(to bottom, #01AE50, #004821)",
            backgroundSize: "100% 100%",
            boxShadow: "inset 15px 0 10px -6px rgba(0, 0, 0, 0.2)",
          }}
        >
          <img
            src={loginPage}
            alt="Login Page"
            style={{
              position: "fixed",
              top: "50%",
              right: "5%",
              transform: `translateY(-50%) scale(${scale})`,
              transformOrigin: "center right",
              transition: "transform 0.3s ease-in-out",
            }}
          />
        </div>
      )}

      {/* </Box> */}
    </main>
  );
};

export default Login;
