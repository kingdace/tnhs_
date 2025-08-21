import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

const Home = () => {
    const navigate = useNavigate();
    const [news, setNews] = useState([]);
    const [latestNews, setLatestNews] = useState([]);
    const [upcomingNews, setUpcomingNews] = useState([]);
    const [announcements, setAnnouncements] = useState([]);
    const [upcomingEvents, setUpcomingEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [currentSlide, setCurrentSlide] = useState(0);

    // Background slides data - moved before useEffect
    const backgroundSlides = [
        {
            image: "/images/BG.jpg",
            title: "Welcome to TAFT",
            subtitle: "NATIONAL HIGH SCHOOL",
            description:
                "Empowering students with quality education, fostering excellence, and building character for a brighter future.",
        },
        {
            image: "/images/BG1.jpg",
            title: "Excellence in",
            subtitle: "EDUCATION",
            description:
                "Nurturing minds, shaping futures, and creating leaders of tomorrow through innovative learning experiences.",
        },
        {
            image: "/images/BG2.jpg",
            title: "Building",
            subtitle: "CHARACTER",
            description:
                "Developing well-rounded individuals with strong values, critical thinking, and a passion for lifelong learning.",
        },
        {
            image: "/images/BG3.jpg",
            title: "Innovation in",
            subtitle: "LEARNING",
            description:
                "Embracing modern education with state-of-the-art facilities and cutting-edge teaching methodologies.",
        },
    ];

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);

                // Fetch news and announcements from API
                const newsResponse = await fetch("/api/news", {
                    headers: {
                        "Content-Type": "application/json",
                    },
                });

                if (newsResponse.ok) {
                    const newsData = await newsResponse.json();
                    const newsItems = newsData
                        .filter((item) => item.type === "news")
                        .slice(0, 3);
                    const latestNewsItems = newsData
                        .filter((item) => item.type === "latest_news")
                        .slice(0, 3);
                    const upcomingNewsItems = newsData
                        .filter((item) => item.type === "upcoming_news")
                        .slice(0, 3);
                    const announcementItems = newsData
                        .filter((item) => item.type === "announcement")
                        .slice(0, 3);

                    setNews(newsItems);
                    setLatestNews(latestNewsItems);
                    setUpcomingNews(upcomingNewsItems);
                    setAnnouncements(announcementItems);
                }

                // Fetch upcoming events from API
                const eventsResponse = await fetch("/api/events", {
                    headers: {
                        "Content-Type": "application/json",
                    },
                });

                if (eventsResponse.ok) {
                    const eventsData = await eventsResponse.json();
                    const upcoming = eventsData
                        .filter(
                            (event) => new Date(event.start_date) >= new Date()
                        )
                        .sort(
                            (a, b) =>
                                new Date(a.start_date) - new Date(b.start_date)
                        )
                        .slice(0, 3);

                    setUpcomingEvents(upcoming);
                }
            } catch (error) {
                console.error("Failed to fetch home data:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    // Auto-rotate background slides
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % backgroundSlides.length);
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-screen bg-gray-50">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                    <p className="text-gray-600">Loading TNHS website...</p>
                </div>
            </div>
        );
    }

    return (
        <div>
            {/* Enhanced Hero Section with Slideshow */}
            <section className="relative min-h-screen flex items-center justify-center overflow-hidden hero-section">
                {/* Background Slides */}
                {backgroundSlides.map((slide, index) => (
                    <div
                        key={index}
                        className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
                            currentSlide === index ? "opacity-100" : "opacity-0"
                        }`}
                    style={{
                            backgroundImage: `url('${slide.image}')`,
                        backgroundSize: "cover",
                            backgroundPosition: "center",
                            backgroundAttachment: "fixed",
                        }}
                    >
                        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
                    </div>
                ))}

                {/* Hero Content */}
                <div className="relative z-10 text-center text-white px-4 max-w-6xl mx-auto">
                    <div className="mb-8">
                                <img
                                    src="/images/LOGO.jpg"
                                    alt="TNHS Logo"
                            className="w-24 h-24 md:w-32 md:h-32 mx-auto mb-6 rounded-full border-4 border-white shadow-2xl hero-logo"
                        />
                        </div>

                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold mb-6 leading-tight tracking-wide">
                        <span className="block text-yellow-400 mb-2 hero-title">
                            {backgroundSlides[currentSlide].title}
                            </span>
                        <span className="block text-white mb-2 hero-title">
                            {backgroundSlides[currentSlide].subtitle}
                            </span>
                        </h1>

                    <p className="text-lg md:text-xl mb-10 max-w-3xl mx-auto leading-relaxed text-blue-100 font-medium body-text">
                        {backgroundSlides[currentSlide].description}
                    </p>

                    <div className="flex flex-col sm:flex-row gap-6 justify-center mobile-buttons">
                            <Link
                                to="/enrollment"
                            className="group bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-10 py-4 rounded-full text-lg font-semibold hover:from-yellow-500 hover:to-orange-600 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center button-text"
                        >
                            Enrollment Requirements
                            <svg
                                className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M13 7l5 5m0 0l-5 5m5-5H6"
                                />
                            </svg>
                            </Link>
                            <Link
                                to="/about"
                            className="group bg-white/20 backdrop-blur-sm text-white px-10 py-4 rounded-full text-lg font-semibold hover:bg-white/30 transition-all duration-300 border border-white/30 transform hover:scale-105 flex items-center justify-center button-text"
                        >
                            Learn More
                            <svg
                                className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M13 7l5 5m0 0l-5 5m5-5H6"
                                />
                            </svg>
                            </Link>
                    </div>
                </div>

                {/* Slide Indicators */}
                <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3 z-20 slide-indicators">
                    {backgroundSlides.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentSlide(index)}
                            className={`w-4 h-4 rounded-full transition-all duration-300 ${
                                currentSlide === index
                                    ? "bg-white scale-125"
                                    : "bg-white/50 hover:bg-white/75"
                            }`}
                        />
                    ))}
                </div>

                {/* Scroll Indicator */}
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 animate-bounce">
                    <svg
                        className="w-6 h-6 text-white/70"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 14l-7 7m0 0l-7-7m7 7V3"
                        />
                    </svg>
                </div>
            </section>

            {/* Important Announcements Section */}
            <section className="py-16 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 relative overflow-hidden">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-5">
                    <div className="absolute top-10 left-10 w-32 h-32 bg-blue-500 rounded-full animate-pulse"></div>
                    <div
                        className="absolute top-40 right-20 w-24 h-24 bg-purple-500 rounded-full animate-pulse"
                        style={{ animationDelay: "1s" }}
                    ></div>
                    <div
                        className="absolute bottom-20 left-1/4 w-40 h-40 bg-indigo-500 rounded-full animate-pulse"
                        style={{ animationDelay: "2s" }}
                    ></div>
                </div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-transparent bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text mb-6 section-title">
                            Important Announcements
                        </h2>
                        <div className="h-1 w-24 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full mb-6"></div>
                        <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
                            Stay updated with the latest news and important
                            information from TNHS
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {announcements && announcements.length > 0 ? (
                            announcements.map((announcement, index) => (
                                <div
                                    key={announcement.id}
                                    className={`group bg-white rounded-2xl shadow-xl overflow-hidden transform hover:scale-105 transition-all duration-500 hover:shadow-2xl relative animate-fade-in-up ${
                                        announcement.priority === "high"
                                            ? "border-l-4 border-red-500"
                                            : announcement.priority === "medium"
                                            ? "border-l-4 border-yellow-500"
                                            : "border-l-4 border-blue-500"
                                    }`}
                                    style={{
                                        animationDelay: `${index * 0.1}s`,
                                    }}
                                >
                                    <div className="p-6">
                                        <div className="flex items-center justify-between mb-3">
                                            <span
                                                className={`inline-block px-2 py-1 text-xs font-semibold rounded-full ${
                                                    announcement.priority ===
                                                    "high"
                                                        ? "bg-red-100 text-red-800"
                                                        : announcement.priority ===
                                                          "medium"
                                                        ? "bg-yellow-100 text-yellow-800"
                                                        : "bg-blue-100 text-blue-800"
                                                }`}
                                            >
                                                {announcement.priority?.toUpperCase() ||
                                                    "NORMAL"}
                                            </span>
                                            <span className="text-sm text-gray-500">
                                                {new Date(
                                                    announcement.created_at
                                                ).toLocaleDateString()}
                                            </span>
                                    </div>

                                        <h3
                                            className="font-bold text-lg text-gray-900 mb-2"
                                            style={{
                                                fontFamily: "Arial, sans-serif",
                                                fontWeight: "600",
                                            }}
                                        >
                                            {announcement.title}
                                        </h3>

                                        <p className="text-gray-600 mb-4 line-clamp-2">
                                            {announcement.content}
                                        </p>

                                            <button
                                            onClick={() =>
                                                navigate(
                                                    `/news/${announcement.id}`
                                                )
                                            }
                                            className={`w-full py-2 px-4 rounded-lg text-sm font-semibold transition-colors ${
                                                announcement.priority === "high"
                                                        ? "bg-red-600 text-white hover:bg-red-700"
                                                    : announcement.priority ===
                                                          "medium"
                                                        ? "bg-yellow-600 text-white hover:bg-yellow-700"
                                                        : "bg-blue-600 text-white hover:bg-blue-700"
                                                }`}
                                            >
                                                Read More
                                            </button>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="col-span-full text-center py-12">
                                <div className="text-gray-500">
                                    <div className="text-4xl mb-4">📢</div>
                                    <h3 className="text-xl font-semibold mb-2">
                                        No announcements available
                                    </h3>
                                    <p>Check back later for updates</p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </section>

            {/* Latest News Section */}
            <section className="py-16 bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 relative overflow-hidden">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-5">
                    <div className="absolute top-10 left-10 w-32 h-32 bg-green-500 rounded-full animate-pulse"></div>
                    <div
                        className="absolute top-40 right-20 w-24 h-24 bg-emerald-500 rounded-full animate-pulse"
                        style={{ animationDelay: "1s" }}
                    ></div>
                    <div
                        className="absolute bottom-20 left-1/4 w-40 h-40 bg-teal-500 rounded-full animate-pulse"
                        style={{ animationDelay: "2s" }}
                    ></div>
                </div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-transparent bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 bg-clip-text mb-6 section-title">
                            Latest News
                        </h2>
                        <div className="h-1 w-24 bg-gradient-to-r from-green-500 to-emerald-500 mx-auto rounded-full mb-6"></div>
                        <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
                            Stay updated with the latest happenings at TNHS
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {latestNews.length > 0 ? (
                            latestNews.map((article, index) => (
                                <div
                                    key={article.id}
                                    className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 border border-gray-200"
                                >
                                    <div className="p-6">
                                        <div className="flex items-center justify-between mb-3">
                                            <span className="inline-block px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                                                NEWS
                                            </span>
                                            <span className="text-sm text-gray-500">
                                                {new Date(
                                                    article.created_at
                                                ).toLocaleDateString()}
                                            </span>
                                    </div>

                                        <h3 className="font-bold text-lg text-gray-900 mb-2">
                                            {article.title}
                                        </h3>

                                        <p className="text-gray-600 mb-4 line-clamp-2">
                                            {article.excerpt ||
                                                article.content?.substring(
                                                    0,
                                                    100
                                                ) + "..." ||
                                                "No excerpt available"}
                                        </p>

                                        <button
                                            onClick={() =>
                                                navigate(`/news/${article.id}`)
                                            }
                                            className="w-full bg-green-600 text-white py-2 px-4 rounded-lg text-sm font-semibold hover:bg-green-700 transition-colors"
                                        >
                                            Read More
                                        </button>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="col-span-full text-center py-12">
                                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                                    No Latest News
                                </h3>
                                <p className="text-gray-500">
                                    Check back later for updates
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </section>

            {/* Upcoming Events Section */}
            <section className="py-16 bg-gradient-to-br from-purple-50 via-indigo-50 to-pink-50 relative overflow-hidden">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-5">
                    <div className="absolute top-10 left-10 w-32 h-32 bg-purple-500 rounded-full animate-pulse"></div>
                    <div
                        className="absolute top-40 right-20 w-24 h-24 bg-indigo-500 rounded-full animate-pulse"
                        style={{ animationDelay: "1s" }}
                    ></div>
                    <div
                        className="absolute bottom-20 left-1/4 w-40 h-40 bg-pink-500 rounded-full animate-pulse"
                        style={{ animationDelay: "2s" }}
                    ></div>
                </div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-transparent bg-gradient-to-r from-purple-600 via-indigo-600 to-pink-600 bg-clip-text mb-6 section-title">
                            Upcoming Events
                        </h2>
                        <div className="h-1 w-24 bg-gradient-to-r from-purple-500 to-indigo-500 mx-auto rounded-full mb-6"></div>
                        <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
                            Mark your calendars for these exciting events
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {upcomingEvents.map((event, index) => (
                            <div
                                key={event.id}
                                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 border border-purple-200"
                            >
                                <div className="p-6">
                                    <div className="flex items-center justify-between mb-3">
                                        <span className="inline-block px-2 py-1 text-xs font-semibold rounded-full bg-purple-100 text-purple-800">
                                            UPCOMING
                                        </span>
                                        <span className="text-sm text-gray-500">
                                        {new Date(
                                            event.start_date
                                        ).toLocaleDateString()}
                                        </span>
                                    </div>

                                    <h3 className="font-bold text-lg text-gray-900 mb-2">
                                        {event.title}
                                    </h3>

                                    <p className="text-gray-600 mb-4 line-clamp-2">
                                        {event.description}
                                    </p>

                                    <div className="space-y-1 mb-4 text-sm text-gray-500">
                                        <div className="flex items-center">
                                            <span className="mr-2">📅</span>
                                            {new Date(
                                                event.start_date
                                            ).toLocaleDateString()}
                                        </div>
                                        <div className="flex items-center">
                                            <span className="mr-2">🕒</span>
                                            {event.time || "TBA"}
                                        </div>
                                        <div className="flex items-center">
                                            <span className="mr-2">📍</span>
                                            {event.location || "TBA"}
                                        </div>
                                    </div>

                                <button
                                        onClick={() =>
                                            navigate(`/event/${event.id}`)
                                        }
                                        className="w-full bg-purple-600 text-white py-2 px-4 rounded-lg text-sm font-semibold hover:bg-purple-700 transition-colors"
                                >
                                    View Details
                                </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="text-center mt-8">
                        <Link
                            to="/events"
                            className="inline-flex items-center bg-purple-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-purple-700 transition-colors"
                        >
                            View All Events
                            <span className="ml-2">→</span>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Call to Action */}
            <section className="py-16 bg-gradient-to-r from-blue-900 via-purple-900 to-indigo-900 text-white relative overflow-hidden">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-10 left-10 w-32 h-32 bg-blue-400 rounded-full animate-pulse"></div>
                    <div
                        className="absolute top-40 right-20 w-24 h-24 bg-purple-400 rounded-full animate-pulse"
                        style={{ animationDelay: "1s" }}
                    ></div>
                    <div
                        className="absolute bottom-20 left-1/4 w-40 h-40 bg-indigo-400 rounded-full animate-pulse"
                        style={{ animationDelay: "2s" }}
                    ></div>
                </div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl font-bold mb-4">
                        Ready to Join TNHS?
                    </h2>
                    <p className="text-xl mb-8 text-blue-100">
                        Be part of our growing community of learners and
                        achievers. Enroll now and start your journey towards
                        excellence.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link
                            to="/enrollment"
                            className="bg-white text-blue-800 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
                        >
                            Enroll Now
                        </Link>
                        <Link
                            to="/contact"
                            className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-800 transition-colors"
                        >
                            Contact Us
                        </Link>
                    </div>
                </div>
            </section>

            <style>{`
                @import url("https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=Inter:wght@300;400;500;600;700&display=swap");

                @keyframes fade-in-up {
                    from {
                        opacity: 0;
                        transform: translateY(30px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                .animate-fade-in-up {
                    animation: fade-in-up 0.6s ease-out forwards;
                }

                .line-clamp-2 {
                    display: -webkit-box;
                    -webkit-line-clamp: 2;
                    -webkit-box-orient: vertical;
                    overflow: hidden;
                }

                .hero-title {
                    font-family: "Playfair Display", Georgia, serif;
                    text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
                }

                .section-title {
                    font-family: "Playfair Display", Georgia, serif;
                    letter-spacing: 0.05em;
                }

                .body-text {
                    font-family: "Inter", Arial, sans-serif;
                }

                .button-text {
                    font-family: "Inter", Arial, sans-serif;
                    font-weight: 600;
                    letter-spacing: 0.02em;
                }

                /* Mobile-specific fixes */
                @media (max-width: 768px) {
                    .hero-title {
                        font-size: 2rem !important;
                        line-height: 1.2 !important;
                    }

                    .section-title {
                        font-size: 1.75rem !important;
                        line-height: 1.3 !important;
                    }

                    .body-text {
                        font-size: 0.9rem !important;
                        line-height: 1.4 !important;
                    }

                    .button-text {
                        font-size: 0.9rem !important;
                        padding: 0.75rem 1.5rem !important;
                    }

                    /* Reduce hero section height on mobile */
                    .hero-section {
                        min-height: 80vh !important;
                        padding: 2rem 1rem !important;
                    }

                    /* Make logo smaller on mobile */
                    .hero-logo {
                        width: 4rem !important;
                        height: 4rem !important;
                        margin-bottom: 1rem !important;
                    }

                    /* Adjust button sizes for mobile */
                    .mobile-buttons {
                        flex-direction: column !important;
                        gap: 1rem !important;
                        width: 100% !important;
                        max-width: 280px !important;
                        margin: 0 auto !important;
                    }

                    .mobile-buttons a {
                        width: 100% !important;
                        text-align: center !important;
                        padding: 0.75rem 1rem !important;
                        font-size: 0.9rem !important;
                    }

                    /* Fix pagination dots positioning */
                    .slide-indicators {
                        bottom: 2rem !important;
                        left: 50% !important;
                        transform: translateX(-50%) !important;
                        z-index: 20 !important;
                    }
                }
            `}</style>
        </div>
    );
};

export default Home;
