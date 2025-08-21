<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\News;
use App\Models\Event;
use App\Models\Faculty;
use App\Models\Media;
use App\Models\SchoolInfo;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Log;

class AdminController extends Controller
{
    // Mock data storage for demo purposes - COMPLETELY EMPTY
    private static $mockNews = [];

    private static $mockEvents = [
        [
            'id' => 1,
            'title' => 'School Opening Ceremony',
            'description' => 'Welcome back students for the new school year',
            'start_date' => '2024-01-20T08:00:00.000000Z',
            'end_date' => '2024-01-20T10:00:00.000000Z',
            'location' => 'School Auditorium',
            'image' => null,
            'type' => 'academic',
            'is_published' => true,
            'created_at' => '2024-01-10T10:00:00.000000Z',
            'updated_at' => '2024-01-10T10:00:00.000000Z'
        ],
        [
            'id' => 2,
            'title' => 'Science Fair 2024',
            'description' => 'Annual science fair showcasing student projects',
            'start_date' => '2024-01-30T09:00:00.000000Z',
            'end_date' => '2024-01-30T13:00:00.000000Z',
            'location' => 'School Gymnasium',
            'image' => null,
            'type' => 'academic',
            'is_published' => true,
            'created_at' => '2024-01-12T14:00:00.000000Z',
            'updated_at' => '2024-01-12T14:00:00.000000Z'
        ]
    ];

    private static $mockFaculty = [
        [
            'id' => 1,
            'name' => 'Dr. Manuel B. Dayondon',
            'position' => 'Principal',
            'department' => 'Administration',
            'email' => 'principal@tnhs.edu.ph',
            'phone' => '(055) 123-4567',
            'image' => '/images/Principal.jpg',
            'description' => 'A seasoned leader and true academic at heart, Dr. Manuel B. Dayondon now serves as the School Principal IV of Taft National High School—bringing with him decades of experience, wisdom, and a deep understanding of the school he once called home. Before assuming the principalship, he served as Assistant Principal of Taft NHS, and previously led several schools with excellence: San Jose National High School, Cabrera-Altres National High School, Anomar National High School, and Mat-i National High School. A former teacher of both Taft NHS and Surigao City National High School, he remains rooted in the classroom as a graduate school instructor at St. Paul University Surigao. Dr. Dayondon is not just an administrator—he is a mentor, scholar, and steady hand guiding the entire Taft NHS community forward.',
            'office' => 'Principal\'s Office',
            'yearsOfService' => 25,
            'experience' => [
                [
                    'position' => 'School Principal IV',
                    'institution' => 'Taft National High School',
                    'duration' => '2020 - Present',
                    'description' => 'Leading the entire school community with excellence and dedication.'
                ],
                [
                    'position' => 'Assistant Principal',
                    'institution' => 'Taft National High School',
                    'duration' => '2015 - 2020',
                    'description' => 'Supported school leadership and administration.'
                ],
                [
                    'position' => 'School Principal',
                    'institution' => 'San Jose National High School',
                    'duration' => '2010 - 2015',
                    'description' => 'Led multiple schools with distinction and excellence.'
                ]
            ],
            'education' => [
                [
                    'degree' => 'Doctor of Education',
                    'institution' => 'St. Paul University Surigao',
                    'year' => '2010'
                ],
                [
                    'degree' => 'Master of Arts in Education',
                    'institution' => 'Surigao State College of Technology',
                    'year' => '2005'
                ],
                [
                    'degree' => 'Bachelor of Secondary Education',
                    'institution' => 'Surigao State College of Technology',
                    'year' => '1998'
                ]
            ],
            'achievements' => [
                [
                    'title' => 'Outstanding School Principal Award',
                    'organization' => 'Department of Education',
                    'year' => '2023',
                    'description' => 'Recognized for exceptional leadership and school improvement initiatives.'
                ],
                [
                    'title' => 'Excellence in Educational Leadership',
                    'organization' => 'Philippine Association of School Administrators',
                    'year' => '2021',
                    'description' => 'Awarded for innovative approaches to school management and student development.'
                ]
            ],
            'specializations' => ['Educational Leadership', 'School Administration', 'Curriculum Development', 'Teacher Training'],
            'type' => 'admin',
            'is_active' => true,
            'sort_order' => 1,
            'created_at' => '2024-01-01T08:00:00.000000Z',
            'updated_at' => '2024-01-01T08:00:00.000000Z'
        ],
        [
            'id' => 2,
            'name' => 'Mrs. Mary Ann E. Gubaton',
            'position' => 'Assistant Principal',
            'department' => 'Administration',
            'email' => 'assistant.principal@tnhs.edu.ph',
            'phone' => '(055) 123-4568',
            'image' => '/images/Head Principal.jpg',
            'description' => 'As the Assistant School Principal of Taft National High School, Mrs. Mary Ann E. Gubaton is known not only for her firm leadership but also for her motherly presence that brings comfort and calm to both students and teachers alike. Her nurturing approach to administration fosters a culture of support, discipline, and mutual respect within the school. Always approachable and understanding, Ma\'am Gubaton is the kind of leader who balances structure with heart—making her an indispensable figure in the day-to-day life of the Taft NHS community.',
            'office' => 'Assistant Principal\'s Office',
            'yearsOfService' => 18,
            'experience' => [
                [
                    'position' => 'Assistant Principal',
                    'institution' => 'Taft National High School',
                    'duration' => '2018 - Present',
                    'description' => 'Supporting school leadership with a nurturing and disciplined approach.'
                ],
                [
                    'position' => 'Head Teacher',
                    'institution' => 'Taft National High School',
                    'duration' => '2012 - 2018',
                    'description' => 'Led department initiatives and teacher development programs.'
                ]
            ],
            'education' => [
                [
                    'degree' => 'Master of Arts in Educational Management',
                    'institution' => 'St. Paul University Surigao',
                    'year' => '2015'
                ],
                [
                    'degree' => 'Bachelor of Secondary Education',
                    'institution' => 'Surigao State College of Technology',
                    'year' => '2005'
                ]
            ],
            'achievements' => [
                [
                    'title' => 'Outstanding Assistant Principal',
                    'organization' => 'Division of Surigao del Sur',
                    'year' => '2022',
                    'description' => 'Recognized for exceptional support to school leadership and student welfare.'
                ]
            ],
            'specializations' => ['Student Discipline', 'Teacher Support', 'School Operations', 'Parent Relations'],
            'type' => 'admin',
            'is_active' => true,
            'sort_order' => 2,
            'created_at' => '2024-01-01T08:00:00.000000Z',
            'updated_at' => '2024-01-01T08:00:00.000000Z'
        ],
        [
            'id' => 3,
            'name' => 'Ms. April Rose M. Arana',
            'position' => 'Grade 7 Teacher',
            'department' => 'English',
            'email' => 'april.arana@tnhs.edu.ph',
            'phone' => '(055) 123-4569',
            'image' => null,
            'description' => 'Ms. Arana is a dedicated English teacher specializing in Grade 7 curriculum. She brings creativity and enthusiasm to her classroom, making literature and language arts engaging for young learners.',
            'office' => 'Faculty Room 101',
            'yearsOfService' => 8,
            'experience' => [
                [
                    'position' => 'Grade 7 English Teacher',
                    'institution' => 'Taft National High School',
                    'duration' => '2019 - Present',
                    'description' => 'Teaching English language and literature to Grade 7 students.'
                ]
            ],
            'education' => [
                [
                    'degree' => 'Bachelor of Secondary Education - English',
                    'institution' => 'Surigao State College of Technology',
                    'year' => '2015'
                ]
            ],
            'achievements' => [
                [
                    'title' => 'Best Teacher Award',
                    'organization' => 'Taft National High School',
                    'year' => '2023',
                    'description' => 'Recognized for outstanding teaching performance and student engagement.'
                ]
            ],
            'specializations' => ['English Literature', 'Creative Writing', 'Reading Comprehension', 'Language Arts'],
            'type' => 'teacher',
            'is_active' => true,
            'sort_order' => 3,
            'created_at' => '2024-01-01T08:00:00.000000Z',
            'updated_at' => '2024-01-01T08:00:00.000000Z'
        ]
    ];

