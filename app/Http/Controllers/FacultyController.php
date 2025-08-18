<?php

namespace App\Http\Controllers;

use App\Models\Faculty;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;

class FacultyController extends Controller
{
    public function index()
    {
        $faculty = Faculty::orderBy('sort_order')->paginate(10);
        return view('admin.faculty.index', compact('faculty'));
    }

    public function create()
    {
        return view('admin.faculty.create');
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'position' => 'required|string|max:255',
            'department' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'phone' => 'nullable|string|max:20',
            'type' => 'required|in:teacher,staff,admin',
            'bio' => 'nullable|string',
            'photo' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
        ]);

        $data = $request->all();
        
        if ($request->hasFile('photo')) {
            $photoPath = $request->file('photo')->store('faculty', 'public');
            $data['photo'] = $photoPath;
        }

        $data['is_active'] = $request->has('is_active');
        $data['sort_order'] = Faculty::max('sort_order') + 1;

        Faculty::create($data);

        return redirect()->route('faculty.index')->with('success', 'Faculty member created successfully!');
    }

    public function show(Faculty $faculty)
    {
        return view('admin.faculty.show', compact('faculty'));
    }

    public function edit(Faculty $faculty)
    {
        return view('admin.faculty.edit', compact('faculty'));
    }

    public function update(Request $request, Faculty $faculty)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'position' => 'required|string|max:255',
            'department' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'phone' => 'nullable|string|max:20',
            'type' => 'required|in:teacher,staff,admin',
            'bio' => 'nullable|string',
            'photo' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
        ]);

        $data = $request->all();
        
        if ($request->hasFile('photo')) {
            // Delete old photo
            if ($faculty->photo) {
                Storage::disk('public')->delete($faculty->photo);
            }
            $photoPath = $request->file('photo')->store('faculty', 'public');
            $data['photo'] = $photoPath;
        }

        $data['is_active'] = $request->has('is_active');

        $faculty->update($data);

        return redirect()->route('faculty.index')->with('success', 'Faculty member updated successfully!');
    }

    public function destroy(Faculty $faculty)
    {
        if ($faculty->photo) {
            Storage::disk('public')->delete($faculty->photo);
        }
        
        $faculty->delete();

        return redirect()->route('faculty.index')->with('success', 'Faculty member deleted successfully!');
    }

    public function toggleActive(Faculty $faculty)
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

    // Public method for displaying faculty on frontend
    public function publicIndex()
    {
        $teachers = Faculty::active()->teachers()->orderBy('sort_order')->get();
        $staff = Faculty::active()->staff()->orderBy('sort_order')->get();
        $admins = Faculty::active()->admins()->orderBy('sort_order')->get();

        return view('faculty', compact('teachers', 'staff', 'admins'));
    }
}
