import React, { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";

const NewsDetail = () => {
    const { id, type } = useParams();
    const navigate = useNavigate();
    const [article, setArticle] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchArticle = async () => {
            try {
                setLoading(true);
                const response = await fetch(`/api/news`, {
                    headers: {
                        "Content-Type": "application/json",
                    },
                });

                if (response.ok) {
                    const newsData = await response.json();
                    const foundArticle = newsData.find((item) => item.id == id);

                    if (foundArticle) {
                        setArticle(foundArticle);
                    } else {
                        setError("Article not found");
                    }
                } else {
                    setError("Failed to fetch article");
                }
            } catch (error) {
                console.error("Error fetching article:", error);
                setError("Failed to load article");
            } finally {
                setLoading(false);
            }
        };

        fetchArticle();
    }, [id]);

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                    <p className="text-gray-600">Loading article...</p>
                </div>
            </div>
        );
    }

    if (error || !article) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center max-w-md mx-auto px-4">
                    <div className="text-6xl mb-4">📰</div>
                    <h1 className="text-2xl font-bold text-gray-900 mb-2">
                        Article Not Found
                    </h1>
                    <p className="text-gray-600 mb-6">
                        {error ||
                            "The article you're looking for doesn't exist."}
                    </p>
                    <Link
                        to="/"
                        className="inline-flex items-center bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                    >
                        ← Back to Home
                    </Link>
                </div>
            </div>
        );
    }

    const getTypeColor = (type) => {
        switch (type) {
            case "announcement":
                return "bg-red-100 text-red-800";
            case "latest_news":
                return "bg-green-100 text-green-800";
            case "upcoming_news":
                return "bg-orange-100 text-orange-800";
            default:
                return "bg-blue-100 text-blue-800";
        }
    };

    const getTypeLabel = (type) => {
        switch (type) {
            case "announcement":
                return "ANNOUNCEMENT";
            case "latest_news":
                return "LATEST NEWS";
            case "upcoming_news":
                return "UPCOMING NEWS";
            default:
                return "NEWS";
        }
    };

    const getPriorityColor = (priority) => {
        switch (priority) {
            case "high":
                return "bg-red-100 text-red-800";
            case "medium":
                return "bg-yellow-100 text-yellow-800";
            default:
                return "bg-blue-100 text-blue-800";
        }
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <div className="bg-white shadow-sm border-b">
                <div className="max-w-4xl mx-auto px-4 py-4">
                    <div className="flex items-center justify-between">
                        <Link
                            to="/"
                            className="inline-flex items-center text-blue-600 hover:text-blue-700 font-semibold"
                        >
                            ← Back to Home
                        </Link>
                        <div className="flex items-center space-x-2">
                            <span
                                className={`px-3 py-1 text-xs font-semibold rounded-full ${getTypeColor(
                                    article.type
                                )}`}
                            >
                                {getTypeLabel(article.type)}
                            </span>
                            {article.priority && (
                                <span
                                    className={`px-3 py-1 text-xs font-semibold rounded-full ${getPriorityColor(
                                        article.priority
                                    )}`}
                                >
                                    {article.priority.toUpperCase()} PRIORITY
                                </span>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Article Content */}
            <div className="max-w-4xl mx-auto px-4 py-8">
                <article className="bg-white rounded-xl shadow-lg overflow-hidden">
                    {/* Article Header */}
                    <div className="p-8 border-b border-gray-200">
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center space-x-4 text-sm text-gray-500">
                                <span>
                                    📅{" "}
                                    {new Date(
                                        article.created_at
                                    ).toLocaleDateString("en-US", {
                                        year: "numeric",
                                        month: "long",
                                        day: "numeric",
                                    })}
                                </span>
                                {article.author && (
                                    <span>👤 {article.author}</span>
                                )}
                            </div>
                        </div>

                        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 leading-tight">
                            {article.title}
                        </h1>

                        {article.excerpt && (
                            <p className="text-lg text-gray-600 leading-relaxed mb-6">
                                {article.excerpt}
                            </p>
                        )}
                    </div>

                    {/* Article Image */}
                    {article.image_url && (
                        <div className="relative h-64 md:h-96 overflow-hidden">
                            <img
                                src={article.image_url}
                                alt={article.title}
                                className="w-full h-full object-cover"
                            />
                        </div>
                    )}

                    {/* Article Body */}
                    <div className="p-8">
                        <div className="prose prose-lg max-w-none">
                            <div className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                                {article.content}
                            </div>
                        </div>

                        {/* Article Footer */}
                        <div className="mt-8 pt-6 border-t border-gray-200">
                            <div className="flex items-center justify-between text-sm text-gray-500">
                                <div className="flex items-center space-x-4">
                                    <span>
                                        📅 Published:{" "}
                                        {new Date(
                                            article.created_at
                                        ).toLocaleDateString()}
                                    </span>
                                    {article.published_at && (
                                        <span>
                                            📢 Published:{" "}
                                            {new Date(
                                                article.published_at
                                            ).toLocaleDateString()}
                                        </span>
                                    )}
                                </div>
                                {article.category && (
                                    <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full">
                                        {article.category}
                                    </span>
                                )}
                            </div>
                        </div>
                    </div>
                </article>

                {/* Related Articles Section */}
                <div className="mt-8">
                    <h3 className="text-xl font-bold text-gray-900 mb-4">
                        Related Articles
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {/* This could be populated with related articles */}
                        <div className="bg-white rounded-lg shadow p-4 border-l-4 border-blue-500">
                            <p className="text-sm text-gray-600">
                                More articles coming soon...
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default NewsDetail;