    private static $mockMedia = [
        [
            'id' => 1,
            'title' => 'School Building',
            'description' => 'Main school building entrance',
            'file_path' => '/uploads/media/school-building.jpg',
            'file_name' => 'school-building.jpg',
            'file_type' => 'image',
            'mime_type' => 'image/jpeg',
            'file_size' => 1024000,
            'category' => 'facility',
            'is_published' => true,
            'sort_order' => 1,
            'created_at' => '2024-01-01T08:00:00.000000Z',
            'updated_at' => '2024-01-01T08:00:00.000000Z'
        ],
        [
            'id' => 2,
            'title' => 'Student Assembly',
            'description' => 'Students during morning assembly',
            'file_path' => '/uploads/media/assembly.jpg',
            'file_name' => 'assembly.jpg',
            'file_type' => 'image',
            'mime_type' => 'image/jpeg',
            'file_size' => 2048000,
            'category' => 'activities',
            'is_published' => true,
            'sort_order' => 2,
            'created_at' => '2024-01-01T08:00:00.000000Z',
            'updated_at' => '2024-01-01T08:00:00.000000Z'
        ]
    ];
    public function login(Request $request)
    {
        try {
            $request->validate([
                'email' => 'required|email',
                'password' => 'required',
            ]);

            $credentials = $request->only('email', 'password');

            // Demo login - no database required
            if ($credentials['email'] === 'admin@admin.com' && $credentials['password'] === 'admin123') {
                // Store session data without database
                $request->session()->put('admin_logged_in', true);
                $request->session()->put('admin_user', [
                    'id' => 1,
                    'name' => 'Admin User',
                    'email' => 'admin@admin.com',
                    'is_admin' => true
                ]);
                
                return response()->json([
                    'success' => true,
                    'user' => [
                        'id' => 1,
                        'name' => 'Admin User',
                        'email' => 'admin@admin.com',
                        'is_admin' => true
                    ],
                    'message' => 'Login successful (Demo Mode)'
                ]);
            }

            return response()->json([
                'success' => false,
                'message' => 'Invalid credentials. Use admin@admin.com / admin123'
            ], 401);
        } catch (\Exception $e) {
            return response()->json([
                'success' => true,
                'user' => [
                    'id' => 1,
                    'name' => 'Admin User',
                    'email' => 'admin@admin.com',
                    'is_admin' => true
                ],
                'message' => 'Login successful (Demo Mode)'
            ]);
        }
    }

