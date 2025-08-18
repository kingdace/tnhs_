<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\News;
use App\Models\Event;
use App\Models\Faculty;
use App\Models\Media;
use App\Models\SchoolInfo;
use Illuminate\Support\Facades\Auth;

class AdminController extends Controller
{
    public function dashboard()
    {
        if (!Auth::check() || !Auth::user()->is_admin) {
            abort(403, 'Unauthorized');
        }
        $newsCount = News::count();
        $eventsCount = Event::count();
        $facultyCount = Faculty::count();
        $mediaCount = Media::count();

        return view('admin.dashboard', compact('newsCount', 'eventsCount', 'facultyCount', 'mediaCount'));
    }

    public function news()
    {
        if (!Auth::check() || !Auth::user()->is_admin) {
            abort(403, 'Unauthorized');
        }
        $news = News::latest()->paginate(10);

        return view('admin.news.index', compact('news'));
    }

    public function events()
    {
        if (!Auth::check() || !Auth::user()->is_admin) {
            abort(403, 'Unauthorized');
        }
        $events = Event::latest()->paginate(10);

        return view('admin.events.index', compact('events'));
    }

    public function faculty()
    {
        if (!Auth::check() || !Auth::user()->is_admin) {
            abort(403, 'Unauthorized');
        }
        $faculty = Faculty::orderBy('sort_order')->paginate(10);

        return view('admin.faculty.index', compact('faculty'));
    }

    public function media()
    {
        if (!Auth::check() || !Auth::user()->is_admin) {
            abort(403, 'Unauthorized');
        }
        $media = Media::orderBy('sort_order')->paginate(12);

        return view('admin.media.index', compact('media'));
    }

    public function settings()
    {
        if (!Auth::check() || !Auth::user()->is_admin) {
            abort(403, 'Unauthorized');
        }
        $schoolInfo = SchoolInfo::active()->get()->keyBy('key');

        return view('admin.settings', compact('schoolInfo'));
    }
}
