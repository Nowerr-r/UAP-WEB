<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Media;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $creator = User::create([
            'name' => 'FlipPlay Creator',
            'email' => 'creator@flipplay.local',
            'password' => Hash::make('password123'),
            'role' => 'creator',
        ]);
        User::create([
            'name' => 'Demo User',
            'email' => 'user@flipplay.local',
            'password' => Hash::make('password123'),
            'role' => 'user',
        ]);
        foreach ([
            ['Neon Ronin', 'Anime', 'Action', 'High Energy'],
            ['The Quiet Astronaut', 'Drama', 'Drama', 'Melancholy'],
            ['Moonlight Recipe', 'Manga', 'Slice of life', 'Melancholy'],
            ['Infinite Protocol', 'Anime', 'Sci-fi', 'Binge Mode'],
        ] as [$title, $type, $genre, $aura]) {
            Media::create([
                'creator_id' => $creator->id,
                'title' => $title,
                'type' => $type,
                'genre' => $genre,
                'aura' => $aura,
                'description' => 'Demo content for '.$title.'.',
            ]);
        }
    }
}
