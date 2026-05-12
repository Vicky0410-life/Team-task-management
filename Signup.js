import React, { useState } from 'react';
import axios from 'axios';

function Signup() {
    const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'Member' });

    const handleSignup = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/auth/signup', formData);
            alert("Registration Successful! Now you can Login.");
        } catch (err) {
            alert("Error: " + err.response.data.error);
        }
    };

    return (
        <div style={{ padding: '50px', textAlign: 'center' }}>
            <h2>Team Task Manager - Register</h2>
            <form onSubmit={handleSignup}>
                <input type="text" placeholder="Full Name" onChange={(e) => setFormData({ ...formData, name: e.target.value })} required /><br /><br />
                <input type="email" placeholder="Email" onChange={(e) => setFormData({ ...formData, email: e.target.value })} required /><br /><br />
                <input type="password" placeholder="Password" onChange={(e) => setFormData({ ...formData, password: e.target.value })} required /><br /><br />
                <select onChange={(e) => setFormData({ ...formData, role: e.target.value })}>
                    <option value="Member">Member</option>
                    <option value="Admin">Admin</option>
                </select><br /><br />
                <button type="submit">Sign Up</button>
            </form>
        </div>
    );
}

export default Signup;