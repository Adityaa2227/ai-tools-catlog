import fs from 'fs';
import path from 'path';

export interface Tool {
    id: string;
    slug: string;
    name: string;
    category: string;
    pricing: 'Free' | 'Freemium' | 'Paid';
    logo: string;
    description: string;
    rating: number;
    created_at: string;
    tags: string[];
}

export function getAllTools(): Tool[] {
    const filePath = path.join(process.cwd(), 'data/items.json');
    const fileContents = fs.readFileSync(filePath, 'utf8');
    const tools: Tool[] = JSON.parse(fileContents);
    return tools;
}

export function getToolBySlug(slug: string): Tool | undefined {
    const tools = getAllTools();
    return tools.find((tool) => tool.slug === slug);
}
