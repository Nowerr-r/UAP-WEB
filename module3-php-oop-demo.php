<?php

namespace FlipPlay\Module3;

class Media
{
    public function __construct(
        protected string $title,
        protected string $type,
        protected bool $available = true
    ) {}

    public function getTitle(): string
    {
        return $this->title;
    }

    public function getType(): string
    {
        return $this->type;
    }

    public function isAvailable(): bool
    {
        return $this->available;
    }
}

class Library
{
    /** @var Media[] */
    private array $media = [];

    public function addMedia(Media $media): void
    {
        $this->media[] = $media;
    }

    /** @return Media[] */
    public function listMedia(): array
    {
        return $this->media;
    }

    public function findByTitle(string $title): ?Media
    {
        foreach ($this->media as $media) {
            if (strtolower($media->getTitle()) === strtolower($title)) {
                return $media;
            }
        }
        return null;
    }
}

$library = new Library();
$library->addMedia(new Media('Neon Ronin', 'Anime'));
$library->addMedia(new Media('Moonlight Recipe', 'Manga'));

echo "FlipPlay Module 3 PHP OOP Demo\n";
foreach ($library->listMedia() as $media) {
    echo "- {$media->getTitle()} ({$media->getType()})\n";
}
