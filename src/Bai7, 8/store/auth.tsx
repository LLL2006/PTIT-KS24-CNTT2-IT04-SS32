import { useState } from "react";
import Register from "../components/Register";
import Login from "../components/Login";

export default function Auth() {
  const [isLogin, setIsLogin] = useState(false);

  return (
    <div className="d-flex justify-content-center align-items-center vh-100">
      {isLogin ? (
        <Login />
      ) : (
        <Register onSwitch={() => setIsLogin(true)} />
      )}
    </div>
  );
}
