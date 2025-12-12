import { notFound } from 'next/navigation';
import { getAllTools, getToolBySlug } from '@/lib/data';
import Link from 'next/link';
import { Metadata } from 'next';
import ToolIcon from '@/components/ToolIcon';

export const revalidate = 60;

export async function generateStaticParams() {
    const tools = getAllTools();
    return tools.map((tool) => ({
        slug: tool.slug,
    }));
}

// ... imports

// Helper to generate JSON-LD
function generateJsonLd(tool: any) {
    return {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: tool.name,
        applicationCategory: tool.category,
        operatingSystem: 'All',
        offers: {
            '@type': 'Offer',
            price: tool.pricing === 'Paid' ? '10.00' : '0.00', // Placeholder logic, ideally from data
            priceCurrency: 'USD',
        },
        aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: tool.rating,
            ratingCount: 100, // Placeholder
        },
        description: tool.description,
    };
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
    // ... existing metadata logic
    const tool = getToolBySlug(params.slug);
    if (!tool) return { title: 'Tool Not Found' };

    return {
        title: `${tool.name} - AI Tools Catalog`,
        description: tool.description,
    };
}

export default function ToolPage({ params }: { params: { slug: string } }) {
    const tool = getToolBySlug(params.slug);

    if (!tool) {
        notFound();
    }

    const jsonLd = generateJsonLd(tool);

    return (
        <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <div className="flex flex-col md:flex-row gap-8 items-start">
// ... rest of the component
                <div className="w-full md:w-auto flex-shrink-0">
                    <div className="w-32 h-32 md:w-40 md:h-40 rounded-2xl bg-gradient-to-br from-blue-100 to-indigo-100 dark:from-slate-700 dark:to-slate-600 flex items-center justify-center text-4xl overflow-hidden shadow-lg border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-300">
                        <ToolIcon
                            src={tool.logo}
                            alt={`${tool.name} logo`}
                            className="w-full h-full object-cover"
                            initials={tool.name.charAt(0)}
                        />
                    </div>
                </div>

                <div className="flex-grow space-y-4">
                    <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-3">
                            <h1 className="text-4xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">
                                {tool.name}
                            </h1>
                            <span className={`px-3 py-1 rounded-full text-sm font-semibold border ${tool.pricing === 'Free'
                                ? 'bg-green-50 text-green-700 border-green-200 dark:bg-green-950/30 dark:text-green-400 dark:border-green-800'
                                : tool.pricing === 'Freemium'
                                    ? 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/30 dark:text-blue-400 dark:border-blue-800'
                                    : 'bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-950/30 dark:text-purple-400 dark:border-purple-800'
                                }`}>
                                {tool.pricing}
                            </span>
                        </div>

                        <div className="flex items-center gap-4 text-slate-500 dark:text-slate-400">
                            <span className="flex items-center gap-1 font-medium text-slate-700 dark:text-slate-300">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-yellow-500">
                                    <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z" clipRule="evenodd" />
                                </svg>
                                {tool.rating}
                            </span>
                            <span>•</span>
                            <span>{tool.category}</span>
                            <span>•</span>
                            <span>Added {tool.created_at}</span>
                        </div>
                    </div>

                    <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                        {tool.description}
                    </p>

                    <div className="pt-2">
                        <Link
                            href={`https://www.google.com/search?q=${encodeURIComponent(tool.name + ' AI Tool')}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold transition-all shadow-lg shadow-blue-500/20 hover:shadow-blue-500/30 hover:-translate-y-0.5"
                        >
                            Visit Website
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                            </svg>
                        </Link>
                    </div>
                </div>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 border border-slate-200 dark:border-slate-700 shadow-sm">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-6">About {tool.name}</h2>
                <div className="prose dark:prose-invert max-w-none text-slate-600 dark:text-slate-300">
                    {/* Fallback content filler since we typically only have a short description. 
               In a real app, this would be a markdown body. */}
                    <p className="mb-4">
                        {tool.description} This tool has been recognized as a leading solution in the {tool.category} category.
                        It offers a range of features designed to improve efficiency and creativity.
                    </p>
                    <p>
                        Whether you are looking for {tool.tags.join(', ')} or simply want to explore new AI possibilities,
                        {tool.name} provides a robust platform to achieve your goals.
                    </p>
                </div>

                <div className="mt-8 pt-8 border-t border-slate-100 dark:border-slate-700">
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4">Tags</h3>
                    <div className="flex flex-wrap gap-2">
                        {tool.tags.map((tag) => (
                            <span key={tag} className="px-3 py-1 bg-slate-100 dark:bg-slate-700/50 text-slate-600 dark:text-slate-300 rounded-lg text-sm font-medium hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-default">
                                #{tag}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
