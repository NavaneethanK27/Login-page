import { useNavigate } from 'react-router-dom';
function Login() {
  const navigate = useNavigate();
  function handleonclick(){
      navigate('/Register');
  }
  return (
    <div className="login-container">
      <div className="login-card">
        <h1>Expense Tracker</h1>
        <br />
        <h2>Welcome Back!</h2>
        <p>Sign in to continue managing your expenses.</p>

        <form>
          <div className="input-group">
            <label htmlFor="useremail">Email</label>
            <input
              type="email"
              id="useremail"
              placeholder="Enter your email"
            />
          </div>

          <div className="input-group">
            <label htmlFor="userpassword">Password</label>
            <input
              type="password"
              id="userpassword"
              placeholder="Enter your password"
            />
          </div>

          <button type="submit" className="login-btn">
            Login
          </button>
        </form>

        <div className="signup-link">
          <span>Don't have an account? </span>
          <button className="signup-btn" onClick={handleonclick}>
            Create Account
          </button>
        </div>
      </div>
    </div>
  );
}

export default Login;