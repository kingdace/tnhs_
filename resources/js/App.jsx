import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Faculty from "./pages/Faculty";
import Events from "./pages/Events";
import Media from "./pages/Media";
import Enrollment from "./pages/Enrollment";
import Contact from "./pages/Contact";
import NewsDetail from "./pages/NewsDetail";
import EventDetail from "./pages/EventDetail";
import FacultyDetail from "./pages/FacultyDetail";
import AdminPanel from "./pages/AdminPanel";
import AdminLogin from "./pages/AdminLogin";

function App() {
    return (
        <div className="min-h-screen flex flex-col">
            <Routes>
                {/* Public Routes */}
                <Route
                    path="/"
                    element={
                        <>
                            <Navbar />
                            <main className="flex-grow">
                                <Home />
                            </main>
                            <Footer />
                        </>
                    }
                />

                <Route
                    path="/about"
                    element={
                        <>
                            <Navbar />
                            <main className="flex-grow">
                                <About />
                            </main>
                            <Footer />
                        </>
                    }
                />

                <Route
                    path="/faculty"
                    element={
                        <>
                            <Navbar />
                            <main className="flex-grow">
                                <Faculty />
                            </main>
                            <Footer />
                        </>
                    }
                />

                <Route
                    path="/faculty/:id"
                    element={
                        <>
                            <Navbar />
                            <main className="flex-grow">
                                <FacultyDetail />
                            </main>
                            <Footer />
                        </>
                    }
                />

                <Route
                    path="/events"
                    element={
                        <>
                            <Navbar />
                            <main className="flex-grow">
                                <Events />
                            </main>
                            <Footer />
                        </>
                    }
                />

                <Route
                    path="/media"
                    element={
                        <>
                            <Navbar />
                            <main className="flex-grow">
                                <Media />
                            </main>
                            <Footer />
                        </>
                    }
                />

                <Route
                    path="/enrollment"
                    element={
                        <>
                            <Navbar />
                            <main className="flex-grow">
                                <Enrollment />
                            </main>
                            <Footer />
                        </>
                    }
                />

                <Route
                    path="/contact"
                    element={
                        <>
                            <Navbar />
                            <main className="flex-grow">
                                <Contact />
                            </main>
                            <Footer />
                        </>
                    }
                />

                {/* Detail Pages */}
                <Route
                    path="/news/:id"
                    element={
                        <>
                            <Navbar />
                            <main className="flex-grow">
                                <NewsDetail />
                            </main>
                            <Footer />
                        </>
                    }
                />
                <Route
                    path="/event/:id"
                    element={
                        <>
                            <Navbar />
                            <main className="flex-grow">
                                <EventDetail />
                            </main>
                            <Footer />
                        </>
                    }
                />

                {/* Admin Routes */}
                <Route path="/admin/login" element={<AdminLogin />} />
                <Route path="/admin/*" element={<AdminPanel />} />
            </Routes>
        </div>
    );
}

export default App;
