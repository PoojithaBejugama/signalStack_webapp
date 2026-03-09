export interface Article {
  id: string;
  title: string;
  source: string;
  category: string;
  readingTime: number;
  date: string;
  summary: string;
  tags: string[];
  author: string;
  saved?: boolean;
  trending?: boolean;
  fullSummary?: string;
  keyTakeaways?: string[];
  whyItMatters?: string;
  relatedTopics?: string[];
}

export const categories = [
  "AI Research",
  "Cloud",
  "DevOps",
  "Backend Engineering",
  "Startups / Tech Industry",
] as const;

export const userTopics = [
  { name: "Azure", strength: 92 },
  { name: "Kubernetes", strength: 88 },
  { name: "Terraform", strength: 85 },
  { name: "LLMs", strength: 95 },
  { name: "MLOps", strength: 78 },
  { name: "Python", strength: 90 },
  { name: "System Design", strength: 82 },
  { name: "TypeScript", strength: 75 },
  { name: "Docker", strength: 80 },
  { name: "GraphQL", strength: 65 },
  { name: "Rust", strength: 55 },
  { name: "PostgreSQL", strength: 70 },
];

export const sources = [
  "arXiv", "Google AI Blog", "AWS Blog", "Azure Blog", "Hacker News",
  "The New Stack", "InfoQ", "Martin Fowler", "Netflix Tech Blog",
  "Uber Engineering", "Stripe Engineering", "OpenAI Blog",
];

