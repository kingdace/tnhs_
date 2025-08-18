import React, { useState } from "react";

const Contact = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    });

    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate form submission
        setTimeout(() => {
            alert("Thank you for your message! We'll get back to you soon.");
            setFormData({ name: "", email: "", subject: "", message: "" });
            setIsSubmitting(false);
        }, 1000);
    };

    const contactInfo = {
        address: "Taft, Eastern Samar, Philippines",
        phone: "(055) 123-4567",
        email: "info@tnhs.edu.ph",
        website: "www.tnhs.edu.ph",
    };

    const departments = [
        {
            name: "Main Office",
            phone: "(055) 123-4567",
            email: "info@tnhs.edu.ph",
            hours: "Monday - Friday: 7:00 AM - 5:00 PM",
        },
        {
            name: "Enrollment Office",
            phone: "(055) 123-4568",
            email: "enrollment@tnhs.edu.ph",
            hours: "Monday - Friday: 7:00 AM - 5:00 PM",
        },
        {
            name: "Guidance Office",
            phone: "(055) 123-4569",
            email: "guidance@tnhs.edu.ph",
            hours: "Monday - Friday: 7:00 AM - 5:00 PM",
        },
        {
            name: "Accounting Office",
            phone: "(055) 123-4570",
            email: "accounting@tnhs.edu.ph",
            hours: "Monday - Friday: 7:00 AM - 5:00 PM",
        },
    ];

    const officeHours = [
        { day: "Monday - Friday", hours: "7:00 AM - 5:00 PM" },
        { day: "Saturday", hours: "8:00 AM - 12:00 PM" },
        { day: "Sunday", hours: "Closed" },
    ];

    return (
        <div className="min-h-screen">
            {/* Contact Information */}
            <section className="py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        {/* Contact Form */}
                        <div>
                            <h2 className="text-3xl font-bold text-gray-900 mb-6">
                                Send us a Message
                            </h2>
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div>
                                    <label
                                        htmlFor="name"
                                        className="block text-sm font-medium text-gray-700 mb-2"
                                    >
                                        Full Name *
                                    </label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        placeholder="Enter your full name"
                                    />
                                </div>
                                <div>
                                    <label
                                        htmlFor="email"
                                        className="block text-sm font-medium text-gray-700 mb-2"
                                    >
                                        Email Address *
                                    </label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        placeholder="Enter your email address"
                                    />
                                </div>
                                <div>
                                    <label
                                        htmlFor="subject"
                                        className="block text-sm font-medium text-gray-700 mb-2"
                                    >
                                        Subject *
                                    </label>
                                    <input
                                        type="text"
                                        id="subject"
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        placeholder="Enter subject"
                                    />
                                </div>
                                <div>
                                    <label
                                        htmlFor="message"
                                        className="block text-sm font-medium text-gray-700 mb-2"
                                    >
                                        Message *
                                    </label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        value={formData.message}
                                        onChange={handleInputChange}
                                        required
                                        rows={6}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        placeholder="Enter your message"
                                    ></textarea>
                                </div>
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:opacity-50"
                                >
                                    {isSubmitting
                                        ? "Sending..."
                                        : "Send Message"}
                                </button>
                            </form>
                        </div>

                        {/* Contact Information */}
                        <div>
                            <h2 className="text-3xl font-bold text-gray-900 mb-6">
                                Get in Touch
                            </h2>
                            <div className="space-y-6">
                                <div className="bg-white p-6 rounded-lg shadow-md">
                                    <h3 className="text-xl font-semibold text-gray-900 mb-4">
                                        General Information
                                    </h3>
                                    <div className="space-y-3 text-gray-600">
                                        <div className="flex items-center">
                                            <span className="text-blue-600 mr-3">
                                                📍
                                            </span>
                                            <span>
                                                <strong>Address:</strong>{" "}
                                                {contactInfo.address}
                                            </span>
                                        </div>
                                        <div className="flex items-center">
                                            <span className="text-blue-600 mr-3">
                                                📞
                                            </span>
                                            <span>
                                                <strong>Phone:</strong>{" "}
                                                {contactInfo.phone}
                                            </span>
                                        </div>
                                        <div className="flex items-center">
                                            <span className="text-blue-600 mr-3">
                                                📧
                                            </span>
                                            <span>
                                                <strong>Email:</strong>{" "}
                                                {contactInfo.email}
                                            </span>
                                        </div>
                                        <div className="flex items-center">
                                            <span className="text-blue-600 mr-3">
                                                🌐
                                            </span>
                                            <span>
                                                <strong>Website:</strong>{" "}
                                                {contactInfo.website}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <div className="bg-white p-6 rounded-lg shadow-md">
                                    <h3 className="text-xl font-semibold text-gray-900 mb-4">
                                        Office Hours
                                    </h3>
                                    <div className="space-y-2 text-gray-600">
                                        {officeHours.map((schedule, index) => (
                                            <div
                                                key={index}
                                                className="flex justify-between"
                                            >
                                                <span>{schedule.day}</span>
                                                <span>{schedule.hours}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Department Contacts */}
            <section className="py-16 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                        Department Contacts
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {departments.map((dept, index) => (
                            <div
                                key={index}
                                className="bg-white p-6 rounded-lg shadow-md"
                            >
                                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                                    {dept.name}
                                </h3>
                                <div className="space-y-2 text-sm text-gray-600">
                                    <div className="flex items-center">
                                        <span className="text-blue-600 mr-2">
                                            📞
                                        </span>
                                        <span>{dept.phone}</span>
                                    </div>
                                    <div className="flex items-center">
                                        <span className="text-blue-600 mr-2">
                                            📧
                                        </span>
                                        <span>{dept.email}</span>
                                    </div>
                                    <div className="flex items-center">
                                        <span className="text-blue-600 mr-2">
                                            🕒
                                        </span>
                                        <span>{dept.hours}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Location Map */}
            <section className="py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                        Our Location
                    </h2>
                    <div className="bg-white p-6 rounded-lg shadow-md">
                        <div className="h-64 bg-gray-200 rounded-lg flex items-center justify-center">
                            <div className="text-center">
                                <div className="text-4xl mb-4">🗺️</div>
                                <p className="text-gray-600">
                                    Interactive Map Coming Soon
                                </p>
                                <p className="text-sm text-gray-500 mt-2">
                                    Taft, Eastern Samar, Philippines
                                </p>
                            </div>
                        </div>
                        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                            <div>
                                <h4 className="font-semibold text-gray-900 mb-2">
                                    Getting Here
                                </h4>
                                <p className="text-sm text-gray-600">
                                    Located in the heart of Taft, easily
                                    accessible by public transportation
                                </p>
                            </div>
                            <div>
                                <h4 className="font-semibold text-gray-900 mb-2">
                                    Parking
                                </h4>
                                <p className="text-sm text-gray-600">
                                    Free parking available for visitors and
                                    parents
                                </p>
                            </div>
                            <div>
                                <h4 className="font-semibold text-gray-900 mb-2">
                                    Accessibility
                                </h4>
                                <p className="text-sm text-gray-600">
                                    Wheelchair accessible facilities throughout
                                    the campus
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Emergency Contacts */}
            <section className="py-16 bg-red-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                        Emergency Contacts
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <div className="bg-white p-6 rounded-lg shadow-md">
                            <h3 className="text-lg font-semibold text-gray-900 mb-3">
                                Medical Emergency
                            </h3>
                            <div className="space-y-2 text-sm text-gray-600">
                                <p>
                                    <strong>School Nurse:</strong> (055)
                                    123-4574
                                </p>
                                <p>
                                    <strong>Local Hospital:</strong> (055)
                                    123-4000
                                </p>
                                <p>
                                    <strong>Emergency:</strong> 911
                                </p>
                            </div>
                        </div>
                        <div className="bg-white p-6 rounded-lg shadow-md">
                            <h3 className="text-lg font-semibold text-gray-900 mb-3">
                                Security
                            </h3>
                            <div className="space-y-2 text-sm text-gray-600">
                                <p>
                                    <strong>School Security:</strong> (055)
                                    123-4575
                                </p>
                                <p>
                                    <strong>Local Police:</strong> (055)
                                    123-4001
                                </p>
                                <p>
                                    <strong>Emergency:</strong> 911
                                </p>
                            </div>
                        </div>
                        <div className="bg-white p-6 rounded-lg shadow-md">
                            <h3 className="text-lg font-semibold text-gray-900 mb-3">
                                Administration
                            </h3>
                            <div className="space-y-2 text-sm text-gray-600">
                                <p>
                                    <strong>Principal:</strong> (055) 123-4567
                                </p>
                                <p>
                                    <strong>Vice Principal:</strong> (055)
                                    123-4568
                                </p>
                                <p>
                                    <strong>Main Office:</strong> (055) 123-4567
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;
