import React, { useState, useEffect } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import AdminNavbar from "../components/AdminNavbar";
import AdminDashboard from "./admin/AdminDashboard";
import NewsManagement from "./admin/NewsManagement";
import EventsManagement from "./admin/EventsManagement";
import FacultyManagement from "./admin/FacultyManagement";
import MediaManagement from "./admin/MediaManagement";
import SettingsManagement from "./admin/SettingsManagement";
import TrashManagement from "./admin/TrashManagement";

const AdminPanel = () => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [user, setUser] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        // Check if user is authenticated
        const checkAuth = async () => {
            try {
                const response = await fetch("/api/admin/user", {
                    headers: {
                        "Content-Type": "application/json",
                        "X-CSRF-TOKEN": document
                            .querySelector('meta[name="csrf-token"]')
                            .getAttribute("content"),
                    },
                });

                if (response.ok) {
                    const data = await response.json();
                    if (data.user && data.user.is_admin) {
                        setIsAuthenticated(true);
                        setUser(data.user);
                    } else {
                        navigate("/admin/login");
                    }
                } else {
                    navigate("/admin/login");
                }
            } catch (error) {
                console.error("Auth check failed:", error);
                navigate("/admin/login");
            }
        };

        checkAuth();
    }, [navigate]);

    if (!isAuthenticated) {
        return <div>Loading...</div>;
    }

    return (
        <div className="min-h-screen bg-gray-100">
            <AdminNavbar user={user} />
            <div className="container mx-auto px-4 py-8">
                <Routes>
                    <Route path="/" element={<AdminDashboard />} />
                    <Route path="/news" element={<NewsManagement />} />
                    <Route path="/events" element={<EventsManagement />} />
                    <Route path="/faculty" element={<FacultyManagement />} />
                    <Route path="/media" element={<MediaManagement />} />
                    <Route path="/trash" element={<TrashManagement />} />
                    <Route path="/settings" element={<SettingsManagement />} />
                </Routes>
            </div>
        </div>
    );
};

export default AdminPanel;
