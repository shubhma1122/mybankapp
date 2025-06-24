import { toast } from "react-toastify";
import greenTick from "../../../Assests/greenTick.svg";
const SuccessToasterComponent = ({ message }) => (
   <div
    style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: "transparent",
      color: "#000000",
      padding: "10px",
      borderRadius: "4px",
      height: "100%",
      width: "100%",
      fontSize: "16px",
    }}
  >
    <div
      style={{
        display: "flex",
        margin: "0px",
        justifyContent: "center",
        alignItems: "center",
        gap: "10px",
      }}
    >
      <p style={{ margin: "0px", textAlign: "left", fontWeight: "normal" }}>
        {/* Case has been{" "}
        <span style={{ fontWeight: "800" }}>
          {" "}
          <em>put on hold</em>
        </span>{" "}
        successfully */}
        {message}
      </p>
      <img style={{ margin: "0px" }} src={greenTick} />{" "}
    </div>
  </div>
);

const SuccessToaster=(message)=>(
          toast(<SuccessToasterComponent message={message}/>, {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: true,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        closeButton: false,
        theme: "light",
        style: {
          background: "#CFEFD3",
          color: "#C60000",
          paddingBlock: "6px",
          paddingInline: "12px",
        },
      }));

export default SuccessToaster; 
 
 