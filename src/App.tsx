import { Routes, Route, Navigate } from 'react-router-dom'
import React, { useEffect, useState } from 'react';

import './App.css'
import SignIn from './sign/signIn'
import SignUp from './sign/signUp'
import Dashboard from './dashboard/Dashboard'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  useEffect(() => {
    const token = localStorage.getItem('authToken');
    if (token) {
      console.log("you")
      setIsAuthenticated(true);
    } else {
      console.log("meiyou")
      setIsAuthenticated(false);
    }
  }, []);

  return (
    <>
      <Routes>
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/dashboard" element={isAuthenticated ? <Dashboard /> : <Navigate to="/signin" />} />
      </Routes>
    </>
  )
}

export default App
