import Link from 'next/link';

export default function Home() {
    return (
        <div className="flex flex-col items-center justify-center min-h-[calc(100vh-200px)] text-center space-y-8">
            <div className="space-y-4 max-w-3xl">
                <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-blue-600 via-indigo-500 to-cyan-400 bg-clip-text text-transparent pb-2 animate-in fade-in slide-in-from-bottom-4 duration-700">
                    Discover the Best AI Tools
                </h1>
                <p className="text-lg md:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-5 duration-700 delay-150">
                    A curated catalog of the latest and most powerful Artificial Intelligence tools to supercharge your workflow, creativity, and productivity.
                </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-300">
                <Link
                    href="/items"
                    className="px-8 py-3.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold text-lg transition-all shadow-lg hover:shadow-blue-500/25 active:scale-95"
                >
                    Browse Collection
                </Link>
                <Link
                    href="/submit"
                    className="px-8 py-3.5 rounded-lg bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-500 font-semibold text-lg transition-all hover:shadow-md active:scale-95"
                >
                    Submit a Tool
                </Link>
            </div>

            <div className="pt-16 grid grid-cols-2 md:grid-cols-4 gap-8 opacity-60 dark:opacity-40 animate-in fade-in duration-1000 delay-500">
                <div className="flex flex-col items-center gap-2">
                    <span className="text-3xl font-bold text-slate-800 dark:text-slate-100">60+</span>
                    <span className="text-sm font-medium text-slate-500 dark:text-slate-400">Curated Tools</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                    <span className="text-3xl font-bold text-slate-800 dark:text-slate-100">8</span>
                    <span className="text-sm font-medium text-slate-500 dark:text-slate-400">Categories</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                    <span className="text-3xl font-bold text-slate-800 dark:text-slate-100">Free</span>
                    <span className="text-sm font-medium text-slate-500 dark:text-slate-400">Directory</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                    <span className="text-3xl font-bold text-slate-800 dark:text-slate-100">Daily</span>
                    <span className="text-sm font-medium text-slate-500 dark:text-slate-400">Updates</span>
                </div>
            </div>
        </div>
    );
}
