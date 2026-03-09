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
            <h1 className="font-display text-3xl text-foreground">Saved Articles</h1>
            <p className="mt-1 text-muted-foreground">{savedArticles.length} bookmarked items</p>
          </div>
          <div className="flex gap-1 rounded-lg border border-border bg-card p-1">
            <button onClick={() => setView("list")} className={`rounded-md p-1.5 transition-colors ${view === "list" ? "bg-lavender text-lavender-foreground" : "text-muted-foreground hover:text-foreground"}`}>
              <List className="h-4 w-4" />
            </button>
            <button onClick={() => setView("grid")} className={`rounded-md p-1.5 transition-colors ${view === "grid" ? "bg-lavender text-lavender-foreground" : "text-muted-foreground hover:text-foreground"}`}>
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
                  <div className="rounded-lg border border-border bg-card p-5 hover:shadow-md hover:border-primary/20 transition-all h-full">
                    <span className="inline-flex rounded-full bg-lavender px-2.5 py-0.5 text-xs font-medium text-lavender-foreground">{a.category}</span>
                    <h3 className="mt-2 font-display text-base font-medium text-foreground line-clamp-2">{a.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground line-clamp-3">{a.summary}</p>
                    <div className="mt-3 text-xs text-muted-foreground">{a.source} · {a.readingTime} min</div>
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
