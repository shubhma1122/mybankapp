import { Button, Typography, Box, IconButton } from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { styled } from "@mui/system";

import loginPage from "../../Assests/loginPage.svg";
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
  "&:focus": { outline: "none" },
});

const PasswordInputWrapper = styled("div")({
  position: "relative",
  width: "100%",
});

const LoginView = ({
  email,
  password,
  showPassword,
  loginError,
  scale,
  onChangeHandler,
  onSubmitHandler,
  handleClickShowPassword,
}) => {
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
          bgcolor: "#E5F1E8",
          position: "relative",
        }}
      >
        <Box
          sx={{
            height: "521px",
            width: "540px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            bgcolor: "#FFFFFF",
            boxShadow: "0px 0px 10px rgba(0, 0, 0, 0.1)",
            borderRadius: "20px",
          }}
        >
          <form
            onSubmit={onSubmitHandler}
            style={{
              width: "365px",
              height: "fit-content",
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              justifyContent: "center",
              backgroundColor: "white",
            }}
          >
            <Typography
              variant="h4"
              component="h1"
              sx={{
                fontSize: "28px",
                marginBottom: "30px",
                fontWeight: "800",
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
                name="email"
                value={email}
                placeholder="JohnDoe@gmail.com"
                onChange={onChangeHandler}
              />
            </div>

            <div style={{ marginBottom: "30px", width: "100%" }}>
              <StyledLabel htmlFor="password-input">Password</StyledLabel>
              <PasswordInputWrapper>
                <StyledInput
                  id="password-input"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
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
                  {loginError}
                </p>
              )}
            </div>

            <Button
              variant="contained"
              type="submit"
              sx={{
                width: "100%",
                fontSize: "16px",
                padding: "12px",
                color: "white",
                backgroundColor: "#156E2D",
                "&:hover": { backgroundColor: "#009F25" },
                textTransform: "none",
                boxShadow: "none",
                borderRadius: "8px",
                fontWeight: "600",
              }}
            >
              Login now
            </Button>
          </form>
        </Box>
        <img
          style={{
            position: "absolute",
            bottom: "5%",
            left: "50%",
            transform: "translateX(-50%)",
          }}
          src={bargadLogoTransparent}
          alt="Bargad Logo"
        />
      </Box>
      {(window.innerHeight > 600 || window.innerWidth > 800) && (
        <div
          style={{
            width: "25%",
            height: "100%",
            background: "linear-gradient(to bottom, #01AE50, #004821)",
            boxShadow: "inset 15px 0 10px -6px rgba(0, 0, 0, 0.2)",
          }}
        >
          <img
            src={loginPage}
            alt="Login Page Graphic"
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
    </main>
  );
};

export default LoginView;
