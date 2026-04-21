export interface SearchDocument {
  id: string;
  title: string;
  domain: string;
  tags: string[];
  content?: string;
}

export interface SearchResult {
  id: string;
  score: number;
  title: string;
  domain: string;
  tags: string[];
}

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length > 0);
}

export class BM25Search {
  private docs: SearchDocument[] = [];
  private avgDocLength: number = 0;
  private docFreqs: Map<string, number> = new Map(); // term -> number of docs containing term
  private tokenizedDocs: string[][] = [];

  constructor(
    private k1 = 1.5,
    private b = 0.75,
  ) {}

  index(docs: SearchDocument[]): void {
    this.docs = docs;
    this.docFreqs = new Map();
    this.tokenizedDocs = [];

    let totalLength = 0;

    for (const doc of docs) {
      const text = [doc.title, doc.domain, ...doc.tags, doc.content ?? ''].join(' ');
      const tokens = tokenize(text);
      this.tokenizedDocs.push(tokens);
      totalLength += tokens.length;

      // Track which terms appear in this document (using a set to count each term once per doc)
      const seen = new Set<string>();
      for (const token of tokens) {
        if (!seen.has(token)) {
          seen.add(token);
          this.docFreqs.set(token, (this.docFreqs.get(token) ?? 0) + 1);
        }
      }
    }

    this.avgDocLength = docs.length > 0 ? totalLength / docs.length : 0;
  }

  search(query: string, limit = 20): SearchResult[] {
    if (!query.trim() || this.docs.length === 0) return [];

    const queryTerms = tokenize(query);
    if (queryTerms.length === 0) return [];

    const N = this.docs.length;
    const scores: { index: number; score: number }[] = [];

    for (let i = 0; i < this.docs.length; i++) {
      const tokens = this.tokenizedDocs[i];
      const docLength = tokens.length;
      let score = 0;

      // Count term frequencies in this document
      const termFreq = new Map<string, number>();
      for (const token of tokens) {
        termFreq.set(token, (termFreq.get(token) ?? 0) + 1);
      }

      for (const term of queryTerms) {
        const f = termFreq.get(term) ?? 0;
        if (f === 0) continue;

        const nq = this.docFreqs.get(term) ?? 0;
        // BM25 IDF: ln((N - n(qi) + 0.5) / (n(qi) + 0.5) + 1)
        const idf = Math.log((N - nq + 0.5) / (nq + 0.5) + 1);
        // BM25 term weight
        const tf =
          (f * (this.k1 + 1)) /
          (f + this.k1 * (1 - this.b + this.b * (docLength / this.avgDocLength)));

        score += idf * tf;
      }

      if (score > 0) {
        scores.push({ index: i, score });
      }
    }

    scores.sort((a, b) => b.score - a.score);

    return scores.slice(0, limit).map(({ index, score }) => {
      const doc = this.docs[index];
      return {
        id: doc.id,
        score,
        title: doc.title,
        domain: doc.domain,
        tags: doc.tags,
      };
    });
  }
}
