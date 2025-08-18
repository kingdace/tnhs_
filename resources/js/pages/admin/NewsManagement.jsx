import React, { useState, useEffect } from "react";

const NewsManagement = () => {
    const [news, setNews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editingNews, setEditingNews] = useState(null);
    const [activeTab, setActiveTab] = useState("all"); // all, news, announcements
    const [formData, setFormData] = useState({
        title: "",
        content: "",
        excerpt: "",
        type: "news", // news, announcement
        category: "general", // general, academic, sports, cultural, community, urgent
        priority: "normal", // normal, high, urgent (for announcements)
        image_url: "",
        image_file: null, // For file uploads
        image_preview: null, // For preview
        author: "",
        is_published: true,
        featured: false,
        expiry_date: "", // for announcements
    });

    useEffect(() => {
        fetchNews();
    }, []);

    const fetchNews = async () => {
        try {
            console.log("Fetching news...");
            const response = await fetch("/api/admin/news", {
                headers: {
                    "Content-Type": "application/json",
                    "X-CSRF-TOKEN":
                        document
                            .querySelector('meta[name="csrf-token"]')
                            ?.getAttribute("content") || "test",
                },
            });
            if (response.ok) {
                const data = await response.json();
                console.log("Fetched news data:", data);
                setNews(data);
            } else {
                console.error("Failed to fetch news, status:", response.status);
                // Try without CSRF token as fallback
                const fallbackResponse = await fetch("/api/admin/news");
                if (fallbackResponse.ok) {
                    const fallbackData = await fallbackResponse.json();
                    console.log("Fetched news data (fallback):", fallbackData);
                    setNews(fallbackData);
                }
            }
        } catch (error) {
            console.error("Failed to fetch news:", error);
            // Try without CSRF token as fallback
            try {
                const fallbackResponse = await fetch("/api/admin/news");
                if (fallbackResponse.ok) {
                    const fallbackData = await fallbackResponse.json();
                    console.log("Fetched news data (fallback):", fallbackData);
                    setNews(fallbackData);
                }
            } catch (fallbackError) {
                console.error("Fallback fetch also failed:", fallbackError);
            }
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        console.log("Form submitted with data:", formData);

        // Show loading state
        const submitButton = e.target.querySelector('button[type="submit"]');
        const originalText = submitButton.textContent;
        submitButton.textContent = "Adding...";
        submitButton.disabled = true;

        try {
            const url = editingNews
                ? `/api/admin/news/${editingNews.id}`
                : "/api/admin/news";
            const method = editingNews ? "PUT" : "POST";

            console.log("Sending request to:", url, "with method:", method);

            // Simplified - always use JSON, no image handling for now
            const jsonData = {
                title: formData.title,
                content: formData.content,
                excerpt: formData.excerpt,
                type: formData.type,
                category: formData.category,
                priority: formData.priority,
                author: formData.author,
                is_published: formData.is_published,
                featured: formData.featured,
                expiry_date: formData.expiry_date,
            };

            console.log("Sending JSON data:", jsonData);

            const response = await fetch(url, {
                method,
                headers: {
                    "Content-Type": "application/json",
                    "X-CSRF-TOKEN":
                        document
                            .querySelector('meta[name="csrf-token"]')
                            ?.getAttribute("content") || "test",
                },
                body: JSON.stringify(jsonData),
            });

            console.log("Response status:", response.status);
            console.log("Response headers:", response.headers);

            if (response.ok) {
                const result = await response.json();
                console.log("Success:", result);

                // Show success message
                alert("✅ Announcement added successfully!");

                setShowModal(false);
                setEditingNews(null);
                setFormData({
                    title: "",
                    content: "",
                    excerpt: "",
                    type: "news",
                    category: "general",
                    priority: "normal",
                    image_url: "",
                    image_file: null,
                    image_preview: null,
                    author: "",
                    is_published: true,
                    featured: false,
                    expiry_date: "",
                });

                // Force refresh immediately
                console.log("Refreshing news list...");

                // Try multiple refresh methods
                try {
                    await fetchNews();
                } catch (error) {
                    console.error(
                        "FetchNews failed, trying direct fetch:",
                        error
                    );
                    // Direct fetch as backup
                    const refreshResponse = await fetch("/api/admin/news");
                    if (refreshResponse.ok) {
                        const refreshData = await refreshResponse.json();
                        console.log("Direct fetch successful:", refreshData);
                        setNews(refreshData);
                    }
                }

                // Force a second refresh after a short delay
                setTimeout(async () => {
                    console.log("Second refresh attempt...");
                    try {
                        const secondResponse = await fetch("/api/admin/news");
                        if (secondResponse.ok) {
                            const secondData = await secondResponse.json();
                            console.log(
                                "Second refresh successful:",
                                secondData
                            );
                            setNews(secondData);
                        }
                    } catch (secondError) {
                        console.error("Second refresh failed:", secondError);
                    }
                }, 1000);
            } else {
                const errorData = await response.json();
                console.error("Error response:", errorData);
                alert(
                    "❌ Failed to save: " +
                        (errorData.message || "Unknown error")
                );
            }
        } catch (error) {
            console.error("Failed to save news:", error);
            alert("❌ Network error: " + error.message);
        } finally {
            // Reset button
            submitButton.textContent = originalText;
            submitButton.disabled = false;
        }
    };

    const handleEdit = (newsItem) => {
        setEditingNews(newsItem);
        setFormData({
            title: newsItem.title,
            content: newsItem.content,
            excerpt: newsItem.excerpt || "",
            type: newsItem.type,
            category: newsItem.category || "general",
            priority: newsItem.priority || "normal",
            image_url: newsItem.image_url || "",
            author: newsItem.author || "",
            is_published: newsItem.is_published,
            featured: newsItem.featured || false,
            expiry_date: newsItem.expiry_date || "",
        });
        setShowModal(true);
    };

    const handleDelete = async (newsId) => {
        if (window.confirm("Are you sure you want to delete this item?")) {
            try {
                const response = await fetch(`/api/admin/news/${newsId}`, {
                    method: "DELETE",
                    headers: {
                        "Content-Type": "application/json",
                        "X-CSRF-TOKEN": document
                            .querySelector('meta[name="csrf-token"]')
                            .getAttribute("content"),
                    },
                });
                if (response.ok) {
                    fetchNews();
                }
            } catch (error) {
                console.error("Failed to delete news:", error);
            }
        }
    };

    const togglePublish = async (id) => {
        try {
            const response = await fetch(
                `/api/admin/news/${id}/toggle-publish`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "X-CSRF-TOKEN": document
                            .querySelector('meta[name="csrf-token"]')
                            .getAttribute("content"),
                    },
                }
            );
            if (response.ok) {
                fetchNews();
            }
        } catch (error) {
            console.error("Failed to toggle publish:", error);
        }
    };

    const toggleFeatured = async (id) => {
        try {
            const response = await fetch(
                `/api/admin/news/${id}/toggle-featured`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "X-CSRF-TOKEN": document
                            .querySelector('meta[name="csrf-token"]')
                            .getAttribute("content"),
                    },
                }
            );
            if (response.ok) {
                fetchNews();
            }
        } catch (error) {
            console.error("Failed to toggle featured:", error);
        }
    };

    // Filter news based on active tab
    const filteredNews =
        activeTab === "all"
            ? news
            : activeTab === "news"
            ? news.filter((item) => item.type !== "announcement")
            : activeTab === "announcement"
            ? news.filter((item) => item.type === "announcement")
            : news;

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
            default:
                return "📰";
        }
    };

    const getPriorityColor = (priority) => {
        switch (priority) {
            case "urgent":
                return "bg-red-100 text-red-800";
            case "high":
                return "bg-orange-100 text-orange-800";
            default:
                return "bg-blue-100 text-blue-800";
        }
    };

    const getCategoryColor = (category) => {
        switch (category) {
            case "academic":
                return "bg-green-100 text-green-800";
            case "sports":
                return "bg-purple-100 text-purple-800";
            case "cultural":
                return "bg-pink-100 text-pink-800";
            case "community":
                return "bg-indigo-100 text-indigo-800";
            case "urgent":
                return "bg-red-100 text-red-800";
            default:
                return "bg-gray-100 text-gray-800";
        }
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
                        News & Announcements Management
                    </h1>
                    <p className="text-gray-600">
                        Manage news articles and important announcements
                    </p>
                </div>
                <div className="flex space-x-3">
                    <button
                        onClick={() => {
                            console.log("Refresh button clicked");
                            fetchNews();
                        }}
                        className="bg-green-600 hover:bg-green-700 text-white px-4 py-3 rounded-lg transition-all duration-200 flex items-center space-x-2"
                    >
                        <svg
                            className="w-5 h-5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                            />
                        </svg>
                        <span>Refresh</span>
                    </button>
                    <button
                        onClick={() => {
                            console.log("Force refresh button clicked");
                            // Force immediate refresh
                            fetch("/api/admin/news")
                                .then((response) => response.json())
                                .then((data) => {
                                    console.log("Force refresh data:", data);
                                    setNews(data);
                                })
                                .catch((error) => {
                                    console.error(
                                        "Force refresh failed:",
                                        error
                                    );
                                });
                        }}
                        className="bg-red-600 hover:bg-red-700 text-white px-4 py-3 rounded-lg transition-all duration-200 flex items-center space-x-2"
                    >
                        <svg
                            className="w-5 h-5"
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
                        <span>Force Refresh</span>
                    </button>
                    <button
                        onClick={() => {
                            console.log("Add Item button clicked");
                            setShowModal(true);
                        }}
                        className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-6 py-3 rounded-lg transition-all duration-200 transform hover:scale-105 flex items-center space-x-2"
                    >
                        <svg
                            className="w-5 h-5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                            />
                        </svg>
                        <span>Add New Item</span>
                    </button>
                </div>
            </div>

            {/* Simple Statistics */}
            <div className="bg-white rounded-lg shadow p-4 border border-gray-200">
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-8">
                        <div className="text-center">
                            <p className="text-2xl font-bold text-blue-600">
                                {
                                    news.filter((item) => item.is_published)
                                        .length
                                }
                            </p>
                            <p className="text-sm text-gray-600">Published</p>
                        </div>
                        <div className="text-center">
                            <p className="text-2xl font-bold text-orange-600">
                                {
                                    news.filter((item) => !item.is_published)
                                        .length
                                }
                            </p>
                            <p className="text-sm text-gray-600">Draft</p>
                        </div>
                        <div className="text-center">
                            <p className="text-2xl font-bold text-yellow-600">
                                {news.filter((item) => item.featured).length}
                            </p>
                            <p className="text-sm text-gray-600">Featured</p>
                        </div>
                    </div>
                    <div className="text-right">
                        <p className="text-sm text-gray-500">Total Items</p>
                        <p className="text-3xl font-bold text-gray-900">
                            {news.length}
                        </p>
                    </div>
                </div>
                {/* Debug Info */}
                <div className="mt-4 p-3 bg-gray-100 rounded text-sm">
                    <p>
                        <strong>Debug Info:</strong>
                    </p>
                    <p>Loading: {loading ? "Yes" : "No"}</p>
                    <p>News Count: {news.length}</p>
                    <p>Last Updated: {new Date().toLocaleTimeString()}</p>
                </div>
            </div>

            {/* Simple Tab Navigation */}
            <div className="border-b border-gray-200">
                <nav className="-mb-px flex space-x-8">
                    <button
                        onClick={() => setActiveTab("all")}
                        className={`py-2 px-1 border-b-2 font-medium text-sm ${
                            activeTab === "all"
                                ? "border-blue-500 text-blue-600"
                                : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                        }`}
                    >
                        📋 All Items ({news.length})
                    </button>
                    <button
                        onClick={() => setActiveTab("news")}
                        className={`py-2 px-1 border-b-2 font-medium text-sm ${
                            activeTab === "news"
                                ? "border-blue-500 text-blue-600"
                                : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                        }`}
                    >
                        📰 News (
                        {
                            news.filter((item) => item.type !== "announcement")
                                .length
                        }
                        )
                    </button>
                    <button
                        onClick={() => setActiveTab("announcement")}
                        className={`py-2 px-1 border-b-2 font-medium text-sm ${
                            activeTab === "announcement"
                                ? "border-blue-500 text-blue-600"
                                : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                        }`}
                    >
                        📢 Announcements (
                        {
                            news.filter((item) => item.type === "announcement")
                                .length
                        }
                        )
                    </button>
                </nav>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
                    <h2 className="text-lg font-semibold text-gray-900">
                        {activeTab === "all"
                            ? "All Items"
                            : activeTab === "news"
                            ? "News Articles"
                            : "Announcements"}{" "}
                        ({filteredNews.length})
                    </h2>
                </div>
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Item
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Type
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Category
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Status
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Date
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {filteredNews.map((item) => (
                                <tr
                                    key={item.id}
                                    className="hover:bg-gray-50 transition-colors"
                                >
                                    <td className="px-6 py-4">
                                        <div className="flex items-center">
                                            <div className="flex-shrink-0 h-10 w-10">
                                                {item.image_url ? (
                                                    <img
                                                        src={item.image_url}
                                                        alt={item.title}
                                                        className="h-10 w-10 rounded-lg object-cover"
                                                        onError={(e) => {
                                                            e.target.style.display =
                                                                "none";
                                                            e.target.nextSibling.style.display =
                                                                "flex";
                                                        }}
                                                    />
                                                ) : null}
                                                <div
                                                    className={`h-10 w-10 rounded-lg bg-gray-100 flex items-center justify-center ${
                                                        item.image_url
                                                            ? "hidden"
                                                            : ""
                                                    }`}
                                                >
                                                    <span className="text-xl">
                                                        {getTypeIcon(item.type)}
                                                    </span>
                                                </div>
                                            </div>
                                            <div className="ml-4">
                                                <div className="text-sm font-medium text-gray-900">
                                                    {item.title}
                                                    {item.featured && (
                                                        <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-yellow-100 text-yellow-800">
                                                            ⭐ Featured
                                                        </span>
                                                    )}
                                                </div>
                                                <div className="text-sm text-gray-500">
                                                    {item.excerpt ||
                                                        item.content.substring(
                                                            0,
                                                            100
                                                        )}
                                                    ...
                                                </div>
                                                {item.author && (
                                                    <div className="text-xs text-gray-400">
                                                        By {item.author}
                                                    </div>
                                                )}
                                                {item.image_url && (
                                                    <div className="text-xs text-blue-500 mt-1">
                                                        📷 Has Image
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center space-x-2">
                                            <span className="text-lg">
                                                {getTypeIcon(item.type)}
                                            </span>
                                            <span className="text-sm font-medium text-gray-900 capitalize">
                                                {item.type}
                                            </span>
                                        </div>
                                        {item.type === "announcement" &&
                                            item.priority && (
                                                <span
                                                    className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full mt-1 ${getPriorityColor(
                                                        item.priority
                                                    )}`}
                                                >
                                                    {item.priority.toUpperCase()}
                                                </span>
                                            )}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span
                                            className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getCategoryColor(
                                                item.category
                                            )}`}
                                        >
                                            {item.category}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span
                                            className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                                item.is_published
                                                    ? "bg-green-100 text-green-800"
                                                    : "bg-red-100 text-red-800"
                                            }`}
                                        >
                                            {item.is_published
                                                ? "Published"
                                                : "Draft"}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        {new Date(
                                            item.created_at
                                        ).toLocaleDateString()}
                                        {item.expiry_date && (
                                            <div className="text-xs text-orange-600">
                                                Expires:{" "}
                                                {new Date(
                                                    item.expiry_date
                                                ).toLocaleDateString()}
                                            </div>
                                        )}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                        <div className="flex space-x-2">
                                            <button
                                                onClick={() => handleEdit(item)}
                                                className="text-blue-600 hover:text-blue-900 p-1 rounded hover:bg-blue-50 transition-colors"
                                                title="Edit"
                                            >
                                                <svg
                                                    className="w-4 h-4"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth={2}
                                                        d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                                                    />
                                                </svg>
                                            </button>
                                            <button
                                                onClick={() =>
                                                    togglePublish(item.id)
                                                }
                                                className={`p-1 rounded transition-colors ${
                                                    item.is_published
                                                        ? "text-red-600 hover:text-red-900 hover:bg-red-50"
                                                        : "text-green-600 hover:text-green-900 hover:bg-green-50"
                                                }`}
                                                title={
                                                    item.is_published
                                                        ? "Unpublish"
                                                        : "Publish"
                                                }
                                            >
                                                <svg
                                                    className="w-4 h-4"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth={2}
                                                        d={
                                                            item.is_published
                                                                ? "M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21"
                                                                : "M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                                                        }
                                                    />
                                                </svg>
                                            </button>
                                            <button
                                                onClick={() =>
                                                    toggleFeatured(item.id)
                                                }
                                                className={`p-1 rounded transition-colors ${
                                                    item.featured
                                                        ? "text-yellow-600 hover:text-yellow-900 hover:bg-yellow-50"
                                                        : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                                                }`}
                                                title={
                                                    item.featured
                                                        ? "Unfeature"
                                                        : "Feature"
                                                }
                                            >
                                                <svg
                                                    className="w-4 h-4"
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
                                            </button>
                                            <button
                                                onClick={() =>
                                                    handleDelete(item.id)
                                                }
                                                className="text-red-600 hover:text-red-900 p-1 rounded hover:bg-red-50 transition-colors"
                                                title="Delete"
                                            >
                                                <svg
                                                    className="w-4 h-4"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth={2}
                                                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                                                    />
                                                </svg>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Add/Edit Modal */}
            {showModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-xl shadow-xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
                        <div className="p-6 border-b border-gray-200">
                            <div className="flex items-center justify-between">
                                <h3 className="text-xl font-semibold text-gray-900">
                                    {editingNews ? "Edit Item" : "Add New Item"}
                                </h3>
                                <button
                                    onClick={() => {
                                        setShowModal(false);
                                        setEditingNews(null);
                                        setFormData({
                                            title: "",
                                            content: "",
                                            excerpt: "",
                                            type: "news",
                                            category: "general",
                                            priority: "normal",
                                            image_url: "",
                                            image_file: null,
                                            image_preview: null,
                                            author: "",
                                            is_published: true,
                                            featured: false,
                                            expiry_date: "",
                                        });
                                    }}
                                    className="text-gray-400 hover:text-gray-600"
                                >
                                    <svg
                                        className="w-6 h-6"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M6 18L18 6M6 6l12 12"
                                        />
                                    </svg>
                                </button>
                            </div>
                        </div>

                        <form onSubmit={handleSubmit} className="p-6 space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Type
                                    </label>
                                    <select
                                        value={formData.type}
                                        onChange={(e) =>
                                            setFormData({
                                                ...formData,
                                                type: e.target.value,
                                            })
                                        }
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    >
                                        <option value="news">
                                            📰 News Article
                                        </option>
                                        <option value="latest_news">
                                            🔥 Latest News
                                        </option>
                                        <option value="upcoming_news">
                                            ⏰ Upcoming News
                                        </option>
                                        <option value="announcement">
                                            📢 Announcement
                                        </option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Category
                                    </label>
                                    <select
                                        value={formData.category}
                                        onChange={(e) =>
                                            setFormData({
                                                ...formData,
                                                category: e.target.value,
                                            })
                                        }
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    >
                                        <option value="general">General</option>
                                        <option value="academic">
                                            Academic
                                        </option>
                                        <option value="sports">Sports</option>
                                        <option value="cultural">
                                            Cultural
                                        </option>
                                        <option value="community">
                                            Community
                                        </option>
                                        <option value="urgent">Urgent</option>
                                    </select>
                                </div>
                            </div>

                            {formData.type === "announcement" && (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Priority
                                        </label>
                                        <select
                                            value={formData.priority}
                                            onChange={(e) =>
                                                setFormData({
                                                    ...formData,
                                                    priority: e.target.value,
                                                })
                                            }
                                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                        >
                                            <option value="normal">
                                                Normal
                                            </option>
                                            <option value="high">High</option>
                                            <option value="urgent">
                                                Urgent
                                            </option>
                                        </select>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Expiry Date (Optional)
                                        </label>
                                        <input
                                            type="date"
                                            value={formData.expiry_date}
                                            onChange={(e) =>
                                                setFormData({
                                                    ...formData,
                                                    expiry_date: e.target.value,
                                                })
                                            }
                                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                        />
                                    </div>
                                </div>
                            )}

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Title
                                </label>
                                <input
                                    type="text"
                                    value={formData.title}
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            title: e.target.value,
                                        })
                                    }
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Excerpt (Brief summary)
                                </label>
                                <textarea
                                    value={formData.excerpt}
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            excerpt: e.target.value,
                                        })
                                    }
                                    rows={2}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    placeholder="Brief summary for display..."
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Content
                                </label>
                                <textarea
                                    value={formData.content}
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            content: e.target.value,
                                        })
                                    }
                                    rows={6}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    required
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Author
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.author}
                                        onChange={(e) =>
                                            setFormData({
                                                ...formData,
                                                author: e.target.value,
                                            })
                                        }
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                        placeholder="Author name"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Featured Image
                                    </label>
                                    <div className="flex items-center space-x-3">
                                        {/* Image Preview/Upload Area */}
                                        <div className="relative">
                                            <input
                                                type="file"
                                                accept="image/*"
                                                onChange={(e) => {
                                                    const file =
                                                        e.target.files[0];
                                                    if (file) {
                                                        const previewUrl =
                                                            URL.createObjectURL(
                                                                file
                                                            );
                                                        setFormData({
                                                            ...formData,
                                                            image_file: file,
                                                            image_preview:
                                                                previewUrl,
                                                        });
                                                    }
                                                }}
                                                className="hidden"
                                                id="image-upload"
                                            />

                                            {/* Current Image or Upload Icon */}
                                            {formData.image_preview ? (
                                                <label
                                                    htmlFor="image-upload"
                                                    className="block w-20 h-20 rounded-lg border-2 border-dashed border-gray-300 cursor-pointer hover:border-blue-400 transition-colors overflow-hidden"
                                                >
                                                    <img
                                                        src={
                                                            formData.image_preview
                                                        }
                                                        alt="Preview"
                                                        className="w-full h-full object-cover"
                                                    />
                                                </label>
                                            ) : editingNews &&
                                              editingNews.image_url ? (
                                                <label
                                                    htmlFor="image-upload"
                                                    className="block w-20 h-20 rounded-lg border-2 border-dashed border-gray-300 cursor-pointer hover:border-blue-400 transition-colors overflow-hidden"
                                                >
                                                    <img
                                                        src={
                                                            editingNews.image_url
                                                        }
                                                        alt="Current"
                                                        className="w-full h-full object-cover"
                                                    />
                                                </label>
                                            ) : (
                                                <label
                                                    htmlFor="image-upload"
                                                    className="flex flex-col items-center justify-center w-20 h-20 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-blue-400 hover:bg-blue-50 transition-colors"
                                                >
                                                    <svg
                                                        className="w-6 h-6 text-gray-400 mb-1"
                                                        fill="none"
                                                        stroke="currentColor"
                                                        viewBox="0 0 24 24"
                                                    >
                                                        <path
                                                            strokeLinecap="round"
                                                            strokeLinejoin="round"
                                                            strokeWidth="2"
                                                            d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                                                        />
                                                    </svg>
                                                    <span className="text-xs text-gray-500">
                                                        Add
                                                    </span>
                                                </label>
                                            )}
                                        </div>

                                        {/* Image Info and Actions */}
                                        <div className="flex-1">
                                            <div className="text-sm text-gray-600 mb-2">
                                                {formData.image_preview ||
                                                (editingNews &&
                                                    editingNews.image_url) ? (
                                                    <span className="text-green-600">
                                                        ✓ Image uploaded
                                                    </span>
                                                ) : (
                                                    <span className="text-gray-500">
                                                        No image selected
                                                    </span>
                                                )}
                                            </div>

                                            <div className="flex space-x-2">
                                                <label
                                                    htmlFor="image-upload"
                                                    className="px-3 py-1.5 bg-blue-500 text-white text-xs rounded-md cursor-pointer hover:bg-blue-600 transition-colors"
                                                >
                                                    {formData.image_preview ||
                                                    (editingNews &&
                                                        editingNews.image_url)
                                                        ? "Change"
                                                        : "Upload"}
                                                </label>

                                                {(formData.image_preview ||
                                                    (editingNews &&
                                                        editingNews.image_url)) && (
                                                    <button
                                                        type="button"
                                                        onClick={() => {
                                                            setFormData({
                                                                ...formData,
                                                                image_file:
                                                                    null,
                                                                image_preview:
                                                                    null,
                                                                image_url: null,
                                                            });
                                                        }}
                                                        className="px-3 py-1.5 bg-red-500 text-white text-xs rounded-md hover:bg-red-600 transition-colors"
                                                    >
                                                        Remove
                                                    </button>
                                                )}
                                            </div>

                                            <div className="text-xs text-gray-400 mt-1">
                                                PNG, JPG, GIF • Max 10MB
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Status
                                    </label>
                                    <select
                                        value={formData.is_published}
                                        onChange={(e) =>
                                            setFormData({
                                                ...formData,
                                                is_published:
                                                    e.target.value === "true",
                                            })
                                        }
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    >
                                        <option value={true}>Published</option>
                                        <option value={false}>Draft</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Featured
                                    </label>
                                    <select
                                        value={formData.featured}
                                        onChange={(e) =>
                                            setFormData({
                                                ...formData,
                                                featured:
                                                    e.target.value === "true",
                                            })
                                        }
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    >
                                        <option value={false}>Normal</option>
                                        <option value={true}>Featured</option>
                                    </select>
                                </div>
                            </div>

                            <div className="flex justify-end space-x-3 pt-4">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setShowModal(false);
                                        setEditingNews(null);
                                        setFormData({
                                            title: "",
                                            content: "",
                                            excerpt: "",
                                            type: "news",
                                            category: "general",
                                            priority: "normal",
                                            image_url: "",
                                            image_file: null,
                                            image_preview: null,
                                            author: "",
                                            is_published: true,
                                            featured: false,
                                            expiry_date: "",
                                        });
                                    }}
                                    className="px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-lg transition-all duration-200"
                                >
                                    {editingNews ? "Update Item" : "Add Item"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default NewsManagement;
