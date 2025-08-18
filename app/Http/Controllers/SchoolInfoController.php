<?php

namespace App\Http\Controllers;

use App\Models\SchoolInfo;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class SchoolInfoController extends Controller
{
    public function index()
    {
        $schoolInfo = SchoolInfo::active()->get()->keyBy('key');
        return view('admin.settings.index', compact('schoolInfo'));
    }

    public function update(Request $request)
    {
        $request->validate([
            'mission' => 'required|string',
            'vision' => 'required|string',
            'history' => 'required|string',
            'address' => 'required|string',
            'phone' => 'required|string',
            'email' => 'required|email',
            'enrollment_requirements' => 'required|string',
            'enrollment_fees' => 'required|string',
        ]);

        $data = $request->all();

        foreach ($data as $key => $value) {
            SchoolInfo::setValue($key, $value);
        }

        return redirect()->route('admin.settings')->with('success', 'School information updated successfully!');
    }

    public function updateContact(Request $request)
    {
        $request->validate([
            'address' => 'required|string',
            'phone' => 'required|string',
            'email' => 'required|email',
        ]);

        foreach ($request->all() as $key => $value) {
            SchoolInfo::setValue($key, $value);
        }

        return response()->json([
            'success' => true,
            'message' => 'Contact information updated successfully!'
        ]);
    }

    public function updateEnrollment(Request $request)
    {
        $request->validate([
            'enrollment_requirements' => 'required|string',
            'enrollment_fees' => 'required|string',
        ]);

        foreach ($request->all() as $key => $value) {
            SchoolInfo::setValue($key, $value);
        }

        return response()->json([
            'success' => true,
            'message' => 'Enrollment information updated successfully!'
        ]);
    }
} 