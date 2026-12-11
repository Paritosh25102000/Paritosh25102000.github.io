// Results of the baseline run (gold set v1.1), 10 Dec 2026. Source: climate-rag-eval runs/baseline-v1.1.
export const ragEval = {
  repo: 'https://github.com/Paritosh25102000/climate-rag-eval',
  questions: 50,
  answerable: 44,
  unanswerable: 6,
  retrieval: {
    sizes: [300, 700, 1500],
    embedders: ['embeddinggemma', 'nomic-embed-text'],
    // recall@4 and mean reciprocal rank, answerable questions only
    rows: [
      { size: 300, embedder: 'embeddinggemma', recall: 0.913, mrr: 0.905 },
      { size: 300, embedder: 'nomic-embed-text', recall: 0.902, mrr: 0.862 },
      { size: 700, embedder: 'embeddinggemma', recall: 0.981, mrr: 0.907 },
      { size: 700, embedder: 'nomic-embed-text', recall: 0.856, mrr: 0.814 },
      { size: 1500, embedder: 'embeddinggemma', recall: 0.875, mrr: 0.792 },
      { size: 1500, embedder: 'nomic-embed-text', recall: 0.845, mrr: 0.758 },
    ],
  },
  categories: ['lookup', 'numeric', 'mechanism', 'scenario', 'multi_hop', 'unanswerable'],
  categoryLabels: ['Lookup', 'Numeric', 'Mechanism', 'Scenario', 'Multi-hop', 'Unanswerable'],
  models: [
    { name: 'gemma4:e2b', correct: 39, ci: [0.76, 0.95], faithfulness: 0.80, latency: 0.7,
      byCategory: [1.0, 0.833, 0.909, 0.6, 0.875, 1.0] },
    { name: 'qwen3:4b (thinking)', correct: 41, ci: [0.82, 0.98], faithfulness: 0.80, latency: 26.2,
      byCategory: [1.0, 1.0, 0.909, 1.0, 0.75, 1.0] },
    { name: 'llama3.2:3b', correct: 37, ci: [0.71, 0.92], faithfulness: 0.70, latency: 2.6,
      byCategory: [0.929, 0.833, 0.727, 0.8, 0.875, 1.0] },
  ],
};
