import Parser from "rss-parser";

const parser = new Parser();

// TheAimerin Channel ID
const CHANNEL_ID = "UCdoDXtHvgRsTReyyqD8r1XA";

export interface YouTubeVideo {
    id: string;
    title: string;
    description: string;
    link: string;
    pubDate: string;
    displayDate: string;
    thumbnail: string;
    type: 'video' | 'short';
}

interface YTVideoRenderer {
    videoId: string;
    title: {
        runs: Array<{ text: string }>;
    };
    publishedTimeText?: {
        simpleText: string;
    };
    thumbnail: {
        thumbnails: Array<{ url: string }>;
    };
}

interface YTRichItem {
    richItemRenderer?: {
        content?: {
            videoRenderer?: YTVideoRenderer;
        };
    };
}

async function scrapeChannelVideos(): Promise<YouTubeVideo[]> {
    try {
        const response = await fetch(`https://www.youtube.com/channel/${CHANNEL_ID}/videos`, {
            headers: { 'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.114 Safari/537.36' },
            next: { revalidate: 3600 },
            signal: AbortSignal.timeout(5000)
        });
        const html = await response.text();

        // Extract ytInitialData
        const startText = 'var ytInitialData = ';
        const startIndex = html.indexOf(startText);
        if (startIndex === -1) return [];

        let endIndex = html.indexOf(';</script>', startIndex);
        if (endIndex === -1) endIndex = html.indexOf(';', startIndex);

        const jsonText = html.substring(startIndex + startText.length, endIndex);
        const json = JSON.parse(jsonText);

        const tabs = json.contents?.twoColumnBrowseResultsRenderer?.tabs;
        const videosTab = tabs?.find((t: { tabRenderer?: { title?: string; selected?: boolean } }) =>
            t.tabRenderer?.title === 'Videos' || t.tabRenderer?.selected
        );
        const contents = videosTab?.tabRenderer?.content?.richGridRenderer?.contents as YTRichItem[] | undefined;

        if (!contents) return [];

        return contents
            .filter((c: YTRichItem) => c.richItemRenderer?.content?.videoRenderer)
            .map((c: YTRichItem) => {
                const v = c.richItemRenderer!.content!.videoRenderer!;
                return {
                    id: v.videoId,
                    title: v.title.runs[0].text,
                    description: '',
                    link: `https://www.youtube.com/watch?v=${v.videoId}`,
                    pubDate: new Date().toISOString(), // Approximate for sorting if needed, but displayDate is used
                    displayDate: v.publishedTimeText?.simpleText || 'Recently',
                    thumbnail: v.thumbnail.thumbnails[v.thumbnail.thumbnails.length - 1].url,
                    type: 'video' as const
                };
            })
            .slice(0, 10);
    } catch (error) {
        console.error("Error scraping videos:", error);
        return [];
    }
}

export async function getLatestVideos(): Promise<YouTubeVideo[]> {
    // 1. Fetch from RSS (Primary for Shorts/Latest)
    let rssItems: YouTubeVideo[] = [];
    try {
        const response = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`, {
            next: { revalidate: 3600 },
            signal: AbortSignal.timeout(5000)
        });
        const xml = await response.text();
        const feed = await parser.parseString(xml);
        rssItems = feed.items.map((item) => {
            const isShort = item.link?.includes('/shorts/') ?? false;
            const videoId = (item as { id?: string }).id?.replace('yt:video:', '') || '';
            return {
                id: videoId,
                title: item.title || '',
                description: item.contentSnippet || item.content || '',
                link: item.link || '',
                pubDate: item.pubDate || new Date().toISOString(),
                displayDate: item.pubDate ? new Date(item.pubDate).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric'
                }) : 'Recently',
                thumbnail: `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`,
                type: isShort ? 'short' : 'video' as const
            };
        });
    } catch (e) {
        console.error("RSS Fetch failed", e);
    }

    // 2. Fetch from Scraper (Primary for Long Videos)
    const scrappedVideos = await scrapeChannelVideos();

    // 3. Merge and Dedup
    const allVideos = [...rssItems, ...scrappedVideos];
    const seen = new Set();
    const uniqueVideos = [];

    for (const video of allVideos) {
        if (!seen.has(video.id)) {
            seen.add(video.id);
            uniqueVideos.push(video);
        }
    }

    // Prioritize sorting: Scraped videos (long form) often lack exact pubDate, 
    // but we usually want latest first. RSS gives sorted latest.
    // We'll trust the order we pushed them: RSS (latest filtered) + Scraped (latest videos).
    // Actually, let's just return combined.
    return uniqueVideos;
}