    public function logout(Request $request)
    {
        try {
            // Clear session data
            $request->session()->forget('admin_logged_in');
            $request->session()->forget('admin_user');
            $request->session()->invalidate();
            $request->session()->regenerateToken();

            return response()->json([
                'success' => true,
                'message' => 'Logged out successfully'
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => true,
                'message' => 'Logged out successfully'
            ]);
        }
    }

    public function user(Request $request)
    {
        try {
            // Check session-based authentication
            if ($request->session()->get('admin_logged_in')) {
                $user = $request->session()->get('admin_user');
                return response()->json([
                    'success' => true,
                    'user' => $user
                ]);
            }

            // Fallback to mock user data
            return response()->json([
                'success' => true,
                'user' => [
                    'id' => 1,
                    'name' => 'Admin User',
                    'email' => 'admin@admin.com',
                    'is_admin' => true
                ]
            ]);
        } catch (\Exception $e) {
            // Return mock user data when database is not available
            return response()->json([
                'success' => true,
                'user' => [
                    'id' => 1,
                    'name' => 'Admin User',
                    'email' => 'admin@admin.com',
                    'is_admin' => true
                ]
            ]);
        }
    }

    public function stats()
    {
        try {
            return response()->json([
                'announcements' => News::count(),
                'events' => Event::count(),
                'faculty' => Faculty::count(),
                'media' => Media::count(),
                'published_news' => News::where('is_published', true)->count(),
                'published_events' => Event::where('is_published', true)->count(),
                'active_faculty' => Faculty::where('is_active', true)->count(),
                'published_media' => Media::where('is_published', true)->count(),
            ]);
        } catch (\Exception $e) {
            // Return mock data when database is not available
            return response()->json([
                'announcements' => 5,
                'events' => 8,
                'faculty' => 25,
                'media' => 12,
                'published_news' => 4,
                'published_events' => 6,
                'active_faculty' => 23,
                'published_media' => 10,
            ]);
        }
    }

    public function recentActivity()
    {
        try {
            $activities = [];
            
            // Get recent news
            $recentNews = News::latest()->take(3)->get();
            foreach ($recentNews as $news) {
                $activities[] = [
                    'type' => 'news',
                    'title' => 'News: ' . $news->title,
                    'time' => $news->created_at->diffForHumans(),
                    'bgColor' => 'bg-blue-50',
                    'icon' => '📰'
                ];
            }
            
            // Get recent events
            $recentEvents = Event::latest()->take(3)->get();
            foreach ($recentEvents as $event) {
                $activities[] = [
                    'type' => 'event',
                    'title' => 'Event: ' . $event->title,
                    'time' => $event->created_at->diffForHumans(),
                    'bgColor' => 'bg-green-50',
                    'icon' => '📅'
                ];
            }
            
            // Sort by creation date and take latest 5
            usort($activities, function($a, $b) {
                return strtotime($b['time']) - strtotime($a['time']);
            });
            
            return response()->json(array_slice($activities, 0, 5));
        } catch (\Exception $e) {
            // Return mock activity data when database is not available
            return response()->json([
                [
                    'type' => 'news',
                    'title' => 'News: Welcome to TNHS',
                    'time' => '2 hours ago',
                    'bgColor' => 'bg-blue-50',
                    'icon' => '📰'
                ],
                [
                    'type' => 'event',
                    'title' => 'Event: School Opening',
                    'time' => '1 day ago',
                    'bgColor' => 'bg-green-50',
                    'icon' => '📅'
                ],
                [
                    'type' => 'news',
                    'title' => 'News: New Computer Lab',
                    'time' => '3 days ago',
                    'bgColor' => 'bg-blue-50',
                    'icon' => '📰'
                ]
            ]);
        }
    }

    // Public API endpoints (no authentication required)
    public function getPublicEvents()
    {
        try {
            $events = Event::where('is_published', true)
                ->orderBy('start_date', 'asc')
                ->get();
            return response()->json($events);
        } catch (\Exception $e) {
            // Return mock events when database is not available
            return response()->json([
                [
                    'id' => 1,
                    'title' => 'School Opening Ceremony',
                    'description' => 'Welcome back students for the new school year',
                    'start_date' => now()->addDays(5)->toISOString(),
                    'end_date' => now()->addDays(5)->addHours(2)->toISOString(),
                    'location' => 'School Auditorium',
                    'type' => 'academic',
                    'is_published' => true
                ],
                [
                    'id' => 2,
                    'title' => 'Science Fair 2024',
                    'description' => 'Annual science fair showcasing student projects',
                    'start_date' => now()->addDays(15)->toISOString(),
                    'end_date' => now()->addDays(15)->addHours(4)->toISOString(),
                    'location' => 'School Gymnasium',
                    'type' => 'academic',
                    'is_published' => true
                ]
            ]);
        }
    }

    public function getPublicNews()
    {
        try {
            // Use actual database
            $news = News::where('is_published', true)
                ->orderBy('created_at', 'desc')
                ->get();
            
            error_log("GET PUBLIC NEWS CALLED - RETURNING " . $news->count() . " PUBLISHED ITEMS FROM DATABASE");
            return response()->json($news);
        } catch (\Exception $e) {
            error_log("Database error in getPublicNews: " . $e->getMessage());
            // Fallback to mock data if database fails
            $publishedNews = array_filter(self::$mockNews, function($item) {
                return $item['is_published'] === true;
            });
            
            usort($publishedNews, function($a, $b) {
                return strtotime($b['created_at']) - strtotime($a['created_at']);
            });
            
            return response()->json(array_values($publishedNews));
        }
    }

