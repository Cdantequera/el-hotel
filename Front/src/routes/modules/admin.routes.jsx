import React from 'react';
import { Navigate } from 'react-router-dom';
import AdminLayout from '../../layouts/AdminLayout';
import Dashboard from '../../pages/admin/Dashboard';
import ManageRooms from '../../pages/admin/ManageRooms';

export const adminRoutes = [
  {
    path: "/admin",
    element: <AdminLayout />, // Layout padre con Sidebar
    children: [
      { path: "", element: <Navigate to="dashboard" replace /> }, // Redirige /admin a /admin/dashboard
      { path: "dashboard", element: <Dashboard /> },
      { path: "rooms", element: <ManageRooms /> },
      // Aquí agregaremos "bookings", "users" en el futuro
    ]
  }
];