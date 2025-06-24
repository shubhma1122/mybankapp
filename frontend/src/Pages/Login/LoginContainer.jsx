
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import LoginView from "./LoginView";

const LoginContainer = () => {
  const [data, setData] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState(null);
  const [scale, setScale] = useState(0.5);
  const navigate = useNavigate();

  const handleClickShowPassword = () => {
    setShowPassword((prev) => !prev);
  };

  const onChangeHandler = (e) => {
    const { name, value } = e.target;
    setData((prevData) => ({ ...prevData, [name]: value }));
  };

  const performLogin = async (formData) => {
    try {
      localStorage.removeItem("role");
      const res = await fetch(`${process.env.REACT_APP_BASE_URL}/auth/login`, {
        body: JSON.stringify(formData),
        headers: { "Content-Type": "application/json" },
        method: "POST",
        credentials: "include",
      });
      const resData = await res.json();

      if (!res.ok) {
        throw new Error("Incorrect Email or Password. Please try again.");
      }

      localStorage.setItem("role", resData?.role || "user");
      if (res.status === 201 && resData.message === "login done") {
        navigate("/ruleEngine");
      }
    } catch (err) {
      setLoginError(err.message);
    }
  };

  const onSubmitHandler = (e) => {
    e.preventDefault();
    setLoginError(null);

    const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
    if (!emailRegex.test(data.email) || data.password.trim() === "") {
      setLoginError("Invalid Email or Password. Please try again.");
      return;
    }

    performLogin(data);
  };

  // Effect for responsive image scaling
  useEffect(() => {
    const updateScale = () => {
      const newScale = window.innerWidth / 1800;
      setScale(Math.max(0.1, Math.min(newScale, 0.9)));
    };

    updateScale();
    window.addEventListener("resize", updateScale);
    return () => window.removeEventListener("resize", updateScale);
  }, []);

  return (
    <LoginView
      email={data.email}
      password={data.password}
      showPassword={showPassword}
      loginError={loginError}
      scale={scale}
      onChangeHandler={onChangeHandler}
      onSubmitHandler={onSubmitHandler}
      handleClickShowPassword={handleClickShowPassword}
    />
  );
};

export default LoginContainer;
