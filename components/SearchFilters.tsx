"use client";

import { useState, useEffect } from 'react';
import { Tool } from '@/lib/data';
import ToolCard from './ToolCard';

interface SearchFiltersProps {
    tools: Tool[];
}

const CATEGORIES = [
    'All',
    'Chatbot',
    'Vision',
    'Writing',
    'Code',
    'Music',
    'Research',
    'Productivity',
    'API tools',
];

const SORT_OPTIONS = [
    { label: 'Featured', value: 'featured' },
    { label: 'Highest Rated', value: 'rating' },
    { label: 'Newest', value: 'newest' },
];

export default function SearchFilters({ tools }: SearchFiltersProps) {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [sortOption, setSortOption] = useState('featured');
    const [filteredTools, setFilteredTools] = useState<Tool[]>(tools);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    useEffect(() => {
        let filtered = tools.filter((tool) => {
            const matchesSearch =
                tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                tool.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                tool.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));

            const matchesCategory =
                selectedCategory === 'All' || tool.category === selectedCategory;

            return matchesSearch && matchesCategory;
        });

        if (sortOption === 'rating') {
            filtered.sort((a, b) => b.rating - a.rating);
        } else if (sortOption === 'newest') {
            filtered.sort(
                (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
            );
        }
        // 'featured' keeps original order

        setFilteredTools(filtered);
    }, [searchQuery, selectedCategory, sortOption, tools]);

    // Prevent flash of hydration mismatch if necessary, though simpler is okay.
    // We'll just render.

    if (!mounted) {
        return (
            // Optional: Loading skeleton or just return null to avoid hydration mismatch on list
            // But for SEO we usually want initial render to match 'All'. 
            // Since 'useState(tools)' sets initial state, and server renders 'tools', 
            // mismatched content is unlikely unless 'useEffect' runs immediately and changes it.
            // We will just render the initial state which matches server.
            <div className='contents'>
                {/* Controls rendered normally */}
                {/* Grid rendered with initial tools */}
            </div>
        );
    }

    return (
        <div>
            <div className="flex flex-col md:flex-row gap-4 mb-8 bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm sticky top-20 z-40">
                <div className="flex-grow relative">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={1.5}
                        stroke="currentColor"
                        className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
                        />
                    </svg>
                    <input
                        type="text"
                        placeholder="Search AI tools..."
                        className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-shadow text-slate-900 dark:text-slate-100 placeholder:text-slate-400"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>

                <div className="flex gap-4">
                    <select
                        className="px-4 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-shadow text-slate-900 dark:text-slate-100 cursor-pointer"
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                    >
                        {CATEGORIES.map((category) => (
                            <option key={category} value={category}>
                                {category}
                            </option>
                        ))}
                    </select>

                    <select
                        className="px-4 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-shadow text-slate-900 dark:text-slate-100 cursor-pointer"
                        value={sortOption}
                        onChange={(e) => setSortOption(e.target.value)}
                    >
                        {SORT_OPTIONS.map((option) => (
                            <option key={option.value} value={option.value}>
                                {option.label}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredTools.map((tool) => (
                    <div key={tool.id} className="h-full">
                        <ToolCard tool={tool} />
                    </div>
                ))}
                {filteredTools.length === 0 && (
                    <div className="col-span-full text-center py-20 text-slate-500 dark:text-slate-400">
                        <p className="text-xl">No tools found matching your criteria.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
