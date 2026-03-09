import { trendingTopics, trendData, topToolsMentioned } from "@/data/mockData";
import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, BarChart3, Activity } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, Legend } from "recharts";

const COLORS = ["hsl(200,90%,48%)", "hsl(255,70%,58%)", "hsl(170,55%,45%)", "hsl(155,60%,52%)"];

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
        <h1 className="text-3xl font-extrabold text-foreground">Trends & Insights</h1>
        <p className="mt-1 text-muted-foreground">What the engineering world is talking about this week.</p>
      </motion.div>

      <section className="mt-8">
        <h2 className="text-xl font-bold text-foreground mb-4">Most Discussed Topics</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {trendingTopics.map((topic, i) => (
            <motion.div
              key={topic.name}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="flex items-center justify-between rounded-2xl border border-border bg-card px-5 py-3.5 shadow-card hover:shadow-card-hover transition-all duration-300"
            >
              <div className="flex items-center gap-3">
                <span className="text-lg font-extrabold text-muted-foreground/40 w-6">{i + 1}</span>
                <span className="text-sm font-bold text-foreground">{topic.name}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="text-xs text-muted-foreground">{topic.count} mentions</span>
                <span className={`flex items-center gap-0.5 text-xs font-bold ${topic.change > 0 ? "text-teal" : "text-destructive"}`}>
                  {topic.change > 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                  {Math.abs(topic.change)}%
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-border bg-card p-6 shadow-card">
          <div className="flex items-center gap-2 mb-4">
            <Activity className="h-4 w-4 text-primary" />
            <h3 className="text-lg font-bold text-foreground">Weekly Content Trends</h3>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(210,20%,92%)" />
              <XAxis dataKey="day" tick={{ fontSize: 12 }} stroke="hsl(220,15%,75%)" />
              <YAxis tick={{ fontSize: 12 }} stroke="hsl(220,15%,75%)" />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="ai" stroke="hsl(255,70%,58%)" strokeWidth={2.5} dot={false} name="AI" />
              <Line type="monotone" dataKey="cloud" stroke="hsl(200,90%,48%)" strokeWidth={2.5} dot={false} name="Cloud" />
              <Line type="monotone" dataKey="devops" stroke="hsl(170,55%,45%)" strokeWidth={2.5} dot={false} name="DevOps" />
              <Line type="monotone" dataKey="backend" stroke="hsl(155,60%,52%)" strokeWidth={2.5} dot={false} name="Backend" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6 shadow-card">
          <div className="flex items-center gap-2 mb-4">
            <BarChart3 className="h-4 w-4 text-violet" />
            <h3 className="text-lg font-bold text-foreground">Content Category Ratio</h3>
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

        <div className="rounded-2xl border border-border bg-card p-6 shadow-card lg:col-span-2">
          <h3 className="text-lg font-bold text-foreground mb-4">Most Mentioned Tools & Technologies</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={topToolsMentioned} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(210,20%,92%)" />
              <XAxis type="number" tick={{ fontSize: 12 }} stroke="hsl(220,15%,75%)" />
              <YAxis dataKey="name" type="category" tick={{ fontSize: 12 }} stroke="hsl(220,15%,75%)" width={90} />
              <Tooltip />
              <Bar dataKey="mentions" fill="hsl(200,90%,48%)" radius={[0, 8, 8, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
