<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AdminController as ApiAdminController;
use App\Http\Controllers\AdminController;
use App\Http\Controllers\NewsController;
use App\Http\Controllers\EventController;
use App\Http\Controllers\FacultyController;
use App\Http\Controllers\MediaController;
use App\Http\Controllers\SchoolInfoController;

// API Routes for Admin (Public - for login)
Route::post('/api/login', [ApiAdminController::class, 'login']);
Route::post('/api/logout', [ApiAdminController::class, 'logout']);

// Admin Login Route (Public)
Route::get('/admin/login', function () {
    return view('app');
})->name('admin.login');

// Add a general login route for auth middleware
Route::get('/login', function () {
    return redirect('/admin/login');
})->name('login');

// Admin API Routes (No middleware for now - testing)
Route::prefix('api/admin')->withoutMiddleware([\Illuminate\Foundation\Http\Middleware\VerifyCsrfToken::class])->group(function () {
    // Dashboard routes
    Route::get('/stats', [ApiAdminController::class, 'stats']);
    Route::get('/user', [ApiAdminController::class, 'user']);
    Route::get('/recent-activity', [ApiAdminController::class, 'recentActivity']);
    // News API Routes
    Route::get('/news', [ApiAdminController::class, 'getNews']);
    Route::post('/news', [ApiAdminController::class, 'storeNews']);
    Route::put('/news/{id}', [ApiAdminController::class, 'updateNewsById']);
    Route::delete('/news/{id}', [ApiAdminController::class, 'deleteNewsById']);
    Route::post('/news/{id}/toggle-publish', [ApiAdminController::class, 'togglePublishNewsById']);
    Route::post('/news/{id}/toggle-featured', [ApiAdminController::class, 'toggleFeaturedNewsById']);

    // Trash/Recovery routes for News
    Route::get('/news/trash', [ApiAdminController::class, 'getTrashedNews']);
    Route::post('/news/{id}/restore', [ApiAdminController::class, 'restoreNews']);
    Route::delete('/news/{id}/force-delete', [ApiAdminController::class, 'forceDeleteNews']);

    // Events API Routes
    Route::get('/events', [ApiAdminController::class, 'getEvents']);
    Route::post('/events', [ApiAdminController::class, 'storeEvent']);
    Route::put('/events/{event}', [ApiAdminController::class, 'updateEvent']);
    Route::delete('/events/{event}', [ApiAdminController::class, 'deleteEvent']);
    Route::post('/events/{event}/toggle-publish', [ApiAdminController::class, 'togglePublishEvent']);

    // Trash/Recovery routes for Events
    Route::get('/events/trash', [ApiAdminController::class, 'getTrashedEvents']);
    Route::post('/events/{id}/restore', [ApiAdminController::class, 'restoreEvent']);
    Route::delete('/events/{id}/force-delete', [ApiAdminController::class, 'forceDeleteEvent']);

    // Faculty API Routes
    Route::get('/faculty', [ApiAdminController::class, 'getFaculty']);
    Route::post('/faculty', [ApiAdminController::class, 'storeFaculty']);
    Route::put('/faculty/{faculty}', [ApiAdminController::class, 'updateFaculty']);
    Route::delete('/faculty/{faculty}', [ApiAdminController::class, 'deleteFaculty']);
    Route::post('/faculty/{faculty}/toggle-active', [ApiAdminController::class, 'toggleActiveFaculty']);

    // Media API Routes
    Route::get('/media', [ApiAdminController::class, 'getMedia']);
    Route::post('/media', [ApiAdminController::class, 'storeMedia']);
    Route::put('/media/{media}', [ApiAdminController::class, 'updateMedia']);
    Route::delete('/media/{media}', [ApiAdminController::class, 'deleteMedia']);
    Route::post('/media/{media}/toggle-publish', [ApiAdminController::class, 'togglePublishMedia']);

    // Settings API Routes
    Route::get('/settings', [ApiAdminController::class, 'getSettings']);
    Route::post('/settings', [ApiAdminController::class, 'updateSettings']);
});

// Public API Routes (for frontend)
Route::get('/api/events', [ApiAdminController::class, 'getPublicEvents']);
Route::get('/api/news', [ApiAdminController::class, 'getPublicNews']);
Route::get('/api/faculty', [ApiAdminController::class, 'getPublicFaculty']);
Route::get('/api/media', [ApiAdminController::class, 'getPublicMedia']);

// Admin Routes (Protected) - These will be handled by React Router
Route::middleware(['auth', 'admin'])->prefix('admin')->group(function () {
    // All admin routes will be handled by React
    Route::get('/{any?}', function () {
        return view('app');
    })->where('any', '.*');
});

// Catch-all route for React app (must be last and exclude API routes)
Route::get('/{any}', function () {
    return view('app');
})->where('any', '^(?!api|admin).*')->name('fallback');
