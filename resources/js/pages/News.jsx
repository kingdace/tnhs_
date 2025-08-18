import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const News = () => {
    const [news, setNews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [activeTab, setActiveTab] = useState("all");
    const [searchTerm, setSearchTerm] = useState("");

    useEffect(() => {
        fetchNews();
    }, []);

    const fetchNews = async () => {
        try {
            setLoading(true);
            setError(null);

            const response = await fetch("/api/news", {
                headers: {
                    "Content-Type": "application/json",
                },
            });

            if (response.ok) {
                const data = await response.json();
                setNews(data);
            } else {
                setError("Failed to fetch news");
            }
        } catch (error) {
            console.error("Error fetching news:", error);
            setError("Network error. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const filteredNews = news.filter((item) => {
        const matchesTab = activeTab === "all" || item.type === activeTab;
        const matchesSearch =
            item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.content.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesTab && matchesSearch;
    });

    const getCategoryColor = (category) => {
        switch (category) {
            case "urgent":
                return "bg-red-500";
            case "academic":
                return "bg-blue-500";
            case "sports":
                return "bg-green-500";
            case "cultural":
                return "bg-purple-500";
            case "community":
                return "bg-orange-500";
            default:
                return "bg-gray-500";
        }
    };

    const getCategoryText = (category) => {
        return category.charAt(0).toUpperCase() + category.slice(1);
    };

    const getTypeIcon = (type) => {
        switch (type) {
            case "announcement":
                return "📢";
            case "news":
                return "📰";
            case "latest_news":
                return "🆕";
            case "upcoming_news":
                return "⏰";
            default:
                return "📄";
        }
    };

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
        });
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 py-12">
                <div className="max-w-6xl mx-auto px-4">
                    <div className="text-center">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                        <p className="mt-4 text-gray-600">Loading news...</p>
                    </div>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-gray-50 py-12">
                <div className="max-w-6xl mx-auto px-4">
                    <div className="text-center">
                        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                            <p>{error}</p>
                            <button
                                onClick={fetchNews}
                                className="mt-2 bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
                            >
                                Try Again
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
                <div className="max-w-6xl mx-auto px-4">
                    <div className="text-center">
                        <h1 className="text-4xl md:text-5xl font-bold mb-4">
                            News & Announcements
                        </h1>
                        <p className="text-xl text-blue-100 max-w-2xl mx-auto">
                            Stay updated with the latest news, announcements,
                            and important information from Taft National High
                            School
                        </p>
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="max-w-6xl mx-auto px-4 py-12">
                {/* Search and Filter */}
                <div className="mb-8">
                    <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                        {/* Search */}
                        <div className="relative flex-1 max-w-md">
                            <input
                                type="text"
                                placeholder="Search news..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                            <svg
                                className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                                />
                            </svg>
                        </div>

                        {/* Filter Tabs */}
                        <div className="flex flex-wrap gap-2">
                            {[
                                "all",
                                "news",
                                "announcement",
                                "latest_news",
                                "upcoming_news",
                            ].map((tab) => (
                                <button
                                    key={tab}
                                    onClick={() => setActiveTab(tab)}
                                    className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                                        activeTab === tab
                                            ? "bg-blue-600 text-white shadow-lg"
                                            : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
                                    }`}
                                >
                                    {tab === "all"
                                        ? "All"
                                        : tab === "latest_news"
                                        ? "Latest"
                                        : tab === "upcoming_news"
                                        ? "Upcoming"
                                        : tab.charAt(0).toUpperCase() +
                                          tab.slice(1)}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* News Grid */}
                {filteredNews.length === 0 ? (
                    <div className="text-center py-12">
                        <div className="text-gray-400 text-6xl mb-4">📰</div>
                        <h3 className="text-xl font-semibold text-gray-600 mb-2">
                            No news found
                        </h3>
                        <p className="text-gray-500">
                            {searchTerm
                                ? "Try adjusting your search terms."
                                : "Check back later for updates."}
                        </p>
                    </div>
                ) : (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredNews.map((item) => (
                            <div
                                key={item.id}
                                className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group"
                            >
                                {/* Image */}
                                {item.image_url && (
                                    <div className="relative h-48 overflow-hidden">
                                        <img
                                            src={item.image_url}
                                            alt={item.title}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                        />
                                        <div className="absolute top-4 left-4">
                                            <span
                                                className={`px-2 py-1 rounded-full text-xs font-medium text-white ${getCategoryColor(
                                                    item.category
                                                )}`}
                                            >
                                                {getCategoryText(item.category)}
                                            </span>
                                        </div>
                                    </div>
                                )}

                                {/* Content */}
                                <div className="p-6">
                                    {/* Header */}
                                    <div className="flex items-center justify-between mb-3">
                                        <div className="flex items-center space-x-2">
                                            <span className="text-2xl">
                                                {getTypeIcon(item.type)}
                                            </span>
                                            <span className="text-sm text-gray-500 font-medium">
                                                {item.type === "announcement"
                                                    ? "Announcement"
                                                    : "News"}
                                            </span>
                                        </div>
                                        <span className="text-xs text-gray-400">
                                            {formatDate(item.created_at)}
                                        </span>
                                    </div>

                                    {/* Title */}
                                    <h3 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-2">
                                        {item.title}
                                    </h3>

                                    {/* Excerpt */}
                                    <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                                        {item.excerpt ||
                                            item.content.substring(0, 150) +
                                                "..."}
                                    </p>

                                    {/* Footer */}
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center space-x-2">
                                            <span className="text-xs text-gray-500">
                                                By {item.author || "Admin"}
                                            </span>
                                            {item.featured && (
                                                <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs rounded-full">
                                                    Featured
                                                </span>
                                            )}
                                        </div>
                                        <button className="text-blue-600 hover:text-blue-800 font-medium text-sm flex items-center">
                                            Read More
                                            <svg
                                                className="w-4 h-4 ml-1"
                                                fill="currentColor"
                                                viewBox="0 0 20 20"
                                            >
                                                <path
                                                    fillRule="evenodd"
                                                    d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                                                    clipRule="evenodd"
                                                />
                                            </svg>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Back to Home */}
                <div className="text-center mt-12">
                    <Link
                        to="/"
                        className="inline-flex items-center bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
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
                        Back to Home
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default News;
