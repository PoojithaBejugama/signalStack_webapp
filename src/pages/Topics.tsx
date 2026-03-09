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
        <h1 className="font-display text-3xl text-foreground">My Topics</h1>
        <p className="mt-1 text-muted-foreground">Manage your interests and content preferences.</p>
      </motion.div>

      {/* Selected Interests */}
      <section className="mt-8">
        <h2 className="font-display text-xl text-foreground mb-4">Your Interests</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {userTopics.map((topic) => (
            <div key={topic.name} className="rounded-lg border border-border bg-card p-4 hover:border-primary/30 transition-colors cursor-pointer">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-foreground">{topic.name}</span>
                <Check className="h-4 w-4 text-primary" />
              </div>
              <div className="mt-2">
                <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                  <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${topic.strength}%` }} />
                </div>
                <span className="text-xs text-muted-foreground mt-1">{topic.strength}% match</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Content Preferences */}
      <section className="mt-8">
        <div className="flex items-center gap-2 mb-4">
          <Sliders className="h-4 w-4 text-muted-foreground" />
          <h2 className="font-display text-xl text-foreground">Content Preferences</h2>
        </div>
        <div className="space-y-2">
          {contentPrefs.map((pref) => (
            <div key={pref.label} className="flex items-center justify-between rounded-lg border border-border bg-card px-4 py-3">
              <span className="text-sm text-foreground">{pref.label}</span>
              <div className={`h-5 w-9 rounded-full transition-colors cursor-pointer ${pref.enabled ? "bg-primary" : "bg-muted"}`}>
                <div className={`h-4 w-4 rounded-full bg-card shadow-sm transition-transform mt-0.5 ${pref.enabled ? "translate-x-4 ml-0.5" : "translate-x-0.5"}`} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Preferred Sources */}
      <section className="mt-8 mb-12">
        <h2 className="font-display text-xl text-foreground mb-4">Preferred Sources</h2>
        <div className="flex flex-wrap gap-2">
          {sources.map((src, i) => (
            <span key={src} className={`rounded-full px-3 py-1.5 text-xs font-medium cursor-pointer transition-colors ${i < 6 ? "bg-lavender text-lavender-foreground" : "bg-card border border-border text-muted-foreground hover:bg-muted"}`}>
              {src}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}
