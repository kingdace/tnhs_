<?php

namespace App\Http\Controllers;

use App\Models\Media;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;

class MediaController extends Controller
{
    public function index()
    {
        $media = Media::orderBy('sort_order')->paginate(12);
        return view('admin.media.index', compact('media'));
    }

    public function create()
    {
        return view('admin.media.create');
    }

    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'category' => 'required|string|max:100',
            'file' => 'required|file|mimes:jpeg,png,jpg,gif,mp4,avi,mov,pdf,doc,docx|max:10240',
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
        $data['is_published'] = $request->has('is_published');
        $data['sort_order'] = Media::max('sort_order') + 1;

        Media::create($data);

        return redirect()->route('media.index')->with('success', 'Media uploaded successfully!');
    }

    public function show(Media $media)
    {
        return view('admin.media.show', compact('media'));
    }

    public function edit(Media $media)
    {
        return view('admin.media.edit', compact('media'));
    }

    public function update(Request $request, Media $media)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'category' => 'required|string|max:100',
            'file' => 'nullable|file|mimes:jpeg,png,jpg,gif,mp4,avi,mov,pdf,doc,docx|max:10240',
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

        $data['is_published'] = $request->has('is_published');

        $media->update($data);

        return redirect()->route('media.index')->with('success', 'Media updated successfully!');
    }

    public function destroy(Media $media)
    {
        if ($media->file_path) {
            Storage::disk('public')->delete($media->file_path);
        }
        
        $media->delete();

        return redirect()->route('media.index')->with('success', 'Media deleted successfully!');
    }

    public function togglePublish(Media $media)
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

    // Public method for displaying media on frontend
    public function publicIndex()
    {
        $images = Media::published()->images()->orderBy('sort_order')->get();
        $videos = Media::published()->videos()->orderBy('sort_order')->get();
        $documents = Media::published()->where('file_type', 'document')->orderBy('sort_order')->get();

        return view('media', compact('images', 'videos', 'documents'));
    }
}