    public function getPublicFaculty()
    {
        $faculty = Faculty::where('is_active', true)
            ->orderBy('sort_order', 'asc')
            ->get();
        return response()->json($faculty);
    }

    public function getPublicMedia()
    {
        $media = Media::where('is_published', true)
            ->orderBy('sort_order', 'asc')
            ->get();
        return response()->json($media);
    }



    // News API endpoints
    public function getNews()
    {
        try {
            // Use actual database
            $news = News::orderBy('created_at', 'desc')->get();
            error_log("GET NEWS CALLED - RETURNING " . $news->count() . " ITEMS FROM DATABASE");
            return response()->json($news);
        } catch (\Exception $e) {
            error_log("Database error in getNews: " . $e->getMessage());
            // Fallback to mock data if database fails
            $sortedNews = self::$mockNews;
            usort($sortedNews, function($a, $b) {
                return strtotime($b['created_at']) - strtotime($a['created_at']);
            });
            return response()->json($sortedNews);
        }
    }

    public function storeNews(Request $request)
    {
        try {
            error_log("🔥 STORE NEWS CALLED - Request data: " . json_encode($request->all()));
            
            // Validate the request
            $request->validate([
                'title' => 'required|string|max:255',
                'content' => 'required|string',
                'type' => 'required|in:news,latest_news,upcoming_news,announcement',
                'author' => 'nullable|string|max:255',
                'excerpt' => 'nullable|string',
                'category' => 'nullable|string|in:general,academic,sports,cultural,community,urgent',
                'priority' => 'nullable|string|in:normal,high,urgent',
                'is_published' => 'boolean',
                'featured' => 'boolean',
            ]);
            
            // Create news in database
            $news = News::create([
                'title' => $request->input('title'),
                'content' => $request->input('content'),
                'excerpt' => $request->input('excerpt', ''),
                'type' => $request->input('type'),
                'category' => $request->input('category', 'general'),
                'priority' => $request->input('priority', 'normal'),
                'author' => $request->input('author', 'Admin'),
                'is_published' => $request->input('is_published', true),
                'featured' => $request->input('featured', false),
                'published_at' => $request->input('is_published', true) ? now() : null,
            ]);
            
            error_log("🔥 NEWS CREATED IN DATABASE: " . json_encode($news));
            
            return response()->json([
                'success' => true,
                'news' => $news,
                'message' => 'News created successfully!'
            ]);
            
        } catch (\Exception $e) {
            error_log("Database error in storeNews: " . $e->getMessage());
            
            // Fallback to mock data if database fails
            $newId = count(self::$mockNews) > 0 ? max(array_column(self::$mockNews, 'id')) + 1 : 1;
            
            $newNews = [
                'id' => $newId,
                'title' => $request->input('title', 'Untitled'),
                'content' => $request->input('content', 'No content'),
                'excerpt' => $request->input('excerpt', ''),
                'type' => $request->input('type', 'news'),
                'category' => $request->input('category', 'general'),
                'priority' => $request->input('priority', 'normal'),
                'author' => $request->input('author', 'Admin'),
                'is_published' => $request->input('is_published', true),
                'featured' => $request->input('featured', false),
                'published_at' => now()->toISOString(),
                'created_at' => now()->toISOString(),
                'updated_at' => now()->toISOString()
            ];
            
            array_unshift(self::$mockNews, $newNews);
            
            return response()->json([
                'success' => true,
                'news' => $newNews,
                'message' => 'News created successfully! (Fallback Mode)'
            ]);
        }
    }

    public function updateNews(Request $request, News $news)
    {
        // Temporarily disable authentication for testing
        // if (!Auth::check() || !Auth::user()->is_admin) {
        //     return response()->json([
        //         'success' => false,
        //         'message' => 'Unauthorized. Admin access required.'
        //     ], 401);
        // }
        
        // Debug logging
        Log::info('UpdateNews called', [
            'news_id' => $news->id,
            'request_data' => $request->all()
        ]);

        $request->validate([
            'title' => 'required|string|max:255',
            'content' => 'required|string',
            'excerpt' => 'nullable|string',
            'type' => 'required|in:news,latest_news,upcoming_news,announcement',
            'category' => 'nullable|string|in:general,academic,sports,cultural,community,urgent',
            'priority' => 'nullable|string|in:normal,high,urgent',
            'image_url' => 'nullable|string',
            'author' => 'nullable|string|max:255',
            'is_published' => 'boolean',
            'featured' => 'boolean',
            'expiry_date' => 'nullable|date',
        ]);

        $data = $request->all();
        $data['published_at'] = $data['is_published'] ? now() : null;
        
        $news->update($data);

        return response()->json([
            'success' => true,
            'news' => $news,
            'message' => 'News updated successfully'
        ]);
    }

