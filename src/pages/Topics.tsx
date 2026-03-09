import { userTopics, sources } from "@/data/mockData";
import { motion } from "framer-motion";
import { Check, Sliders } from "lucide-react";

export default function TopicsPage() {
  const contentPrefs = [
    { label: "AI Research Papers", enabled: true },
    { label: "Cloud Platform Updates", enabled: true },
    { label: "Engineering Blog Posts", enabled: true },
    { label: "DevOps & Infrastructure", enabled: true },
    { label: "Startup News", enabled: false },
    { label: "Open Source Releases", enabled: true },
  ];

  return (
    <div className="mx-auto max-w-4xl px-6 py-8">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-extrabold text-foreground">My Topics</h1>
        <p className="mt-1 text-muted-foreground">Manage your interests and content preferences.</p>
      </motion.div>

      <section className="mt-8">
        <h2 className="text-xl font-bold text-foreground mb-4">Your Interests</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {userTopics.map((topic, i) => (
            <motion.div
              key={topic.name}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.04 }}
              whileHover={{ y: -2 }}
              className="rounded-2xl border border-border bg-card p-4 shadow-card hover:shadow-card-hover hover:border-primary/20 transition-all duration-300 cursor-pointer"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-foreground">{topic.name}</span>
                <div className="flex h-5 w-5 items-center justify-center rounded-full bg-teal">
                  <Check className="h-3 w-3 text-teal-foreground" />
                </div>
              </div>
              <div className="mt-3">
                <div className="h-2 rounded-full bg-muted overflow-hidden">
                  <div className="h-full rounded-full bg-gradient-to-r from-sky to-violet transition-all" style={{ width: `${topic.strength}%` }} />
                </div>
                <span className="text-xs text-muted-foreground mt-1.5 block">{topic.strength}% match</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <div className="flex items-center gap-2 mb-4">
          <Sliders className="h-4 w-4 text-muted-foreground" />
          <h2 className="text-xl font-bold text-foreground">Content Preferences</h2>
        </div>
        <div className="space-y-2">
          {contentPrefs.map((pref) => (
            <div key={pref.label} className="flex items-center justify-between rounded-2xl border border-border bg-card px-5 py-3.5 shadow-card">
              <span className="text-sm font-medium text-foreground">{pref.label}</span>
              <div className={`h-6 w-11 rounded-full transition-colors cursor-pointer ${pref.enabled ? "bg-gradient-to-r from-sky to-violet" : "bg-muted"}`}>
                <div className={`h-5 w-5 rounded-full bg-card shadow-md transition-transform mt-0.5 ${pref.enabled ? "translate-x-5 ml-0.5" : "translate-x-0.5"}`} />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10 mb-12">
        <h2 className="text-xl font-bold text-foreground mb-4">Preferred Sources</h2>
        <div className="flex flex-wrap gap-2">
          {sources.map((src, i) => (
            <span key={src} className={`rounded-xl px-4 py-2 text-xs font-semibold cursor-pointer transition-all duration-200 ${i < 6 ? "bg-sky-light text-primary border border-primary/20" : "bg-card border border-border text-muted-foreground hover:border-primary/20 hover:text-foreground"}`}>
              {src}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}
