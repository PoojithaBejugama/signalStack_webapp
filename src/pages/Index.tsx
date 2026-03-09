import { articles, trendingTopics, weeklyStats, trendData, categories } from "@/data/mockData";
import { FeedCard } from "@/components/FeedCard";
import { AISummaryPanel } from "@/components/AISummaryPanel";
import { TrendingUp, BookOpen, Clock, Bookmark, ArrowRight, Sparkles, Zap, Brain, Cloud, Server, Code, Newspaper } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { LineChart, Line, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts";

const StatCard = ({ icon: Icon, label, value, color }: { icon: any; label: string; value: string | number; color: string }) => (
  <motion.div
    whileHover={{ y: -2 }}
    className="rounded-2xl border border-border bg-card p-5 shadow-card transition-shadow hover:shadow-card-hover"
  >
    <div className="flex items-center gap-3">
      <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${color}`}>
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <p className="text-2xl font-bold text-foreground">{value}</p>
        <p className="text-xs text-muted-foreground font-medium">{label}</p>
      </div>
    </div>
  </motion.div>
);

const categoryIcons: Record<string, any> = {
  "AI Research": Brain,
  Cloud: Cloud,
  DevOps: Server,
  "Backend Engineering": Code,
  "Startups / Tech Industry": Newspaper,
};

const categoryColors: Record<string, string> = {
  "AI Research": "bg-violet text-violet-foreground",
  Cloud: "bg-sky text-sky-foreground",
  DevOps: "bg-teal text-teal-foreground",
  "Backend Engineering": "bg-mint text-mint-foreground",
  "Startups / Tech Industry": "bg-accent text-accent-foreground",
};

export default function HomePage() {
  const aiPapers = articles.filter((a) => a.category === "AI Research");
  const cloudNews = articles.filter((a) => a.category === "Cloud" || a.category === "DevOps");
  const blogPosts = articles.filter((a) => a.category === "Backend Engineering" || a.category === "Startups / Tech Industry");
  const featuredArticle = articles[0];

  return (
    <div className="pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden px-6 pt-8 pb-16">
        <div className="absolute inset-0 bg-gradient-to-br from-sky-light via-background to-violet-light opacity-60" />
        <div className="absolute top-20 right-10 w-72 h-72 bg-sky/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-10 w-56 h-56 bg-violet/10 rounded-full blur-3xl" />

        <div className="relative mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 rounded-full bg-sky-light px-4 py-1.5 text-sm font-semibold text-primary mb-6">
                <Zap className="h-3.5 w-3.5" /> Your daily intelligence feed
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-foreground leading-[1.1]">
                Stay ahead in{" "}
                <span className="gradient-text">AI & Cloud</span>{" "}
                engineering
              </h1>
              <p className="mt-5 text-lg text-muted-foreground max-w-lg leading-relaxed">
                Curated papers, news, and insights from across the engineering ecosystem. Powered by AI summaries to save you time.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/explore"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky to-violet px-6 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-sky/25 hover:shadow-xl hover:shadow-sky/30 transition-all duration-300 hover:-translate-y-0.5"
                >
                  Start Exploring <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/trends"
                  className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground hover:bg-muted transition-all duration-300"
                >
                  View Trends
                </Link>
              </div>
            </motion.div>

            {/* Trending panel */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="hidden lg:block"
            >
              <div className="rounded-2xl border border-border bg-card p-6 shadow-card">
                <div className="flex items-center gap-2 mb-4">
                  <TrendingUp className="h-4 w-4 text-primary" />
                  <span className="text-sm font-bold text-foreground">Trending Now</span>
                </div>
                <div className="space-y-2.5">
                  {trendingTopics.slice(0, 5).map((topic, i) => (
                    <div key={topic.name} className="flex items-center justify-between rounded-xl bg-muted/50 px-3.5 py-2.5">
                      <div className="flex items-center gap-2.5">
                        <span className="text-xs font-bold text-muted-foreground w-5">{i + 1}</span>
                        <span className="text-sm font-semibold text-foreground">{topic.name}</span>
                      </div>
                      <span className="text-xs font-semibold text-teal">+{topic.change}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="px-6 -mt-6">
        <div className="mx-auto max-w-6xl grid grid-cols-2 sm:grid-cols-4 gap-3">
          <StatCard icon={BookOpen} label="Articles Read" value={weeklyStats.articlesRead} color="bg-sky-light text-primary" />
          <StatCard icon={TrendingUp} label="Topics Followed" value={weeklyStats.topicsFollowed} color="bg-teal-light text-teal" />
          <StatCard icon={Bookmark} label="Saved Articles" value={weeklyStats.savedArticles} color="bg-violet-light text-violet" />
          <StatCard icon={Clock} label="Avg. Read Time" value={`${weeklyStats.avgReadingTime}m`} color="bg-mint-light text-mint" />
        </div>
      </section>

      {/* Daily Picks */}
      <section className="px-6 mt-16">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-foreground">Today's Top Picks</h2>
              <p className="text-sm text-muted-foreground mt-1">Curated for your interests</p>
            </div>
            <Link to="/explore" className="text-sm font-semibold text-primary hover:underline flex items-center gap-1">
              See all <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {articles.slice(0, 3).map((article, i) => (
              <motion.div
                key={article.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <Link to={`/article/${article.id}`}>
                  <div className="group rounded-2xl border border-border bg-card p-6 h-full transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1">
                    <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      article.category === "AI Research" ? "bg-violet-light text-violet" :
                      article.category === "Cloud" ? "bg-sky-light text-primary" :
                      "bg-teal-light text-teal"
                    }`}>{article.category}</span>
                    <h3 className="mt-3 text-base font-bold text-foreground group-hover:text-primary transition-colors line-clamp-2">
                      {article.title}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground line-clamp-3 leading-relaxed">{article.summary}</p>
                    <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
                      <span className="font-medium">{article.source}</span>
                      <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {article.readingTime} min</span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trending Topics */}
      <section className="px-6 mt-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-2xl font-bold text-foreground mb-6">Trending Topics</h2>
          <div className="flex flex-wrap gap-3">
            {trendingTopics.map((topic, i) => (
              <motion.div
                key={topic.name}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.04 }}
                whileHover={{ scale: 1.05 }}
                className="cursor-pointer"
              >
                <div className={`rounded-2xl px-5 py-3 border transition-all duration-300 ${
                  i < 3
                    ? "bg-gradient-to-r from-sky-light to-violet-light border-primary/20 shadow-card hover:shadow-card-hover"
                    : "bg-card border-border hover:border-primary/20 hover:shadow-card"
                }`}>
                  <span className="text-sm font-bold text-foreground">{topic.name}</span>
                  <span className={`ml-2 text-xs font-semibold ${topic.change > 0 ? "text-teal" : "text-destructive"}`}>
                    {topic.change > 0 ? "↑" : "↓"}{Math.abs(topic.change)}%
                  </span>
                  <span className="ml-1 text-xs text-muted-foreground">{topic.count} mentions</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Insights Dashboard Preview */}
      <section className="px-6 mt-16">
        <div className="mx-auto max-w-6xl">
          <div className="rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-card">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-foreground">Insights Dashboard</h2>
                <p className="text-sm text-muted-foreground mt-1">Content trends this week</p>
              </div>
              <Link to="/trends" className="text-sm font-semibold text-primary hover:underline flex items-center gap-1">
                Full dashboard <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trendData}>
                  <XAxis dataKey="day" tick={{ fontSize: 12 }} stroke="hsl(220,15%,80%)" />
                  <YAxis tick={{ fontSize: 12 }} stroke="hsl(220,15%,80%)" />
                  <Tooltip />
                  <Line type="monotone" dataKey="ai" stroke="hsl(255,70%,58%)" strokeWidth={2.5} dot={false} name="AI" />
                  <Line type="monotone" dataKey="cloud" stroke="hsl(200,90%,48%)" strokeWidth={2.5} dot={false} name="Cloud" />
                  <Line type="monotone" dataKey="devops" stroke="hsl(170,55%,45%)" strokeWidth={2.5} dot={false} name="DevOps" />
                  <Line type="monotone" dataKey="backend" stroke="hsl(155,60%,52%)" strokeWidth={2.5} dot={false} name="Backend" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </section>

      {/* Explore by Category */}
      <section className="px-6 mt-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-2xl font-bold text-foreground mb-6">Explore by Category</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {categories.map((cat, i) => {
              const Icon = categoryIcons[cat] || Code;
              const gradient = categoryGradients[cat] || "from-sky to-violet";
              return (
                <motion.div
                  key={cat}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  whileHover={{ y: -4 }}
                >
                  <Link to="/explore">
                    <div className="group rounded-2xl border border-border bg-card p-5 text-center transition-all duration-300 hover:shadow-card-hover">
                      <div className={`mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${gradient} mb-3`}>
                        <Icon className="h-6 w-6 text-primary-foreground" />
                      </div>
                      <span className="text-sm font-bold text-foreground">{cat}</span>
                      <p className="text-xs text-muted-foreground mt-1">
                        {articles.filter((a) => a.category === cat).length} articles
                      </p>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured AI Summary */}
      <section className="px-6 mt-16">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-center gap-2 mb-6">
            <Sparkles className="h-5 w-5 text-violet" />
            <h2 className="text-2xl font-bold text-foreground">Featured Summary</h2>
          </div>
          <AISummaryPanel article={featuredArticle} />
        </div>
      </section>

      {/* Feed Sections */}
      <section className="px-6 mt-16">
        <div className="mx-auto max-w-6xl space-y-12">
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-4">AI Research Papers</h2>
            <div className="space-y-3">
              {aiPapers.map((a, i) => <FeedCard key={a.id} article={a} index={i} />)}
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-4">Cloud & DevOps News</h2>
            <div className="space-y-3">
              {cloudNews.map((a, i) => <FeedCard key={a.id} article={a} index={i} />)}
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-4">Engineering Blog Posts</h2>
            <div className="space-y-3">
              {blogPosts.map((a, i) => <FeedCard key={a.id} article={a} index={i} />)}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
