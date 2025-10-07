import React, { useState, useRef } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  IconButton,
  InputAdornment,
  TextField,
  Box,
  Typography,
  List,
  ListItem,
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { api } from "../../../Utils/AxiosApi";
import { ErrorToaster, SuccessToaster } from "../Toast";

// Password rules
const passwordRules = [
  {
    label: "At least 1 uppercase letter",
    test: (pw) => /[A-Z]/.test(pw),
  },
  {
    label: "At least 1 lowercase letter",
    test: (pw) => /[a-z]/.test(pw),
  },
  {
    label: "At least 1 special character",
    test: (pw) => /[!@#$%^&*(),.?":{}|<>]/.test(pw),
  },
  {
    label: "At least 1 digit",
    test: (pw) => /\d/.test(pw),
  },
  {
    label: "At least 8 characters long ( no tabSpace )",
    test: (pw) => pw.trim().length >= 8,
  },
];

// Function to validate password against all rules
function validatePasswordRules(password) {
  return passwordRules.map((rule) => rule.test(password));
}

export default function ChangePasswordDialog({ open, onClose }) {
  const initialData = {
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
    showCurrent: false,
    showNew: false,
    showConfirm: false,
  };

  const [values, setValues] = useState(initialData);
  const [error, setError] = useState("");
  const [newPasswordError, setNewPasswordError] = useState("");
  const [currentPasswordError, setCurrentPasswordError] = useState("");
  const [rulesStatus, setRulesStatus] = useState([
    false,
    false,
    false,
    false,
    false,
  ]);

  const currentPasswordRef = useRef(null);
  const newPasswordRef = useRef(null);
  const confirmPasswordRef = useRef(null);

  const handleChange = (prop) => (event) => {
    const newValue = event.target.value;
    setValues({
      ...values,
      [prop]: typeof newValue === "string" ? newValue.trim() : newValue,
    });
    if (prop === "currentPassword") {
      setCurrentPasswordError(""); // Clear error as user types
    }
    if (prop === "newPassword") {
      setNewPasswordError("");
      const status = validatePasswordRules(newValue);
      setRulesStatus(status);
      setError("");
    }
    if (prop === "confirmPassword") {
      setError("");
    }
  };

  const handleClickShowPassword = (prop) => () => {
    setValues({ ...values, [prop]: !values[prop] });
  };

  const handleMouseDownPassword = (event) => {
    event.preventDefault();
  };

  const onSubmit = async () => {
    try {
      const { status, data } = await api.patch(`/user/password`, {
        currentPassword: values.currentPassword,
        newPassword: values.newPassword,
        confirmNewPassword: values.confirmPassword,
      });
      onClose();
      setValues(initialData);
      SuccessToaster("Password has been Updated.");
    } catch (err) {
      // err.response?.status === 404 ||
      if (err.response?.status === 401) {
        setCurrentPasswordError("Current Password is incorrect");
        if (currentPasswordRef.current) currentPasswordRef.current.focus();
      } else {
        onClose();
        setValues(initialData);
        ErrorToaster("An internal server error occurred");
      }
    }
  };

  const handleSubmit = () => {
    // 1. Check if new password is same as current password
    if (
      values.currentPassword &&
      values.newPassword &&
      values.currentPassword === values.newPassword
    ) {
      setNewPasswordError(
        "New password cannot be the same as the current password.",
      );
      if (newPasswordRef.current) newPasswordRef.current.focus();
      return;
    }
    // 2. Check password rules
    const status = validatePasswordRules(values.newPassword);
    setRulesStatus(status);
    if (status.includes(false)) {
      setError("Please meet all password requirements.");
      if (newPasswordRef.current) newPasswordRef.current.focus();
      return;
    }
    // 3. Check password match
    if (values.newPassword !== values.confirmPassword) {
      setError("Passwords do not match");
      if (newPasswordRef.current) newPasswordRef.current.focus();
      if (confirmPasswordRef.current) confirmPasswordRef.current.focus();
      return;
    }
    setError("");
    setNewPasswordError("");
    onSubmit();
  };

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>Change Password</DialogTitle>
      <DialogContent>
        <Box
          sx={{ display: "flex", flexDirection: "column", gap: 2, width: 380 }}
        >
          {/* Current Password */}
          <div>
            <label htmlFor="current-password">Current password:</label>
            <TextField
              id="current-password"
              type={values.showCurrent ? "text" : "password"}
              variant="outlined"
              size="small"
              fullWidth
              value={values.currentPassword}
              onChange={handleChange("currentPassword")}
              error={Boolean(currentPasswordError)}
              helperText={currentPasswordError}
              inputRef={currentPasswordRef}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={handleClickShowPassword("showCurrent")}
                      onMouseDown={handleMouseDownPassword}
                      edge="end"
                      aria-label="toggle current password visibility"
                    >
                      {values.showCurrent ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
              sx={{ mt: 1 }}
            />
          </div>
          {/* New Password */}
          <div>
            <label htmlFor="new-password">New password:</label>
            <TextField
              id="new-password"
              type={values.showNew ? "text" : "password"}
              variant="outlined"
              size="small"
              fullWidth
              value={values.newPassword}
              onChange={handleChange("newPassword")}
              error={
                Boolean(newPasswordError) ||
                (Boolean(error) &&
                  (rulesStatus.includes(false) ||
                    error === "Please meet all password requirements."))
              }
              inputRef={newPasswordRef}
              helperText={newPasswordError}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={handleClickShowPassword("showNew")}
                      onMouseDown={handleMouseDownPassword}
                      edge="end"
                      aria-label="toggle new password visibility"
                    >
                      {values.showNew ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
              sx={{ mt: 1 }}
            />
            {/* Password rules checklist */}
            {values.newPassword && (
              <Box
                sx={{
                  border: "1px solid #bdbdbd",
                  borderRadius: 1,
                  p: 1,
                  mt: 0.5,
                  background: "#f9f9f9",
                  fontSize: "12px",
                  maxWidth: "100%",
                }}
              >
                <Typography
                  variant="body2"
                  sx={{ mb: 0.5, fontSize: "12px", fontWeight: 600 }}
                >
                  Password must contain:
                </Typography>
                <List dense sx={{ pl: 2, m: 0 }}>
                  {passwordRules.map((rule, idx) => (
                    <ListItem
                      key={rule.label}
                      sx={{
                        color: rulesStatus[idx] ? "green" : "text.secondary",
                        p: 0.2,
                        fontSize: "11.5px",
                        display: "list-item",
                        listStyleType: "disc",
                        ml: 2,
                      }}
                    >
                      {rule.label}
                    </ListItem>
                  ))}
                </List>
              </Box>
            )}
          </div>
          {/* Confirm Password */}
          <div>
            <label htmlFor="confirm-password">Confirm new password:</label>
            <TextField
              id="confirm-password"
              type={values.showConfirm ? "text" : "password"}
              variant="outlined"
              size="small"
              fullWidth
              value={values.confirmPassword}
              onChange={handleChange("confirmPassword")}
              error={Boolean(error) && error === "Passwords do not match"}
              inputRef={confirmPasswordRef}
              helperText={
                error && error === "Passwords do not match" ? error : ""
              }
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={handleClickShowPassword("showConfirm")}
                      onMouseDown={handleMouseDownPassword}
                      edge="end"
                      aria-label="toggle confirm password visibility"
                    >
                      {values.showConfirm ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
              sx={{ mt: 1 }}
            />
            {error && error === "Please meet all password requirements." && (
              <Typography color="error" variant="body2" sx={{ mt: 1 }}>
                {error}
              </Typography>
            )}
          </div>
        </Box>
      </DialogContent>
      <DialogActions>
        <Button
          onClick={() => {
            onClose();
            setValues(initialData);
            setCurrentPasswordError("");
          }}
          variant="text"
        >
          Cancel
        </Button>
        <Button
          onClick={handleSubmit}
          variant="contained"
          sx={{
            backgroundColor: "green",
            color: "white",
            "&:hover": { backgroundColor: "darkgreen" },
          }}
        >
          Change Password
        </Button>
      </DialogActions>
    </Dialog>
  );
}
