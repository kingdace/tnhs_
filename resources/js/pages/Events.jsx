import React, { useState, useEffect } from "react";

const Events = () => {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedEvent, setSelectedEvent] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [filter, setFilter] = useState("all");

    useEffect(() => {
        const fetchEvents = async () => {
            try {
                setLoading(true);
                const response = await fetch("/api/events", {
                    headers: {
                        "Content-Type": "application/json",
                    },
                });

                if (response.ok) {
                    const data = await response.json();
                    // Filter only published events for public view
                    const publishedEvents = data.filter(
                        (event) => event.is_published
                    );
                    setEvents(publishedEvents);
                } else {
                    console.error("Failed to fetch events");
                    setEvents([]);
                }
            } catch (error) {
                console.error("Failed to fetch events:", error);
                setEvents([]);
            } finally {
                setLoading(false);
            }
        };

        fetchEvents();
    }, []);

    const getTypeColor = (type) => {
        switch (type) {
            case "academic":
                return "bg-blue-500";
            case "sports":
                return "bg-green-500";
            case "cultural":
                return "bg-purple-500";
            default:
                return "bg-gray-500";
        }
    };

    const getTypeLabel = (type) => {
        switch (type) {
            case "academic":
                return "Academic";
            case "sports":
                return "Sports";
            case "cultural":
                return "Cultural";
            default:
                return "Other";
        }
    };

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString("en-US", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
        });
    };

    const filteredEvents = events.filter((event) => {
        if (filter === "all") return true;
        return event.type === filter;
    });

    const upcomingEvents = filteredEvents.filter(
        (event) => new Date(event.start_date) >= new Date()
    );
    const pastEvents = filteredEvents.filter(
        (event) => new Date(event.start_date) < new Date()
    );

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 py-12">
                <div className="container mx-auto px-4">
                    <div className="text-center">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
                        <p className="mt-4 text-gray-600">Loading events...</p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="container mx-auto px-4 py-12">
                {/* Filter Tabs */}
                <div className="mb-8">
                    <div className="flex flex-wrap gap-2 justify-center">
                        <button
                            onClick={() => setFilter("all")}
                            className={`px-6 py-2 rounded-full font-medium transition-colors ${
                                filter === "all"
                                    ? "bg-blue-500 text-white"
                                    : "bg-white text-gray-700 hover:bg-gray-100"
                            }`}
                        >
                            All Events
                        </button>
                        <button
                            onClick={() => setFilter("academic")}
                            className={`px-6 py-2 rounded-full font-medium transition-colors ${
                                filter === "academic"
                                    ? "bg-blue-500 text-white"
                                    : "bg-white text-gray-700 hover:bg-gray-100"
                            }`}
                        >
                            Academic
                        </button>
                        <button
                            onClick={() => setFilter("sports")}
                            className={`px-6 py-2 rounded-full font-medium transition-colors ${
                                filter === "sports"
                                    ? "bg-green-500 text-white"
                                    : "bg-white text-gray-700 hover:bg-gray-100"
                            }`}
                        >
                            Sports
                        </button>
                        <button
                            onClick={() => setFilter("cultural")}
                            className={`px-6 py-2 rounded-full font-medium transition-colors ${
                                filter === "cultural"
                                    ? "bg-purple-500 text-white"
                                    : "bg-white text-gray-700 hover:bg-gray-100"
                            }`}
                        >
                            Cultural
                        </button>
                    </div>
                </div>

                {/* Upcoming Events */}
                <div className="mb-12">
                    <h2 className="text-3xl font-bold text-gray-900 mb-6">
                        Upcoming Events
                    </h2>
                    {upcomingEvents.length === 0 ? (
                        <div className="text-center py-12">
                            <i className="fas fa-calendar-times text-6xl text-gray-300 mb-4"></i>
                            <p className="text-gray-600 text-lg">
                                No upcoming events at the moment
                            </p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {upcomingEvents.map((event) => (
                                <div
                                    key={event.id}
                                    className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
                                    onClick={() => {
                                        setSelectedEvent(event);
                                        setShowModal(true);
                                    }}
                                >
                                    <div className="p-6">
                                        <div className="flex items-center justify-between mb-4">
                                            <span
                                                className={`px-3 py-1 rounded-full text-xs font-medium text-white ${getTypeColor(
                                                    event.type
                                                )}`}
                                            >
                                                {getTypeLabel(event.type)}
                                            </span>
                                            <span className="text-sm text-gray-500">
                                                {event.time}
                                            </span>
                                        </div>
                                        <h3 className="text-xl font-semibold text-gray-900 mb-2">
                                            {event.title}
                                        </h3>
                                        <p className="text-gray-600 mb-4 line-clamp-3">
                                            {event.description}
                                        </p>
                                        <div className="flex items-center text-sm text-gray-500">
                                            <i className="fas fa-calendar mr-2"></i>
                                            <span>
                                                {formatDate(event.start_date)}
                                            </span>
                                        </div>
                                        {event.location && (
                                            <div className="flex items-center text-sm text-gray-500 mt-2">
                                                <i className="fas fa-map-marker-alt mr-2"></i>
                                                <span>{event.location}</span>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Past Events */}
                <div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-6">
                        Past Events
                    </h2>
                    {pastEvents.length === 0 ? (
                        <div className="text-center py-12">
                            <i className="fas fa-history text-6xl text-gray-300 mb-4"></i>
                            <p className="text-gray-600 text-lg">
                                No past events to display
                            </p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {pastEvents.map((event) => (
                                <div
                                    key={event.id}
                                    className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow cursor-pointer opacity-75"
                                    onClick={() => {
                                        setSelectedEvent(event);
                                        setShowModal(true);
                                    }}
                                >
                                    <div className="p-6">
                                        <div className="flex items-center justify-between mb-4">
                                            <span
                                                className={`px-3 py-1 rounded-full text-xs font-medium text-white ${getTypeColor(
                                                    event.type
                                                )}`}
                                            >
                                                {getTypeLabel(event.type)}
                                            </span>
                                            <span className="text-sm text-gray-500">
                                                {event.time}
                                            </span>
                                        </div>
                                        <h3 className="text-xl font-semibold text-gray-900 mb-2">
                                            {event.title}
                                        </h3>
                                        <p className="text-gray-600 mb-4 line-clamp-3">
                                            {event.description}
                                        </p>
                                        <div className="flex items-center text-sm text-gray-500">
                                            <i className="fas fa-calendar mr-2"></i>
                                            <span>
                                                {formatDate(event.start_date)}
                                            </span>
                                        </div>
                                        {event.location && (
                                            <div className="flex items-center text-sm text-gray-500 mt-2">
                                                <i className="fas fa-map-marker-alt mr-2"></i>
                                                <span>{event.location}</span>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Event Modal */}
            {showModal && selectedEvent && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                        <div className="p-6">
                            <div className="flex items-center justify-between mb-4">
                                <span
                                    className={`px-3 py-1 rounded-full text-xs font-medium text-white ${getTypeColor(
                                        selectedEvent.type
                                    )}`}
                                >
                                    {getTypeLabel(selectedEvent.type)}
                                </span>
                                <button
                                    onClick={() => setShowModal(false)}
                                    className="text-gray-400 hover:text-gray-600"
                                >
                                    <i className="fas fa-times text-xl"></i>
                                </button>
                            </div>
                            <h2 className="text-2xl font-bold text-gray-900 mb-4">
                                {selectedEvent.title}
                            </h2>
                            <div className="space-y-4 mb-6">
                                <div className="flex items-center text-gray-600">
                                    <i className="fas fa-calendar mr-3 w-5"></i>
                                    <span>
                                        {formatDate(selectedEvent.start_date)}
                                    </span>
                                </div>
                                {selectedEvent.end_date &&
                                    selectedEvent.end_date !==
                                        selectedEvent.start_date && (
                                        <div className="flex items-center text-gray-600">
                                            <i className="fas fa-calendar-check mr-3 w-5"></i>
                                            <span>
                                                Ends:{" "}
                                                {formatDate(
                                                    selectedEvent.end_date
                                                )}
                                            </span>
                                        </div>
                                    )}
                                {selectedEvent.time && (
                                    <div className="flex items-center text-gray-600">
                                        <i className="fas fa-clock mr-3 w-5"></i>
                                        <span>{selectedEvent.time}</span>
                                    </div>
                                )}
                                {selectedEvent.location && (
                                    <div className="flex items-center text-gray-600">
                                        <i className="fas fa-map-marker-alt mr-3 w-5"></i>
                                        <span>{selectedEvent.location}</span>
                                    </div>
                                )}
                            </div>
                            <div className="prose max-w-none">
                                <p className="text-gray-700 leading-relaxed">
                                    {selectedEvent.description}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Events;
