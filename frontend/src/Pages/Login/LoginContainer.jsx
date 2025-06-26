
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import LoginView from "./LoginView";
import { api } from "../../Utils/AxiosApi";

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

    const { data, status } = await api.post(
      "/auth/login",
      formData,                              
      { headers: { "Content-Type": "application/json" } }
    );

    localStorage.setItem("role", data?.role || "user");

    if (status === 201 && data.message === "login done") {
      navigate("/ruleEngine",{replace:true});
    }
  } catch (err) {
    setLoginError(
      err.response?.data?.message ||
      "Incorrect Email or Password. Please try again."
    );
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
