import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";

const FacultyDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [faculty, setFaculty] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchFacultyDetail = async () => {
            try {
                setLoading(true);
                const response = await fetch(`/api/faculty/${id}`, {
                    headers: {
                        "Content-Type": "application/json",
                    },
                });

                if (response.ok) {
                    const data = await response.json();
                    setFaculty(data);
                } else {
                    setError("Faculty member not found");
                }
            } catch (error) {
                console.error("Failed to fetch faculty detail:", error);
                setError("Failed to load faculty information");
            } finally {
                setLoading(false);
            }
        };

        fetchFacultyDetail();
    }, [id]);

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-600 mx-auto mb-4"></div>
                    <p className="text-gray-600">Loading faculty profile...</p>
                </div>
            </div>
        );
    }

    if (error || !faculty) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="text-red-500 mb-4">
                        <svg className="mx-auto h-12 w-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                        </svg>
                    </div>
                    <h3 className="text-lg font-medium text-gray-900 mb-2">Profile Not Found</h3>
                    <p className="text-gray-600 mb-4">{error || "The faculty member you're looking for doesn't exist."}</p>
                    <button
                        onClick={() => navigate("/faculty")}
                        className="inline-flex items-center px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
                    >
                        Back to Faculty Directory
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Hero Section */}
            <section className="bg-white py-16 border-b border-gray-200">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Breadcrumb */}
                    <div className="mb-8">
                        <nav className="flex items-center space-x-2 text-sm">
                            <Link to="/faculty" className="text-blue-600 hover:text-blue-800 transition-colors">
                                Faculty Directory
                            </Link>
                            <span className="text-gray-400">›</span>
                            <span className="text-gray-600">{faculty.name}</span>
                        </nav>
                    </div>

                    <div className="flex flex-col lg:flex-row items-center lg:items-start space-y-8 lg:space-y-0 lg:space-x-12">
                        {/* Profile Image */}
                        <div className="flex-shrink-0">
                            <div className="w-48 h-48 bg-gray-100 rounded-full flex items-center justify-center overflow-hidden shadow-lg">
                                {faculty.image ? (
                                    <img
                                        src={faculty.image}
                                        alt={faculty.name}
                                        className="w-full h-full object-cover"
                                        onError={(e) => {
                                            e.target.style.display = "none";
                                            e.target.nextSibling.style.display = "flex";
                                        }}
                                    />
                                ) : null}
                                <div
                                    className="w-full h-full bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white text-6xl font-bold"
                                    style={{ display: faculty.image ? "none" : "flex" }}
                                >
                                    {faculty.name.charAt(0)}
                                </div>
                            </div>
                        </div>

                        {/* Profile Info */}
                        <div className="flex-1 text-center lg:text-left">
                            <h1 className="text-4xl font-bold text-gray-900 mb-2">
                                {faculty.name}
                            </h1>
                            <p className="text-xl text-blue-600 font-semibold mb-3">
                                {faculty.position}
                            </p>
                            {faculty.department && (
                                <p className="text-gray-600 text-lg mb-4">
                                    {faculty.department}
                                </p>
                            )}
                            
                            {/* Contact Info */}
                            <div className="flex flex-wrap justify-center lg:justify-start gap-4 text-sm text-gray-600">
                                {faculty.email && (
                                    <div className="flex items-center space-x-2">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                        </svg>
                                        <span>{faculty.email}</span>
                                    </div>
                                )}
                                {faculty.phone && (
                                    <div className="flex items-center space-x-2">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                        </svg>
                                        <span>{faculty.phone}</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Content Sections */}
            <section className="py-16">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                        {/* Main Content */}
                        <div className="lg:col-span-2 space-y-12">
                            {/* About */}
                            {faculty.description && (
                                <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-8">
                                    <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                                        <svg className="w-6 h-6 text-blue-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                        </svg>
                                        About
                                    </h2>
                                    <p className="text-gray-700 leading-relaxed text-lg">
                                        {faculty.description}
                                    </p>
                                </div>
                            )}

                            {/* Experience */}
                            {faculty.experience && faculty.experience.length > 0 && (
                                <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-8">
                                    <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                                        <svg className="w-6 h-6 text-blue-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0V6a2 2 0 012 2v6a2 2 0 01-2 2H8a2 2 0 01-2-2V8a2 2 0 012-2V6" />
                                        </svg>
                                        Professional Experience
                                    </h2>
                                    <div className="space-y-6">
                                        {faculty.experience.map((exp, index) => (
                                            <div key={index} className="border-l-4 border-blue-500 pl-6">
                                                <h3 className="text-lg font-semibold text-gray-900 mb-1">
                                                    {exp.position}
                                                </h3>
                                                <p className="text-blue-600 font-medium mb-1">
                                                    {exp.institution}
                                                </p>
                                                <p className="text-gray-600 text-sm mb-2">
                                                    {exp.duration}
                                                </p>
                                                {exp.description && (
                                                    <p className="text-gray-700 text-sm">
                                                        {exp.description}
                                                    </p>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Education */}
                            {faculty.education && faculty.education.length > 0 && (
                                <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-8">
                                    <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                                        <svg className="w-6 h-6 text-blue-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                                        </svg>
                                        Education
                                    </h2>
                                    <div className="space-y-6">
                                        {faculty.education.map((edu, index) => (
                                            <div key={index} className="border-l-4 border-green-500 pl-6">
                                                <h3 className="text-lg font-semibold text-gray-900 mb-1">
                                                    {edu.degree}
                                                </h3>
                                                <p className="text-green-600 font-medium mb-1">
                                                    {edu.institution}
                                                </p>
                                                <p className="text-gray-600 text-sm">
                                                    {edu.year}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Achievements */}
                            {faculty.achievements && faculty.achievements.length > 0 && (
                                <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-8">
                                    <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                                        <svg className="w-6 h-6 text-yellow-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                                        </svg>
                                        Awards & Achievements
                                    </h2>
                                    <div className="space-y-4">
                                        {faculty.achievements.map((achievement, index) => (
                                            <div key={index} className="flex items-start space-x-3">
                                                <div className="flex-shrink-0 w-2 h-2 bg-yellow-500 rounded-full mt-2"></div>
                                                <div>
                                                    <h3 className="font-semibold text-gray-900 mb-1">
                                                        {achievement.title}
                                                    </h3>
                                                    <p className="text-gray-600 text-sm mb-1">
                                                        {achievement.organization} • {achievement.year}
                                                    </p>
                                                    {achievement.description && (
                                                        <p className="text-gray-700 text-sm">
                                                            {achievement.description}
                                                        </p>
                                                    )}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Specializations */}
                            {faculty.specializations && faculty.specializations.length > 0 && (
                                <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-8">
                                    <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                                        <svg className="w-6 h-6 text-purple-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                                        </svg>
                                        Specializations & Expertise
                                    </h2>
                                    <div className="flex flex-wrap gap-3">
                                        {faculty.specializations.map((spec, index) => (
                                            <span
                                                key={index}
                                                className="px-4 py-2 bg-purple-100 text-purple-800 rounded-full text-sm font-medium"
                                            >
                                                {spec}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Sidebar */}
                        <div className="space-y-8">
                            {/* Quick Info */}
                            <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
                                <h3 className="text-lg font-bold text-gray-900 mb-4">Quick Information</h3>
                                <div className="space-y-3">
                                    {faculty.position && (
                                        <div>
                                            <span className="text-sm font-medium text-gray-500">Position</span>
                                            <p className="text-gray-900">{faculty.position}</p>
                                        </div>
                                    )}
                                    {faculty.department && (
                                        <div>
                                            <span className="text-sm font-medium text-gray-500">Department</span>
                                            <p className="text-gray-900">{faculty.department}</p>
                                        </div>
                                    )}
                                    {faculty.yearsOfService && (
                                        <div>
                                            <span className="text-sm font-medium text-gray-500">Years of Service</span>
                                            <p className="text-gray-900">{faculty.yearsOfService} years</p>
                                        </div>
                                    )}
                                    {faculty.office && (
                                        <div>
                                            <span className="text-sm font-medium text-gray-500">Office</span>
                                            <p className="text-gray-900">{faculty.office}</p>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Contact Card */}
                            <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
                                <h3 className="text-lg font-bold text-gray-900 mb-4">Contact Information</h3>
                                <div className="space-y-3">
                                    {faculty.email && (
                                        <div className="flex items-center space-x-3">
                                            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                            </svg>
                                            <span className="text-gray-900">{faculty.email}</span>
                                        </div>
                                    )}
                                    {faculty.phone && (
                                        <div className="flex items-center space-x-3">
                                            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                            </svg>
                                            <span className="text-gray-900">{faculty.phone}</span>
                                        </div>
                                    )}
                                    {faculty.office && (
                                        <div className="flex items-center space-x-3">
                                            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                            </svg>
                                            <span className="text-gray-900">{faculty.office}</span>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Back to Directory */}
                            <div className="bg-blue-50 rounded-xl border border-blue-200 p-6">
                                <h3 className="text-lg font-bold text-blue-900 mb-4">Faculty Directory</h3>
                                <p className="text-blue-700 text-sm mb-4">
                                    Explore our complete faculty and staff directory to meet all our dedicated educators.
                                </p>
                                <Link
                                    to="/faculty"
                                    className="inline-flex items-center w-full justify-center px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
                                >
                                    View All Faculty
                                    <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                    </svg>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default FacultyDetail;

