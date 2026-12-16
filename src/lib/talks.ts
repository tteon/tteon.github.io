interface Talk {
  event: string;
  badge: string;
  title: string;
  links?: { label: string; href: string }[];
}

export const kscTutorialTitle = 'Beyond GPU Inference: Understanding CPU-GPU Bottlenecks in Graph Agents';
export const kscTutorialNotes = '/writing/2026-12-05-ksc-2026-cpu-gpu-bottlenecks-graph-agents/';

export const talkGroups: { name: string; talks: Talk[] }[] = [
  {
    name: 'LLM Inference & Memory Systems',
    talks: [
      {
        event: 'KCC 2026',
        badge: 'Best Tutorial',
        title: 'KV Cache Management for LLM Inference with LMCache',
        links: [
          { label: 'Repository', href: 'https://github.com/tteon/kcc2026-tutorial' },
          { label: 'Colab Notebook', href: 'https://colab.research.google.com/github/tteon/kcc2026-tutorial/blob/main/kvcache_tensormesh_aiperf_tutorial.ipynb' },
        ],
      },
      {
        event: 'KSC 2026',
        badge: 'Tutorial',
        title: kscTutorialTitle,
        links: [
          { label: 'English Notes', href: kscTutorialNotes },
          { label: 'Korean Guide', href: 'https://www.graphusergroup.com/ksc-2026-graph-agents-cpu-gpu-bottlenecks/' },
          { label: 'KSC 2026', href: 'https://www.kiise.or.kr/conference/KSC/2026/' },
        ],
      },
      {
        event: 'vLLM Korea Meetup',
        badge: 'Talk',
        title: 'Next-Generation Memory Architecture: The Impact of CXL Memory on LMCache Multi-Process Mode',
      },
    ],
  },
  {
    name: 'Knowledge Graphs & Agentic RAG',
    talks: [
      {
        event: 'LoG 2026',
        badge: 'Poster',
        title: "Anchor, Don't Name: What an Ontology Actually Contributes to LLM-Built Knowledge Graphs",
      },
      {
        event: 'NODES 2026',
        badge: 'Sole Korean Speaker',
        title: 'Ontology-Guided Graph Federation for Agentic RAG',
        links: [
          { label: 'Repository', href: 'https://github.com/tteon/nodes26' },
          { label: 'Results & Slides', href: 'https://github.com/tteon/nodes26/blob/main/docs/RESULTS.md' },
          { label: 'Talk Outline', href: 'https://github.com/tteon/nodes26/blob/main/docs/TALK_OUTLINE.md' },
        ],
      },
      {
        event: 'KGC 2026',
        badge: 'Sole Korean Speaker',
        title: 'Mastering Graph Agents: Unifying LPG & RDF Workflows with Opik for Financial GraphRAG',
      },
      {
        event: 'AI Summit Seoul 2026',
        badge: 'Panel Moderator',
        title: 'Practical Applications of Ontology',
        links: [
          { label: 'Repository', href: 'https://github.com/tteon/AISummit26' },
          { label: 'Slides', href: 'https://github.com/tteon/AISummit26/blob/main/docs/slides.md' },
        ],
      },
    ],
  },
];
