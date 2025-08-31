import React from 'react'
import './App.css'
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';  
import Dashboard from './components/Dashboard.jsx';
import Users from './components/Users.jsx';




function App() {

  return (
    <>
    <Router>
      <div className="font-sans text-white text-center p-1 m-2">
           <div>
        <h1 className='font-bold text-7xl'>ZYMR Dashboard</h1>
      </div>

      <nav className="m-4 text-2xl font-semibold p-2 flex justify-center gap-6">
  <NavLink
    to="/"
    className={({ isActive }) =>
      isActive
        ? "text-white font-bold underline"
        : "text-gray-400"
    }
  >
    Dashboard
  </NavLink>

  <NavLink
    to="/users"
    className={({ isActive }) =>
      isActive
        ? "text-white underline"
        : "text-gray-400"
    }
  >
    Users
  </NavLink>
</nav>

      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/users" element={<Users />} />
      </Routes>

      </div>
      
    </Router>
    </>
  )
}

export default App
