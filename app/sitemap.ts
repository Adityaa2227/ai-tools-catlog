import { getAllTools } from '@/lib/data';
import { MetadataRoute } from 'next';

const YOUR_URL = 'http://localhost:3000'; // Replace with actual domain in production

export default function sitemap(): MetadataRoute.Sitemap {
    const tools = getAllTools();

    const toolEntries = tools.map((tool) => ({
        url: `${YOUR_URL}/items/${tool.slug}`,
        lastModified: new Date(tool.created_at),
        changeFrequency: 'weekly' as const,
        priority: 0.6,
    }));

    return [
        {
            url: `${YOUR_URL}/`,
            lastModified: new Date(),
            changeFrequency: 'daily',
            priority: 1,
        },
        {
            url: `${YOUR_URL}/items`,
            lastModified: new Date(),
            changeFrequency: 'daily',
            priority: 0.8,
        },
        {
            url: `${YOUR_URL}/items/top-rated`,
            lastModified: new Date(),
            changeFrequency: 'daily',
            priority: 0.8,
        },
        ...toolEntries,
    ];
}
