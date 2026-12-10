import { useContext, useState } from "react";
import "./Signin.css";
import { myContext } from "../../Store/Store";
import { useNavigate } from "react-router-dom";

function Sign() {
  const { setAdmin, setLogin } = useContext(myContext);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  
  function login(e) {
    e.preventDefault();

    if (
      email === import.meta.env.VITE_AdminEmail &&
      password === import.meta.env.VITE_AdminPass
    ) {
      console.log("This is Admin");
    } else {
      console.log("This is Customer");
    }

    setAdmin({email,password})
    setLogin(true)
    navigate('/home')
  }
  return (
    <>
      <div className="login-page">
        <section className="login-form">
          <h2>Sign In</h2>

          <form onSubmit={login}>
            <h3>Email</h3>
            <input
              type="email"
              value={email}
              placeholder="email..."
              onChange={(e) => setEmail(e.target.value)}
            />

            <h3>Password</h3>
            <input
              type="text"
              value={password}
              placeholder="password..."
              onChange={(e) => setPassword(e.target.value)}
            />

            <button type="submit">Sign in</button>

            <p>
              Forgot your password ? <span>Reset password</span>
            </p>
          </form>
        </section>
      </div>
    </>
  );
}
export default Sign;
