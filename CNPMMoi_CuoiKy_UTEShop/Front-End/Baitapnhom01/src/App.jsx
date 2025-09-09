import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import Profile from "./pages/Profile";
import VerifyOTP from "./pages/VerifyOTP";
import ResetPassword from "./pages/ResetPassword";
import VerifyOTPQMK from "./pages/VerifyOTPQMK";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register></Register>}></Route>
        <Route path="/login" element={<Login />} />
        <Route path="/verify-otp" element={<VerifyOTP></VerifyOTP>}></Route>
        <Route path="/profile" element={<Profile />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword></ResetPassword>}></Route>
        <Route path="/verify-otp-qmk" element={<VerifyOTPQMK></VerifyOTPQMK>}></Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
