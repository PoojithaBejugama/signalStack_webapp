import { useParams, Link } from "react-router-dom";
import { articles } from "@/data/mockData";
import { AISummaryPanel } from "@/components/AISummaryPanel";
import { ArrowLeft, Bookmark, Share2, Clock, Calendar, User } from "lucide-react";
import { FeedCard } from "@/components/FeedCard";
import { motion } from "framer-motion";

export default function ArticleDetailPage() {
  const { id } = useParams();
  const article = articles.find((a) => a.id === id);

  if (!article) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <p className="text-muted-foreground">Article not found.</p>
      </div>
    );
  }

  const related = articles.filter((a) => a.id !== article.id && a.category === article.category).slice(0, 3);

  return (
    <div className="mx-auto max-w-6xl px-6 py-8">
      <Link to="/" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6">
        <ArrowLeft className="h-4 w-4" /> Back to feed
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main content */}
        <motion.div className="lg:col-span-2 space-y-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
          <div>
            <span className="inline-flex rounded-full bg-lavender px-3 py-1 text-xs font-medium text-lavender-foreground">
              {article.category}
            </span>
            <h1 className="mt-3 font-display text-3xl leading-tight text-foreground">{article.title}</h1>
            <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5"><User className="h-3.5 w-3.5" /> {article.author}</span>
              <span className="flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" /> {article.date}</span>
              <span className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" /> {article.readingTime} min read</span>
              <span>{article.source}</span>
            </div>
          </div>

          {/* Full Summary */}
          <div className="prose prose-slate max-w-none">
            <p className="text-foreground leading-relaxed">{article.fullSummary || article.summary}</p>
          </div>

          {/* Key Takeaways */}
          {article.keyTakeaways && (
            <div className="rounded-lg border border-border bg-card p-5">
              <h2 className="font-display text-lg text-foreground mb-3">Key Takeaways</h2>
              <ul className="space-y-2">
                {article.keyTakeaways.map((t, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-foreground">
                    <span className="mt-1.5 h-2 w-2 rounded-full bg-primary shrink-0" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Why This Matters */}
          {article.whyItMatters && (
            <div className="rounded-lg border border-rose/30 bg-rose/10 p-5">
              <h2 className="font-display text-lg text-foreground mb-2">Why This Matters</h2>
              <p className="text-sm text-foreground leading-relaxed">{article.whyItMatters}</p>
            </div>
          )}

          {/* AI Summary Panel */}
          <AISummaryPanel article={article} />

          {/* Related Articles */}
          {related.length > 0 && (
            <div>
              <h2 className="font-display text-xl text-foreground mb-4">Similar Articles</h2>
              <div className="space-y-3">
                {related.map((a, i) => (
                  <FeedCard key={a.id} article={a} index={i} />
                ))}
              </div>
            </div>
          )}
        </motion.div>

        {/* Sidebar */}
        <div className="space-y-4">
          <div className="rounded-lg border border-border bg-card p-4 space-y-3 sticky top-8">
            <button className="w-full flex items-center justify-center gap-2 rounded-lg bg-primary py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90 transition-opacity">
              <Bookmark className="h-4 w-4" /> Save Article
            </button>
            <button className="w-full flex items-center justify-center gap-2 rounded-lg border border-border py-2.5 text-sm font-medium text-foreground hover:bg-muted transition-colors">
              <Share2 className="h-4 w-4" /> Share
            </button>

            <div className="pt-3 border-t border-border">
              <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">Tags</h4>
              <div className="flex flex-wrap gap-1.5">
                {article.tags.map((tag) => (
                  <span key={tag} className="rounded-full bg-muted px-2.5 py-1 text-xs text-muted-foreground">{tag}</span>
                ))}
              </div>
            </div>

            {article.relatedTopics && (
              <div className="pt-3 border-t border-border">
                <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">Related Topics</h4>
                <div className="flex flex-wrap gap-1.5">
                  {article.relatedTopics.map((topic) => (
                    <span key={topic} className="rounded-full bg-lavender px-2.5 py-1 text-xs text-lavender-foreground">{topic}</span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