export const articles: Article[] = [
  {
    id: "1",
    title: "Scaling Transformer Inference to 1M Token Context Windows",
    source: "arXiv",
    category: "AI Research",
    readingTime: 12,
    date: "2026-03-09",
    summary: "Researchers propose a novel ring attention mechanism that enables efficient inference across extremely long context windows, reducing memory overhead by 4x while maintaining quality.",
    tags: ["Transformers", "LLMs", "Inference", "Scaling"],
    author: "Chen et al.",
    trending: true,
    fullSummary: "This paper introduces Ring Attention, a distributed attention mechanism that partitions the key-value cache across multiple devices in a ring topology. By overlapping communication with computation, the approach achieves near-linear scaling for context windows up to 1 million tokens. The method is compatible with existing transformer architectures and requires minimal code changes. Experiments on PaLM and LLaMA variants show consistent quality preservation with 4x memory reduction.",
    keyTakeaways: [
      "Ring attention enables 1M token context windows with 4x less memory",
      "Compatible with existing transformer architectures",
      "Near-linear scaling across distributed devices",
      "Quality is preserved compared to standard attention",
    ],
    whyItMatters: "Long-context inference is critical for document understanding, code analysis, and multi-turn conversations. This breakthrough makes it practical to deploy models with million-token contexts in production without prohibitive hardware costs.",
    relatedTopics: ["Flash Attention", "KV Cache Optimization", "Model Parallelism"],
  },
  {
    id: "2",
    title: "Azure Introduces Confidential GPU Clusters for AI Workloads",
    source: "Azure Blog",
    category: "Cloud",
    readingTime: 6,
    date: "2026-03-09",
    summary: "Microsoft Azure launches confidential computing support for GPU clusters, enabling enterprises to train and run AI models on encrypted data without exposing sensitive information.",
    tags: ["Azure", "Confidential Computing", "GPU", "Security"],
    author: "Microsoft Azure Team",
    saved: true,
    fullSummary: "Azure's new Confidential GPU Clusters leverage AMD SEV-SNP and NVIDIA H100 TEE capabilities to create hardware-isolated enclaves for AI workloads. Organizations can now train models on sensitive healthcare, financial, and government data while maintaining end-to-end encryption. The service integrates with Azure Machine Learning and supports PyTorch and TensorFlow frameworks with minimal code changes.",
    keyTakeaways: [
      "Full GPU TEE support with AMD SEV-SNP and NVIDIA H100",
      "End-to-end encryption for training and inference",
      "Seamless integration with Azure ML pipelines",
      "Supports PyTorch and TensorFlow natively",
    ],
    whyItMatters: "Confidential computing for GPUs removes one of the biggest barriers to AI adoption in regulated industries. Healthcare and financial services can now leverage cloud AI without compromising data sovereignty.",
    relatedTopics: ["Trusted Execution Environments", "HIPAA Compliance", "Federated Learning"],
  },
  {
    id: "3",
    title: "How We Reduced Kubernetes Costs by 60% with Karpenter",
    source: "Netflix Tech Blog",
    category: "DevOps",
    readingTime: 9,
    date: "2026-03-08",
    summary: "Netflix engineering shares their journey migrating from Cluster Autoscaler to Karpenter, achieving 60% cost reduction and 3x faster pod scheduling across 15,000+ nodes.",
    tags: ["Kubernetes", "Karpenter", "Cost Optimization", "Autoscaling"],
    author: "Sarah Kim, Platform Engineering",
    trending: true,
    fullSummary: "Netflix's platform team migrated their entire Kubernetes fleet of 15,000+ nodes from Cluster Autoscaler to Karpenter over 8 months. The migration involved creating custom provisioners for different workload profiles, implementing pod-level cost attribution, and building real-time dashboards. Key wins included 60% reduction in compute costs, 3x faster pod scheduling, and elimination of over-provisioning through just-in-time node creation.",
    keyTakeaways: [
      "Karpenter's just-in-time provisioning eliminates over-provisioning waste",
      "Custom provisioners match instance types to workload profiles",
      "Pod-level cost attribution enables team chargebacks",
      "Migration took 8 months for 15,000+ node fleet",
    ],
    whyItMatters: "Cloud costs continue to be a top concern for engineering organizations. This real-world case study provides actionable strategies that platform teams can adopt to significantly reduce Kubernetes spending.",
    relatedTopics: ["FinOps", "Spot Instances", "Right-sizing"],
  },
  {
    id: "4",
    title: "The Case for Structured Outputs in Production LLM Systems",
    source: "Stripe Engineering",
    category: "Backend Engineering",
    readingTime: 11,
    date: "2026-03-08",
    summary: "Stripe engineers detail how they built a type-safe structured output system for LLMs that reduced parsing errors by 99% and enabled reliable AI-powered payment processing features.",
    tags: ["LLMs", "Structured Output", "TypeScript", "API Design"],
    author: "Alex Rivera",
    fullSummary: "Stripe's AI team built an internal framework called StructuredGen that enforces JSON schema compliance at the token generation level. By constraining the LLM's output vocabulary at each generation step, they achieve 99.97% schema compliance without post-processing. The framework integrates with their TypeScript SDK, providing end-to-end type safety from prompt to parsed response. This enabled features like intelligent dispute resolution and automated merchant category detection.",
    keyTakeaways: [
      "Constrained decoding achieves 99.97% schema compliance",
      "End-to-end type safety from prompt to parsed response",
      "Eliminates need for retry logic and output validation",
      "Powers production features processing millions of transactions",
    ],
    whyItMatters: "As LLMs move into production systems handling financial data, reliability becomes non-negotiable. Structured outputs transform LLMs from unpredictable text generators into reliable system components.",
    relatedTopics: ["JSON Schema", "Constrained Decoding", "Type Safety"],
  },
  {
    id: "5",
    title: "Mixture of Experts at Scale: Lessons from Training a 1T Parameter Model",
    source: "Google AI Blog",
    category: "AI Research",
    readingTime: 15,
    date: "2026-03-07",
    summary: "Google DeepMind shares architectural insights and training recipes from their latest trillion-parameter MoE model, including novel load balancing and routing strategies.",
    tags: ["MoE", "Training", "Scaling Laws", "Architecture"],
    author: "DeepMind Research Team",
    trending: true,
    fullSummary: "This technical report details Google DeepMind's experience training a 1-trillion parameter Mixture of Experts model. Key innovations include adaptive routing with learned capacity factors, hierarchical expert grouping that reduces communication overhead by 8x, and a new auxiliary loss that prevents expert collapse without hurting model quality. The paper also introduces 'expert merging,' a post-training technique that consolidates similar experts to reduce serving costs by 40%.",
    keyTakeaways: [
      "Adaptive routing improves expert utilization by 35%",
      "Hierarchical grouping reduces cross-node communication 8x",
      "Expert merging cuts serving costs by 40% post-training",
      "New auxiliary loss prevents collapse without quality degradation",
    ],
    whyItMatters: "MoE architectures are becoming the dominant paradigm for frontier AI models. Understanding the practical challenges and solutions at this scale directly impacts how the next generation of AI systems will be built.",
    relatedTopics: ["Sparse Models", "Model Parallelism", "Expert Routing"],
  },
  {
    id: "6",
    title: "Platform Engineering in 2026: Internal Developer Portals Done Right",
    source: "The New Stack",
    category: "DevOps",
    readingTime: 8,
    date: "2026-03-07",
    summary: "A comprehensive look at how mature engineering organizations are building internal developer portals using Backstage, Kratix, and custom solutions to improve developer experience.",
    tags: ["Platform Engineering", "Developer Experience", "Backstage", "IDP"],
    author: "Priya Patel",
    fullSummary: "This article surveys how companies like Spotify, Zalando, and Airbnb have built and iterated on their internal developer portals. Common patterns include service catalogs with ownership tracking, self-service infrastructure provisioning, automated compliance checks, and integrated documentation. The article argues that successful IDPs focus on 'golden paths' rather than enforcement, reducing cognitive load while preserving developer autonomy.",
    keyTakeaways: [
      "Golden paths reduce cognitive load without restricting developers",
      "Service catalogs with ownership tracking improve accountability",
      "Self-service provisioning reduces platform team toil by 70%",
      "Documentation integrated into the portal increases adoption",
    ],
    whyItMatters: "Platform engineering has emerged as a critical discipline for scaling engineering organizations. Getting IDPs right directly impacts developer productivity, onboarding speed, and system reliability.",
    relatedTopics: ["Backstage", "Kratix", "Developer Experience"],
  },
  {
    id: "7",
    title: "Reasoning Models and the Emergence of Tool-Use Planning",
    source: "OpenAI Blog",
    category: "AI Research",
    readingTime: 10,
    date: "2026-03-06",
    summary: "OpenAI researchers demonstrate that chain-of-thought reasoning enables LLMs to plan complex multi-step tool usage, achieving human-level performance on software engineering tasks.",
    tags: ["Reasoning", "Tool Use", "Agents", "Chain of Thought"],
    author: "OpenAI Research",
    saved: true,
  },
  {
    id: "8",
    title: "Terraform 2.0: What Changes for Infrastructure Teams",
    source: "InfoQ",
    category: "DevOps",
    readingTime: 7,
    date: "2026-03-06",
    summary: "HashiCorp announces Terraform 2.0 with native drift detection, improved state management, and a new declarative testing framework that simplifies infrastructure validation.",
    tags: ["Terraform", "IaC", "HashiCorp", "Infrastructure"],
    author: "James Chen",
    saved: true,
  },
  {
    id: "9",
    title: "Designing Event-Driven Architectures That Actually Scale",
    source: "Martin Fowler",
    category: "Backend Engineering",
    readingTime: 14,
    date: "2026-03-05",
    summary: "Martin Fowler revisits event-driven architecture patterns, examining when event sourcing, CQRS, and saga patterns are worth the complexity—and when simpler approaches win.",
    tags: ["Event-Driven", "Architecture", "CQRS", "System Design"],
    author: "Martin Fowler",
    trending: true,
  },
  {
    id: "10",
    title: "The AI Startup Funding Landscape: Q1 2026 Analysis",
    source: "Hacker News",
    category: "Startups / Tech Industry",
    readingTime: 5,
    date: "2026-03-05",
    summary: "AI infrastructure and developer tools companies raised $12B in Q1 2026, with a notable shift toward vertical-specific AI applications over horizontal platforms.",
    tags: ["Startups", "Funding", "AI Industry", "Venture Capital"],
    author: "TechCrunch Analysis",
  },
  {
    id: "11",
    title: "Building Reliable ML Pipelines with Kubeflow and Argo",
    source: "Uber Engineering",
    category: "Backend Engineering",
    readingTime: 13,
    date: "2026-03-04",
    summary: "Uber shares how they standardized ML pipeline orchestration across 200+ teams using Kubeflow and Argo Workflows, reducing pipeline failures by 75%.",
    tags: ["MLOps", "Kubeflow", "Argo", "ML Pipelines"],
    author: "Uber ML Platform Team",
  },
  {
    id: "12",
    title: "AWS Graviton4: Performance Benchmarks for AI Inference",
    source: "AWS Blog",
    category: "Cloud",
    readingTime: 8,
    date: "2026-03-04",
    summary: "AWS releases detailed benchmarks for Graviton4 instances running AI inference workloads, showing 40% better price-performance versus x86 alternatives.",
    tags: ["AWS", "Graviton", "ARM", "Inference"],
    author: "AWS Compute Team",
  },
];

