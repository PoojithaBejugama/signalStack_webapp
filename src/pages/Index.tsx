import { articles, trendingTopics, weeklyStats } from "@/data/mockData";
import { FeedCard } from "@/components/FeedCard";
import { TrendingUp, BookOpen, Clock, Bookmark } from "lucide-react";
import { motion } from "framer-motion";

const StatCard = ({ icon: Icon, label, value, sub }: { icon: any; label: string; value: string | number; sub?: string }) => (
  <div className="rounded-lg border border-border bg-card p-4">
    <div className="flex items-center gap-3">
      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-lavender">
        <Icon className="h-4 w-4 text-lavender-foreground" />
      </div>
      <div>
        <p className="text-2xl font-semibold text-foreground">{value}</p>
        <p className="text-xs text-muted-foreground">{label}</p>
      </div>
    </div>
  </div>
);

export default function HomePage() {
  const aiPapers = articles.filter((a) => a.category === "AI Research");
  const cloudNews = articles.filter((a) => a.category === "Cloud" || a.category === "DevOps");
  const blogPosts = articles.filter((a) => a.category === "Backend Engineering" || a.category === "Startups / Tech Industry");
  const savedArticles = articles.filter((a) => a.saved);

  return (
    <div className="mx-auto max-w-5xl px-6 py-8">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <h1 className="font-display text-3xl text-foreground">Good morning, Engineer</h1>
        <p className="mt-1 text-muted-foreground">Here's your curated intelligence for today.</p>
      </motion.div>

      {/* Stats */}
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatCard icon={BookOpen} label="Articles Read" value={weeklyStats.articlesRead} />
        <StatCard icon={TrendingUp} label="Topics Followed" value={weeklyStats.topicsFollowed} />
        <StatCard icon={Bookmark} label="Saved Articles" value={weeklyStats.savedArticles} />
        <StatCard icon={Clock} label="Avg. Read Time" value={`${weeklyStats.avgReadingTime}m`} />
      </div>

      {/* Trending Topics */}
      <div className="mt-8">
        <h2 className="font-display text-xl text-foreground mb-3">Trending Topics</h2>
        <div className="flex flex-wrap gap-2">
          {trendingTopics.slice(0, 6).map((topic) => (
            <span key={topic.name} className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-sm text-foreground hover:bg-lavender/50 transition-colors cursor-pointer">
              {topic.name}
              <span className={`text-xs ${topic.change > 0 ? "text-green-600" : "text-rose-foreground"}`}>
                {topic.change > 0 ? "+" : ""}{topic.change}%
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* Top AI Papers */}
      <section className="mt-8">
        <h2 className="font-display text-xl text-foreground mb-4">Top AI Papers</h2>
        <div className="space-y-3">
          {aiPapers.map((article, i) => (
            <FeedCard key={article.id} article={article} index={i} />
          ))}
        </div>
      </section>

      {/* Cloud & DevOps News */}
      <section className="mt-8">
        <h2 className="font-display text-xl text-foreground mb-4">Cloud & DevOps News</h2>
        <div className="space-y-3">
          {cloudNews.map((article, i) => (
            <FeedCard key={article.id} article={article} index={i} />
          ))}
        </div>
      </section>

      {/* Engineering Blog Posts */}
      <section className="mt-8">
        <h2 className="font-display text-xl text-foreground mb-4">Engineering Blog Posts</h2>
        <div className="space-y-3">
          {blogPosts.map((article, i) => (
            <FeedCard key={article.id} article={article} index={i} />
          ))}
        </div>
      </section>

      {/* Saved for Later */}
      {savedArticles.length > 0 && (
        <section className="mt-8 mb-12">
          <h2 className="font-display text-xl text-foreground mb-4">Saved for Later</h2>
          <div className="space-y-3">
            {savedArticles.map((article, i) => (
              <FeedCard key={article.id} article={article} index={i} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
