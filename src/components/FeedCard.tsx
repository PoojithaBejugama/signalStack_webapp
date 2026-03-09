import { Clock, Bookmark, TrendingUp, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { Article } from "@/data/mockData";
import { motion } from "framer-motion";

const categoryColors: Record<string, string> = {
  "AI Research": "bg-violet-light text-violet",
  Cloud: "bg-sky-light text-sky",
  DevOps: "bg-teal-light text-teal",
  "Backend Engineering": "bg-mint-light text-mint",
  "Startups / Tech Industry": "bg-muted text-muted-foreground",
};

export function FeedCard({ article, index = 0 }: { article: Article; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
    >
      <Link to={`/article/${article.id}`}>
        <div className="group rounded-2xl border border-border bg-card p-5 transition-all duration-300 hover:shadow-card-hover hover:border-primary/20 hover:-translate-y-0.5">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-2.5">
                <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${categoryColors[article.category] || "bg-muted text-muted-foreground"}`}>
                  {article.category}
                </span>
                {article.trending && (
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-teal">
                    <TrendingUp className="h-3 w-3" /> Trending
                  </span>
                )}
              </div>
              <h3 className="text-base font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2">
                {article.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground line-clamp-2 leading-relaxed">
                {article.summary}
              </p>
              <div className="mt-3 flex items-center gap-4 text-xs text-muted-foreground">
                <span className="font-medium">{article.source}</span>
                <span className="flex items-center gap-1">
                  <Clock className="h-3 w-3" /> {article.readingTime} min
                </span>
                <span>{article.date}</span>
              </div>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {article.tags.slice(0, 3).map((tag) => (
                  <span key={tag} className="rounded-lg bg-muted px-2 py-0.5 text-xs text-muted-foreground font-medium">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex flex-col items-center gap-2 pt-1">
              {article.saved && (
                <Bookmark className="h-4 w-4 fill-primary text-primary" />
              )}
              <ArrowRight className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-0.5" />
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
