import React, { useState } from "react";

const Enrollment = () => {
    const [activeTab, setActiveTab] = useState("requirements");

    const requirements = [
        {
            category: "New Students",
            items: [
                "Original and photocopy of Birth Certificate (NSO/PSA)",
                "Original and photocopy of Report Card from previous school",
                "Certificate of Good Moral Character",
                "2x2 ID pictures (4 copies)",
                "Medical Certificate",
                "Transfer Credential (if applicable)",
                "Parent/Guardian's ID",
            ],
        },
        {
            category: "Old Students",
            items: [
                "Original and photocopy of Report Card",
                "Certificate of Good Moral Character",
                "2x2 ID pictures (2 copies)",
                "Medical Certificate",
                "Clearance from previous year",
            ],
        },
        {
            category: "Transferees",
            items: [
                "Original and photocopy of Birth Certificate (NSO/PSA)",
                "Original and photocopy of Report Card from previous school",
                "Certificate of Good Moral Character",
                "Transfer Credential",
                "2x2 ID pictures (4 copies)",
                "Medical Certificate",
                "Parent/Guardian's ID",
            ],
        },
    ];

    const procedures = [
        {
            step: 1,
            title: "Submit Requirements",
            description:
                "Prepare all required documents and submit them to the enrollment office during office hours.",
        },
        {
            step: 2,
            title: "Assessment",
            description:
                "Students may be required to take assessment tests for proper grade level placement.",
        },
        {
            step: 3,
            title: "Interview",
            description:
                "Parent/Guardian and student will be interviewed by the guidance counselor.",
        },
        {
            step: 4,
            title: "Payment",
            description:
                "Pay the required fees and secure the official receipt.",
        },
        {
            step: 5,
            title: "Registration",
            description:
                "Complete the registration form and receive class schedule.",
        },
        {
            step: 6,
            title: "Orientation",
            description:
                "Attend the orientation program to learn about school policies and procedures.",
        },
    ];

    const importantDates = [
        {
            date: "March 1 - 31, 2024",
            event: "Early Enrollment Period",
            description: "Discounts available for early enrollment",
        },
        {
            date: "April 1 - 30, 2024",
            event: "Regular Enrollment Period",
            description: "Standard enrollment period for all students",
        },
        {
            date: "May 1 - 31, 2024",
            event: "Late Enrollment Period",
            description: "Additional fees may apply",
        },
        {
            date: "June 1, 2024",
            event: "Opening of Classes",
            description: "First day of classes for SY 2024-2025",
        },
    ];

    return (
        <div className="min-h-screen">
            {/* Navigation Tabs */}
            <section className="py-8 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-wrap gap-2 justify-center">
                        {[
                            { id: "requirements", name: "Requirements" },
                            { id: "procedures", name: "Procedures" },
                            { id: "dates", name: "Important Dates" },
                        ].map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                                    activeTab === tab.id
                                        ? "bg-blue-600 text-white"
                                        : "bg-white text-gray-700 hover:bg-blue-50"
                                }`}
                            >
                                {tab.name}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Content Sections */}
            <section className="py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Requirements Tab */}
                    {activeTab === "requirements" && (
                        <div>
                            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                                Enrollment Requirements
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                {requirements.map((req, index) => (
                                    <div
                                        key={index}
                                        className="bg-white p-6 rounded-lg shadow-md"
                                    >
                                        <h3 className="text-xl font-semibold text-gray-900 mb-4">
                                            {req.category}
                                        </h3>
                                        <ul className="space-y-2">
                                            {req.items.map(
                                                (item, itemIndex) => (
                                                    <li
                                                        key={itemIndex}
                                                        className="flex items-start"
                                                    >
                                                        <span className="text-blue-600 mr-2">
                                                            •
                                                        </span>
                                                        <span className="text-gray-600">
                                                            {item}
                                                        </span>
                                                    </li>
                                                )
                                            )}
                                        </ul>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Procedures Tab */}
                    {activeTab === "procedures" && (
                        <div>
                            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                                Enrollment Procedures
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {procedures.map((procedure) => (
                                    <div
                                        key={procedure.step}
                                        className="bg-white p-6 rounded-lg shadow-md"
                                    >
                                        <div className="flex items-center mb-4">
                                            <div className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4">
                                                {procedure.step}
                                            </div>
                                            <h3 className="text-xl font-semibold text-gray-900">
                                                {procedure.title}
                                            </h3>
                                        </div>
                                        <p className="text-gray-600">
                                            {procedure.description}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Important Dates Tab */}
                    {activeTab === "dates" && (
                        <div>
                            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                                Important Dates
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {importantDates.map((date, index) => (
                                    <div
                                        key={index}
                                        className="bg-white p-6 rounded-lg shadow-md"
                                    >
                                        <div className="text-lg font-semibold text-blue-600 mb-2">
                                            {date.date}
                                        </div>
                                        <h3 className="text-xl font-semibold text-gray-900 mb-2">
                                            {date.event}
                                        </h3>
                                        <p className="text-gray-600">
                                            {date.description}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </section>

            {/* Contact Information */}
            <section className="py-16 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                        Need Help with Enrollment?
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="bg-white p-6 rounded-lg shadow-md">
                            <h3 className="text-xl font-semibold text-gray-900 mb-4">
                                Contact Information
                            </h3>
                            <div className="space-y-2 text-gray-600">
                                <p>
                                    <strong>Enrollment Office:</strong> (055)
                                    123-4567
                                </p>
                                <p>
                                    <strong>Email:</strong>{" "}
                                    enrollment@tnhs.edu.ph
                                </p>
                                <p>
                                    <strong>Office Hours:</strong> Monday -
                                    Friday, 7:00 AM - 5:00 PM
                                </p>
                                <p>
                                    <strong>Saturday:</strong> 8:00 AM - 12:00
                                    PM
                                </p>
                            </div>
                        </div>
                        <div className="bg-white p-6 rounded-lg shadow-md">
                            <h3 className="text-xl font-semibold text-gray-900 mb-4">
                                Frequently Asked Questions
                            </h3>
                            <div className="space-y-2 text-gray-600">
                                <p>
                                    <strong>Q:</strong> Can I enroll online?
                                </p>
                                <p>
                                    <strong>A:</strong> Currently, enrollment is
                                    done in-person only.
                                </p>
                                <p>
                                    <strong>Q:</strong> What if I can't afford
                                    the fees?
                                </p>
                                <p>
                                    <strong>A:</strong> We offer various
                                    scholarship programs and payment plans.
                                </p>
                                <p>
                                    <strong>Q:</strong> Can I transfer mid-year?
                                </p>
                                <p>
                                    <strong>A:</strong> Yes, subject to
                                    availability and proper documentation.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Enrollment;