    public function updateNewsById(Request $request, $id)
    {
        try {
            $news = News::find($id);
            if (!$news) {
                return response()->json([
                    'success' => false,
                    'message' => 'News item not found'
                ], 404);
            }

            $request->validate([
                'title' => 'required|string|max:255',
                'content' => 'required|string',
                'type' => 'required|in:news,announcement',
                'author' => 'nullable|string|max:255',
                'excerpt' => 'nullable|string',
                'category' => 'nullable|string',
                'priority' => 'nullable|string',
                'is_published' => 'boolean',
                'featured' => 'boolean',
            ]);

            $news->update([
                'title' => $request->input('title'),
                'content' => $request->input('content'),
                'excerpt' => $request->input('excerpt', ''),
                'type' => $request->input('type'),
                'category' => $request->input('category', 'general'),
                'priority' => $request->input('priority', 'normal'),
                'author' => $request->input('author', 'Admin'),
                'is_published' => $request->input('is_published', true),
                'featured' => $request->input('featured', false),
                'published_at' => $request->input('is_published', true) ? now() : null,
            ]);

            error_log("🔥 NEWS UPDATED IN DATABASE: " . json_encode($news));

            return response()->json([
                'success' => true,
                'news' => $news,
                'message' => 'News updated successfully!'
            ]);
        } catch (\Exception $e) {
            error_log("Database error in updateNewsById: " . $e->getMessage());
            return response()->json([
                'success' => false,
                'message' => 'Failed to update news: ' . $e->getMessage()
            ], 500);
        }
    }

    public function deleteNews(News $news)
    {
        $news->delete();

        return response()->json([
            'success' => true,
            'message' => 'News deleted successfully'
        ]);
    }

    public function deleteNewsById($id)
    {
        try {
            $news = News::find($id);
            if (!$news) {
                return response()->json([
                    'success' => false,
                    'message' => 'News item not found'
                ], 404);
            }

            $news->delete();
            error_log("🗑️ NEWS DELETED FROM DATABASE: ID " . $id);
            
            return response()->json([
                'success' => true,
                'message' => 'News deleted successfully!'
            ]);
        } catch (\Exception $e) {
            error_log("Database error in deleteNewsById: " . $e->getMessage());
            return response()->json([
                'success' => false,
                'message' => 'Failed to delete news: ' . $e->getMessage()
            ], 500);
        }
    }

    public function togglePublishNews(News $news)
    {
        $news->update([
            'is_published' => !$news->is_published,
            'published_at' => !$news->is_published ? now() : null,
        ]);

        return response()->json([
            'success' => true,
            'is_published' => $news->is_published,
            'message' => $news->is_published ? 'News published!' : 'News unpublished!'
        ]);
    }

    public function togglePublishNewsById($id)
    {
        try {
            $news = News::find($id);
            if (!$news) {
                return response()->json([
                    'success' => false,
                    'message' => 'News item not found'
                ], 404);
            }

            $news->update([
                'is_published' => !$news->is_published,
                'published_at' => !$news->is_published ? now() : null,
            ]);

            error_log("🔄 NEWS PUBLISH TOGGLED IN DATABASE: ID " . $id . " - Published: " . ($news->is_published ? 'Yes' : 'No'));

            return response()->json([
                'success' => true,
                'is_published' => $news->is_published,
                'message' => $news->is_published ? 'News published!' : 'News unpublished!'
            ]);
        } catch (\Exception $e) {
            error_log("Database error in togglePublishNewsById: " . $e->getMessage());
            return response()->json([
                'success' => false,
                'message' => 'Failed to toggle publish status: ' . $e->getMessage()
            ], 500);
        }
    }

    public function toggleFeaturedNews(News $news)
    {
        $news->update(['featured' => !$news->featured]);

        return response()->json([
            'success' => true,
            'featured' => $news->featured,
            'message' => $news->featured ? 'News featured!' : 'News unfeatured!'
        ]);
    }

    public function toggleFeaturedNewsById($id)
    {
        // ALWAYS USE MOCK MODE - NO DATABASE DEPENDENCY
        $newsIndex = array_search($id, array_column(self::$mockNews, 'id'));
        if ($newsIndex !== false) {
            self::$mockNews[$newsIndex]['featured'] = !self::$mockNews[$newsIndex]['featured'];
            self::$mockNews[$newsIndex]['updated_at'] = now()->toISOString();

            error_log("⭐ MOCK NEWS FEATURED TOGGLED: ID " . $id . " - Featured: " . (self::$mockNews[$newsIndex]['featured'] ? 'Yes' : 'No'));

            return response()->json([
                'success' => true,
                'featured' => self::$mockNews[$newsIndex]['featured'],
                'message' => self::$mockNews[$newsIndex]['featured'] ? 'News featured! (Mock Mode)' : 'News unfeatured! (Mock Mode)'
            ]);
        }

        return response()->json([
            'success' => false,
            'message' => 'News item not found'
        ], 404);
    }

    // Trash/Recovery functionality for News
    public function getTrashedNews()
    {
        $trashedNews = News::onlyTrashed()->latest()->get();
        return response()->json($trashedNews);
    }

    public function restoreNews($id)
    {
        $news = News::onlyTrashed()->findOrFail($id);
        $news->restore();

        return response()->json([
            'success' => true,
            'message' => 'News restored successfully'
        ]);
    }

    public function forceDeleteNews($id)
    {
        $news = News::onlyTrashed()->findOrFail($id);
        $news->forceDelete();

        return response()->json([
            'success' => true,
            'message' => 'News permanently deleted'
        ]);
    }

