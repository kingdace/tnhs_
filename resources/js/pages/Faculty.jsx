import React, { useState, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";

const Faculty = () => {
    const [loading, setLoading] = useState(true);
    const [faculty, setFaculty] = useState([]);
    const [searchParams, setSearchParams] = useSearchParams();
    const [selectedPosition, setSelectedPosition] = useState("");
    const [selectedMember, setSelectedMember] = useState("");

    // Get URL parameters
    const position = searchParams.get("position");
    const member = searchParams.get("member");
    const grade = searchParams.get("grade");
    const type = searchParams.get("type");

    useEffect(() => {
        const fetchFaculty = async () => {
            try {
                setLoading(true);
                const response = await fetch("/api/faculty", {
                    headers: {
                        "Content-Type": "application/json",
                    },
                });

                if (response.ok) {
                    const data = await response.json();
                    setFaculty(data);
                } else {
                    console.error("Failed to fetch faculty");
                }
            } catch (error) {
                console.error("Failed to fetch faculty:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchFaculty();
    }, []);

    // Filter faculty based on URL parameters
    const filteredFaculty = faculty.filter((member) => {
        let matchesPosition = true;

        // Filter by position
        if (position) {
            if (position === "principal") {
                matchesPosition = member.position === "Principal";
            } else if (position === "assistant_principal") {
                matchesPosition = member.position === "Assistant Principal";
            } else if (position === "grade_level_teacher") {
                matchesPosition = member.position.includes("Teacher");
                if (grade) {
                    matchesPosition = member.position.includes(
                        `Grade ${grade}`
                    );
                }
            } else if (position === "staff") {
                matchesPosition = member.position.includes("Staff");
                if (type) {
                    matchesPosition = member.position
                        .toLowerCase()
                        .includes(type);
                }
            }
        }

        return matchesPosition;
    });

    // Get page title based on filters
    const getPageTitle = () => {
        if (position === "principal") return "Principal";
        if (position === "assistant_principal") return "Assistant Principal";
        if (position === "grade_level_teacher") {
            if (grade) return `Grade ${grade} Teachers`;
            return "Grade Level Teachers";
        }
        if (position === "staff") {
            if (type === "administrative") return "Administrative Staff";
            if (type === "support") return "Support Staff";
            return "Staff";
        }
        return "Faculty & Staff Directory";
    };

    // Get page description based on filters
    const getPageDescription = () => {
        if (position === "principal")
            return "Meet our school principal and leadership team.";
        if (position === "assistant_principal")
            return "Our assistant principals who support school leadership.";
        if (position === "grade_level_teacher") {
            if (grade)
                return `Meet our dedicated Grade ${grade} teaching team.`;
            return "Our experienced grade level teachers across all levels.";
        }
        if (position === "staff") {
            if (type === "administrative")
                return "Our administrative staff who keep the school running smoothly.";
            if (type === "support")
                return "Our support staff who provide essential services.";
            return "Our dedicated staff members who support our school community.";
        }
        return "Meet our dedicated team of educators and staff at Taft National High School.";
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-600 mx-auto mb-4"></div>
                    <p className="text-gray-600">
                        Loading faculty information...
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-white">
            {/* Unique Principal Design */}
            {position === "principal" && (
                <>
                    {/* Hero Section with Unique Layout */}
                    <section className="relative py-20 overflow-hidden bg-white">
                        {/* Animated Background Elements */}
                        <div className="absolute inset-0">
                            <div className="absolute top-20 left-10 w-72 h-72 bg-yellow-200/30 rounded-full blur-3xl animate-pulse"></div>
                            <div className="absolute bottom-20 right-10 w-96 h-96 bg-amber-200/30 rounded-full blur-3xl animate-pulse delay-1000"></div>
                            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-orange-200/20 rounded-full blur-3xl animate-pulse delay-500"></div>
                        </div>

                        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                            <div className="text-center">
                                {/* Principal Profile in Small Bordered Box */}
                                <div className="bg-white rounded-xl shadow-lg border border-yellow-200 max-w-md mx-auto p-6">
                                    <div className="relative inline-block mb-4">
                                        <div className="w-32 h-32 bg-gradient-to-br from-yellow-400 via-amber-500 to-orange-500 rounded-full p-1 shadow-lg">
                                            <div className="w-full h-full bg-gradient-to-br from-gray-100 to-white rounded-full flex items-center justify-center overflow-hidden">
                                                <img
                                                    src="/images/Principal.jpg"
                                                    alt="Dr. Manuel B. Dayondon"
                                                    className="w-full h-full object-cover rounded-full"
                                                    onError={(e) => {
                                                        e.target.style.display =
                                                            "none";
                                                        e.target.nextSibling.style.display =
                                                            "flex";
                                                    }}
                                                />
                                                <span
                                                    className="text-4xl font-bold text-gray-800"
                                                    style={{ display: "none" }}
                                                >
                                                    M
                                                </span>
                                            </div>
                                        </div>
                                        <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center shadow-md">
                                            <svg
                                                className="w-5 h-5 text-white"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
                                                />
                                            </svg>
                                        </div>
                                    </div>

                                    <h1 className="text-2xl font-bold text-gray-900 mb-2 leading-tight">
                                        Dr. Manuel B.
                                        <span className="block bg-gradient-to-r from-yellow-500 via-amber-500 to-orange-500 bg-clip-text text-transparent">
                                            Dayondon
                                        </span>
                                    </h1>
                                    <p className="text-base text-gray-700 mb-1 font-semibold">
                                        School Principal IV
                                    </p>
                                    <p className="text-sm text-gray-600">
                                        Taft National High School
                                    </p>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Achievements Section with Unique Cards */}
                    <section className="py-20 bg-gradient-to-br from-gray-50 via-white to-gray-50">
                        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                            <div className="text-center mb-16">
                                <h2 className="text-4xl font-bold text-gray-900 mb-4">
                                    <span className="bg-gradient-to-r from-yellow-500 to-orange-500 bg-clip-text text-transparent">
                                        Distinguished Achievements
                                    </span>
                                </h2>
                                <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                                    A lifetime of excellence in educational
                                    leadership and innovation
                                </p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                {/* Achievement Cards with Unique Design */}
                                <div className="group relative">
                                    <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-amber-500 rounded-3xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                    <div className="relative bg-white rounded-3xl p-8 border border-yellow-200 shadow-lg hover:border-yellow-400 transition-all duration-500 transform group-hover:scale-105">
                                        <div className="flex items-center mb-6">
                                            <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-amber-500 rounded-2xl flex items-center justify-center mr-4 shadow-lg">
                                                <svg
                                                    className="w-8 h-8 text-white"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth={2}
                                                        d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
                                                    />
                                                </svg>
                                            </div>
                                            <div>
                                                <h3 className="text-xl font-bold text-gray-900 mb-1">
                                                    Outstanding Principal
                                                </h3>
                                                <p className="text-yellow-600 font-medium">
                                                    Department of Education
                                                </p>
                                                <p className="text-gray-500 text-sm">
                                                    2023
                                                </p>
                                            </div>
                                        </div>
                                        <p className="text-gray-700 leading-relaxed">
                                            Recognized for exceptional
                                            leadership and transformative school
                                            improvement initiatives.
                                        </p>
                                    </div>
                                </div>

                                <div className="group relative">
                                    <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-orange-500 rounded-3xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                    <div className="relative bg-white rounded-3xl p-8 border border-amber-200 shadow-lg hover:border-amber-400 transition-all duration-500 transform group-hover:scale-105">
                                        <div className="flex items-center mb-6">
                                            <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-orange-500 rounded-2xl flex items-center justify-center mr-4 shadow-lg">
                                                <svg
                                                    className="w-8 h-8 text-white"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth={2}
                                                        d="M13 10V3L4 14h7v7l9-11h-7z"
                                                    />
                                                </svg>
                                            </div>
                                            <div>
                                                <h3 className="text-xl font-bold text-gray-900 mb-1">
                                                    Leadership Excellence
                                                </h3>
                                                <p className="text-amber-600 font-medium">
                                                    PASA
                                                </p>
                                                <p className="text-gray-500 text-sm">
                                                    2021
                                                </p>
                                            </div>
                                        </div>
                                        <p className="text-gray-700 leading-relaxed">
                                            Awarded for innovative approaches to
                                            school management and student
                                            development.
                                        </p>
                                    </div>
                                </div>

                                <div className="group relative">
                                    <div className="absolute inset-0 bg-gradient-to-r from-orange-400 to-yellow-500 rounded-3xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                    <div className="relative bg-white rounded-3xl p-8 border border-orange-200 shadow-lg hover:border-orange-400 transition-all duration-500 transform group-hover:scale-105">
                                        <div className="flex items-center mb-6">
                                            <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-yellow-500 rounded-2xl flex items-center justify-center mr-4 shadow-lg">
                                                <svg
                                                    className="w-8 h-8 text-white"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth={2}
                                                        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                                                    />
                                                </svg>
                                            </div>
                                            <div>
                                                <h3 className="text-xl font-bold text-gray-900 mb-1">
                                                    25 Years Service
                                                </h3>
                                                <p className="text-orange-600 font-medium">
                                                    Department of Education
                                                </p>
                                                <p className="text-gray-500 text-sm">
                                                    2024
                                                </p>
                                            </div>
                                        </div>
                                        <p className="text-gray-700 leading-relaxed">
                                            Celebrating a quarter-century of
                                            unwavering commitment to educational
                                            excellence.
                                        </p>
                                    </div>
                                </div>

                                <div className="group relative">
                                    <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-amber-500 rounded-3xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                    <div className="relative bg-white rounded-3xl p-8 border border-yellow-200 shadow-lg hover:border-yellow-400 transition-all duration-500 transform group-hover:scale-105">
                                        <div className="flex items-center mb-6">
                                            <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-amber-500 rounded-2xl flex items-center justify-center mr-4 shadow-lg">
                                                <svg
                                                    className="w-8 h-8 text-white"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth={2}
                                                        d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                                                    />
                                                </svg>
                                            </div>
                                            <div>
                                                <h3 className="text-xl font-bold text-gray-900 mb-1">
                                                    Academic Excellence
                                                </h3>
                                                <p className="text-yellow-600 font-medium">
                                                    SPUS
                                                </p>
                                                <p className="text-gray-500 text-sm">
                                                    2010
                                                </p>
                                            </div>
                                        </div>
                                        <p className="text-gray-700 leading-relaxed">
                                            Outstanding academic performance and
                                            research contributions in
                                            educational leadership.
                                        </p>
                                    </div>
                                </div>

                                <div className="group relative">
                                    <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-orange-500 rounded-3xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                    <div className="relative bg-white rounded-3xl p-8 border border-amber-200 shadow-lg hover:border-amber-400 transition-all duration-500 transform group-hover:scale-105">
                                        <div className="flex items-center mb-6">
                                            <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-orange-500 rounded-2xl flex items-center justify-center mr-4 shadow-lg">
                                                <svg
                                                    className="w-8 h-8 text-white"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth={2}
                                                        d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                                                    />
                                                </svg>
                                            </div>
                                            <div>
                                                <h3 className="text-xl font-bold text-gray-900 mb-1">
                                                    Community Service
                                                </h3>
                                                <p className="text-amber-600 font-medium">
                                                    LGU
                                                </p>
                                                <p className="text-gray-500 text-sm">
                                                    2019
                                                </p>
                                            </div>
                                        </div>
                                        <p className="text-gray-700 leading-relaxed">
                                            Honored for exceptional
                                            contributions to community
                                            development and outreach.
                                        </p>
                                    </div>
                                </div>

                                <div className="group relative">
                                    <div className="absolute inset-0 bg-gradient-to-r from-orange-400 to-yellow-500 rounded-3xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                    <div className="relative bg-white rounded-3xl p-8 border border-orange-200 shadow-lg hover:border-orange-400 transition-all duration-500 transform group-hover:scale-105">
                                        <div className="flex items-center mb-6">
                                            <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-yellow-500 rounded-2xl flex items-center justify-center mr-4 shadow-lg">
                                                <svg
                                                    className="w-8 h-8 text-white"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth={2}
                                                        d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
                                                    />
                                                </svg>
                                            </div>
                                            <div>
                                                <h3 className="text-xl font-bold text-gray-900 mb-1">
                                                    Leadership Medal
                                                </h3>
                                                <p className="text-orange-600 font-medium">
                                                    PEA
                                                </p>
                                                <p className="text-gray-500 text-sm">
                                                    2018
                                                </p>
                                            </div>
                                        </div>
                                        <p className="text-gray-700 leading-relaxed">
                                            Recognized for outstanding
                                            leadership qualities and
                                            transformative impact.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                </>
            )}

            {/* Empty Faculty Page - Ready for your design */}
        </div>
    );
};

export default Faculty;
