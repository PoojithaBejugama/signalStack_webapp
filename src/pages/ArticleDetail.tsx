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
      <Link to="/" className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors mb-6">
        <ArrowLeft className="h-4 w-4" /> Back to feed
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <motion.div className="lg:col-span-2 space-y-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
          <div>
            <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
              article.category === "AI Research" ? "bg-violet-light text-violet" :
              article.category === "Cloud" ? "bg-sky-light text-primary" :
              "bg-teal-light text-teal"
            }`}>
              {article.category}
            </span>
            <h1 className="mt-3 text-3xl font-extrabold leading-tight text-foreground">{article.title}</h1>
            <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5"><User className="h-3.5 w-3.5" /> {article.author}</span>
              <span className="flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" /> {article.date}</span>
              <span className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" /> {article.readingTime} min read</span>
              <span className="font-medium">{article.source}</span>
            </div>
          </div>

          <div>
            <p className="text-foreground leading-relaxed text-base">{article.fullSummary || article.summary}</p>
          </div>

          {article.keyTakeaways && (
            <div className="rounded-2xl border border-border bg-card p-6 shadow-card">
              <h2 className="text-lg font-bold text-foreground mb-3">Key Takeaways</h2>
              <ul className="space-y-2">
                {article.keyTakeaways.map((t, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-foreground">
                    <span className="mt-1.5 h-2 w-2 rounded-full bg-gradient-to-br from-sky to-violet shrink-0" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {article.whyItMatters && (
            <div className="rounded-2xl border border-teal/20 bg-teal-light p-6">
              <h2 className="text-lg font-bold text-foreground mb-2">Why This Matters</h2>
              <p className="text-sm text-foreground leading-relaxed">{article.whyItMatters}</p>
            </div>
          )}

          <AISummaryPanel article={article} />

          {related.length > 0 && (
            <div>
              <h2 className="text-xl font-bold text-foreground mb-4">Similar Articles</h2>
              <div className="space-y-3">
                {related.map((a, i) => (
                  <FeedCard key={a.id} article={a} index={i} />
                ))}
              </div>
            </div>
          )}
        </motion.div>

        <div className="space-y-4">
          <div className="rounded-2xl border border-border bg-card p-5 space-y-3 sticky top-24 shadow-card">
            <button className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky to-violet py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-sky/20 hover:shadow-xl transition-all duration-300">
              <Bookmark className="h-4 w-4" /> Save Article
            </button>
            <button className="w-full flex items-center justify-center gap-2 rounded-xl border border-border py-3 text-sm font-semibold text-foreground hover:bg-muted transition-colors">
              <Share2 className="h-4 w-4" /> Share
            </button>

            <div className="pt-3 border-t border-border">
              <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">Tags</h4>
              <div className="flex flex-wrap gap-1.5">
                {article.tags.map((tag) => (
                  <span key={tag} className="rounded-lg bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground">{tag}</span>
                ))}
              </div>
            </div>

            {article.relatedTopics && (
              <div className="pt-3 border-t border-border">
                <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">Related Topics</h4>
                <div className="flex flex-wrap gap-1.5">
                  {article.relatedTopics.map((topic) => (
                    <span key={topic} className="rounded-lg bg-sky-light px-2.5 py-1 text-xs font-semibold text-primary">{topic}</span>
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
