<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\News;
use App\Models\Faculty;
use App\Models\Event;
use App\Models\Media;
use App\Models\SchoolInfo;

class TNHSDataSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Seed School Information
        $this->seedSchoolInfo();

        // Seed News and Announcements
        $this->seedNews();

        // Seed Faculty and Staff
        $this->seedFaculty();

        // Seed Events
        $this->seedEvents();

        // Seed Media
        $this->seedMedia();
    }

    private function seedSchoolInfo()
    {
        $schoolInfo = [
            ['key' => 'mission', 'value' => 'To provide quality education that empowers students with knowledge, skills, and values necessary for lifelong learning and responsible citizenship. We commit to fostering academic excellence, character development, and community service.', 'type' => 'text'],
            ['key' => 'vision', 'value' => 'To be a leading educational institution that produces competent, compassionate, and globally competitive graduates who are committed to nation-building and the betterment of society.', 'type' => 'text'],
            ['key' => 'history', 'value' => 'TAFT NATIONAL HIGH SCHOOL was established in 1998 with the vision of providing accessible and quality education to the youth of Taft, Eastern Samar. Over the past 25+ years, we have consistently produced graduates who excel in various fields and contribute positively to society.', 'type' => 'text'],
            ['key' => 'address', 'value' => 'TAFT NATIONAL HIGH SCHOOL, Taft, Eastern Samar, Philippines', 'type' => 'text'],
            ['key' => 'phone', 'value' => '(055) 123-4567', 'type' => 'text'],
            ['key' => 'email', 'value' => 'info@tnhs.edu.ph', 'type' => 'text'],
            ['key' => 'enrollment_requirements', 'value' => 'Birth Certificate (PSA), Report Card from previous school, Certificate of Good Moral Character, 2x2 ID Pictures (4 copies), Parent/Guardian ID', 'type' => 'text'],
            ['key' => 'enrollment_fees', 'value' => 'Registration Fee: ₱500, Student ID: ₱100, Library Fee: ₱200, Laboratory Fee: ₱300', 'type' => 'text'],
        ];

        foreach ($schoolInfo as $info) {
            SchoolInfo::updateOrCreate(
                ['key' => $info['key']],
                $info
            );
        }
    }

    private function seedNews()
    {
        $news = [
            [
                'title' => 'TNHS Celebrates 25th Anniversary',
                'content' => 'TAFT NATIONAL HIGH SCHOOL celebrated its 25th anniversary with a grand celebration attended by students, faculty, alumni, and community members. The event featured cultural performances, academic competitions, and recognition of outstanding achievements.',
                'type' => 'news',
                'is_published' => true,
                'published_at' => now(),
            ],
            [
                'title' => 'Students Win Regional Science Fair',
                'content' => 'Congratulations to our Grade 10 students who won first place in the Regional Science Fair with their innovative project on renewable energy solutions for rural communities.',
                'type' => 'news',
                'is_published' => true,
                'published_at' => now()->subDays(5),
            ],
            [
                'title' => 'New Computer Laboratory Opens',
                'content' => 'TNHS is proud to announce the opening of our new state-of-the-art computer laboratory, equipped with 30 modern computers and the latest educational software.',
                'type' => 'news',
                'is_published' => true,
                'published_at' => now()->subDays(10),
            ],
            [
                'title' => 'Enrollment for SY 2024-2025 Now Open',
                'content' => 'Enrollment for the School Year 2024-2025 is now open. Early enrollment discounts are available until March 31, 2024. Please visit the school office for more information.',
                'type' => 'announcement',
                'is_published' => true,
                'published_at' => now()->subDays(15),
            ],
            [
                'title' => 'Parent-Teacher Conference Schedule',
                'content' => 'The first Parent-Teacher Conference for the current school year will be held on October 15, 2024. All parents are encouraged to attend to discuss their child\'s academic progress.',
                'type' => 'announcement',
                'is_published' => true,
                'published_at' => now()->subDays(20),
            ],
            [
                'title' => 'Sports Meet 2024 Results',
                'content' => 'Congratulations to all participants in the Annual Sports Meet 2024. Special recognition to the winning teams and individual athletes who demonstrated excellent sportsmanship.',
                'type' => 'news',
                'is_published' => true,
                'published_at' => now()->subDays(25),
            ],
        ];

        foreach ($news as $article) {
            News::create($article);
        }
    }

    private function seedFaculty()
    {
        $faculty = [
            // Teachers
            [
                'name' => 'Maria Santos Cruz',
                'position' => 'Principal',
                'department' => 'Administration',
                'email' => 'principal@tnhs.edu.ph',
                'phone' => '(055) 123-4571',
                'type' => 'admin',
                'bio' => 'Ms. Cruz has been serving as Principal of TNHS for 8 years. She holds a Master\'s degree in Educational Leadership and is committed to academic excellence.',
                'is_active' => true,
                'sort_order' => 1,
            ],
            [
                'name' => 'Juan Dela Cruz',
                'position' => 'Vice Principal',
                'department' => 'Administration',
                'email' => 'viceprincipal@tnhs.edu.ph',
                'phone' => '(055) 123-4572',
                'type' => 'admin',
                'bio' => 'Mr. Dela Cruz has 15 years of experience in educational administration and specializes in student discipline and academic programs.',
                'is_active' => true,
                'sort_order' => 2,
            ],
            [
                'name' => 'Ana Reyes',
                'position' => 'English Teacher',
                'department' => 'Languages',
                'email' => 'ana.reyes@tnhs.edu.ph',
                'phone' => '(055) 123-4575',
                'type' => 'teacher',
                'bio' => 'Ms. Reyes has been teaching English for 12 years. She specializes in literature and creative writing.',
                'is_active' => true,
                'sort_order' => 3,
            ],
            [
                'name' => 'Pedro Martinez',
                'position' => 'Mathematics Teacher',
                'department' => 'Mathematics',
                'email' => 'pedro.martinez@tnhs.edu.ph',
                'phone' => '(055) 123-4576',
                'type' => 'teacher',
                'bio' => 'Mr. Martinez has 10 years of experience teaching mathematics. He is passionate about making math accessible to all students.',
                'is_active' => true,
                'sort_order' => 4,
            ],
            [
                'name' => 'Carmen Garcia',
                'position' => 'Science Teacher',
                'department' => 'Science',
                'email' => 'carmen.garcia@tnhs.edu.ph',
                'phone' => '(055) 123-4577',
                'type' => 'teacher',
                'bio' => 'Ms. Garcia has been teaching science for 8 years. She leads the school\'s science club and organizes science fairs.',
                'is_active' => true,
                'sort_order' => 5,
            ],
            // Staff
            [
                'name' => 'Roberto Santos',
                'position' => 'School Registrar',
                'department' => 'Administration',
                'email' => 'registrar@tnhs.edu.ph',
                'phone' => '(055) 123-4578',
                'type' => 'staff',
                'bio' => 'Mr. Santos handles student records and enrollment processes. He has been with TNHS for 12 years.',
                'is_active' => true,
                'sort_order' => 6,
            ],
            [
                'name' => 'Luzviminda Flores',
                'position' => 'Guidance Counselor',
                'department' => 'Guidance',
                'email' => 'guidance@tnhs.edu.ph',
                'phone' => '(055) 123-4573',
                'type' => 'staff',
                'bio' => 'Ms. Flores provides counseling services and career guidance to students. She has a Master\'s degree in Guidance and Counseling.',
                'is_active' => true,
                'sort_order' => 7,
            ],
        ];

        foreach ($faculty as $member) {
            Faculty::create($member);
        }
    }

    private function seedEvents()
    {
        $events = [
            [
                'title' => 'Opening of Classes SY 2024-2025',
                'description' => 'Welcome back students! The new school year begins with orientation programs and distribution of class schedules.',
                'start_date' => now()->addDays(30),
                'end_date' => now()->addDays(30),
                'location' => 'School Campus',
                'type' => 'academic',
                'is_published' => true,
            ],
            [
                'title' => 'Annual Sports Meet',
                'description' => 'Join us for the annual sports competition featuring various athletic events and team sports.',
                'start_date' => now()->addDays(45),
                'end_date' => now()->addDays(47),
                'location' => 'School Grounds',
                'type' => 'sports',
                'is_published' => true,
            ],
            [
                'title' => 'Science Fair 2024',
                'description' => 'Students showcase their innovative science projects and experiments in this annual event.',
                'start_date' => now()->addDays(60),
                'end_date' => now()->addDays(60),
                'location' => 'School Auditorium',
                'type' => 'academic',
                'is_published' => true,
            ],
            [
                'title' => 'Cultural Festival',
                'description' => 'Celebrate our rich cultural heritage through music, dance, and traditional performances.',
                'start_date' => now()->addDays(75),
                'end_date' => now()->addDays(75),
                'location' => 'School Auditorium',
                'type' => 'cultural',
                'is_published' => true,
            ],
            [
                'title' => 'Parent-Teacher Conference',
                'description' => 'Meet with teachers to discuss your child\'s academic progress and development.',
                'start_date' => now()->addDays(90),
                'end_date' => now()->addDays(90),
                'location' => 'Classrooms',
                'type' => 'academic',
                'is_published' => true,
            ],
        ];

        foreach ($events as $event) {
            Event::create($event);
        }
    }

    private function seedMedia()
    {
        $media = [
            [
                'title' => 'Graduation Ceremony 2024',
                'description' => 'Photos from the graduation ceremony of the Class of 2024',
                'file_path' => 'media/graduation2024.jpg',
                'file_name' => 'graduation2024.jpg',
                'file_type' => 'image',
                'mime_type' => 'image/jpeg',
                'file_size' => 2048576,
                'category' => 'events',
                'is_published' => true,
                'sort_order' => 1,
            ],
            [
                'title' => 'Science Fair Projects',
                'description' => 'Students presenting their science fair projects',
                'file_path' => 'media/sciencefair2024.jpg',
                'file_name' => 'sciencefair2024.jpg',
                'file_type' => 'image',
                'mime_type' => 'image/jpeg',
                'file_size' => 1536000,
                'category' => 'activities',
                'is_published' => true,
                'sort_order' => 2,
            ],
            [
                'title' => 'Sports Meet Highlights',
                'description' => 'Highlights from the annual sports meet competition',
                'file_path' => 'media/sportsmeet2024.mp4',
                'file_name' => 'sportsmeet2024.mp4',
                'file_type' => 'video',
                'mime_type' => 'video/mp4',
                'file_size' => 52428800,
                'category' => 'events',
                'is_published' => true,
                'sort_order' => 3,
            ],
            [
                'title' => 'Faculty Meeting',
                'description' => 'Faculty members during a professional development meeting',
                'file_path' => 'media/facultymeeting.jpg',
                'file_name' => 'facultymeeting.jpg',
                'file_type' => 'image',
                'mime_type' => 'image/jpeg',
                'file_size' => 1024000,
                'category' => 'faculty',
                'is_published' => true,
                'sort_order' => 4,
            ],
        ];

        foreach ($media as $item) {
            Media::create($item);
        }
    }
}