export const trendingTopics = [
  { name: "Long Context LLMs", count: 342, change: 28 },
  { name: "Karpenter", count: 256, change: 45 },
  { name: "Confidential Computing", count: 198, change: 32 },
  { name: "MoE Architecture", count: 187, change: 15 },
  { name: "Platform Engineering", count: 176, change: -5 },
  { name: "Structured Outputs", count: 165, change: 62 },
  { name: "Terraform 2.0", count: 154, change: 120 },
  { name: "Event Sourcing", count: 143, change: -12 },
];

export const weeklyStats = {
  articlesRead: 47,
  topicsFollowed: 12,
  savedArticles: 23,
  avgReadingTime: 9,
};

export const trendData = [
  { day: "Mon", ai: 24, cloud: 18, devops: 12, backend: 8 },
  { day: "Tue", ai: 28, cloud: 15, devops: 14, backend: 10 },
  { day: "Wed", ai: 32, cloud: 20, devops: 10, backend: 12 },
  { day: "Thu", ai: 26, cloud: 22, devops: 16, backend: 9 },
  { day: "Fri", ai: 35, cloud: 19, devops: 11, backend: 14 },
  { day: "Sat", ai: 20, cloud: 12, devops: 8, backend: 6 },
  { day: "Sun", ai: 22, cloud: 14, devops: 9, backend: 7 },
];

export const topToolsMentioned = [
  { name: "Kubernetes", mentions: 89 },
  { name: "PyTorch", mentions: 76 },
  { name: "Terraform", mentions: 64 },
  { name: "Docker", mentions: 58 },
  { name: "PostgreSQL", mentions: 45 },
  { name: "TypeScript", mentions: 42 },
  { name: "Rust", mentions: 38 },
  { name: "Go", mentions: 35 },
];
