import { getLatestVideos } from "@/lib/youtube";
import type { Metadata } from "next";
import VideoGrid from "@/components/VideoGrid";

export const metadata: Metadata = {
    title: "YouTube | Ishwar Katwe",
    description: "Latest videos from the channel.",
};

// Revalidate every hour
export const revalidate = 3600;

export default async function YouTubePage() {
    const videos = await getLatestVideos();

    return (
        <div className="container-custom section-padding animate-fade-in">
            <h1 className="text-3xl font-bold font-heading md:text-4xl lg:text-5xl mb-8 md:mb-12 text-center">
                Latest from <span className="text-gradient">YouTube</span>
            </h1>

            {videos.length === 0 ? (
                <p className="text-center text-muted-foreground text-base md:text-lg">
                    Unable to load videos at this time.
                </p>
            ) : (
                <VideoGrid videos={videos} />
            )}
        </div>
    );
}
