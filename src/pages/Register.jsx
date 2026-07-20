import { useNavigate } from "react-router-dom"
function Register(){
    const navigate = useNavigate();
    function handleonclick(){
        navigate('/login')
    }
    return (
    <div className="container">
        <h1>Expense Tracker</h1>
        <br/>
        <h2>Create Account</h2>
        
        <p>Create your account to manage ypur expenses efficiently</p>

        <div className="form-group">
            <label htmlFor="name">Full name</label>
            <input type="text" name="" id="name"/>
            <br/>
        </div>

        <div className="form-group">
            <label htmlFor="email">Email: </label>
            <input type="text" name="" id="email"/>
            <br/>
        </div>
         
        <div className="form-group">
            <label htmlFor="userpassword">Password: </label>
            <input type="text" name="" id="userpassword"/>
            <br/>
        </div>
        
        <div className="form-group">
            <label htmlFor="confirmuserpassword">Confirm Password: </label>
            <input type="text" name="" id="confirmuserpassword"/>
            <br/>
        </div>

        <button className="btn">Create Account</button>
         
        <div className="login-link">
            <p>Already have an account? <button onClick={handleonclick}>Login</button> </p>
        </div>
        
    </div>
    )
}

export default Register