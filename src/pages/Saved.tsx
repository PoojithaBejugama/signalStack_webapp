import { useState } from "react";
import { articles } from "@/data/mockData";
import { FeedCard } from "@/components/FeedCard";
import { LayoutGrid, List } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function SavedPage() {
  const [view, setView] = useState<"list" | "grid">("list");
  const savedArticles = articles.filter((a) => a.saved);

  return (
    <div className="mx-auto max-w-5xl px-6 py-8">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-extrabold text-foreground">Saved Articles</h1>
            <p className="mt-1 text-muted-foreground">{savedArticles.length} bookmarked items</p>
          </div>
          <div className="flex gap-1 rounded-xl border border-border bg-card p-1 shadow-card">
            <button onClick={() => setView("list")} className={`rounded-lg p-2 transition-all duration-200 ${view === "list" ? "bg-sky-light text-primary" : "text-muted-foreground hover:text-foreground"}`}>
              <List className="h-4 w-4" />
            </button>
            <button onClick={() => setView("grid")} className={`rounded-lg p-2 transition-all duration-200 ${view === "grid" ? "bg-sky-light text-primary" : "text-muted-foreground hover:text-foreground"}`}>
              <LayoutGrid className="h-4 w-4" />
            </button>
          </div>
        </div>
      </motion.div>

      <div className={`mt-6 ${view === "grid" ? "grid grid-cols-1 md:grid-cols-2 gap-4" : "space-y-3"}`}>
        {savedArticles.length === 0 ? (
          <p className="text-center text-muted-foreground py-12">No saved articles yet.</p>
        ) : (
          view === "list" ? (
            savedArticles.map((a, i) => <FeedCard key={a.id} article={a} index={i} />)
          ) : (
            savedArticles.map((a, i) => (
              <motion.div key={a.id} initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.05 }}>
                <Link to={`/article/${a.id}`}>
                  <div className="rounded-2xl border border-border bg-card p-6 shadow-card hover:shadow-card-hover hover:border-primary/20 hover:-translate-y-0.5 transition-all duration-300 h-full">
                    <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      a.category === "AI Research" ? "bg-violet-light text-violet" : "bg-sky-light text-primary"
                    }`}>{a.category}</span>
                    <h3 className="mt-2 text-base font-bold text-foreground line-clamp-2">{a.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground line-clamp-3">{a.summary}</p>
                    <div className="mt-3 text-xs text-muted-foreground font-medium">{a.source} · {a.readingTime} min</div>
                  </div>
                </Link>
              </motion.div>
            ))
          )
        )}
      </div>
    </div>
  );
}
