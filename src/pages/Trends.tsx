import { trendingTopics, trendData, topToolsMentioned } from "@/data/mockData";
import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, BarChart3, Activity } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, Legend } from "recharts";

const COLORS = ["hsl(260,30%,60%)", "hsl(215,30%,55%)", "hsl(340,25%,72%)", "hsl(220,15%,50%)"];

const pieData = [
  { name: "AI Research", value: 38 },
  { name: "Cloud", value: 25 },
  { name: "DevOps", value: 22 },
  { name: "Backend", value: 15 },
];

export default function TrendsPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-8">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-display text-3xl text-foreground">Trends & Insights</h1>
        <p className="mt-1 text-muted-foreground">What the engineering world is talking about this week.</p>
      </motion.div>

      {/* Most Discussed Topics */}
      <section className="mt-8">
        <h2 className="font-display text-xl text-foreground mb-4">Most Discussed Topics</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {trendingTopics.map((topic, i) => (
            <motion.div key={topic.name} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
              className="flex items-center justify-between rounded-lg border border-border bg-card px-4 py-3">
              <div className="flex items-center gap-3">
                <span className="text-lg font-semibold text-muted-foreground w-6">{i + 1}</span>
                <span className="text-sm font-medium text-foreground">{topic.name}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground">{topic.count} mentions</span>
                <span className={`flex items-center gap-0.5 text-xs font-medium ${topic.change > 0 ? "text-green-600" : "text-rose-foreground"}`}>
                  {topic.change > 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                  {Math.abs(topic.change)}%
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Charts Grid */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Content Trends */}
        <div className="rounded-lg border border-border bg-card p-5">
          <div className="flex items-center gap-2 mb-4">
            <Activity className="h-4 w-4 text-primary" />
            <h3 className="font-display text-lg text-foreground">Weekly Content Trends</h3>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(220,15%,90%)" />
              <XAxis dataKey="day" tick={{ fontSize: 12 }} stroke="hsl(220,10%,50%)" />
              <YAxis tick={{ fontSize: 12 }} stroke="hsl(220,10%,50%)" />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="ai" stroke="hsl(260,30%,60%)" strokeWidth={2} name="AI" />
              <Line type="monotone" dataKey="cloud" stroke="hsl(215,30%,55%)" strokeWidth={2} name="Cloud" />
              <Line type="monotone" dataKey="devops" stroke="hsl(340,25%,72%)" strokeWidth={2} name="DevOps" />
              <Line type="monotone" dataKey="backend" stroke="hsl(220,15%,50%)" strokeWidth={2} name="Backend" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* AI vs Cloud Ratio */}
        <div className="rounded-lg border border-border bg-card p-5">
          <div className="flex items-center gap-2 mb-4">
            <BarChart3 className="h-4 w-4 text-accent" />
            <h3 className="font-display text-lg text-foreground">Content Category Ratio</h3>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={4} dataKey="value" label={({ name, value }) => `${name} ${value}%`}>
                {pieData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Most Mentioned Tools */}
        <div className="rounded-lg border border-border bg-card p-5 lg:col-span-2">
          <h3 className="font-display text-lg text-foreground mb-4">Most Mentioned Tools & Technologies</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={topToolsMentioned} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(220,15%,90%)" />
              <XAxis type="number" tick={{ fontSize: 12 }} stroke="hsl(220,10%,50%)" />
              <YAxis dataKey="name" type="category" tick={{ fontSize: 12 }} stroke="hsl(220,10%,50%)" width={90} />
              <Tooltip />
              <Bar dataKey="mentions" fill="hsl(260,30%,60%)" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
