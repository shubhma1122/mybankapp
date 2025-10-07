import { Navigate } from "react-router-dom";
import { useState, useEffect } from "react";

const RedirectingComp = () => {
  const [timer, setTimer] = useState(5);

  useEffect(() => {
    let timer = setInterval(() => {
      if (timer > 0) {
        setTimer((timer) => --timer);
      } else {
        clearInterval(timer);
      }
    }, 1000);

    return () => {
      clearInterval(timer);
    };
  }, []);

  if (timer === 0) {
    return <Navigate to="/" replace />;
  }

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          padding: "10px",
          height: "200px",
          width: "400px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "white",
          borderRadius: "10px",
        }}
      >
        <p style={{ margin: 0, marginBottom: "5px", color: "red" }}>
          Session Expired ! Please Login Again.{" "}
        </p>
        <p style={{ margin: 0 }}>
          Redirecting you to <span style={{ fontWeight: 800 }}>Login page</span>{" "}
          in{" "}
          <span style={{ color: "red", fontSize: "20px", fontWeight: "bold" }}>
            {timer}
          </span>{" "}
        </p>
      </div>
    </div>
  );
};

export default RedirectingComp;
