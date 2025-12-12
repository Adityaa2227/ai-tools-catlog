import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 mt-20">
            <div className="container mx-auto px-4 py-8">
                <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                    <div className="text-sm text-slate-600 dark:text-slate-400">
                        © {new Date().getFullYear()} AI Tools Catalog. All rights reserved.
                    </div>
                    <div className="flex gap-6 text-sm font-medium">
                        <Link href="/" className="text-slate-600 dark:text-slate-400 hover:text-primary dark:hover:text-primary transition-colors">
                            Privacy Policy
                        </Link>
                        <Link href="/" className="text-slate-600 dark:text-slate-400 hover:text-primary dark:hover:text-primary transition-colors">
                            Terms of Service
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
