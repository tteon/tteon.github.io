export const seochoDocs = 'https://seocho.blog';
export const seochoRepo = 'https://github.com/tteon/seocho';
const seochoGithubLabel = 'GitHub';

export const systems = [
  {
    name: 'SEOCHO',
    summary: 'Ontology-first graph memory and a multi-engine agent runtime.',
    focus: 'Semantic validation, Rust Bolt query scheduling, and routing across Neo4j and Postgres.',
    links: [
      { label: 'Docs (seocho.blog)', href: seochoDocs },
      { label: seochoGithubLabel, href: seochoRepo },
      { label: 'PyPI', href: 'https://pypi.org/project/seocho/' },
    ],
  },
  {
    name: 'Auto-Ontology Bench',
    summary: 'A paired benchmark for ontology-guided SQL and Cypher generation.',
    focus: 'The paired Postgres and Neo4j evaluation compares where curated metric definitions help and where multi-condition filters regress.',
    links: [
      { label: 'GitHub', href: 'https://github.com/tteon/auto-ontology-bench' },
      { label: 'Benchmark results', href: '/experiments/2026-11-15-auto-ontology-postgres-vs-neo4j/' },
    ],
  },
  {
    name: 'GARE2E & FinBench',
    summary: 'Evaluation and replay tooling for financial GraphRAG and graph database workloads.',
    focus: 'SHA-256 artifact manifests and offline replay support reproducibility checks.',
    links: [
      { label: 'GARE2E', href: 'https://github.com/tteon/gare2e' },
      { label: 'FinBench verification', href: '/experiments/2026-11-18-finbench-offline-verification/' },
    ],
  },
  {
    name: 'KV-Cache & CXL Lab',
    summary: 'Inference memory tiering, prefix reuse, and offloading for LLM workloads.',
    focus: 'CXL and NVMe KV-cache tiering with vLLM and LMCache, evaluated through time to first token, throughput, and cost per token.',
    links: [
      { label: 'KV-Cache Lab', href: 'https://github.com/tteon/kvcache-lab' },
      { label: 'Prefix-cache results', href: '/experiments/2026-10-14-kvcache-decode-and-lru-cliff/' },
    ],
  },
];
