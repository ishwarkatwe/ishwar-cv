"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { YouTubeVideo } from "@/lib/youtube";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";

interface VideoGridProps {
    videos: YouTubeVideo[];
}

export default function VideoGrid({ videos }: VideoGridProps) {
    const [filter, setFilter] = useState<'all' | 'video' | 'short'>('all');

    const filteredVideos = videos.filter(video => {
        if (filter === 'all') return true;
        return video.type === filter;
    });

    return (
        <div>
            {/* Filter Tabs */}
            <div className="flex items-center justify-center gap-2 mb-8 md:mb-12">
                <Button
                    variant={filter === 'all' ? 'default' : 'outline'}
                    onClick={() => setFilter('all')}
                    className="min-w-[80px]"
                >
                    All
                </Button>
                <Button
                    variant={filter === 'video' ? 'default' : 'outline'}
                    onClick={() => setFilter('video')}
                    className="min-w-[80px]"
                >
                    Videos
                </Button>
                <Button
                    variant={filter === 'short' ? 'default' : 'outline'}
                    onClick={() => setFilter('short')}
                    className="min-w-[80px]"
                >
                    Shorts
                </Button>
            </div>

            {/* Video Grid */}
            {filteredVideos.length === 0 ? (
                <p className="text-center text-muted-foreground text-base md:text-lg">
                    No videos found in this category.
                </p>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                    {filteredVideos.map((video) => (
                        <Link key={video.id} href={video.link} target="_blank" rel="noopener noreferrer">
                            <Card className="glass-panel hover-glow transition-all duration-300 hover:-translate-y-1 overflow-hidden group h-full">
                                {/* Thumbnail */}
                                <div className="relative aspect-video w-full overflow-hidden bg-muted">
                                    <Image
                                        src={video.thumbnail}
                                        alt={video.title}
                                        fill
                                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                    />
                                    {/* Play Overlay */}
                                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                        <div className="bg-primary rounded-full p-4">
                                            <Play className="h-6 w-6 text-primary-foreground fill-current" />
                                        </div>
                                    </div>
                                </div>

                                {/* Content */}
                                <CardHeader>
                                    <CardTitle className="text-base md:text-lg line-clamp-2">
                                        {video.title}
                                    </CardTitle>
                                    <time className="text-xs md:text-sm text-muted-foreground">
                                        {video.displayDate}
                                    </time>
                                </CardHeader>
                            </Card>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
}
