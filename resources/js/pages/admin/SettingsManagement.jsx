import React, { useState, useEffect } from "react";

const SettingsManagement = () => {
    const [settings, setSettings] = useState({});
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState("general");
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState("");

    useEffect(() => {
        fetchSettings();
    }, []);

    const fetchSettings = async () => {
        try {
            const response = await fetch("/api/admin/settings", {
                headers: {
                    "Content-Type": "application/json",
                    "X-CSRF-TOKEN": document
                        .querySelector('meta[name="csrf-token"]')
                        .getAttribute("content"),
                },
            });
            if (response.ok) {
                const data = await response.json();
                setSettings(data);
            }
        } catch (error) {
            console.error("Failed to fetch settings:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleSave = async (section) => {
        setSaving(true);
        setMessage("");

        try {
            const response = await fetch("/api/admin/settings", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "X-CSRF-TOKEN": document
                        .querySelector('meta[name="csrf-token"]')
                        .getAttribute("content"),
                },
                body: JSON.stringify({
                    section,
                    data: settings[section] || {},
                }),
            });

            if (response.ok) {
                setMessage("Settings saved successfully!");
                setTimeout(() => setMessage(""), 3000);
            } else {
                setMessage("Failed to save settings. Please try again.");
            }
        } catch (error) {
            console.error("Failed to save settings:", error);
            setMessage("Failed to save settings. Please try again.");
        } finally {
            setSaving(false);
        }
    };

    const updateSetting = (section, key, value) => {
        setSettings((prev) => ({
            ...prev,
            [section]: {
                ...prev[section],
                [key]: value,
            },
        }));
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
            </div>
        );
    }

    const tabs = [
        { id: "general", name: "General Settings", icon: "⚙️" },
        { id: "about", name: "About Us", icon: "📖" },
        { id: "contact", name: "Contact Info", icon: "📞" },
        { id: "enrollment", name: "Enrollment", icon: "🎓" },
        { id: "social", name: "Social Media", icon: "📱" },
    ];

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-gray-900">
                    Settings Management
                </h1>
                <p className="text-gray-600">
                    Manage website content and configuration
                </p>
            </div>

            {message && (
                <div
                    className={`p-4 rounded-lg ${
                        message.includes("successfully")
                            ? "bg-green-50 text-green-700 border border-green-200"
                            : "bg-red-50 text-red-700 border border-red-200"
                    }`}
                >
                    {message}
                </div>
            )}

            {/* Tab Navigation */}
            <div className="border-b border-gray-200">
                <nav className="-mb-px flex space-x-8">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`py-2 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 ${
                                activeTab === tab.id
                                    ? "border-blue-500 text-blue-600"
                                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                            }`}
                        >
                            <span>{tab.icon}</span>
                            <span>{tab.name}</span>
                        </button>
                    ))}
                </nav>
            </div>

            {/* Tab Content */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                {activeTab === "general" && (
                    <div className="space-y-6">
                        <h3 className="text-lg font-semibold text-gray-900">
                            General Settings
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    School Name
                                </label>
                                <input
                                    type="text"
                                    value={settings.general?.school_name || ""}
                                    onChange={(e) =>
                                        updateSetting(
                                            "general",
                                            "school_name",
                                            e.target.value
                                        )
                                    }
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    School Tagline
                                </label>
                                <input
                                    type="text"
                                    value={settings.general?.tagline || ""}
                                    onChange={(e) =>
                                        updateSetting(
                                            "general",
                                            "tagline",
                                            e.target.value
                                        )
                                    }
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                School Description
                            </label>
                            <textarea
                                value={settings.general?.description || ""}
                                onChange={(e) =>
                                    updateSetting(
                                        "general",
                                        "description",
                                        e.target.value
                                    )
                                }
                                rows={4}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Academic Year
                                </label>
                                <input
                                    type="text"
                                    value={
                                        settings.general?.academic_year || ""
                                    }
                                    onChange={(e) =>
                                        updateSetting(
                                            "general",
                                            "academic_year",
                                            e.target.value
                                        )
                                    }
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    placeholder="2024-2025"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    School Logo URL
                                </label>
                                <input
                                    type="url"
                                    value={settings.general?.logo_url || ""}
                                    onChange={(e) =>
                                        updateSetting(
                                            "general",
                                            "logo_url",
                                            e.target.value
                                        )
                                    }
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                />
                            </div>
                        </div>

                        <div className="flex justify-end">
                            <button
                                onClick={() => handleSave("general")}
                                disabled={saving}
                                className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-lg transition-all duration-200 disabled:opacity-50"
                            >
                                {saving ? "Saving..." : "Save General Settings"}
                            </button>
                        </div>
                    </div>
                )}

                {activeTab === "about" && (
                    <div className="space-y-6">
                        <h3 className="text-lg font-semibold text-gray-900">
                            About Us Content
                        </h3>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                School History
                            </label>
                            <textarea
                                value={settings.about?.history || ""}
                                onChange={(e) =>
                                    updateSetting(
                                        "about",
                                        "history",
                                        e.target.value
                                    )
                                }
                                rows={6}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                placeholder="Enter the school's history..."
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Mission Statement
                            </label>
                            <textarea
                                value={settings.about?.mission || ""}
                                onChange={(e) =>
                                    updateSetting(
                                        "about",
                                        "mission",
                                        e.target.value
                                    )
                                }
                                rows={4}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                placeholder="Enter the school's mission statement..."
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Vision Statement
                            </label>
                            <textarea
                                value={settings.about?.vision || ""}
                                onChange={(e) =>
                                    updateSetting(
                                        "about",
                                        "vision",
                                        e.target.value
                                    )
                                }
                                rows={4}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                placeholder="Enter the school's vision statement..."
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                School Hymn
                            </label>
                            <textarea
                                value={settings.about?.hymn || ""}
                                onChange={(e) =>
                                    updateSetting(
                                        "about",
                                        "hymn",
                                        e.target.value
                                    )
                                }
                                rows={8}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                placeholder="Enter the school hymn lyrics..."
                            />
                        </div>

                        <div className="flex justify-end">
                            <button
                                onClick={() => handleSave("about")}
                                disabled={saving}
                                className="px-6 py-2 bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700 text-white rounded-lg transition-all duration-200 disabled:opacity-50"
                            >
                                {saving ? "Saving..." : "Save About Us Content"}
                            </button>
                        </div>
                    </div>
                )}

                {activeTab === "contact" && (
                    <div className="space-y-6">
                        <h3 className="text-lg font-semibold text-gray-900">
                            Contact Information
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Phone Number
                                </label>
                                <input
                                    type="tel"
                                    value={settings.contact?.phone || ""}
                                    onChange={(e) =>
                                        updateSetting(
                                            "contact",
                                            "phone",
                                            e.target.value
                                        )
                                    }
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Email Address
                                </label>
                                <input
                                    type="email"
                                    value={settings.contact?.email || ""}
                                    onChange={(e) =>
                                        updateSetting(
                                            "contact",
                                            "email",
                                            e.target.value
                                        )
                                    }
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Address
                            </label>
                            <textarea
                                value={settings.contact?.address || ""}
                                onChange={(e) =>
                                    updateSetting(
                                        "contact",
                                        "address",
                                        e.target.value
                                    )
                                }
                                rows={3}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Office Hours
                                </label>
                                <input
                                    type="text"
                                    value={settings.contact?.office_hours || ""}
                                    onChange={(e) =>
                                        updateSetting(
                                            "contact",
                                            "office_hours",
                                            e.target.value
                                        )
                                    }
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    placeholder="Monday-Friday: 7:00 AM - 5:00 PM"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Google Maps URL
                                </label>
                                <input
                                    type="url"
                                    value={settings.contact?.maps_url || ""}
                                    onChange={(e) =>
                                        updateSetting(
                                            "contact",
                                            "maps_url",
                                            e.target.value
                                        )
                                    }
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                />
                            </div>
                        </div>

                        <div className="flex justify-end">
                            <button
                                onClick={() => handleSave("contact")}
                                disabled={saving}
                                className="px-6 py-2 bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 text-white rounded-lg transition-all duration-200 disabled:opacity-50"
                            >
                                {saving
                                    ? "Saving..."
                                    : "Save Contact Information"}
                            </button>
                        </div>
                    </div>
                )}

                {activeTab === "enrollment" && (
                    <div className="space-y-6">
                        <h3 className="text-lg font-semibold text-gray-900">
                            Enrollment Information
                        </h3>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Enrollment Overview
                            </label>
                            <textarea
                                value={settings.enrollment?.overview || ""}
                                onChange={(e) =>
                                    updateSetting(
                                        "enrollment",
                                        "overview",
                                        e.target.value
                                    )
                                }
                                rows={4}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                placeholder="Enter enrollment overview..."
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Requirements
                            </label>
                            <textarea
                                value={settings.enrollment?.requirements || ""}
                                onChange={(e) =>
                                    updateSetting(
                                        "enrollment",
                                        "requirements",
                                        e.target.value
                                    )
                                }
                                rows={6}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                placeholder="Enter enrollment requirements..."
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Enrollment Process
                            </label>
                            <textarea
                                value={settings.enrollment?.process || ""}
                                onChange={(e) =>
                                    updateSetting(
                                        "enrollment",
                                        "process",
                                        e.target.value
                                    )
                                }
                                rows={6}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                placeholder="Enter enrollment process steps..."
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Frequently Asked Questions
                            </label>
                            <textarea
                                value={settings.enrollment?.faq || ""}
                                onChange={(e) =>
                                    updateSetting(
                                        "enrollment",
                                        "faq",
                                        e.target.value
                                    )
                                }
                                rows={8}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                placeholder="Enter FAQ content..."
                            />
                        </div>

                        <div className="flex justify-end">
                            <button
                                onClick={() => handleSave("enrollment")}
                                disabled={saving}
                                className="px-6 py-2 bg-gradient-to-r from-yellow-600 to-orange-600 hover:from-yellow-700 hover:to-orange-700 text-white rounded-lg transition-all duration-200 disabled:opacity-50"
                            >
                                {saving
                                    ? "Saving..."
                                    : "Save Enrollment Information"}
                            </button>
                        </div>
                    </div>
                )}

                {activeTab === "social" && (
                    <div className="space-y-6">
                        <h3 className="text-lg font-semibold text-gray-900">
                            Social Media Links
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Facebook URL
                                </label>
                                <input
                                    type="url"
                                    value={settings.social?.facebook || ""}
                                    onChange={(e) =>
                                        updateSetting(
                                            "social",
                                            "facebook",
                                            e.target.value
                                        )
                                    }
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Twitter/X URL
                                </label>
                                <input
                                    type="url"
                                    value={settings.social?.twitter || ""}
                                    onChange={(e) =>
                                        updateSetting(
                                            "social",
                                            "twitter",
                                            e.target.value
                                        )
                                    }
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Instagram URL
                                </label>
                                <input
                                    type="url"
                                    value={settings.social?.instagram || ""}
                                    onChange={(e) =>
                                        updateSetting(
                                            "social",
                                            "instagram",
                                            e.target.value
                                        )
                                    }
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    YouTube URL
                                </label>
                                <input
                                    type="url"
                                    value={settings.social?.youtube || ""}
                                    onChange={(e) =>
                                        updateSetting(
                                            "social",
                                            "youtube",
                                            e.target.value
                                        )
                                    }
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                />
                            </div>
                        </div>

                        <div className="flex justify-end">
                            <button
                                onClick={() => handleSave("social")}
                                disabled={saving}
                                className="px-6 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white rounded-lg transition-all duration-200 disabled:opacity-50"
                            >
                                {saving
                                    ? "Saving..."
                                    : "Save Social Media Links"}
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default SettingsManagement;
