import React, { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";

const EventDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [event, setEvent] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchEvent = async () => {
            try {
                setLoading(true);
                const response = await fetch(`/api/events`, {
                    headers: {
                        "Content-Type": "application/json",
                    },
                });

                if (response.ok) {
                    const eventsData = await response.json();
                    const foundEvent = eventsData.find((item) => item.id == id);

                    if (foundEvent) {
                        setEvent(foundEvent);
                    } else {
                        setError("Event not found");
                    }
                } else {
                    setError("Failed to fetch event");
                }
            } catch (error) {
                console.error("Error fetching event:", error);
                setError("Failed to load event");
            } finally {
                setLoading(false);
            }
        };

        fetchEvent();
    }, [id]);

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
                    <p className="text-gray-600">Loading event...</p>
                </div>
            </div>
        );
    }

    if (error || !event) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center max-w-md mx-auto px-4">
                    <div className="text-6xl mb-4">📅</div>
                    <h1 className="text-2xl font-bold text-gray-900 mb-2">
                        Event Not Found
                    </h1>
                    <p className="text-gray-600 mb-6">
                        {error || "The event you're looking for doesn't exist."}
                    </p>
                    <Link
                        to="/"
                        className="inline-flex items-center bg-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-purple-700 transition-colors"
                    >
                        ← Back to Home
                    </Link>
                </div>
            </div>
        );
    }

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString("en-US", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
        });
    };

    const formatTime = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleTimeString("en-US", {
            hour: "2-digit",
            minute: "2-digit",
        });
    };

    const isUpcoming = new Date(event.start_date) > new Date();
    const isToday =
        new Date(event.start_date).toDateString() === new Date().toDateString();

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <div className="bg-white shadow-sm border-b">
                <div className="max-w-4xl mx-auto px-4 py-4">
                    <div className="flex items-center justify-between">
                        <Link
                            to="/"
                            className="inline-flex items-center text-purple-600 hover:text-purple-700 font-semibold"
                        >
                            ← Back to Home
                        </Link>
                        <div className="flex items-center space-x-2">
                            <span
                                className={`px-3 py-1 text-xs font-semibold rounded-full ${
                                    isUpcoming
                                        ? "bg-green-100 text-green-800"
                                        : "bg-gray-100 text-gray-800"
                                }`}
                            >
                                {isUpcoming ? "UPCOMING" : "PAST"} EVENT
                            </span>
                            {isToday && (
                                <span className="px-3 py-1 text-xs font-semibold rounded-full bg-red-100 text-red-800">
                                    TODAY
                                </span>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Event Content */}
            <div className="max-w-4xl mx-auto px-4 py-8">
                <article className="bg-white rounded-xl shadow-lg overflow-hidden">
                    {/* Event Header */}
                    <div className="p-8 border-b border-gray-200">
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center space-x-4 text-sm text-gray-500">
                                <span>📅 {formatDate(event.start_date)}</span>
                                <span>🕒 {formatTime(event.start_date)}</span>
                            </div>
                        </div>

                        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 leading-tight">
                            {event.title}
                        </h1>

                        {event.type && (
                            <span className="inline-block px-3 py-1 text-sm font-semibold rounded-full bg-purple-100 text-purple-800 mb-4">
                                {event.type.toUpperCase()}
                            </span>
                        )}
                    </div>

                    {/* Event Image */}
                    {event.image && (
                        <div className="relative h-64 md:h-96 overflow-hidden">
                            <img
                                src={event.image}
                                alt={event.title}
                                className="w-full h-full object-cover"
                            />
                        </div>
                    )}

                    {/* Event Details */}
                    <div className="p-8">
                        {/* Event Info Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                            <div className="bg-gray-50 rounded-lg p-6">
                                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                                    📅 Event Details
                                </h3>
                                <div className="space-y-3">
                                    <div className="flex items-center">
                                        <span className="text-gray-500 w-20">
                                            Date:
                                        </span>
                                        <span className="font-medium">
                                            {formatDate(event.start_date)}
                                        </span>
                                    </div>
                                    <div className="flex items-center">
                                        <span className="text-gray-500 w-20">
                                            Time:
                                        </span>
                                        <span className="font-medium">
                                            {formatTime(event.start_date)}
                                        </span>
                                    </div>
                                    {event.end_date && (
                                        <div className="flex items-center">
                                            <span className="text-gray-500 w-20">
                                                Ends:
                                            </span>
                                            <span className="font-medium">
                                                {formatTime(event.end_date)}
                                            </span>
                                        </div>
                                    )}
                                    <div className="flex items-center">
                                        <span className="text-gray-500 w-20">
                                            Location:
                                        </span>
                                        <span className="font-medium">
                                            {event.location || "TBA"}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-gray-50 rounded-lg p-6">
                                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                                    📍 Location & Contact
                                </h3>
                                <div className="space-y-3">
                                    <div>
                                        <span className="text-gray-500 block mb-1">
                                            Venue:
                                        </span>
                                        <span className="font-medium">
                                            {event.location ||
                                                "To be announced"}
                                        </span>
                                    </div>
                                    {event.contact_person && (
                                        <div>
                                            <span className="text-gray-500 block mb-1">
                                                Contact:
                                            </span>
                                            <span className="font-medium">
                                                {event.contact_person}
                                            </span>
                                        </div>
                                    )}
                                    {event.contact_email && (
                                        <div>
                                            <span className="text-gray-500 block mb-1">
                                                Email:
                                            </span>
                                            <span className="font-medium text-blue-600">
                                                {event.contact_email}
                                            </span>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Event Description */}
                        <div className="mb-8">
                            <h3 className="text-xl font-semibold text-gray-900 mb-4">
                                Event Description
                            </h3>
                            <div className="prose prose-lg max-w-none">
                                <div className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                                    {event.description}
                                </div>
                            </div>
                        </div>

                        {/* Event Footer */}
                        <div className="pt-6 border-t border-gray-200">
                            <div className="flex items-center justify-between text-sm text-gray-500">
                                <div className="flex items-center space-x-4">
                                    <span>
                                        📅 Created:{" "}
                                        {new Date(
                                            event.created_at
                                        ).toLocaleDateString()}
                                    </span>
                                    {event.updated_at &&
                                        event.updated_at !==
                                            event.created_at && (
                                            <span>
                                                📝 Updated:{" "}
                                                {new Date(
                                                    event.updated_at
                                                ).toLocaleDateString()}
                                            </span>
                                        )}
                                </div>
                                <div className="flex items-center space-x-2">
                                    {event.is_published ? (
                                        <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs">
                                            Published
                                        </span>
                                    ) : (
                                        <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs">
                                            Draft
                                        </span>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </article>

                {/* Related Events Section */}
                <div className="mt-8">
                    <h3 className="text-xl font-bold text-gray-900 mb-4">
                        Other Events
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {/* This could be populated with related events */}
                        <div className="bg-white rounded-lg shadow p-4 border-l-4 border-purple-500">
                            <p className="text-sm text-gray-600">
                                More events coming soon...
                            </p>
                        </div>
                    </div>
                </div>

                {/* Call to Action */}
                <div className="mt-8 text-center">
                    <Link
                        to="/events"
                        className="inline-flex items-center bg-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-purple-700 transition-colors"
                    >
                        View All Events
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default EventDetail;
