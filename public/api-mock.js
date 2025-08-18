// Mock API for testing when Laravel server is not available
// This file provides mock responses for the TNHS API endpoints

const mockNews = [
    {
        id: 1,
        title: "Welcome to Taft National High School",
        content:
            "Welcome to our school website! We are committed to providing quality education to our students.",
        excerpt: "Welcome message from TNHS",
        type: "news",
        category: "general",
        priority: "normal",
        image_url: null,
        author: "Admin",
        is_published: true,
        featured: true,
        published_at: new Date().toISOString(),
        expiry_date: null,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
    },
    {
        id: 2,
        title: "Important Announcement: School Opening",
        content:
            "School will open on September 1st. All students are required to attend orientation.",
        excerpt: "School opening announcement",
        type: "announcement",
        category: "urgent",
        priority: "high",
        image_url: null,
        author: "Principal",
        is_published: true,
        featured: false,
        published_at: new Date().toISOString(),
        expiry_date: new Date(
            Date.now() + 30 * 24 * 60 * 60 * 1000
        ).toISOString(), // 30 days from now
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
    },
];

// Mock API functions
window.mockAPI = {
    getNews: () => {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve(mockNews);
            }, 500); // Simulate network delay
        });
    },

    createNews: (data) => {
        return new Promise((resolve) => {
            setTimeout(() => {
                const newNews = {
                    id: Date.now(),
                    ...data,
                    created_at: new Date().toISOString(),
                    updated_at: new Date().toISOString(),
                };
                mockNews.push(newNews);
                resolve({
                    success: true,
                    news: newNews,
                    message: "News created successfully! (Mock)",
                });
            }, 500);
        });
    },

    updateNews: (id, data) => {
        return new Promise((resolve) => {
            setTimeout(() => {
                const index = mockNews.findIndex((n) => n.id == id);
                if (index !== -1) {
                    mockNews[index] = {
                        ...mockNews[index],
                        ...data,
                        updated_at: new Date().toISOString(),
                    };
                    resolve({
                        success: true,
                        news: mockNews[index],
                        message: "News updated successfully! (Mock)",
                    });
                } else {
                    resolve({
                        success: false,
                        message: "News not found",
                    });
                }
            }, 500);
        });
    },

    deleteNews: (id) => {
        return new Promise((resolve) => {
            setTimeout(() => {
                const index = mockNews.findIndex((n) => n.id == id);
                if (index !== -1) {
                    mockNews.splice(index, 1);
                    resolve({
                        success: true,
                        message: "News deleted successfully! (Mock)",
                    });
                } else {
                    resolve({
                        success: false,
                        message: "News not found",
                    });
                }
            }, 500);
        });
    },
};

console.log("Mock API loaded. Use window.mockAPI to access mock functions.");
