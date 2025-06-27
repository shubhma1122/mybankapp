import { useState} from "react";
import "./App.css";
import Navbar from "./Components/Navbar";
import Form from "./Pages/Form";
import Allroutes from "./Routes/Allroutes";
// import { Bargad } from "./Custom-Build/dist2024-02-28/bargad-bundle";
import { ToastContainer } from "react-toastify";
import ChangePasswordDialog from "./Components/SharedComponents/ChangePasswordDialogBox";


function App() {

  const [changePasswordDialogBox,setChangePasswordDailogBox]=useState(false);

  const handleOpenChangePasswordDailog=()=>setChangePasswordDailogBox(true);
  const handleCloseChangePasswordDailog=()=>setChangePasswordDailogBox(false);

  // useEffect(() => {
  // const apiKey = process.env.REACT_APP_API_KEY;

  // const uniqueId = process.env.REACT_APP_UNIQUE_ID;

  // const bargadInstance = new Bargad(apiKey, uniqueId);

  // bargadInstance.customClipboardEvents = false;
  // console.log("HII");

  // bargadInstance.trackOTPAttempts = {
  //   enabled: true,
  //   args: [["buttonId1", "buttonId2", ..."buttonIdN"]],
  // };

  // bargadInstance.trackFormTime = {
  //   enabled: true,
  //   args: [
  //     ["formId1", "formId2", ..."formIdN"],
  //     ["submitId1", "submitId2", ..."submitIdN"],
  //   ],
  // };

  // bargadInstance.trackBotRiskAnalysis = {
  //   enabled: false,
  //   args: ["buttonId"],
  // };

  // bargadInstance.initialize();
  // }, []);

  return (
    <div className="App" style={{ height: "100vh" }}>
      <Navbar handleOpenChangePasswordDailog={handleOpenChangePasswordDailog} />
      <Allroutes />
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
      <ChangePasswordDialog
        open={changePasswordDialogBox}
        onClose={handleCloseChangePasswordDailog}
      />

    </div>
  );
}

export default App;
