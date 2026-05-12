import React, { useState } from 'react';
import Login from './Login';
import Signup from './Signup';
import Dashboard from './Dashboard';

function App() {
    const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem('token'));
    const [showLogin, setShowLogin] = useState(true);

    if (isLoggedIn) {
        return <Dashboard />;
    }

    return (
        <div className="App">
            {showLogin ? (
                <Login onLogin={() => setIsLoggedIn(true)} />
            ) : (
                <Signup />
            )}
            <center>
                <button onClick={() => setShowLogin(!showLogin)}>
                    {showLogin ? "Need an account? Register" : "Have an account? Login"}
                </button>
            </center>
        </div>
    );
}

export default App;