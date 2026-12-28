<?php

namespace App\Http\Controllers;

use App\Models\Media;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class MediaController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = Media::with('creator:id,name');
        if ($request->filled('search')) {
            $query->where('title', 'like', '%'.$request->string('search').'%');
        }
        if ($request->filled('aura')) {
            $query->where('aura', $request->string('aura'));
        }
        return response()->json($query->latest()->paginate(12));
    }

    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'title' => ['required', 'string', 'max:255', 'unique:media,title'],
            'type' => ['required', 'in:Anime,Manga,Drama,Novel'],
            'genre' => ['nullable', 'string', 'max:255'],
            'description' => ['nullable', 'string'],
            'aura' => ['nullable', 'string', 'max:255'],
            'cover' => ['nullable', 'image', 'mimes:jpg,jpeg,png', 'max:2048'],
        ]);
        $data['creator_id'] = auth('api')->id();
        if ($request->hasFile('cover')) {
            $data['cover_path'] = $request->file('cover')->store('covers', 'public');
        }
        unset($data['cover']);
        $media = Media::create($data);
        return response()->json(['message' => 'Media created', 'data' => $media->load('creator:id,name')], 201);
    }

    public function show(Media $media): JsonResponse
    {
        return response()->json(['data' => $media->load('creator:id,name','users:id,name')]);
    }

    public function update(Request $request, Media $media): JsonResponse
    {
        if ($media->creator_id !== auth('api')->id() && auth('api')->user()->role !== 'admin') {
            abort(403);
        }
        $data = $request->validate([
            'title' => ['sometimes', 'required', 'string', 'max:255', 'unique:media,title,'. $media->id],
            'type' => ['sometimes', 'required', 'in:Anime,Manga,Drama,Novel'],
            'genre' => ['nullable', 'string', 'max:255'],
            'description' => ['nullable', 'string'],
            'aura' => ['nullable', 'string', 'max:255'],
            'cover' => ['nullable', 'image', 'mimes:jpg,jpeg,png', 'max:2048'],
        ]);
        if ($request->hasFile('cover')) {
            if ($media->cover_path) Storage::disk('public')->delete($media->cover_path);
            $data['cover_path'] = $request->file('cover')->store('covers', 'public');
        }
        unset($data['cover']);
        $media->update($data);
        return response()->json(['message' => 'Media updated', 'data' => $media->load('creator:id,name')]);
    }

    public function destroy(Media $media): JsonResponse
    {
        if ($media->creator_id !== auth('api')->id() && auth('api')->user()->role !== 'admin') {
            abort(403);
        }
        if ($media->cover_path) Storage::disk('public')->delete($media->cover_path);
        $media->delete();
        return response()->json(['message' => 'Media deleted']);
    }
}
