import React, { useState } from "react";
import { Button, Typography, IconButton } from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { styled } from "@mui/system";
import { useNavigate } from "react-router-dom";

const StyledLabel = styled("label")({
  fontSize: "16px",
  display: "block",
  textAlign: "left",
  marginBottom: "8px",
  fontWeight: 400,
  color: "#333",
});

const StyledInput = styled("input")({
  width: "395px",
  padding: "14px 16px",
  fontSize: "16px",
  border: "1px solid #dcdcdc",
  borderRadius: "4px",
  outline: "none",
  boxSizing: "border-box",
  "&:focus": {
    borderColor: "#80bdff",
  },
});

const PasswordInputWrapper = styled("div")({
  position: "relative",
  width: "395px",
});

const Login = () => {
  const initialData = {
    email: "",
    password: "",
  };
  const [data, setData] = useState(initialData);
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const handleClickShowPassword = () => {
    setShowPassword(!showPassword);
  };

  const performLogin = async (formData) => {
    try {
      const res = await fetch("http://localhost:8003/auth/login", {
        body: JSON.stringify(formData),
        headers: {
          "Content-Type": "application/json",
        },
        method: "POST",
        credentials: "include",
      });
      const resData = await res.json();

      if (res.status === 201 && resData.message === "login done") {
        navigate("/ruleEngine");
      }
    } catch (err) {
      console.log(err, "err");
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

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <form
        onSubmit={onSubmitHandler}
        style={{
          width: "540px",
          height: "521px",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          paddingBlock: "48px",
          paddingInline: "72px",
          boxShadow: "0px 0px 10px rgba(0, 0, 0, 0.1)",
          borderRadius: "20px",
          backgroundColor: "white",
        }}
      >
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

        <div style={{ marginBottom: "20px", width: "395px" }}>
          <StyledLabel htmlFor="email-input">Email</StyledLabel>
          <StyledInput
            id="email-input"
            type="email"
            name="email"
            required
            placeholder="balamoi@gmail.com"
            onChange={onChangeHandler}
          />
        </div>

        <div style={{ marginBottom: "30px", width: "395px" }}>
          <StyledLabel htmlFor="password-input">Password</StyledLabel>
          <PasswordInputWrapper>
            <StyledInput
              id="password-input"
              required
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              style={{ paddingRight: "40px" }}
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
        </div>

        <Button
          variant="contained"
          sx={{
            width: "395px",
            fontSize: "16px",
            padding: "12px",
            backgroundColor: "#1b7e45",
            "&:hover": {
              backgroundColor: "#166539",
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
    </div>
  );
};

export default Login;
