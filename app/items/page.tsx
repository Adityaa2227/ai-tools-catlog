import { getAllTools } from '@/lib/data';
import Link from 'next/link';
import SearchFilters from '@/components/SearchFilters';

export const metadata = {
    title: 'Browse AI Tools - AI Tools Catalog',
    description: 'Explore our curated collection of AI tools.',
};

export default function ItemsPage() {
    const tools = getAllTools();

    return (
        <div className="space-y-8">
            <div className="text-center space-y-4 py-8">
                <h1 className="text-3xl md:text-5xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-300 bg-clip-text text-transparent">
                    Explore AI Tools
                </h1>
                <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                    Browse our comprehensive database of AI tools. Filter by category, sort by rating, or search for specific solutions.
                </p>
                <div className="pt-4 flex justify-center">
                    <Link
                        href="/items/top-rated"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
                    >
                        View Top Rated Tools
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                        </svg>
                    </Link>
                </div>
            </div>

            <SearchFilters tools={tools} />
        </div>
    );
}
