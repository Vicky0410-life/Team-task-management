import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Dashboard() {
    const [tasks, setTasks] = useState([]);
    const [title, setTitle] = useState('');

    // FIX: This check prevents the white screen if you aren't logged in properly
    const savedUser = localStorage.getItem('user');
    const user = savedUser ? JSON.parse(savedUser) : { name: "Guest", role: "Member" };

    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/tasks');
            setTasks(res.data);
        } catch (err) {
            console.log("No tasks found or server is down");
        }
    };

    const createTask = async (e) => {
        e.preventDefault();
        if (!title) return;
        try {
            await axios.post('http://localhost:5000/api/tasks/create', { title });
            setTitle('');
            fetchTasks();
        } catch (err) {
            alert("Error adding task. Is backend running?");
        }
    };

    return (
        <div style={{ padding: '20px', fontFamily: 'Arial' }}>
            <h1>Team Dashboard</h1>
            <p>Logged in as: <b>{user.name}</b> ({user.role})</p>

            {user.role === 'Admin' && (
                <div style={{ marginBottom: '20px', padding: '15px', background: '#f4f4f4' }}>
                    <input
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Enter task name..."
                    />
                    <button onClick={createTask}>Add Task</button>
                </div>
            )}

            <h3>Active Tasks</h3>
            <ul>
                {tasks.map(task => (
                    <li key={task._id}>{task.title} - <b>{task.status}</b></li>
                ))}
            </ul>
            <button onClick={() => { localStorage.clear(); window.location.reload(); }}>Logout</button>
        </div>
    );
}

export default Dashboard;