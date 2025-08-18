<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\News;
use App\Models\Event;
use App\Models\SchoolInfo;

class HomeController extends Controller
{
    public function index()
    {
        $news = News::published()->latest()->take(6)->get();
        $announcements = News::published()->announcements()->latest()->take(3)->get();
        $upcomingEvents = Event::published()->upcoming()->latest()->take(4)->get();

        return view('home', compact('news', 'announcements', 'upcomingEvents'));
    }

    public function about()
    {
        $schoolInfo = SchoolInfo::active()->get()->keyBy('key');

        return view('about', compact('schoolInfo'));
    }

    public function contact()
    {
        $contactInfo = SchoolInfo::active()->get()->keyBy('key');

        return view('contact', compact('contactInfo'));
    }

    public function enrollment()
    {
        $enrollmentInfo = SchoolInfo::active()->get()->keyBy('key');

        return view('enrollment', compact('enrollmentInfo'));
    }
}
