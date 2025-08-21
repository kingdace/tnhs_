import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const Principal = () => {
    const [principal, setPrincipal] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPrincipal = async () => {
            try {
                setLoading(true);
                const response = await fetch(
                    "/api/faculty?position=principal",
                    {
                        headers: {
                            "Content-Type": "application/json",
                        },
                    }
                );

                if (response.ok) {
                    const data = await response.json();
                    // Get the first principal from the filtered results
                    setPrincipal(data[0] || null);
                } else {
                    console.error("Failed to fetch principal");
                }
            } catch (error) {
                console.error("Failed to fetch principal:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchPrincipal();
    }, []);

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-600 mx-auto mb-4"></div>
                    <p className="text-gray-600">
                        Loading principal information...
                    </p>
                </div>
            </div>
        );
    }

    if (!principal) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="text-red-500 mb-4">
                        <svg
                            className="mx-auto h-12 w-12"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"
                            />
                        </svg>
                    </div>
                    <h3 className="text-lg font-medium text-gray-900 mb-2">
                        Principal Information Not Found
                    </h3>
                    <p className="text-gray-600 mb-4">
                        The principal information is not available at the
                        moment.
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Hero Section */}
            <section className="bg-gradient-to-r from-orange-500 to-orange-600 py-20">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center text-white">
                        <h1 className="text-5xl font-bold mb-4">
                            School Principal
                        </h1>
                        <p className="text-xl opacity-90">
                            Leadership • Excellence • Dedication
                        </p>
                    </div>
                </div>
            </section>

            {/* Principal Profile Section */}
            <section className="py-16">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                        {/* Profile Card */}
                        <div className="lg:col-span-1">
                            <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-8 sticky top-8">
                                <div className="text-center mb-8">
                                    <div className="w-48 h-48 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6 overflow-hidden shadow-lg">
                                        {principal.image ? (
                                            <img
                                                src={principal.image}
                                                alt={principal.name}
                                                className="w-full h-full object-cover"
                                                onError={(e) => {
                                                    e.target.style.display =
                                                        "none";
                                                    e.target.nextSibling.style.display =
                                                        "flex";
                                                }}
                                            />
                                        ) : null}
                                        <div
                                            className="w-full h-full bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center text-white text-6xl font-bold"
                                            style={{
                                                display: principal.image
                                                    ? "none"
                                                    : "flex",
                                            }}
                                        >
                                            {principal.name.charAt(0)}
                                        </div>
                                    </div>
                                    <h2 className="text-3xl font-bold text-gray-900 mb-2">
                                        {principal.name}
                                    </h2>
                                    <p className="text-xl text-orange-600 font-semibold mb-3">
                                        {principal.position}
                                    </p>
                                    {principal.department && (
                                        <p className="text-gray-600 text-lg mb-4">
                                            {principal.department}
                                        </p>
                                    )}

                                    {/* Quick Stats */}
                                    <div className="grid grid-cols-2 gap-4 mt-6">
                                        <div className="text-center">
                                            <div className="text-2xl font-bold text-orange-600">
                                                {principal.yearsOfService || 0}
                                            </div>
                                            <div className="text-sm text-gray-600">
                                                Years of Service
                                            </div>
                                        </div>
                                        <div className="text-center">
                                            <div className="text-2xl font-bold text-orange-600">
                                                {principal.achievements
                                                    ?.length || 0}
                                            </div>
                                            <div className="text-sm text-gray-600">
                                                Achievements
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Contact Information */}
                                <div className="border-t border-gray-200 pt-6">
                                    <h3 className="text-lg font-bold text-gray-900 mb-4">
                                        Contact Information
                                    </h3>
                                    <div className="space-y-3">
                                        {principal.email && (
                                            <div className="flex items-center space-x-3">
                                                <svg
                                                    className="w-5 h-5 text-gray-400"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth={2}
                                                        d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                                                    />
                                                </svg>
                                                <span className="text-gray-900">
                                                    {principal.email}
                                                </span>
                                            </div>
                                        )}
                                        {principal.phone && (
                                            <div className="flex items-center space-x-3">
                                                <svg
                                                    className="w-5 h-5 text-gray-400"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth={2}
                                                        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                                                    />
                                                </svg>
                                                <span className="text-gray-900">
                                                    {principal.phone}
                                                </span>
                                            </div>
                                        )}
                                        {principal.office && (
                                            <div className="flex items-center space-x-3">
                                                <svg
                                                    className="w-5 h-5 text-gray-400"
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
                                                <span className="text-gray-900">
                                                    {principal.office}
                                                </span>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Quick Info */}
                                <div className="border-t border-gray-200 pt-6 mt-6">
                                    <h3 className="text-lg font-bold text-gray-900 mb-4">
                                        Quick Information
                                    </h3>
                                    <div className="space-y-3">
                                        {principal.position && (
                                            <div>
                                                <span className="text-sm font-medium text-gray-500">
                                                    Position
                                                </span>
                                                <p className="text-gray-900">
                                                    {principal.position}
                                                </p>
                                            </div>
                                        )}
                                        {principal.department && (
                                            <div>
                                                <span className="text-sm font-medium text-gray-500">
                                                    Department
                                                </span>
                                                <p className="text-gray-900">
                                                    {principal.department}
                                                </p>
                                            </div>
                                        )}
                                        {principal.yearsOfService && (
                                            <div>
                                                <span className="text-sm font-medium text-gray-500">
                                                    Years of Service
                                                </span>
                                                <p className="text-gray-900">
                                                    {principal.yearsOfService}{" "}
                                                    years
                                                </p>
                                            </div>
                                        )}
                                        {principal.office && (
                                            <div>
                                                <span className="text-sm font-medium text-gray-500">
                                                    Office
                                                </span>
                                                <p className="text-gray-900">
                                                    {principal.office}
                                                </p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Main Content */}
                        <div className="lg:col-span-2 space-y-8">
                            {/* About Section */}
                            {principal.description && (
                                <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-8">
                                    <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
                                        <svg
                                            className="w-8 h-8 text-orange-600 mr-3"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                                            />
                                        </svg>
                                        About Our Principal
                                    </h2>
                                    <p className="text-gray-700 leading-relaxed text-lg">
                                        {principal.description}
                                    </p>
                                </div>
                            )}

                            {/* Achievements Section */}
                            <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-8">
                                <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
                                    <svg
                                        className="w-8 h-8 text-yellow-600 mr-3"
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
                                    Awards & Achievements
                                </h2>

                                {principal.achievements &&
                                principal.achievements.length > 0 ? (
                                    <div className="space-y-6">
                                        {principal.achievements.map(
                                            (achievement, index) => (
                                                <div
                                                    key={index}
                                                    className="border-l-4 border-yellow-500 pl-6 py-4 bg-yellow-50 rounded-r-lg"
                                                >
                                                    <div className="flex items-start justify-between">
                                                        <div className="flex-1">
                                                            <h3 className="text-xl font-semibold text-gray-900 mb-2">
                                                                {
                                                                    achievement.title
                                                                }
                                                            </h3>
                                                            <p className="text-yellow-700 font-medium mb-2">
                                                                {
                                                                    achievement.organization
                                                                }{" "}
                                                                •{" "}
                                                                {
                                                                    achievement.year
                                                                }
                                                            </p>
                                                            {achievement.description && (
                                                                <p className="text-gray-700 leading-relaxed">
                                                                    {
                                                                        achievement.description
                                                                    }
                                                                </p>
                                                            )}
                                                        </div>
                                                        <div className="ml-4">
                                                            <div className="w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center">
                                                                <svg
                                                                    className="w-6 h-6 text-white"
                                                                    fill="none"
                                                                    stroke="currentColor"
                                                                    viewBox="0 0 24 24"
                                                                >
                                                                    <path
                                                                        strokeLinecap="round"
                                                                        strokeLinejoin="round"
                                                                        strokeWidth={
                                                                            2
                                                                        }
                                                                        d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
                                                                    />
                                                                </svg>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            )
                                        )}
                                    </div>
                                ) : (
                                    <div className="text-center py-12">
                                        <div className="text-gray-400 mb-4">
                                            <svg
                                                className="mx-auto h-16 w-16"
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
                                        <h3 className="text-lg font-medium text-gray-900 mb-2">
                                            No Achievements Listed
                                        </h3>
                                        <p className="text-gray-600">
                                            Achievements and awards will be
                                            displayed here when available.
                                        </p>
                                    </div>
                                )}
                            </div>

                            {/* Experience Section */}
                            {principal.experience &&
                                principal.experience.length > 0 && (
                                    <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-8">
                                        <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
                                            <svg
                                                className="w-8 h-8 text-blue-600 mr-3"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0V6a2 2 0 012 2v6a2 2 0 01-2 2H8a2 2 0 01-2-2V8a2 2 0 012-2V6"
                                                />
                                            </svg>
                                            Professional Experience
                                        </h2>
                                        <div className="space-y-6">
                                            {principal.experience.map(
                                                (exp, index) => (
                                                    <div
                                                        key={index}
                                                        className="border-l-4 border-blue-500 pl-6 py-4"
                                                    >
                                                        <h3 className="text-xl font-semibold text-gray-900 mb-2">
                                                            {exp.position}
                                                        </h3>
                                                        <p className="text-blue-600 font-medium mb-2">
                                                            {exp.institution}
                                                        </p>
                                                        <p className="text-gray-600 text-sm mb-3">
                                                            {exp.duration}
                                                        </p>
                                                        {exp.description && (
                                                            <p className="text-gray-700 leading-relaxed">
                                                                {
                                                                    exp.description
                                                                }
                                                            </p>
                                                        )}
                                                    </div>
                                                )
                                            )}
                                        </div>
                                    </div>
                                )}

                            {/* Education Section */}
                            {principal.education &&
                                principal.education.length > 0 && (
                                    <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-8">
                                        <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
                                            <svg
                                                className="w-8 h-8 text-green-600 mr-3"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M12 14l9-5-9-5-9 5 9 5z"
                                                />
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"
                                                />
                                            </svg>
                                            Education
                                        </h2>
                                        <div className="space-y-6">
                                            {principal.education.map(
                                                (edu, index) => (
                                                    <div
                                                        key={index}
                                                        className="border-l-4 border-green-500 pl-6 py-4"
                                                    >
                                                        <h3 className="text-xl font-semibold text-gray-900 mb-2">
                                                            {edu.degree}
                                                        </h3>
                                                        <p className="text-green-600 font-medium mb-2">
                                                            {edu.institution}
                                                        </p>
                                                        <p className="text-gray-600">
                                                            {edu.year}
                                                        </p>
                                                    </div>
                                                )
                                            )}
                                        </div>
                                    </div>
                                )}

                            {/* Specializations Section */}
                            {principal.specializations &&
                                principal.specializations.length > 0 && (
                                    <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-8">
                                        <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
                                            <svg
                                                className="w-8 h-8 text-purple-600 mr-3"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"
                                                />
                                            </svg>
                                            Specializations & Expertise
                                        </h2>
                                        <div className="flex flex-wrap gap-3">
                                            {principal.specializations.map(
                                                (spec, index) => (
                                                    <span
                                                        key={index}
                                                        className="px-4 py-2 bg-purple-100 text-purple-800 rounded-full text-sm font-medium"
                                                    >
                                                        {spec}
                                                    </span>
                                                )
                                            )}
                                        </div>
                                    </div>
                                )}

                            {/* Call to Action */}
                            <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl p-8 text-center text-white">
                                <h3 className="text-2xl font-bold mb-4">
                                    Get in Touch
                                </h3>
                                <p className="text-orange-100 mb-6">
                                    Have questions or need to schedule a meeting
                                    with our principal? We're here to help and
                                    support our school community.
                                </p>
                                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                    <Link
                                        to="/contact"
                                        className="inline-flex items-center px-6 py-3 bg-white text-orange-600 font-semibold rounded-lg hover:bg-orange-50 transition-colors"
                                    >
                                        Contact Us
                                        <svg
                                            className="ml-2 w-5 h-5"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                                            />
                                        </svg>
                                    </Link>
                                    <Link
                                        to="/faculty"
                                        className="inline-flex items-center px-6 py-3 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-orange-600 transition-colors"
                                    >
                                        View All Faculty
                                        <svg
                                            className="ml-2 w-5 h-5"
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
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Principal;
