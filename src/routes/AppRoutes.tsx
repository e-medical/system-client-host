import { Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from '../layout/MainLayout';
import DashboardPage from '../features/Dashboard/DashboardPage';
import ClientManagement from '../features/Clients/ClientManagement.tsx';
import AdminPage from '../features/Admin/AdminPage';
import SettingsPage from '../features/Settings/SettingsPage';
import PlanAndPricingPage from '../features/PlanAndPricing/PlanAndPricingPage';
import FaqPage from '../features/Faq/FaqPage';
import VerificationPage from "../utils/VerificationPage.tsx";
import PrivateRoute from '../routes/PrivateRoute.tsx';
import { Toaster } from "react-hot-toast";
import Notfound from "../features/404/Notfound.tsx";

export default function AppRoutes() {
    return (
        <>
            <Toaster position="bottom-right" />
            <Routes>
                {/* Public Route */}
                <Route path="/verify" element={<VerificationPage />} />

                {/* Protected Routes */}
                <Route path="/" element={<MainLayout />}>
                    <Route index element={<Navigate to="/dashboard" replace />} />

                    <Route path="dashboard" element={<PrivateRoute><DashboardPage /></PrivateRoute>} />
                    <Route path="clients" element={<PrivateRoute><ClientManagement /></PrivateRoute>} />
                    <Route path="admin" element={<PrivateRoute><AdminPage /></PrivateRoute>} />
                    <Route path="settings" element={<PrivateRoute><SettingsPage /></PrivateRoute>} />
                    <Route path="plan-pricing" element={<PrivateRoute><PlanAndPricingPage /></PrivateRoute>} />
                    <Route path="faq" element={<PrivateRoute><FaqPage /></PrivateRoute>} />

                </Route>

                {/* Catch-all route: show NotFound */}
                <Route path="*" element={<Notfound />} />
            </Routes>
        </>
    );
}
