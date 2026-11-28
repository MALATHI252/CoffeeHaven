
import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Login.css';

function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    function handleLogin(event) {
        event.preventDefault();

        if (email === '' || password === '') {
            alert('Please fill all the fields');
            return;
        }

        alert('Login form submitted successfully!');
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
                            <label>Email Address</label>
                            <input
                                type="email"
                                className="form-control"
                                placeholder="Enter your email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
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