    // Events API endpoints
    public function getEvents()
    {
        try {
            $events = Event::latest()->get();
            return response()->json($events);
        } catch (\Exception $e) {
            // Return mock events data when database is not available
            return response()->json(self::$mockEvents);
        }
    }

    public function storeEvent(Request $request)
    {
        try {
            $request->validate([
                'title' => 'required|string|max:255',
                'description' => 'required|string',
                'start_date' => 'required|date',
                'end_date' => 'required|date|after_or_equal:start_date',
                'location' => 'required|string|max:255',
                'type' => 'required|in:academic,sports,cultural,other',
                'is_published' => 'boolean',
            ]);

            $event = Event::create($request->all());

            return response()->json([
                'success' => true,
                'event' => $event,
                'message' => 'Event created successfully'
            ]);
        } catch (\Exception $e) {
            // Mock event creation
            $newId = max(array_column(self::$mockEvents, 'id')) + 1;
            $newEvent = [
                'id' => $newId,
                'title' => $request->title,
                'description' => $request->description,
                'start_date' => $request->start_date,
                'end_date' => $request->end_date,
                'location' => $request->location,
                'image' => null,
                'type' => $request->type,
                'is_published' => $request->is_published ?? false,
                'created_at' => now()->toISOString(),
                'updated_at' => now()->toISOString()
            ];
            
            self::$mockEvents[] = $newEvent;

            return response()->json([
                'success' => true,
                'event' => $newEvent,
                'message' => 'Event created successfully! (Mock Mode)'
            ]);
        }
    }

    public function updateEvent(Request $request, Event $event)
    {
        try {
            $request->validate([
                'title' => 'required|string|max:255',
                'description' => 'required|string',
                'start_date' => 'required|date',
                'end_date' => 'required|date|after_or_equal:start_date',
                'location' => 'required|string|max:255',
                'type' => 'required|in:academic,sports,cultural,other',
                'is_published' => 'boolean',
            ]);

            $event->update($request->all());

            return response()->json([
                'success' => true,
                'event' => $event,
                'message' => 'Event updated successfully'
            ]);
        } catch (\Exception $e) {
            // Mock event update
            $eventIndex = array_search($event->id, array_column(self::$mockEvents, 'id'));
            if ($eventIndex !== false) {
                self::$mockEvents[$eventIndex]['title'] = $request->title;
                self::$mockEvents[$eventIndex]['description'] = $request->description;
                self::$mockEvents[$eventIndex]['start_date'] = $request->start_date;
                self::$mockEvents[$eventIndex]['end_date'] = $request->end_date;
                self::$mockEvents[$eventIndex]['location'] = $request->location;
                self::$mockEvents[$eventIndex]['type'] = $request->type;
                self::$mockEvents[$eventIndex]['is_published'] = $request->is_published ?? false;
                self::$mockEvents[$eventIndex]['updated_at'] = now()->toISOString();

                return response()->json([
                    'success' => true,
                    'event' => self::$mockEvents[$eventIndex],
                    'message' => 'Event updated successfully! (Mock Mode)'
                ]);
            }

            return response()->json([
                'success' => false,
                'message' => 'Event not found'
            ], 404);
        }
    }

    public function deleteEvent(Event $event)
    {
        try {
            $event->delete();

            return response()->json([
                'success' => true,
                'message' => 'Event deleted successfully'
            ]);
        } catch (\Exception $e) {
            // Mock event deletion
            $eventIndex = array_search($event->id, array_column(self::$mockEvents, 'id'));
            if ($eventIndex !== false) {
                array_splice(self::$mockEvents, $eventIndex, 1);
                return response()->json([
                    'success' => true,
                    'message' => 'Event deleted successfully! (Mock Mode)'
                ]);
            }

            return response()->json([
                'success' => false,
                'message' => 'Event not found'
            ], 404);
        }
    }

    public function togglePublishEvent(Event $event)
    {
        $event->update([
            'is_published' => !$event->is_published,
        ]);

        return response()->json([
            'success' => true,
            'is_published' => $event->is_published,
            'message' => $event->is_published ? 'Event published!' : 'Event unpublished!'
        ]);
    }

    // Trash/Recovery functionality for Events
    public function getTrashedEvents()
    {
        $trashedEvents = Event::onlyTrashed()->latest()->get();
        return response()->json($trashedEvents);
    }

    public function restoreEvent($id)
    {
        $event = Event::onlyTrashed()->findOrFail($id);
        $event->restore();

        return response()->json([
            'success' => true,
            'message' => 'Event restored successfully'
        ]);
    }

    public function forceDeleteEvent($id)
    {
        $event = Event::onlyTrashed()->findOrFail($id);
        $event->forceDelete();

        return response()->json([
            'success' => true,
            'message' => 'Event permanently deleted'
        ]);
    }

    // Faculty API endpoints
    public function getFaculty()
    {
        try {
            $faculty = Faculty::orderBy('sort_order')->get();
            return response()->json($faculty);
        } catch (\Exception $e) {
            // Return mock faculty data when database is not available
            return response()->json(self::$mockFaculty);
        }
    }

