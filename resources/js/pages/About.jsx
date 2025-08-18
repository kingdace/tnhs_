import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";

const About = () => {
    const location = useLocation();
    const [activeTab, setActiveTab] = useState(null);

    // Update active tab based on URL parameter
    useEffect(() => {
        const urlParams = new URLSearchParams(location.search);
        const tab = urlParams.get("tab");
        if (
            tab &&
            ["history", "strategic", "hymn", "information"].includes(tab)
        ) {
            setActiveTab(tab);
        }
    }, [location.search]);

    const tabs = [
        {
            id: "strategic",
            name: "Mission & Vision",
            icon: "🎯",
            description: "Our goals, values, and strategic framework",
        },
        {
            id: "history",
            name: "School History",
            icon: "📚",
            description: "Learn about our school's journey since 1998",
        },
        {
            id: "information",
            name: "School Information",
            icon: "ℹ️",
            description: "Contact details and school facts",
        },
        {
            id: "hymn",
            name: "School Hymn",
            icon: "🎵",
            description: "Our school anthem and pride",
        },
    ];

    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({
                behavior: "smooth",
                block: "start",
            });
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
            {/* Overview Section - Shows when no specific tab is selected */}
            {!activeTab && (
                <section className="py-20">
                    <div className="max-w-5xl mx-auto px-6">
                        {/* Header Section */}
                        <div className="text-center mb-20">
                            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
                                About Taft National High School
                            </h1>
                            <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
                                Discover the rich history, mission, and values
                                that make TNHS a beacon of educational
                                excellence in Surigao City.
                            </p>
                            <div className="h-1 w-24 bg-blue-500 mx-auto rounded-full mt-8"></div>
                        </div>

                        {/* Navigation Cards */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
                            {tabs.map((tab) => (
                                <div
                                    key={tab.id}
                                    onClick={() => {
                                        setActiveTab(tab.id);
                                        scrollToSection(tab.id);
                                    }}
                                    className="group cursor-pointer bg-white p-8 rounded-lg shadow-sm border border-gray-200 hover:shadow-md hover:border-blue-300 transition-all duration-300"
                                >
                                    <div className="text-center">
                                        <div className="text-3xl mb-4 group-hover:scale-110 transition-transform duration-300">
                                            {tab.icon}
                                        </div>
                                        <h3 className="text-lg font-semibold text-gray-800 mb-3 group-hover:text-blue-600 transition-colors duration-300">
                                            {tab.name}
                                        </h3>
                                        <p className="text-gray-600 text-sm leading-relaxed mb-4">
                                            {tab.description}
                                        </p>
                                        <div className="inline-flex items-center text-blue-600 font-medium text-sm group-hover:text-blue-700 transition-colors duration-300">
                                            <span>Explore</span>
                                            <svg
                                                className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform duration-300"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M9 5l7 7-7 7"
                                                />
                                            </svg>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Statistics Section */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <div className="text-center bg-white p-8 rounded-lg shadow-sm border border-gray-200">
                                <div className="text-3xl font-bold text-blue-600 mb-2">
                                    26+
                                </div>
                                <div className="text-gray-700 font-medium">
                                    Years of Excellence
                                </div>
                            </div>
                            <div className="text-center bg-white p-8 rounded-lg shadow-sm border border-gray-200">
                                <div className="text-3xl font-bold text-blue-600 mb-2">
                                    800+
                                </div>
                                <div className="text-gray-700 font-medium">
                                    Students Enrolled
                                </div>
                            </div>
                            <div className="text-center bg-white p-8 rounded-lg shadow-sm border border-gray-200">
                                <div className="text-3xl font-bold text-blue-600 mb-2">
                                    35+
                                </div>
                                <div className="text-gray-700 font-medium">
                                    Dedicated Teachers
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            )}

            {/* Content */}
            <section className="py-16">
                <div className="max-w-5xl mx-auto px-6">
                    {/* Back to Overview Button */}
                    {activeTab && (
                        <div className="mb-12 text-center">
                            <button
                                onClick={() => setActiveTab(null)}
                                className="inline-flex items-center px-6 py-3 bg-gray-600 text-white rounded-lg font-medium transition-all duration-300 hover:bg-gray-700 shadow-sm"
                            >
                                <svg
                                    className="w-5 h-5 mr-2"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M10 19l-7-7m0 0l7-7m-7 7h18"
                                    />
                                </svg>
                                Back to Overview
                            </button>
                        </div>
                    )}
                    {activeTab === "history" && (
                        <div id="history">
                            <div className="text-center mb-12">
                                <h2 className="text-3xl font-bold text-gray-800 mb-4">
                                    School History
                                </h2>
                                <div className="h-1 w-20 bg-blue-500 mx-auto rounded-full"></div>
                            </div>
                            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-200">
                                <div className="prose prose-lg mx-auto text-gray-700">
                                    <p className="mb-6 text-lg leading-relaxed">
                                        <strong>
                                            Taft National High School
                                        </strong>{" "}
                                        was established in <strong>1998</strong>{" "}
                                        in
                                        <strong>
                                            Barangay Taft, Surigao City, Surigao
                                            del Norte
                                        </strong>
                                        , Philippines. The school was named
                                        after the historic Barangay Taft, which
                                        has been a significant part of Surigao
                                        City's cultural and educational
                                        landscape. Located in the heart of
                                        Surigao del Norte, TNHS serves the
                                        educational needs of students from Taft
                                        and surrounding communities.
                                    </p>
                                    <p className="mb-6 text-lg leading-relaxed">
                                        From its humble beginnings with just a
                                        few classrooms and dedicated teachers,
                                        TNHS has grown into a comprehensive
                                        educational institution serving hundreds
                                        of students. The school was founded with
                                        the mission to provide accessible,
                                        quality education to the youth of
                                        Surigao City, particularly those in the
                                        Taft area, regardless of their
                                        socio-economic background.
                                    </p>
                                    <p className="mb-6 text-lg leading-relaxed">
                                        Throughout its history, TNHS has
                                        continuously evolved, adapting to modern
                                        educational standards while maintaining
                                        its core values of excellence,
                                        integrity, and service. The school has
                                        been instrumental in shaping the
                                        educational landscape of Surigao City,
                                        producing graduates who have excelled in
                                        various fields and contributed
                                        significantly to the development of the
                                        region.
                                    </p>
                                    <p className="mb-6 text-lg leading-relaxed">
                                        Surigao City, where TNHS is located, is
                                        known for its rich cultural heritage,
                                        beautiful landscapes, and strong
                                        community values. The school reflects
                                        these characteristics in its educational
                                        approach, emphasizing not only academic
                                        excellence but also character
                                        development and community service.
                                    </p>
                                    <p className="text-lg leading-relaxed">
                                        Today, Taft National High School stands
                                        as a testament to the power of education
                                        in transforming lives and communities.
                                        Our commitment to providing quality
                                        education continues to inspire our
                                        students to reach their full potential
                                        and become productive members of
                                        society, contributing to the growth and
                                        development of Surigao del Norte and the
                                        Philippines as a whole.
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === "strategic" && (
                        <div id="strategic" className="bg-white">
                            <div className="max-w-6xl mx-auto px-6 py-16">
                                {/* Header */}
                                <div className="text-center mb-16">
                                    <h1 className="text-4xl font-bold text-gray-900 mb-4">
                                        Mission & Vision
                                    </h1>
                                    <div className="w-20 h-0.5 bg-blue-600 mx-auto"></div>
                                </div>

                                {/* Mission & Vision Section */}
                                <div className="mb-20">
                                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                                        {/* Mission */}
                                        <div className="bg-gray-50 p-8 rounded-lg border border-gray-200">
                                            <div className="flex items-center mb-6">
                                                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center mr-4">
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
                                                            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                                                        />
                                                    </svg>
                                                </div>
                                                <h2 className="text-2xl font-bold text-gray-900">
                                                    Mission
                                                </h2>
                                            </div>
                                            <p className="text-gray-700 leading-relaxed">
                                                To protect and promote the right
                                                of every Filipino to quality,
                                                equitable, culture-based, and
                                                complete basic education where:
                                                Students learn in a
                                                child-friendly,
                                                gender-sensitive, safe, and
                                                motivating environment. Teachers
                                                facilitate learning and
                                                constantly nurture every
                                                learner. Administrators and
                                                staff, as stewards of the
                                                institution, ensure an enabling
                                                and supportive environment for
                                                effective learning to happen.
                                                Family, community, and other
                                                stakeholders are actively
                                                engaged and share responsibility
                                                for developing life-long
                                                learners.
                                            </p>
                                        </div>

                                        {/* Vision */}
                                        <div className="bg-gray-50 p-8 rounded-lg border border-gray-200">
                                            <div className="flex items-center mb-6">
                                                <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center mr-4">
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
                                                            d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                                                        />
                                                        <path
                                                            strokeLinecap="round"
                                                            strokeLinejoin="round"
                                                            strokeWidth={2}
                                                            d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                                                        />
                                                    </svg>
                                                </div>
                                                <h2 className="text-2xl font-bold text-gray-900">
                                                    Vision
                                                </h2>
                                            </div>
                                            <p className="text-gray-700 leading-relaxed">
                                                We dream of Filipinos who
                                                passionately love their country
                                                and whose values and
                                                competencies enable them to
                                                realize their full potential and
                                                contribute meaningfully to
                                                building the nation. As a
                                                learner-centered public
                                                institution, the Department of
                                                Education continuously improves
                                                itself to better serve its
                                                stakeholders.
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* Strategic Framework Section */}
                                <div className="mb-20">
                                    <div className="text-center mb-12">
                                        <h2 className="text-3xl font-bold text-gray-900 mb-4">
                                            Strategic Framework
                                        </h2>
                                        <div className="w-16 h-0.5 bg-blue-600 mx-auto"></div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                                        {/* Management Strategies */}
                                        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
                                            <div className="text-center mb-6">
                                                <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mx-auto mb-3">
                                                    <svg
                                                        className="w-6 h-6 text-white"
                                                        fill="none"
                                                        stroke="currentColor"
                                                        viewBox="0 0 24 24"
                                                    >
                                                        <path
                                                            strokeLinecap="round"
                                                            strokeLinejoin="round"
                                                            strokeWidth={2}
                                                            d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                                                        />
                                                    </svg>
                                                </div>
                                                <h3 className="text-lg font-bold text-gray-900">
                                                    Management Strategies
                                                </h3>
                                            </div>
                                            <div className="space-y-2">
                                                {[
                                                    "Equitable Access",
                                                    "Management of Change",
                                                    "Stakeholders' Cooperation",
                                                    "Performance Management",
                                                    "Feedback Mechanism",
                                                    "Shared Responsibility",
                                                    "Value Formation",
                                                ].map((item, index) => (
                                                    <div
                                                        key={index}
                                                        className="flex items-center space-x-2"
                                                    >
                                                        <div className="w-2 h-2 bg-blue-600 rounded-full flex-shrink-0"></div>
                                                        <span className="text-gray-700 text-sm">
                                                            {item}
                                                        </span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Strategic Objectives */}
                                        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
                                            <div className="text-center mb-6">
                                                <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center mx-auto mb-3">
                                                    <svg
                                                        className="w-6 h-6 text-white"
                                                        fill="none"
                                                        stroke="currentColor"
                                                        viewBox="0 0 24 24"
                                                    >
                                                        <path
                                                            strokeLinecap="round"
                                                            strokeLinejoin="round"
                                                            strokeWidth={2}
                                                            d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                                                        />
                                                    </svg>
                                                </div>
                                                <h3 className="text-lg font-bold text-gray-900">
                                                    Strategic Objectives
                                                </h3>
                                            </div>
                                            <div className="space-y-2">
                                                {[
                                                    "Participation",
                                                    "Improvement",
                                                    "Excellence",
                                                    "Transparency",
                                                    "Integrity",
                                                    "Competence",
                                                    "Values",
                                                ].map((item, index) => (
                                                    <div
                                                        key={index}
                                                        className="flex items-center space-x-2"
                                                    >
                                                        <div className="w-2 h-2 bg-green-600 rounded-full flex-shrink-0"></div>
                                                        <span className="text-gray-700 text-sm">
                                                            {item}
                                                        </span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Strategic Priorities */}
                                        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
                                            <div className="text-center mb-6">
                                                <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center mx-auto mb-3">
                                                    <svg
                                                        className="w-6 h-6 text-white"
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
                                                <h3 className="text-lg font-bold text-gray-900">
                                                    Strategic Priorities
                                                </h3>
                                            </div>
                                            <div className="space-y-2">
                                                {[
                                                    "Raising Performance Indicators",
                                                    "Learning for Life Skills Program",
                                                    "Gender Equality",
                                                    "Free and Compulsory K to 12 Education",
                                                ].map((item, index) => (
                                                    <div
                                                        key={index}
                                                        className="flex items-center space-x-2"
                                                    >
                                                        <div className="w-2 h-2 bg-purple-600 rounded-full flex-shrink-0"></div>
                                                        <span className="text-gray-700 text-sm">
                                                            {item}
                                                        </span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Excellence in School Services */}
                                        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
                                            <div className="text-center mb-6">
                                                <div className="w-12 h-12 bg-orange-600 rounded-lg flex items-center justify-center mx-auto mb-3">
                                                    <svg
                                                        className="w-6 h-6 text-white"
                                                        fill="none"
                                                        stroke="currentColor"
                                                        viewBox="0 0 24 24"
                                                    >
                                                        <path
                                                            strokeLinecap="round"
                                                            strokeLinejoin="round"
                                                            strokeWidth={2}
                                                            d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
                                                        />
                                                    </svg>
                                                </div>
                                                <h3 className="text-lg font-bold text-gray-900">
                                                    Excellence in School
                                                    Services
                                                </h3>
                                            </div>
                                            <div className="space-y-2">
                                                {[
                                                    "Improved Learning Outcome",
                                                    "Competent",
                                                    "Value Oriented Learners",
                                                ].map((item, index) => (
                                                    <div
                                                        key={index}
                                                        className="flex items-center space-x-2"
                                                    >
                                                        <div className="w-2 h-2 bg-orange-600 rounded-full flex-shrink-0"></div>
                                                        <span className="text-gray-700 text-sm">
                                                            {item}
                                                        </span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Core Values Section */}
                                <div className="text-center">
                                    <h2 className="text-3xl font-bold text-gray-900 mb-4">
                                        Core Values
                                    </h2>
                                    <div className="w-16 h-0.5 bg-blue-600 mx-auto mb-12"></div>

                                    <div className="max-w-3xl mx-auto">
                                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                                            {[
                                                {
                                                    name: "Maka-Diyos",
                                                    color: "bg-blue-600",
                                                    icon: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6",
                                                },
                                                {
                                                    name: "Maka-Tao",
                                                    color: "bg-green-600",
                                                    icon: "M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z",
                                                },
                                                {
                                                    name: "Maka-Bayan",
                                                    color: "bg-purple-600",
                                                    icon: "M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
                                                },
                                                {
                                                    name: "Maka-Kalikasan",
                                                    color: "bg-emerald-600",
                                                    icon: "M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z",
                                                },
                                            ].map((value, index) => (
                                                <div
                                                    key={index}
                                                    className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm"
                                                >
                                                    <div
                                                        className={`w-12 h-12 ${value.color} rounded-lg flex items-center justify-center mx-auto mb-4`}
                                                    >
                                                        <svg
                                                            className="w-6 h-6 text-white"
                                                            fill="none"
                                                            stroke="currentColor"
                                                            viewBox="0 0 24 24"
                                                        >
                                                            <path
                                                                strokeLinecap="round"
                                                                strokeLinejoin="round"
                                                                strokeWidth={2}
                                                                d={value.icon}
                                                            />
                                                        </svg>
                                                    </div>
                                                    <h3 className="text-lg font-bold text-gray-900">
                                                        {value.name}
                                                    </h3>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === "hymn" && (
                        <div id="hymn" className="text-center">
                            <h2 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
                                School Hymn
                            </h2>
                            <div className="h-1 w-24 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full mb-12"></div>
                            <div className="bg-white/80 backdrop-blur-sm p-10 rounded-xl shadow-lg border border-blue-100 max-w-3xl mx-auto">
                                <h3 className="text-2xl font-bold text-blue-600 mb-8">
                                    "Taft National High School"
                                </h3>
                                <div className="space-y-6 text-base leading-relaxed text-gray-700">
                                    <div>
                                        <p className="font-semibold mb-2">
                                            In Surigao's heart where knowledge
                                            flows,
                                        </p>
                                        <p>
                                            Stands Taft National with pride that
                                            shows,
                                        </p>
                                        <p>
                                            A beacon bright of learning's light,
                                        </p>
                                        <p>
                                            Guiding students to futures bright.
                                        </p>
                                    </div>
                                    <div className="italic text-blue-600 font-medium">
                                        <p>
                                            <strong>Chorus:</strong>
                                        </p>
                                        <p>
                                            Taft National, our alma mater dear,
                                        </p>
                                        <p>
                                            We pledge our loyalty year after
                                            year,
                                        </p>
                                        <p>With excellence our guiding star,</p>
                                        <p>
                                            We'll take your name both near and
                                            far.
                                        </p>
                                    </div>
                                    <div>
                                        <p>Through corridors of wisdom wide,</p>
                                        <p>Our teachers walk with us beside,</p>
                                        <p>
                                            Building dreams and shaping minds,
                                        </p>
                                        <p>Leaving no potential behind.</p>
                                    </div>
                                    <div className="italic text-blue-600 font-medium">
                                        <p>
                                            <strong>(Repeat Chorus)</strong>
                                        </p>
                                    </div>
                                    <div>
                                        <p>
                                            From humble halls to heights of
                                            fame,
                                        </p>
                                        <p>
                                            We'll honor Taft's respected name,
                                        </p>
                                        <p>With integrity and service true,</p>
                                        <p>
                                            We'll make our school proud in all
                                            we do.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === "information" && (
                        <div id="information" className="text-center">
                            <h2 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
                                School Information
                            </h2>
                            <div className="h-1 w-24 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full mb-12"></div>
                            <div className="bg-white/80 backdrop-blur-sm p-8 rounded-xl shadow-lg border border-blue-100">
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    <div className="text-center">
                                        <h3 className="text-lg font-semibold text-gray-900 mb-2">
                                            School Address
                                        </h3>
                                        <p className="text-gray-600">
                                            Nueva Extension, Barangay Taft
                                        </p>
                                        <p className="text-gray-600">
                                            Surigao City, Philippines
                                        </p>
                                    </div>
                                    <div className="text-center">
                                        <h3 className="text-lg font-semibold text-gray-900 mb-2">
                                            Contact Information
                                        </h3>
                                        <p className="text-gray-600">
                                            Phone: (055) 123-4567
                                        </p>
                                        <p className="text-gray-600">
                                            Email: info@tnhs.edu.ph
                                        </p>
                                    </div>
                                    <div className="text-center">
                                        <h3 className="text-lg font-semibold text-gray-900 mb-2">
                                            School Details
                                        </h3>
                                        <p className="text-gray-600">
                                            Established: 1999
                                        </p>
                                        <p className="text-gray-600">
                                            School ID: 317701
                                        </p>
                                        <p className="text-gray-600">
                                            Principal: Dr. Manuel B. Dayondon
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
};

export default About;
