import { Sparkles, Lightbulb, Wrench, AlertCircle, ArrowRight } from "lucide-react";
import type { Article } from "@/data/mockData";

export function AISummaryPanel({ article }: { article: Article }) {
  const insights = [
    "This approach could reduce inference costs by 75% for long-document applications",
    "The technique is complementary to existing quantization methods",
    "Open-source implementations are expected within weeks of publication",
  ];

  const tools = article.tags.slice(0, 4);

  const followUp = [
    "Flash Attention optimization techniques",
    "KV cache compression strategies",
    "Distributed inference frameworks comparison",
  ];

  return (
    <div className="rounded-2xl border border-primary/20 bg-gradient-to-br from-sky-light to-violet-light p-6 space-y-5">
      <div className="flex items-center gap-2.5">
        <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-sky to-violet">
          <Sparkles className="h-4 w-4 text-primary-foreground" />
        </div>
        <h3 className="text-base font-bold text-foreground">AI Summary</h3>
      </div>

      <p className="text-sm leading-relaxed text-foreground">
        {article.fullSummary || article.summary}
      </p>

      <div>
        <div className="flex items-center gap-2 mb-2">
          <Lightbulb className="h-4 w-4 text-violet" />
          <h4 className="text-sm font-bold text-foreground">Key Insights</h4>
        </div>
        <ul className="space-y-1.5">
          {insights.map((insight, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
              <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-violet shrink-0" />
              {insight}
            </li>
          ))}
        </ul>
      </div>

      <div>
        <div className="flex items-center gap-2 mb-2">
          <Wrench className="h-4 w-4 text-teal" />
          <h4 className="text-sm font-bold text-foreground">Technologies Mentioned</h4>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {tools.map((tool) => (
            <span key={tool} className="rounded-full bg-teal-light px-3 py-1 text-xs font-semibold text-teal">
              {tool}
            </span>
          ))}
        </div>
      </div>

      <div>
        <div className="flex items-center gap-2 mb-2">
          <AlertCircle className="h-4 w-4 text-sky" />
          <h4 className="text-sm font-bold text-foreground">Why Engineers Should Care</h4>
        </div>
        <p className="text-sm text-muted-foreground">
          {article.whyItMatters || "This development has significant implications for production systems handling large-scale data processing and real-time inference workloads."}
        </p>
      </div>

      <div>
        <div className="flex items-center gap-2 mb-2">
          <ArrowRight className="h-4 w-4 text-violet" />
          <h4 className="text-sm font-bold text-foreground">Recommended Follow-Up</h4>
        </div>
        <ul className="space-y-1">
          {followUp.map((topic, i) => (
            <li key={i} className="text-sm text-primary font-medium hover:underline cursor-pointer">
              {topic}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
