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

    // Auto-rotate hero slides
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % 3);
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
                <div className="text-center">
                    <div className="relative">
                        <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-200 border-t-blue-600 mx-auto mb-6"></div>
                        <div className="absolute inset-0 animate-ping rounded-full h-16 w-16 border-2 border-blue-400 opacity-20"></div>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">
                        Loading TNHS
                    </h3>
                    <p className="text-gray-600">
                        Preparing your educational journey...
                    </p>
                </div>
            </div>
        );
    }

    const heroSlides = [
        {
            title: "Welcome to TAFT",
            subtitle: "NATIONAL HIGH SCHOOL",
            description:
                "Empowering students with quality education, fostering excellence, and building character for a brighter future.",
            bgImage: "/images/BG.jpg",
            overlay: "from-blue-900/80 to-purple-900/80",
        },
        {
            title: "Excellence in",
            subtitle: "EDUCATION",
            description:
                "Nurturing minds, shaping futures, and creating leaders of tomorrow through innovative learning experiences.",
            bgImage: "/images/BG1.jpg",
            overlay: "from-green-900/80 to-blue-900/80",
        },
        {
            title: "Building",
            subtitle: "CHARACTER",
            description:
                "Developing well-rounded individuals with strong values, critical thinking, and a passion for lifelong learning.",
            bgImage: "/images/BG2.jpg",
            overlay: "from-purple-900/80 to-pink-900/80",
        },
    ];

    return (
        <div className="overflow-x-hidden">
            {/* Enhanced Hero Section */}
            <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
                {/* Background Slides */}
                {heroSlides.map((slide, index) => (
                    <div
                        key={index}
                        className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
                            currentSlide === index ? "opacity-100" : "opacity-0"
                        }`}
                        style={{
                            backgroundImage: `url('${slide.bgImage}')`,
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                            backgroundAttachment: "fixed",
                        }}
                    >
                        <div
                            className={`absolute inset-0 bg-gradient-to-br ${slide.overlay}`}
                        ></div>
                    </div>
                ))}

                {/* Hero Content */}
                <div className="relative z-10 text-center text-white px-4 max-w-6xl mx-auto">
                    <div className="mb-8">
                        <img
                            src="/images/LOGO.jpg"
                            alt="TNHS Logo"
                            className="w-24 h-24 md:w-32 md:h-32 mx-auto mb-6 rounded-full border-4 border-white shadow-2xl animate-pulse"
                        />
                    </div>

                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-4 leading-tight">
                        <span
                            className="block text-yellow-400 animate-fade-in-up"
                            style={{ animationDelay: "0.2s" }}
                        >
                            {heroSlides[currentSlide].title}
                        </span>
                        <span
                            className="block text-white animate-fade-in-up"
                            style={{ animationDelay: "0.4s" }}
                        >
                            {heroSlides[currentSlide].subtitle}
                        </span>
                    </h1>

                    <p
                        className="text-lg md:text-xl lg:text-2xl mb-8 max-w-4xl mx-auto leading-relaxed animate-fade-in-up"
                        style={{ animationDelay: "0.6s" }}
                    >
                        {heroSlides[currentSlide].description}
                    </p>

                    <div
                        className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up"
                        style={{ animationDelay: "0.8s" }}
                    >
                        <Link
                            to="/enrollment"
                            className="group bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-8 py-4 rounded-full text-lg font-semibold hover:from-yellow-500 hover:to-orange-600 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl flex items-center justify-center"
                        >
                            Enroll Now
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
                            className="group bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white/30 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl border border-white/30 flex items-center justify-center"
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
                <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3 z-20">
                    {heroSlides.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentSlide(index)}
                            className={`w-3 h-3 rounded-full transition-all duration-300 ${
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

            {/* Quick Stats Section */}
            <section className="py-16 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 relative overflow-hidden">
                <div className="absolute inset-0 bg-black/10"></div>
                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {[
                            { number: "2,500+", label: "Students", icon: "👨‍🎓" },
                            { number: "150+", label: "Faculty", icon: "👨‍🏫" },
                            { number: "25+", label: "Years", icon: "🏆" },
                            { number: "95%", label: "Pass Rate", icon: "📈" },
                        ].map((stat, index) => (
                            <div
                                key={index}
                                className="text-center text-white animate-fade-in-up"
                                style={{ animationDelay: `${index * 0.1}s` }}
                            >
                                <div className="text-4xl mb-2">{stat.icon}</div>
                                <div className="text-3xl md:text-4xl font-bold mb-2">
                                    {stat.number}
                                </div>
                                <div className="text-lg opacity-90">
                                    {stat.label}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Important Announcements Section */}
            <section className="py-20 bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50 relative overflow-hidden">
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

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold text-transparent bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text mb-6">
                            Important Announcements
                        </h2>
                        <div className="h-1 w-24 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full mb-6"></div>
                        <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
                            Stay updated with the latest news and important
                            information from TNHS
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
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
                                    {/* Card Header */}
                                    <div className="p-6">
                                        <div className="flex items-center justify-between mb-4">
                                            <span
                                                className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${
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

                                        <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                                            {announcement.title}
                                        </h3>

                                        <p className="text-gray-600 mb-6 line-clamp-3 leading-relaxed">
                                            {announcement.content}
                                        </p>

                                        <button
                                            onClick={() =>
                                                navigate(
                                                    `/news/${announcement.id}`
                                                )
                                            }
                                            className={`w-full py-3 px-4 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 ${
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
                            <div className="col-span-full text-center py-16">
                                <div className="text-gray-500">
                                    <div className="text-6xl mb-6">📢</div>
                                    <h3 className="text-2xl font-semibold mb-4">
                                        No announcements available
                                    </h3>
                                    <p className="text-lg">
                                        Check back later for updates
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </section>

            {/* Latest News Section */}
            <section className="py-20 bg-white relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold text-transparent bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 bg-clip-text mb-6">
                            Latest News
                        </h2>
                        <div className="h-1 w-24 bg-gradient-to-r from-green-500 to-emerald-500 mx-auto rounded-full mb-6"></div>
                        <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
                            Stay updated with the latest happenings at TNHS
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {latestNews.length > 0 ? (
                            latestNews.map((article, index) => (
                                <div
                                    key={article.id}
                                    className="group bg-white rounded-2xl shadow-xl overflow-hidden transform hover:scale-105 transition-all duration-500 hover:shadow-2xl animate-fade-in-up"
                                    style={{
                                        animationDelay: `${index * 0.1}s`,
                                    }}
                                >
                                    {/* Image Section */}
                                    <div className="h-48 relative overflow-hidden">
                                        {article.image_url ? (
                                            <img
                                                src={article.image_url}
                                                alt={article.title}
                                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                            />
                                        ) : (
                                            <div className="w-full h-full bg-gradient-to-br from-green-100 to-emerald-100 flex items-center justify-center">
                                                <div className="text-4xl">
                                                    📰
                                                </div>
                                            </div>
                                        )}
                                        <div className="absolute top-4 right-4">
                                            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-green-500 text-white">
                                                NEWS
                                            </span>
                                        </div>
                                    </div>

                                    {/* Content Section */}
                                    <div className="p-6">
                                        <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                                            {article.title}
                                        </h3>

                                        <p className="text-gray-600 mb-4 line-clamp-3 leading-relaxed">
                                            {article.excerpt ||
                                                article.content?.substring(
                                                    0,
                                                    120
                                                ) + "..." ||
                                                "No excerpt available"}
                                        </p>

                                        <div className="flex items-center justify-between mb-4 text-sm text-gray-500">
                                            <span className="flex items-center">
                                                <svg
                                                    className="w-4 h-4 mr-1"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth={2}
                                                        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                                                    />
                                                </svg>
                                                {new Date(
                                                    article.created_at
                                                ).toLocaleDateString()}
                                            </span>
                                            <span className="flex items-center">
                                                <svg
                                                    className="w-4 h-4 mr-1"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth={2}
                                                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                                                    />
                                                </svg>
                                                {article.author || "TNHS Admin"}
                                            </span>
                                        </div>

                                        <button
                                            onClick={() =>
                                                navigate(`/news/${article.id}`)
                                            }
                                            className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white py-3 px-4 rounded-xl font-semibold hover:from-green-700 hover:to-emerald-700 transition-all duration-300 transform hover:scale-105"
                                        >
                                            Read More
                                        </button>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="col-span-full text-center py-16">
                                <div className="text-gray-500">
                                    <div className="text-6xl mb-6">📰</div>
                                    <h3 className="text-2xl font-semibold mb-4">
                                        No latest news
                                    </h3>
                                    <p className="text-lg">
                                        Check back later for updates
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </section>

            {/* Upcoming Events Section */}
            <section className="py-20 bg-gradient-to-br from-purple-50 via-indigo-50 to-pink-50 relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold text-transparent bg-gradient-to-r from-purple-600 via-indigo-600 to-pink-600 bg-clip-text mb-6">
                            Upcoming Events
                        </h2>
                        <div className="h-1 w-24 bg-gradient-to-r from-purple-500 to-indigo-500 mx-auto rounded-full mb-6"></div>
                        <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
                            Mark your calendars for these exciting events
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {upcomingEvents.map((event, index) => (
                            <div
                                key={event.id}
                                className="group bg-white rounded-2xl shadow-xl overflow-hidden transform hover:scale-105 transition-all duration-500 hover:shadow-2xl animate-fade-in-up"
                                style={{ animationDelay: `${index * 0.1}s` }}
                            >
                                {/* Event Header */}
                                <div className="p-6 border-b border-gray-100">
                                    <div className="flex items-center justify-between mb-4">
                                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-purple-100 text-purple-800">
                                            UPCOMING
                                        </span>
                                        <span className="text-sm text-gray-500">
                                            {new Date(
                                                event.start_date
                                            ).toLocaleDateString()}
                                        </span>
                                    </div>

                                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                                        {event.title}
                                    </h3>

                                    <p className="text-gray-600 mb-4 line-clamp-2">
                                        {event.description}
                                    </p>
                                </div>

                                {/* Event Details */}
                                <div className="p-6">
                                    <div className="space-y-3 mb-6">
                                        <div className="flex items-center text-sm text-gray-600">
                                            <svg
                                                className="w-4 h-4 mr-3 text-purple-500"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                                                />
                                            </svg>
                                            {new Date(
                                                event.start_date
                                            ).toLocaleDateString()}
                                        </div>
                                        <div className="flex items-center text-sm text-gray-600">
                                            <svg
                                                className="w-4 h-4 mr-3 text-indigo-500"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                                                />
                                            </svg>
                                            {event.time || "TBA"}
                                        </div>
                                        <div className="flex items-center text-sm text-gray-600">
                                            <svg
                                                className="w-4 h-4 mr-3 text-pink-500"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                                                />
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                                                />
                                            </svg>
                                            {event.location || "TBA"}
                                        </div>
                                    </div>

                                    <button
                                        onClick={() =>
                                            navigate(`/event/${event.id}`)
                                        }
                                        className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-3 px-4 rounded-xl font-semibold hover:from-purple-700 hover:to-indigo-700 transition-all duration-300 transform hover:scale-105"
                                    >
                                        View Details
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="text-center mt-12">
                        <Link
                            to="/events"
                            className="inline-flex items-center bg-gradient-to-r from-purple-600 via-indigo-600 to-pink-600 text-white py-4 px-8 rounded-full text-lg font-semibold hover:from-purple-700 hover:via-indigo-700 hover:to-pink-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
                        >
                            View All Events
                            <svg
                                className="ml-2 w-5 h-5"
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
            </section>

            {/* Enhanced Call to Action */}
            <section className="py-20 bg-gradient-to-r from-blue-900 via-purple-900 to-indigo-900 relative overflow-hidden">
                <div className="absolute inset-0 bg-black/20"></div>
                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                        Ready to Join TNHS?
                    </h2>
                    <p className="text-xl mb-12 text-blue-100 max-w-3xl mx-auto leading-relaxed">
                        Be part of our growing community of learners and
                        achievers. Enroll now and start your journey towards
                        excellence.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-6 justify-center">
                        <Link
                            to="/enrollment"
                            className="group bg-white text-blue-900 px-10 py-4 rounded-full text-lg font-semibold hover:bg-blue-50 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center"
                        >
                            Enroll Now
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
                            to="/contact"
                            className="group border-2 border-white text-white px-10 py-4 rounded-full text-lg font-semibold hover:bg-white hover:text-blue-900 transition-all duration-300 transform hover:scale-105 flex items-center justify-center"
                        >
                            Contact Us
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
                                    d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                                />
                            </svg>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Custom CSS for animations */}
            <style jsx>{`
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

                .line-clamp-3 {
                    display: -webkit-box;
                    -webkit-line-clamp: 3;
                    -webkit-box-orient: vertical;
                    overflow: hidden;
                }
            `}</style>
        </div>
    );
};

export default Home;
