import { toast } from "react-toastify";
import systemError from "../../../Assests/systemError.svg"
const ErrorToasterComponent = ({ message }) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: "#F6D9D9",
      color: "#C60000",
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
      {" "}
      <p style={{ margin: "0px", textWeight: "bold", textAlign: "left" }}>
        {message}
      </p>{" "}
      <img src={systemError} />
    </div>
  </div>
);

const ErrorToaster=(message)=>(
    toast(<ErrorToasterComponent message={message}/>, {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: true,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light",
            closeButton: false,
            style: {
              background: "#F6D9D9",
              color: "#C60000",
              paddingBlock: "6px",
              paddingInline: "12px",
              fontWeight: "bold",
            },
          })
        )

export default ErrorToaster;