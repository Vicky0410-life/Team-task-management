import React, { useState } from 'react';
import axios from 'axios';

function Login({ onLogin }) { // <--- Added onLogin here
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post('http://localhost:5000/api/auth/login', { email, password });

            // Save data so the Dashboard knows who is logged in
            localStorage.setItem('token', res.data.token);
            localStorage.setItem('user', JSON.stringify(res.data.user));

            alert(`Welcome back, ${res.data.user.name}!`);

            onLogin(); // <--- This tells App.js to switch to the Dashboard
        } catch (err) {
            alert("Login Failed: Check your email/password");
        }
    };

    return (
        <div style={{ padding: '50px', textAlign: 'center' }}>
            <h2>Team Task Manager - Login</h2>
            <form onSubmit={handleLogin}>
                <input type="email" placeholder="Email" onChange={(e) => setEmail(e.target.value)} required /><br /><br />
                <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} required /><br /><br />
                <button type="submit">Login</button>
            </form>
        </div>
    );
}

export default Login;