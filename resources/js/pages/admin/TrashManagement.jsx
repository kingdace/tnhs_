import React, { useState, useEffect } from "react";

const TrashManagement = () => {
    const [trashedItems, setTrashedItems] = useState({
        news: [],
        events: [],
        faculty: [],
        media: [],
    });
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState("news");
    const [message, setMessage] = useState("");

    useEffect(() => {
        fetchTrashedItems();
    }, []);

    const fetchTrashedItems = async () => {
        try {
            setLoading(true);
            const [newsResponse, eventsResponse] = await Promise.all([
                fetch("/api/admin/news/trash", {
                    headers: {
                        "Content-Type": "application/json",
                        "X-CSRF-TOKEN": document
                            .querySelector('meta[name="csrf-token"]')
                            .getAttribute("content"),
                    },
                }),
                fetch("/api/admin/events/trash", {
                    headers: {
                        "Content-Type": "application/json",
                        "X-CSRF-TOKEN": document
                            .querySelector('meta[name="csrf-token"]')
                            .getAttribute("content"),
                    },
                }),
            ]);

            if (newsResponse.ok) {
                const newsData = await newsResponse.json();
                setTrashedItems((prev) => ({ ...prev, news: newsData }));
            }

            if (eventsResponse.ok) {
                const eventsData = await eventsResponse.json();
                setTrashedItems((prev) => ({ ...prev, events: eventsData }));
            }
        } catch (error) {
            console.error("Failed to fetch trashed items:", error);
        } finally {
            setLoading(false);
        }
    };

    const restoreItem = async (type, id) => {
        try {
            const response = await fetch(`/api/admin/${type}/${id}/restore`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "X-CSRF-TOKEN": document
                        .querySelector('meta[name="csrf-token"]')
                        .getAttribute("content"),
                },
            });

            if (response.ok) {
                setMessage(
                    `${
                        type.charAt(0).toUpperCase() + type.slice(1)
                    } restored successfully!`
                );
                fetchTrashedItems();
                setTimeout(() => setMessage(""), 3000);
            }
        } catch (error) {
            console.error("Failed to restore item:", error);
            setMessage("Failed to restore item");
            setTimeout(() => setMessage(""), 3000);
        }
    };

    const permanentlyDelete = async (type, id) => {
        if (
            window.confirm(
                "Are you sure you want to permanently delete this item? This action cannot be undone."
            )
        ) {
            try {
                const response = await fetch(
                    `/api/admin/${type}/${id}/force-delete`,
                    {
                        method: "DELETE",
                        headers: {
                            "Content-Type": "application/json",
                            "X-CSRF-TOKEN": document
                                .querySelector('meta[name="csrf-token"]')
                                .getAttribute("content"),
                        },
                    }
                );

                if (response.ok) {
                    setMessage("Item permanently deleted");
                    fetchTrashedItems();
                    setTimeout(() => setMessage(""), 3000);
                }
            } catch (error) {
                console.error("Failed to delete item:", error);
                setMessage("Failed to delete item");
                setTimeout(() => setMessage(""), 3000);
            }
        }
    };

    const getTypeIcon = (type) => {
        switch (type) {
            case "news":
                return "📰";
            case "latest_news":
                return "🔥";
            case "upcoming_news":
                return "⏰";
            case "announcement":
                return "📢";
            case "academic":
                return "🎓";
            case "sports":
                return "⚽";
            case "cultural":
                return "🎭";
            case "other":
                return "📅";
            default:
                return "📄";
        }
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString();
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">
                        Trash Management
                    </h1>
                    <p className="text-gray-600">
                        Recover or permanently delete recently deleted items
                    </p>
                </div>
                <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                    <span className="text-sm text-red-600 font-medium">
                        Recently Deleted
                    </span>
                </div>
            </div>

            {message && (
                <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg">
                    {message}
                </div>
            )}

            {/* Tab Navigation */}
            <div className="border-b border-gray-200">
                <nav className="-mb-px flex space-x-8">
                    <button
                        onClick={() => setActiveTab("news")}
                        className={`py-2 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 ${
                            activeTab === "news"
                                ? "border-red-500 text-red-600"
                                : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                        }`}
                    >
                        <span>🗑️</span>
                        <span>
                            News & Announcements ({trashedItems.news.length})
                        </span>
                    </button>
                    <button
                        onClick={() => setActiveTab("events")}
                        className={`py-2 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 ${
                            activeTab === "events"
                                ? "border-red-500 text-red-600"
                                : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                        }`}
                    >
                        <span>🗑️</span>
                        <span>Events ({trashedItems.events.length})</span>
                    </button>
                </nav>
            </div>

            {/* Content */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-200 bg-red-50">
                    <h2 className="text-lg font-semibold text-red-900">
                        {activeTab === "news"
                            ? "Deleted News & Announcements"
                            : "Deleted Events"}
                    </h2>
                </div>

                <div className="overflow-x-auto">
                    {activeTab === "news" && (
                        <div>
                            {trashedItems.news.length > 0 ? (
                                <div className="divide-y divide-gray-200">
                                    {trashedItems.news.map((item) => (
                                        <div
                                            key={item.id}
                                            className="p-6 hover:bg-gray-50 transition-colors"
                                        >
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center space-x-4">
                                                    <div className="p-2 bg-red-100 rounded-lg">
                                                        <span className="text-xl">
                                                            {getTypeIcon(
                                                                item.type
                                                            )}
                                                        </span>
                                                    </div>
                                                    <div>
                                                        <h3 className="text-lg font-medium text-gray-900">
                                                            {item.title}
                                                        </h3>
                                                        <p className="text-sm text-gray-500">
                                                            {item.type} •
                                                            Deleted on{" "}
                                                            {formatDate(
                                                                item.deleted_at
                                                            )}
                                                        </p>
                                                        {item.excerpt && (
                                                            <p className="text-sm text-gray-600 mt-1">
                                                                {item.excerpt.substring(
                                                                    0,
                                                                    100
                                                                )}
                                                                ...
                                                            </p>
                                                        )}
                                                    </div>
                                                </div>
                                                <div className="flex items-center space-x-2">
                                                    <button
                                                        onClick={() =>
                                                            restoreItem(
                                                                "news",
                                                                item.id
                                                            )
                                                        }
                                                        className="px-3 py-1 bg-green-100 text-green-700 rounded-md hover:bg-green-200 transition-colors text-sm font-medium"
                                                    >
                                                        🔄 Restore
                                                    </button>
                                                    <button
                                                        onClick={() =>
                                                            permanentlyDelete(
                                                                "news",
                                                                item.id
                                                            )
                                                        }
                                                        className="px-3 py-1 bg-red-100 text-red-700 rounded-md hover:bg-red-200 transition-colors text-sm font-medium"
                                                    >
                                                        🗑️ Delete Permanently
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-12">
                                    <div className="text-gray-400 text-6xl mb-4">
                                        🗑️
                                    </div>
                                    <h3 className="text-lg font-medium text-gray-900 mb-2">
                                        No deleted news items
                                    </h3>
                                    <p className="text-gray-500">
                                        Deleted news and announcements will
                                        appear here
                                    </p>
                                </div>
                            )}
                        </div>
                    )}

                    {activeTab === "events" && (
                        <div>
                            {trashedItems.events.length > 0 ? (
                                <div className="divide-y divide-gray-200">
                                    {trashedItems.events.map((item) => (
                                        <div
                                            key={item.id}
                                            className="p-6 hover:bg-gray-50 transition-colors"
                                        >
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center space-x-4">
                                                    <div className="p-2 bg-red-100 rounded-lg">
                                                        <span className="text-xl">
                                                            {getTypeIcon(
                                                                item.type
                                                            )}
                                                        </span>
                                                    </div>
                                                    <div>
                                                        <h3 className="text-lg font-medium text-gray-900">
                                                            {item.title}
                                                        </h3>
                                                        <p className="text-sm text-gray-500">
                                                            {item.type} •{" "}
                                                            {item.location} •
                                                            Deleted on{" "}
                                                            {formatDate(
                                                                item.deleted_at
                                                            )}
                                                        </p>
                                                        <p className="text-sm text-gray-600 mt-1">
                                                            {formatDate(
                                                                item.start_date
                                                            )}{" "}
                                                            -{" "}
                                                            {formatDate(
                                                                item.end_date
                                                            )}
                                                        </p>
                                                    </div>
                                                </div>
                                                <div className="flex items-center space-x-2">
                                                    <button
                                                        onClick={() =>
                                                            restoreItem(
                                                                "events",
                                                                item.id
                                                            )
                                                        }
                                                        className="px-3 py-1 bg-green-100 text-green-700 rounded-md hover:bg-green-200 transition-colors text-sm font-medium"
                                                    >
                                                        🔄 Restore
                                                    </button>
                                                    <button
                                                        onClick={() =>
                                                            permanentlyDelete(
                                                                "events",
                                                                item.id
                                                            )
                                                        }
                                                        className="px-3 py-1 bg-red-100 text-red-700 rounded-md hover:bg-red-200 transition-colors text-sm font-medium"
                                                    >
                                                        🗑️ Delete Permanently
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-12">
                                    <div className="text-gray-400 text-6xl mb-4">
                                        🗑️
                                    </div>
                                    <h3 className="text-lg font-medium text-gray-900 mb-2">
                                        No deleted events
                                    </h3>
                                    <p className="text-gray-500">
                                        Deleted events will appear here
                                    </p>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default TrashManagement;