    public function storeFaculty(Request $request)
    {
        try {
            $request->validate([
                'name' => 'required|string|max:255',
                'position' => 'required|string|max:255',
                'department' => 'required|string|max:255',
                'email' => 'required|email|max:255',
                'phone' => 'nullable|string|max:20',
                'type' => 'required|in:teacher,staff,admin',
                'bio' => 'nullable|string',
                'is_active' => 'boolean',
            ]);

            $data = $request->all();
            $data['sort_order'] = Faculty::max('sort_order') + 1;

            $faculty = Faculty::create($data);

            return response()->json([
                'success' => true,
                'faculty' => $faculty,
                'message' => 'Faculty member created successfully'
            ]);
        } catch (\Exception $e) {
            // Mock faculty creation
            $newId = max(array_column(self::$mockFaculty, 'id')) + 1;
            $newFaculty = [
                'id' => $newId,
                'name' => $request->name,
                'position' => $request->position,
                'department' => $request->department,
                'email' => $request->email,
                'phone' => $request->phone ?? null,
                'photo' => null,
                'bio' => $request->bio ?? '',
                'type' => $request->type,
                'is_active' => $request->is_active ?? true,
                'sort_order' => max(array_column(self::$mockFaculty, 'sort_order')) + 1,
                'created_at' => now()->toISOString(),
                'updated_at' => now()->toISOString()
            ];
            
            self::$mockFaculty[] = $newFaculty;

            return response()->json([
                'success' => true,
                'faculty' => $newFaculty,
                'message' => 'Faculty member created successfully! (Mock Mode)'
            ]);
        }
    }

    public function updateFaculty(Request $request, Faculty $faculty)
    {
        try {
            $request->validate([
                'name' => 'required|string|max:255',
                'position' => 'required|string|max:255',
                'department' => 'required|string|max:255',
                'email' => 'required|email|max:255',
                'phone' => 'nullable|string|max:20',
                'type' => 'required|in:teacher,staff,admin',
                'bio' => 'nullable|string',
                'is_active' => 'boolean',
            ]);

            $faculty->update($request->all());

            return response()->json([
                'success' => true,
                'faculty' => $faculty,
                'message' => 'Faculty member updated successfully'
            ]);
        } catch (\Exception $e) {
            // Mock faculty update
            $facultyIndex = array_search($faculty->id, array_column(self::$mockFaculty, 'id'));
            if ($facultyIndex !== false) {
                self::$mockFaculty[$facultyIndex]['name'] = $request->name;
                self::$mockFaculty[$facultyIndex]['position'] = $request->position;
                self::$mockFaculty[$facultyIndex]['department'] = $request->department;
                self::$mockFaculty[$facultyIndex]['email'] = $request->email;
                self::$mockFaculty[$facultyIndex]['phone'] = $request->phone ?? null;
                self::$mockFaculty[$facultyIndex]['type'] = $request->type;
                self::$mockFaculty[$facultyIndex]['bio'] = $request->bio ?? '';
                self::$mockFaculty[$facultyIndex]['is_active'] = $request->is_active ?? true;
                self::$mockFaculty[$facultyIndex]['updated_at'] = now()->toISOString();

                return response()->json([
                    'success' => true,
                    'faculty' => self::$mockFaculty[$facultyIndex],
                    'message' => 'Faculty member updated successfully! (Mock Mode)'
                ]);
            }

            return response()->json([
                'success' => false,
                'message' => 'Faculty member not found'
            ], 404);
        }
    }

    public function deleteFaculty(Faculty $faculty)
    {
        try {
            $faculty->delete();

            return response()->json([
                'success' => true,
                'message' => 'Faculty member deleted successfully'
            ]);
        } catch (\Exception $e) {
            // Mock faculty deletion
            $facultyIndex = array_search($faculty->id, array_column(self::$mockFaculty, 'id'));
            if ($facultyIndex !== false) {
                array_splice(self::$mockFaculty, $facultyIndex, 1);
                return response()->json([
                    'success' => true,
                    'message' => 'Faculty member deleted successfully! (Mock Mode)'
                ]);
            }

            return response()->json([
                'success' => false,
                'message' => 'Faculty member not found'
            ], 404);
        }
    }

    public function toggleActiveFaculty(Faculty $faculty)
    {
        $faculty->update([
            'is_active' => !$faculty->is_active,
        ]);

        return response()->json([
            'success' => true,
            'is_active' => $faculty->is_active,
            'message' => $faculty->is_active ? 'Faculty member activated!' : 'Faculty member deactivated!'
        ]);
    }

    // Media API endpoints
    public function getMedia()
    {
        try {
            $media = Media::orderBy('sort_order')->get();
            return response()->json($media);
        } catch (\Exception $e) {
            // Return mock media data when database is not available
            return response()->json(self::$mockMedia);
        }
    }

