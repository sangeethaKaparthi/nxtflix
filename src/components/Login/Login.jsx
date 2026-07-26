import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import { signIn } from "../../api/auth";
import './Login.css'



const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const onSubmitForm = async event => {
  event.preventDefault();
  setIsLoading(true);

  setErrorMsg("");

  try {
    const response = await signIn(email, password);

    const token =
      response.jwt_token ||
      response.token ||
      response.jwtToken ||
      response.data?.token;

    Cookies.set("jwt_token", token, {
      expires: 7,
    });
    

    navigate("/");

  } catch (error) {
    setErrorMsg(error.message);
  } finally {
    setIsLoading(false);
  }
};
    return (
        <div className="login-page">
      <div className="left-section">
        <h1 className='left-section-heading'>NXTFLIX</h1>
        <p className='left-section-paragraph'>
          Unlimited movies, shows and more. Watch
          <br />
          anywhere. Cancel anytime.
        </p>
      </div>

      <div className="right-section">
        <form className="login-card" onSubmit={onSubmitForm}>
          <h2 className='login-card-heading'>Sign In</h2>
             {errorMsg && (
                <div className="error-message">
                  {errorMsg}
                </div>
              )}

          <label className='login-card-label'>Email</label>
          <input
            type="email"
            required
            placeholder="Enter your email"
            className='login-card-input'
            value={email}
            onChange={event => setEmail(event.target.value)}
          />

          <label className='login-card-label'>Password</label>
          <input
            type="password"
            required
            placeholder="Enter your password"
            className='login-card-input'
            value={password}
            onChange={event => setPassword(event.target.value)}

          />

          <button className='login-card-button' disabled={isLoading}>{isLoading ? "Signing In..." : "Sign In"}</button>
        </form>
      </div>
    </div>
    )
}

export default Login