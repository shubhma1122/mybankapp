import "./App.css";
import Navbar from "./Components/Navbar";
import Allroutes from "./Routes/Allroutes";
import { ToastContainer } from "react-toastify";


function App() {
  return (
    <div className="App" style={{ height: "100vh" }}>
      <Navbar />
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
    </div>
  );
}

export default App;
