# AI Tools Catalog

A modern, responsive directory of AI tools built with Next.js 14, Tailwind CSS, and TypeScript.

## 🚀 Usage

### Prerequisites
- Node.js 18+  
- npm or yarn

### Installation
1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd ai-tools-catalog
   ```
2. Install dependencies:
   ```bash
   npm install
   ```

### Running Locally
Start the development server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the application.

### Generating Sitemap
To update the sitemap based on the data in `data/items.json`:
```bash
node scripts/generate-sitemap.js
```

## 🛠️ Tech Stack
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Data**: JSON (Static file based)
- **Deployment**: Vercel (Recommended)

## 📂 Project Structure
```
/app          # Next.js App Router pages and layouts
/components   # Reusable UI components
/data         # Data source (items.json)
/lib          # Helper functions and types
/public       # Static assets
/scripts      # Utility scripts
```

## 📦 Deployment to Vercel
1. Push your code to a GitHub repository.
2. Log in to [Vercel](https://vercel.com) and click "Add New Project".
3. Import your repository.
4. Framework Preset should automatically detect "Next.js".
5. Click **Deploy**.

## 📊 Dataset Source
The data is a curated list of realistic AI tools generated specifically for this project. It is stored in `data/items.json` to simulate a database.

## 🤖 AI Prompts Used
This project was entirely generated using an AI coding assistant. The key prompts used were:
1. "Create a full folder and file structure for a Next.js 14 App Router project..."
2. "Generate a JSON dataset of 60 realistic AI tools..."
3. "Write the complete code for /lib/data.ts..."
4. "Generate code for /app/layout.tsx, /components/Header.tsx, /components/Footer.tsx..."
5. "Write full code for /app/page.tsx..."
6. "Generate code for /components/SearchFilters.tsx..."
7. "Write the complete code for /components/ToolCard.tsx..."
8. "Write the complete code for /app/items/page.tsx..."
9. "Write the complete code for /app/items/[slug]/page.tsx..."

## 🔮 Future Improvements (Next 48 Hours)
If I had 2 more days, I would add:
1. **User Submissions**: A form page (`/submit`) that allows users to submit new tools via a server action, saving to a pending database.
2. **Dynamic Search**: Integrate a fuzzy search library like `fuse.js` for better search results.
3. **Categories Page**: Dedicated pages for each category (e.g., `/items/category/chatbot`) for better SEO.
4. **Favorites System**: Use local storage to allow users to "save" their favorite tools.
5. **Dark Mode toggle**: Persist theme preference and prevent hydration mismatch (already implemented!).
