import { Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/MainLayout.jsx";

import Home from "../pages/Home.jsx";
import About from "../pages/About.jsx";
import Campaigns from "../pages/Campaigns.jsx";
import Donate from "../pages/Donate.jsx";
import Volunteer from "../pages/Volunteer.jsx";
import Contact from "../pages/Contact.jsx";
import Login from "../pages/Login.jsx";
import Register from "../pages/Register.jsx";
import UserDashboard from "../pages/UserDashboard.jsx";

import AdminDashboard from "../pages/AdminDashboard.jsx";
import AdminLogin from "../pages/AdminLogin.jsx";

import ManageUsers from "../pages/ManageUsers.jsx";
import ManageCampaigns from "../pages/ManageCampaigns.jsx";
import ManageDonations from "../pages/ManageDonations.jsx";

import ProtectedAdminRoute from "../components/ProtectedAdminRoute.jsx";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>

        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="campaigns" element={<Campaigns />} />
        <Route path="donate" element={<Donate />} />
        <Route path="volunteer" element={<Volunteer />} />
        <Route path="contact" element={<Contact />} />

        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route path="dashboard" element={<UserDashboard />} />

        <Route path="admin/login" element={<AdminLogin />} />

        <Route
          path="admin"
          element={
            <ProtectedAdminRoute>
              <AdminDashboard />
            </ProtectedAdminRoute>
          }
        />

        <Route
          path="admin/dashboard"
          element={
            <ProtectedAdminRoute>
              <AdminDashboard />
            </ProtectedAdminRoute>
          }
        />

        <Route
          path="admin/users"
          element={
            <ProtectedAdminRoute>
              <ManageUsers />
            </ProtectedAdminRoute>
          }
        />

        <Route
          path="admin/campaigns"
          element={
            <ProtectedAdminRoute>
              <ManageCampaigns />
            </ProtectedAdminRoute>
          }
        />

        <Route
          path="admin/donations"
          element={
            <ProtectedAdminRoute>
              <ManageDonations />
            </ProtectedAdminRoute>
          }
        />

      </Route>
    </Routes>
  );
};

export default AppRoutes;