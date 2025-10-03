import { useState } from "react";
import MyNavbar from "../../components/navbar/Navbar";
import "./Login.css";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPasword] = useState("");

  const navigate = useNavigate();

  const submitHandler = () => {
    if (username == "admin" && password == "12345") {
      document.cookie = "username=admin; expires=Thu, 18 Dec 2026 12:00:00 UTC; path=/";
      navigate('/Panel')
    } else {
      Swal.fire({
        title: "Error!",
        text: "یوزرنیم یا پسوورد اشتباه است!",
        icon: "error",
        button: "بستن!",
      });
    }
  };

  return (
    <>
      <MyNavbar />
      <div className="login-box">
        <h2>Login</h2>
        <form>
          <div className="user-box">
            <input
              onChange={(e) => setUsername(e.target.value)}
              type="text"
              name=""
              required
            />
            <label>Username</label>
          </div>
          <div className="user-box">
            <input
              onChange={(e) => setPasword(e.target.value)}
              type="password"
              name=""
              required
            />
            <label>Password</label>
            <button type="button" className="button" onClick={submitHandler}>
              login
            </button>
          </div>
        </form>
      </div>
    </>
  );
}
export default Login;
