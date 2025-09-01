import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import React from 'react'
import Cookies from 'js-cookie'
import Home from './pages/Home'
import Register from './pages/Register'
import Login from './pages/Login'


// ProtectedRoute component
const ProtectedRoute = ({ children }) => {
    const token = Cookies.get('token');
    if (!token) {
        return <Navigate to="/login" replace />;
    }
    return children;
};

const AppRoutes = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path='/' element={
                    <ProtectedRoute>
                        <Home />
                    </ProtectedRoute>
                } />
                <Route path='/register' element={<Register />} />
                <Route path='/login' element={<Login />} />
            </Routes>
        </BrowserRouter>
    )
}

export default AppRoutes