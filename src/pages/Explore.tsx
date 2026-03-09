import { useState } from "react";
import { articles, categories, sources } from "@/data/mockData";
import { FeedCard } from "@/components/FeedCard";
import { Search, SlidersHorizontal } from "lucide-react";
import { motion } from "framer-motion";

type SortMode = "latest" | "trending" | "saved";

export default function ExplorePage() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedSource, setSelectedSource] = useState<string | null>(null);
  const [sort, setSort] = useState<SortMode>("latest");

  let filtered = articles.filter((a) => {
    const matchSearch = !search || a.title.toLowerCase().includes(search.toLowerCase()) || a.summary.toLowerCase().includes(search.toLowerCase());
    const matchCat = !selectedCategory || a.category === selectedCategory;
    const matchSource = !selectedSource || a.source === selectedSource;
    return matchSearch && matchCat && matchSource;
  });

  if (sort === "trending") filtered = filtered.filter((a) => a.trending);
  if (sort === "saved") filtered = filtered.filter((a) => a.saved);

  return (
    <div className="mx-auto max-w-5xl px-6 py-8">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-extrabold text-foreground">Explore</h1>
        <p className="mt-1 text-muted-foreground">Browse content by category, source, or keyword.</p>
      </motion.div>

      <div className="mt-6 relative">
        <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input
          type="text"
          placeholder="Search articles, topics, or keywords..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-2xl border border-border bg-card py-3 pl-11 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 shadow-card transition-all"
        />
      </div>

      <div className="mt-5 space-y-4">
        <div>
          <div className="flex items-center gap-2 mb-2.5">
            <SlidersHorizontal className="h-3.5 w-3.5 text-muted-foreground" />
            <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Categories</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(selectedCategory === cat ? null : cat)}
                className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all duration-200 ${selectedCategory === cat ? "bg-gradient-to-r from-sky to-violet text-primary-foreground shadow-lg shadow-sky/20" : "bg-card border border-border text-foreground hover:border-primary/30 hover:shadow-card"}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div>
          <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Sources</span>
          <div className="mt-2 flex flex-wrap gap-2">
            {sources.slice(0, 8).map((src) => (
              <button
                key={src}
                onClick={() => setSelectedSource(selectedSource === src ? null : src)}
                className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all duration-200 ${selectedSource === src ? "bg-teal text-teal-foreground" : "bg-card border border-border text-foreground hover:border-teal/30"}`}
              >
                {src}
              </button>
            ))}
          </div>
        </div>

        <div className="flex gap-2">
          {(["latest", "trending", "saved"] as SortMode[]).map((mode) => (
            <button
              key={mode}
              onClick={() => setSort(mode)}
              className={`rounded-xl px-4 py-2 text-xs font-semibold capitalize transition-all duration-200 ${sort === mode ? "bg-sky-light text-primary" : "text-muted-foreground hover:text-foreground hover:bg-muted"}`}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 space-y-3">
        {filtered.length === 0 ? (
          <p className="text-center text-muted-foreground py-12">No articles match your filters.</p>
        ) : (
          filtered.map((article, i) => (
            <FeedCard key={article.id} article={article} index={i} />
          ))
        )}
      </div>
    </div>
  );
}
