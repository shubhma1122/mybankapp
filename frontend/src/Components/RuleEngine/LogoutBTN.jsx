import React from "react";
import { useNavigate } from "react-router-dom";

function LogoutBTN() {
  const navigate = useNavigate();

  const logoutHandler = async () => {
    const res = await fetch(`http://localhost:8003/auth/logout`, {
      method: "POST",
      credentials: "include",
    });
    const resData = await res.json();
    console.log("resData", resData);

    if (res.status === 200 && resData.message === "Logged out") {
      navigate("/login");
    }
  };

  return (
    <button
      onClick={logoutHandler}
      style={{
        fontSize: "14px",
        backgroundColor: "",
        height: "",
        width: "",
        borderRadius: "",
      }}
    >
      Log out
    </button>
  );
}

export default LogoutBTN;
