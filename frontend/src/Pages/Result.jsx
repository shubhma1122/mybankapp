import React, { useEffect, useState } from "react";
import Skeleton from "@mui/material/Skeleton";
import Box from "@mui/material/Box";

export default function Result() {
  const [loading, setLoading] = useState(false);
  const [validemail, setValidEmail] = useState(true);
  const [validphone, setValidPhone] = useState(true);
  const [imgstyle, setImgStyle] = useState(0);
  const [img, setImg] = useState("");
  // const [data, setData] = useState(null);

  const data = JSON.parse(localStorage.getItem("response")) || [];
  console.log("data-------->", data);

  // useEffect(() => {
  //   const fetchData = async () => {
  //     const uniqueId = JSON.parse(localStorage.getItem('uniqueId'));
  //     console.log(uniqueId);

  //     try {
  //       let response = await fetch(`${process.env.REACT_APP_BASE_URL}/execute_rules`, {
  //         method: 'POST',
  //         headers: {
  //           'Content-Type': 'application/json',
  //         },
  //         body: JSON.stringify({ uniqueId }),
  //       });

  //       const result = await response.json();
  //       setData(result.data); // Adjust if response structure differs
  //     } catch (error) {
  //       console.error('Error fetching data:', error);
  //     } finally {
  //       setLoading(false);
  //     }
  //   };

  //   fetchData();
  // }, []);

  useEffect(() => {
    if (data) {
      console.log("data", data);
      // Extract individual fields based on the response format
      const emailData = data.find((item) => item.email !== undefined);
      console.log("email===>", emailData);
      const phoneData = data.find((item) => item.mobile !== undefined);
      console.log("phoneData===>", phoneData);
      const ipData = data.find((item) => item.ip !== undefined);
      console.log("ipData===>", ipData);
      const darkWebData = data.find((item) => item.dark_web !== undefined);

      if (!phoneData) {
        setImg("https://thumbs.dreamstime.com/z/rejected-stamp-13940704.jpg");
        setValidPhone(false);
        setImgStyle(20);
      } else if (!emailData) {
        setImg("https://thumbs.dreamstime.com/z/rejected-stamp-13940704.jpg");
        setValidEmail(false);
        setImgStyle(20);
      } else if (
        phoneData.mobile > 75 ||
        emailData.email > 75 ||
        ipData.ip > 75 ||
        darkWebData.dark_web === true
      ) {
        setImg("https://thumbs.dreamstime.com/z/rejected-stamp-13940704.jpg");
        setImgStyle(20);
      } else {
        setImg(
          "https://freerangestock.com/sample/60312/approved-stamp-indicates-all-right-and-o.k..jpg",
        );
      }
    }
  }, [data]);

  const emailData = data?.find((item) => item.email !== undefined);
  const phoneData = data?.find((item) => item.mobile !== undefined);
  const ipData = data?.find((item) => item.ip !== undefined);
  const darkWebData = data?.find((item) => item.dark_web !== undefined);

  const tableData = [
    {
      label: "Mobile Rule",
      value: validphone ? phoneData?.mobile : "Invalid",
      isValid: validphone && phoneData?.mobile <= 75,
    },
    {
      label: "Email Rule",
      value: validemail ? emailData?.email : "Invalid",
      isValid: validemail && emailData?.email <= 75,
    },
    { label: "IP Rule", value: ipData?.ip, isValid: ipData?.ip <= 75 },
    {
      label: "Dark Web Rule",
      value: darkWebData?.dark_web ? "Exposed" : "Not Exposed",
      isValid: !darkWebData?.dark_web,
    },
  ];

  const getRowStyle = (isValid) => ({
    backgroundColor: isValid ? "white" : "red",
    color: isValid ? "black" : "white",
  });

  if (loading) {
    return (
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          height: "100vh",
        }}
      >
        <Skeleton variant="text" width={200} height={40} />
        <Skeleton variant="rectangular" width={300} height={100} />
        <Skeleton variant="text" width={200} height={40} />
      </Box>
    );
  }

  return (
    <div>
      {phoneData ? (
        <>
          <img
            src={img}
            alt="Fraud Status"
            style={{
              width: "200px",
              clipPath: `inset(0 0 ${imgstyle}px 0)`,
            }}
          />
          <div>
            <h2>Fraud Score</h2>
            <table
              border="1"
              style={{
                borderCollapse: "collapse",
                width: "40%",
                margin: "auto",
              }}
            >
              <thead>
                <tr>
                  <th style={{ padding: "8px" }}>Name</th>
                  <th style={{ padding: "8px" }}>Value</th>
                  <th style={{ padding: "8px" }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {tableData.map((row, index) => (
                  <tr key={index} style={getRowStyle(row.isValid)}>
                    <td style={{ padding: "8px" }}>{row.label}</td>
                    <td style={{ padding: "8px" }}>{row.value}</td>
                    <td style={{ padding: "8px" }}>
                      {row.isValid ? "success" : "reject"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      ) : (
        <>
          <p>
            Due to technical issues, we can't proceed further. It's not you;
            it's us...!!!
          </p>
          <img
            style={{
              clipPath: "inset(0 0 20px 0)",
            }}
            src="https://www.shutterstock.com/image-vector/apologize-say-sorry-regret-what-260nw-2192999307.jpg"
            alt="Apology Image"
          />
        </>
      )}
    </div>
  );
}
