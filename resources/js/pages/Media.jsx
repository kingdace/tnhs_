import React, { useState, useEffect } from "react";

const Media = () => {
    const [selectedCategory, setSelectedCategory] = useState("all");
    const [selectedMedia, setSelectedMedia] = useState(null);
    const [mediaItems, setMediaItems] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchMedia = async () => {
            try {
                setLoading(true);
                const response = await fetch("/api/media", {
                    headers: {
                        "Content-Type": "application/json",
                    },
                });

                if (response.ok) {
                    const data = await response.json();
                    setMediaItems(data);
                } else {
                    console.error("Failed to fetch media");
                    setMediaItems([]);
                }
            } catch (error) {
                console.error("Failed to fetch media:", error);
                setMediaItems([]);
            } finally {
                setLoading(false);
            }
        };

        fetchMedia();
    }, []);

    const categories = [
        { id: "all", name: "All Media" },
        { id: "events", name: "School Events" },
        { id: "academic", name: "Academic Activities" },
        { id: "sports", name: "Sports & Athletics" },
        { id: "cultural", name: "Cultural Activities" },
        { id: "facilities", name: "School Facilities" },
    ];

    // Filter media items based on selected category
    const filteredMedia =
        selectedCategory === "all"
            ? mediaItems
            : mediaItems.filter((item) => item.category === selectedCategory);

    const getMediaIcon = (type) => {
        return type === "video" ? "🎥" : "📷";
    };

    const openMediaModal = (item) => {
        setSelectedMedia(item);
    };

    const closeMediaModal = () => {
        setSelectedMedia(null);
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                    <p className="text-gray-600">Loading media gallery...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen">
            {/* Category Filter */}
            <section className="py-8 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-wrap gap-2 justify-center">
                        {categories.map((category) => (
                            <button
                                key={category.id}
                                onClick={() => setSelectedCategory(category.id)}
                                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                                    selectedCategory === category.id
                                        ? "bg-blue-600 text-white"
                                        : "bg-white text-gray-700 hover:bg-blue-50"
                                }`}
                            >
                                {category.name}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Media Grid */}
            <section className="py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {filteredMedia.length === 0 ? (
                        <div className="text-center py-12">
                            <div className="text-6xl mb-4">📷</div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">
                                No Media Found
                            </h3>
                            <p className="text-gray-600">
                                Try selecting a different category to see more
                                content.
                            </p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                            {filteredMedia.map((item) => (
                                <div
                                    key={item.id}
                                    className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
                                    onClick={() => openMediaModal(item)}
                                >
                                    <div className="relative h-48 bg-gray-200 flex items-center justify-center">
                                        <div className="text-4xl text-gray-400">
                                            {getMediaIcon(item.type)}
                                        </div>
                                        {item.type === "video" && (
                                            <div className="absolute top-2 right-2 bg-red-600 text-white px-2 py-1 rounded text-xs font-medium">
                                                {item.duration}
                                            </div>
                                        )}
                                    </div>
                                    <div className="p-4">
                                        <h3 className="text-lg font-semibold text-gray-900 mb-2">
                                            {item.title}
                                        </h3>
                                        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                                            {item.description}
                                        </p>
                                        <div className="flex justify-between items-center text-xs text-gray-500">
                                            <span>
                                                {new Date(
                                                    item.date
                                                ).toLocaleDateString()}
                                            </span>
                                            <span className="capitalize">
                                                {item.category}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* Featured Content */}
            <section className="py-16 bg-blue-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                        Featured Content
                    </h2>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        <div className="bg-white p-6 rounded-lg shadow-md">
                            <h3 className="text-xl font-semibold text-gray-900 mb-4">
                                Latest Videos
                            </h3>
                            <div className="space-y-4">
                                {mediaItems
                                    .filter((item) => item.type === "video")
                                    .slice(0, 3)
                                    .map((item) => (
                                        <div
                                            key={item.id}
                                            className="flex items-center space-x-3 cursor-pointer hover:bg-gray-50 p-2 rounded"
                                        >
                                            <div className="text-2xl">🎥</div>
                                            <div className="flex-1">
                                                <h4 className="font-medium text-gray-900">
                                                    {item.title}
                                                </h4>
                                                <p className="text-sm text-gray-500">
                                                    {item.duration}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                            </div>
                        </div>
                        <div className="bg-white p-6 rounded-lg shadow-md">
                            <h3 className="text-xl font-semibold text-gray-900 mb-4">
                                Recent Photos
                            </h3>
                            <div className="space-y-4">
                                {mediaItems
                                    .filter((item) => item.type === "image")
                                    .slice(0, 3)
                                    .map((item) => (
                                        <div
                                            key={item.id}
                                            className="flex items-center space-x-3 cursor-pointer hover:bg-gray-50 p-2 rounded"
                                        >
                                            <div className="text-2xl">📷</div>
                                            <div className="flex-1">
                                                <h4 className="font-medium text-gray-900">
                                                    {item.title}
                                                </h4>
                                                <p className="text-sm text-gray-500">
                                                    {new Date(
                                                        item.date
                                                    ).toLocaleDateString()}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Media Modal */}
            {selectedMedia && (
                <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-lg max-w-4xl w-full max-h-full overflow-y-auto">
                        <div className="p-6">
                            <div className="flex justify-between items-center mb-4">
                                <h3 className="text-2xl font-semibold text-gray-900">
                                    {selectedMedia.title}
                                </h3>
                                <button
                                    onClick={closeMediaModal}
                                    className="text-gray-500 hover:text-gray-700 text-2xl"
                                >
                                    ×
                                </button>
                            </div>
                            <div className="h-64 bg-gray-200 flex items-center justify-center mb-4">
                                <div className="text-6xl">
                                    {getMediaIcon(selectedMedia.type)}
                                </div>
                            </div>
                            <p className="text-gray-600 mb-4">
                                {selectedMedia.description}
                            </p>
                            <div className="flex justify-between items-center text-sm text-gray-500">
                                <span>
                                    {new Date(
                                        selectedMedia.date
                                    ).toLocaleDateString()}
                                </span>
                                <span className="capitalize">
                                    {selectedMedia.category}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Media;
