import Link from 'next/link';
import { getAllTools } from '@/lib/data';
import ToolCard from '@/components/ToolCard';

export const metadata = {
    title: 'Top Rated AI Tools - AI Tools Catalog',
    description: 'The highest-rated artificial intelligence tools in our catalog.',
};

export default function TopRatedPage() {
    const tools = getAllTools();
    const topRatedTools = tools
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 12);

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 py-8 border-b border-slate-200 dark:border-slate-800">
                <div className="space-y-2">
                    <h1 className="text-3xl md:text-5xl font-bold bg-gradient-to-r from-yellow-600 to-orange-500 bg-clip-text text-transparent">
                        Top Rated AI Tools
                    </h1>
                    <p className="text-slate-600 dark:text-slate-400 max-w-2xl">
                        Discover the community favorites. These 12 AI tools have the highest ratings for performance, usability, and value.
                    </p>
                </div>
                <Link
                    href="/items"
                    className="flex items-center gap-2 px-6 py-2.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-medium hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
                    </svg>
                    Back to Browse
                </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {topRatedTools.map((tool) => (
                    <div key={tool.id} className="h-full">
                        <ToolCard tool={tool} />
                    </div>
                ))}
            </div>
        </div>
    );
}
