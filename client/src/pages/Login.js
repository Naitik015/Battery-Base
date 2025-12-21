import 'bootstrap/dist/css/bootstrap.min.css';
import '../styles/pages.css';
import { useState } from 'react';

const Login = () => {
    const [form, setForm] = useState({ username: '', password: '' });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const { username, password } = form;

        const passwordValid =
            password.length >= 8 &&
            /[A-Z]/.test(password) &&
            /[a-z]/.test(password) &&
            /\d/.test(password) &&
            /[!@#$%^&*(),.?":{}|<>]/.test(password);

        if (!username || !password) return alert('Please fill in all fields.');
        if (!passwordValid) return alert('Password must include upper, lower, number, special char and 8+ chars.');

        try {
            const response = await fetch('http://localhost:5000/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password }),
            });

            const data = await response.json();
            if (!response.ok) return alert(data.message || 'Login failed');

            localStorage.setItem('token', data.token);
            localStorage.setItem('username', data.username);
            alert('Login successful!');
            window.location.href = '/';
        } catch (err) {
            console.error(err);
            alert('An error occurred');
        }
    };

    return (
        <div style={{
            backgroundImage: "url('/image/track.png')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            minHeight: '100vh'
        }}>
            <div className="loginContainer">
                <div className="Login">
                    <h2>Sign In</h2>
                    <form onSubmit={handleSubmit}>
                        <div className="form-floating mb-3">
                            <input
                                type="text"
                                name="username"
                                className="form-control"
                                placeholder="User Name"
                                value={form.username}
                                onChange={handleChange}
                                required
                            />
                            <label>User Name</label>
                        </div>

                        <div className="form-floating mb-3">
                            <input
                                type="password"
                                name="password"
                                className="form-control"
                                placeholder="Password"
                                value={form.password}
                                onChange={handleChange}
                                required
                            />
                            <label>Password</label>
                        </div>

                        <button type="submit" className="btn btn-primary w-100">Login</button>
                        <br /><br />

                        <div className="links text-center">
                            <button type="button" className="btn btn-link p-0" style={{ textDecoration: 'underline' }} onClick={() => alert('Password recovery not implemented.')}>Forget Password</button> | <a href="/signup">Signup</a>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Login;
