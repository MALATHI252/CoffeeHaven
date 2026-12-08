
import { useState } from 'react';
import { Link,useNavigate } from 'react-router-dom';
import api from '../service/api';
import './Login.css';

function Login() {
    const[username,setUsername]=useState("");
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const navigate=useNavigate();
    async function handleLogin(event) {
        event.preventDefault();
        try{
            const response=await api.post('login/',{
                username:username,
                password:password
            });
            localStorage.setItem('access', response.data.access);
            localStorage.setItem('refresh', response.data.refresh);
            alert('Login successful!');
            navigate('/');
        }catch(error){
            console.log(error.response?.data);
             alert('Invalid username or password.please try again');
        }

    }

    return (
        <div className="login-container">

            {/* Left side - Coffee image */}
            <div className="login-image">
                <div className="coffee-overlay">
                    <h1>Coffee Haven</h1>
                    <p>Every cup tells a story.</p>
                </div>
            </div>

            {/* Right side - Login form */}
            <div className="login-form-section">
                <div className="login-card">

                    <h2>Welcome Back!</h2>

                    <p className="login-subtitle">
                        Login to enjoy your favourite coffee.
                    </p>

                    <form onSubmit={handleLogin}>

                        <div className="mb-3">
                            <label>Username</label>
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Enter your username"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label>Password</label>
                            <input
                                type={showPassword ? 'text' : 'password'}
                                className="form-control"
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />

                            <button
                                type="button"
                                className="password-toggle"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? 'Hide' : 'Show'} Password
                            </button>
                        </div>

                        <div className="login-options">
                            <label>
                                <input type="checkbox" />
                                Remember me
                            </label>

                            <Link to="/forgot-password">
                                Forgot Password?
                            </Link>
                        </div>

                        <button type="submit" className="login-btn">
                            Login
                        </button>

                    </form>

                    <p className="register-text">
                        Don't have an account?{' '}
                        <Link to="/register">
                            Register here
                        </Link>
                    </p>

                </div>
            </div>

        </div>
    );
}

export default Login;
