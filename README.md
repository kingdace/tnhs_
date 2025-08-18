# TAFT NATIONAL HIGH SCHOOL (TNHS) Website

A complete, responsive website for TAFT NATIONAL HIGH SCHOOL built with Laravel 12, Bootstrap 5, and modern web technologies.

## 🌟 Features

### Public Pages

1. **Homepage** - Displays real-time news, announcements, and upcoming events
2. **About Us** - School history, mission, vision, core values, and school hymn
3. **Faculty & Staff Directory** - Complete directory with photos, contact info, and bios
4. **Events Calendar** - Upcoming and past school events with detailed information
5. **Media Gallery** - Photo and video gallery organized by categories
6. **Enrollment Guidelines** - Step-by-step enrollment process and requirements
7. **Contact Page** - School contact information, office hours, and contact form

### Admin Features

-   **Dashboard** - Overview of website content and statistics
-   **Content Management** - Easy-to-use interface for updating website content
-   **Media Management** - Upload and organize photos and videos
-   **News Management** - Create and manage news articles and announcements
-   **Event Management** - Add and edit school events
-   **Faculty Management** - Manage faculty and staff information

## 🚀 Quick Start

### Prerequisites

-   PHP 8.2 or higher
-   Composer
-   SQLite (or MySQL/PostgreSQL)

### Installation

1. **Clone the repository**

    ```bash
    git clone <repository-url>
    cd TNHS
    ```

2. **Install dependencies**

    ```bash
    composer install
    ```

3. **Set up environment**

    ```bash
    cp .env.example .env
    php artisan key:generate
    ```

4. **Configure database**

    - For SQLite (default):
        ```bash
        echo "" > database/database.sqlite
        ```
    - For MySQL/PostgreSQL: Update `.env` file with your database credentials

5. **Run migrations and seed data**

    ```bash
    php artisan migrate
    php artisan db:seed --class=TNHSDataSeeder
    ```

6. **Start the development server**

    ```bash
    php artisan serve
    ```

7. **Visit the website**
    - Open your browser and go to `http://localhost:8000`

## 📁 Project Structure

```
TNHS/
├── app/
│   ├── Http/Controllers/     # Controllers for handling requests
│   └── Models/              # Database models
├── database/
│   ├── migrations/          # Database migrations
│   └── seeders/            # Database seeders
├── resources/
│   └── views/              # Blade templates
├── routes/
│   └── web.php             # Web routes
└── public/                 # Public assets
```

## 🎨 Design Features

-   **Responsive Design** - Works perfectly on desktop, tablet, and mobile
-   **Modern UI** - Clean, professional design using Bootstrap 5
-   **Accessibility** - WCAG compliant with proper semantic HTML
-   **Performance** - Optimized for fast loading times
-   **SEO Friendly** - Proper meta tags and structured data

## 📱 Pages Overview

### Homepage (`/`)

-   Hero section with call-to-action buttons
-   Quick statistics about the school
-   Latest news and announcements
-   Upcoming events preview
-   Enrollment call-to-action

### About Us (`/about`)

-   School history and background
-   Mission and vision statements
-   Core values
-   School hymn with lyrics
-   School facilities overview

### Faculty & Staff (`/faculty`)

-   Complete faculty directory
-   Staff information
-   Administration details
-   Contact information for each member
-   Department overview

### Events (`/events`)

-   Upcoming events calendar
-   Past events archive
-   Event categories (Academic, Sports, Cultural)
-   Important academic dates
-   Event submission guidelines

### Media Gallery (`/media`)

-   Photo gallery organized by categories
-   Video gallery with embedded players
-   Upload guidelines
-   Category filtering

### Enrollment (`/enrollment`)

-   Step-by-step enrollment process
-   Required documents checklist
-   Fee structure
-   Important dates
-   Contact information

### Contact (`/contact`)

-   School address and location
-   Phone numbers and email addresses
-   Office hours
-   Contact form
-   Emergency contacts
-   Interactive map

## 🔧 Customization

### Adding Content

1. **News/Announcements**: Use the admin panel or add directly to the database
2. **Faculty**: Add new faculty members through the admin interface
3. **Events**: Create new events with dates, descriptions, and locations
4. **Media**: Upload photos and videos through the media management system

### Styling

-   Main styles are in `resources/views/layouts/app.blade.php`
-   Color scheme uses CSS variables for easy customization
-   Bootstrap 5 classes for responsive design

### Database

-   All content is stored in the database for easy management
-   Use the provided seeders to add sample data
-   Models include relationships and scopes for efficient queries

## 🛠️ Admin Panel

Access the admin panel at `/admin` to manage:

-   News and announcements
-   Events calendar
-   Faculty and staff information
-   Media gallery
-   School information and settings

## 📞 Support

For technical support or questions about the website:

-   Email: support@tnhs.edu.ph
-   Phone: (055) 123-4567

## 📄 License

This project is developed for TAFT NATIONAL HIGH SCHOOL. All rights reserved.

## 🙏 Acknowledgments

-   Built with Laravel 12
-   Styled with Bootstrap 5
-   Icons by Font Awesome
-   Designed for educational institutions

---

**TAFT NATIONAL HIGH SCHOOL** - Empowering students with quality education and values for a brighter future.