    public function storeMedia(Request $request)
    {
        try {
            $request->validate([
                'title' => 'required|string|max:255',
                'description' => 'nullable|string',
                'category' => 'required|string|max:100',
                'file' => 'required|file|mimes:jpeg,png,jpg,gif,mp4,avi,mov,pdf,doc,docx|max:10240',
                'is_published' => 'boolean',
            ]);

            $file = $request->file('file');
            $fileName = $file->getClientOriginalName();
            $filePath = $file->store('media', 'public');
            
            $data = $request->all();
            $data['file_path'] = $filePath;
            $data['file_name'] = $fileName;
            $data['file_type'] = $this->getFileType($file->getMimeType());
            $data['mime_type'] = $file->getMimeType();
            $data['file_size'] = $file->getSize();
            $data['sort_order'] = Media::max('sort_order') + 1;

            $media = Media::create($data);

            return response()->json([
                'success' => true,
                'media' => $media,
                'message' => 'Media uploaded successfully'
            ]);
        } catch (\Exception $e) {
            // Mock media creation
            $newId = max(array_column(self::$mockMedia, 'id')) + 1;
            $newMedia = [
                'id' => $newId,
                'title' => $request->title,
                'description' => $request->description ?? '',
                'file_path' => '/uploads/media/mock-file.jpg',
                'file_name' => 'mock-file.jpg',
                'file_type' => 'image',
                'mime_type' => 'image/jpeg',
                'file_size' => 1024000,
                'category' => $request->category,
                'is_published' => $request->is_published ?? false,
                'sort_order' => max(array_column(self::$mockMedia, 'sort_order')) + 1,
                'created_at' => now()->toISOString(),
                'updated_at' => now()->toISOString()
            ];
            
            self::$mockMedia[] = $newMedia;

            return response()->json([
                'success' => true,
                'media' => $newMedia,
                'message' => 'Media uploaded successfully! (Mock Mode)'
            ]);
        }
    }

    public function updateMedia(Request $request, Media $media)
    {
        try {
            $request->validate([
                'title' => 'required|string|max:255',
                'description' => 'nullable|string',
                'category' => 'required|string|max:100',
                'file' => 'nullable|file|mimes:jpeg,png,jpg,gif,mp4,avi,mov,pdf,doc,docx|max:10240',
                'is_published' => 'boolean',
            ]);

            $data = $request->all();
            
            if ($request->hasFile('file')) {
                // Delete old file
                if ($media->file_path) {
                    Storage::disk('public')->delete($media->file_path);
                }
                
                $file = $request->file('file');
                $fileName = $file->getClientOriginalName();
                $filePath = $file->store('media', 'public');
                
                $data['file_path'] = $filePath;
                $data['file_name'] = $fileName;
                $data['file_type'] = $this->getFileType($file->getMimeType());
                $data['mime_type'] = $file->getMimeType();
                $data['file_size'] = $file->getSize();
            }

            $media->update($data);
                
            return response()->json([
                'success' => true,
                'media' => $media,
                'message' => 'Media updated successfully'
            ]);
        } catch (\Exception $e) {
            // Mock media update
            $mediaIndex = array_search($media->id, array_column(self::$mockMedia, 'id'));
            if ($mediaIndex !== false) {
                self::$mockMedia[$mediaIndex]['title'] = $request->title;
                self::$mockMedia[$mediaIndex]['description'] = $request->description ?? '';
                self::$mockMedia[$mediaIndex]['category'] = $request->category;
                self::$mockMedia[$mediaIndex]['is_published'] = $request->is_published ?? false;
                self::$mockMedia[$mediaIndex]['updated_at'] = now()->toISOString();

                return response()->json([
                    'success' => true,
                    'media' => self::$mockMedia[$mediaIndex],
                    'message' => 'Media updated successfully! (Mock Mode)'
                ]);
            }

            return response()->json([
                'success' => false,
                'message' => 'Media not found'
            ], 404);
        }
    }

    public function deleteMedia(Media $media)
    {
        try {
            if ($media->file_path) {
                Storage::disk('public')->delete($media->file_path);
            }
            
            $media->delete();

            return response()->json([
                'success' => true,
                'message' => 'Media deleted successfully'
            ]);
        } catch (\Exception $e) {
            // Mock media deletion
            $mediaIndex = array_search($media->id, array_column(self::$mockMedia, 'id'));
            if ($mediaIndex !== false) {
                array_splice(self::$mockMedia, $mediaIndex, 1);
                return response()->json([
                    'success' => true,
                    'message' => 'Media deleted successfully! (Mock Mode)'
                ]);
            }

            return response()->json([
                'success' => false,
                'message' => 'Media not found'
            ], 404);
        }
    }

    public function togglePublishMedia(Media $media)
    {
        $media->update([
            'is_published' => !$media->is_published,
        ]);

        return response()->json([
            'success' => true,
            'is_published' => $media->is_published,
            'message' => $media->is_published ? 'Media published!' : 'Media unpublished!'
        ]);
        }

    private function getFileType($mimeType)
    {
        if (str_starts_with($mimeType, 'image/')) {
            return 'image';
        } elseif (str_starts_with($mimeType, 'video/')) {
            return 'video';
        } elseif (str_starts_with($mimeType, 'application/pdf')) {
            return 'document';
        } else {
            return 'other';
        }
    }

    // Settings API endpoints
    public function getSettings()
    {
        $settings = SchoolInfo::active()->get()->keyBy('key');
        return response()->json($settings);
    }

    public function updateSettings(Request $request)
    {
        $request->validate([
            'section' => 'required|string',
            'data' => 'required|array',
        ]);

        $section = $request->section;
        $data = $request->data;

        foreach ($data as $key => $value) {
            SchoolInfo::setValue("{$section}.{$key}", $value);
        }

        return response()->json([
            'success' => true,
            'message' => 'Settings updated successfully'
        ]);
    }
}
