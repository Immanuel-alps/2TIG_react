import "./assets/tailwind.css";
import React, { Suspense } from "react";
import { Route, Routes, Navigate } from "react-router-dom";

// Layouts
import MainLayout from "./layouts/MainLayout";
import AuthLayout from "./layouts/AuthLayout";
import GuestLayout from "./layouts/GuestLayout"; // Import layout baru

// Pages
const GuestHome = React.lazy(() => import("./pages/Guest")); // Halaman Landing
const Dashboard = React.lazy(() => import("./pages/Dashboard"));
const Orders = React.lazy(() => import("./pages/Orders"));
const Customers = React.lazy(() => import("./pages/Customers"));
const Login = React.lazy(() => import("./pages/auth/Login"));
const Register = React.lazy(() => import("./pages/auth/Registrasi"));
const Forgot = React.lazy(() => import("./pages/auth/Forgot"));
const NotFound = React.lazy(() => import("./pages/NotFound"));

function App() {
  return (
    <Suspense fallback={<div className="p-10 text-center">Loading...</div>}>
      <Routes>
        {/* Redirect dari root (/) ke /guest agar sesuai instruksi landing page */}
        <Route path="/" element={<Navigate to="/guest" replace />} />

        {/* 1. GUEST LAYOUT - Path: /guest */}
        <Route path="/guest" element={<GuestLayout />}>
          <Route index element={<GuestHome />} />
          {/* Kamu bisa tambah route guest lain di sini, misal: /guest/menu */}
        </Route>

        {/* 2. ADMIN LAYOUT - Path: /admin */}
        <Route path="/admin" element={<MainLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="orders" element={<Orders />} />
          <Route path="customers" element={<Customers />} />
        </Route>

        {/* 3. AUTH LAYOUT - Path: /login, /register */}
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot" element={<Forgot />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
}

export default App;