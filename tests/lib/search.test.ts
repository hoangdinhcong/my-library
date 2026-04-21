import { describe, it, expect } from 'vitest';
import { BM25Search } from '../../src/lib/search';

const SAMPLE_DOCS = [
  {
    id: 'docker-basics',
    title: 'Docker Basics',
    domain: 'devops',
    tags: ['containers', 'docker', 'virtualization'],
  },
  {
    id: 'kubernetes-intro',
    title: 'Kubernetes Introduction',
    domain: 'devops',
    tags: ['orchestration', 'kubernetes', 'containers'],
  },
  {
    id: 'react-hooks',
    title: 'React Hooks',
    domain: 'frontend',
    tags: ['react', 'javascript', 'hooks'],
  },
  {
    id: 'sql-fundamentals',
    title: 'SQL Fundamentals',
    domain: 'databases',
    tags: ['sql', 'databases', 'queries'],
  },
  {
    id: 'transformer-architecture',
    title: 'Transformer Architecture',
    domain: 'ai-ml',
    tags: ['transformers', 'attention', 'deep-learning'],
  },
];

describe('BM25Search — empty query', () => {
  it('returns empty array for empty string', () => {
    const search = new BM25Search();
    search.index(SAMPLE_DOCS);
    expect(search.search('')).toEqual([]);
  });

  it('returns empty array for whitespace-only query', () => {
    const search = new BM25Search();
    search.index(SAMPLE_DOCS);
    expect(search.search('   ')).toEqual([]);
  });
});

describe('BM25Search — exact title match', () => {
  it('exact title word ranks highest', () => {
    const search = new BM25Search();
    search.index(SAMPLE_DOCS);
    const results = search.search('docker');
    expect(results.length).toBeGreaterThan(0);
    expect(results[0].id).toBe('docker-basics');
  });

  it('returns correct fields in result', () => {
    const search = new BM25Search();
    search.index(SAMPLE_DOCS);
    const results = search.search('docker');
    const top = results[0];
    expect(top).toHaveProperty('id');
    expect(top).toHaveProperty('score');
    expect(top).toHaveProperty('title');
    expect(top).toHaveProperty('domain');
    expect(top).toHaveProperty('tags');
  });
});

describe('BM25Search — partial match', () => {
  it('partial word in title still returns relevant results', () => {
    const search = new BM25Search();
    search.index(SAMPLE_DOCS);
    // "react" appears in the react-hooks doc title and tags
    const results = search.search('react');
    expect(results.length).toBeGreaterThan(0);
    expect(results[0].id).toBe('react-hooks');
  });
});

describe('BM25Search — domain search', () => {
  it('searching by domain name returns docs in that domain', () => {
    const search = new BM25Search();
    search.index(SAMPLE_DOCS);
    const results = search.search('devops');
    expect(results.length).toBeGreaterThanOrEqual(2);
    const ids = results.map((r) => r.id);
    expect(ids).toContain('docker-basics');
    expect(ids).toContain('kubernetes-intro');
  });

  it('domain-specific result ranks above unrelated docs', () => {
    const search = new BM25Search();
    search.index(SAMPLE_DOCS);
    const results = search.search('databases');
    expect(results[0].id).toBe('sql-fundamentals');
  });
});

describe('BM25Search — tag search', () => {
  it('searching by tag returns matching documents', () => {
    const search = new BM25Search();
    search.index(SAMPLE_DOCS);
    const results = search.search('containers');
    expect(results.length).toBeGreaterThanOrEqual(2);
    const ids = results.map((r) => r.id);
    expect(ids).toContain('docker-basics');
    expect(ids).toContain('kubernetes-intro');
  });

  it('tag-unique term ranks that doc highest', () => {
    const search = new BM25Search();
    search.index(SAMPLE_DOCS);
    const results = search.search('attention');
    expect(results.length).toBeGreaterThan(0);
    expect(results[0].id).toBe('transformer-architecture');
  });
});

describe('BM25Search — result ordering', () => {
  it('results are sorted by score descending', () => {
    const search = new BM25Search();
    search.index(SAMPLE_DOCS);
    const results = search.search('containers');
    for (let i = 1; i < results.length; i++) {
      expect(results[i - 1].score).toBeGreaterThanOrEqual(results[i].score);
    }
  });

  it('all scores are positive numbers', () => {
    const search = new BM25Search();
    search.index(SAMPLE_DOCS);
    const results = search.search('sql');
    for (const r of results) {
      expect(r.score).toBeGreaterThan(0);
    }
  });
});

describe('BM25Search — limit parameter', () => {
  it('respects limit parameter', () => {
    const search = new BM25Search();
    search.index(SAMPLE_DOCS);
    const results = search.search('containers devops', 1);
    expect(results.length).toBe(1);
  });

  it('returns fewer results than limit when fewer matches exist', () => {
    const search = new BM25Search();
    search.index(SAMPLE_DOCS);
    const results = search.search('transformer', 100);
    expect(results.length).toBeLessThanOrEqual(100);
    expect(results.length).toBeGreaterThan(0);
  });

  it('default limit is 20', () => {
    // Create more than 20 docs to test default limit
    const manyDocs = Array.from({ length: 25 }, (_, i) => ({
      id: `doc-${i}`,
      title: `Common Term Document ${i}`,
      domain: 'test',
      tags: ['common'],
    }));
    const search = new BM25Search();
    search.index(manyDocs);
    const results = search.search('common');
    expect(results.length).toBeLessThanOrEqual(20);
  });
});

describe('BM25Search — edge cases', () => {
  it('returns empty array when index is empty', () => {
    const search = new BM25Search();
    search.index([]);
    expect(search.search('docker')).toEqual([]);
  });

  it('query with no matches returns empty array', () => {
    const search = new BM25Search();
    search.index(SAMPLE_DOCS);
    expect(search.search('zzznomatch999')).toEqual([]);
  });

  it('multi-word query ranks docs matching more terms higher', () => {
    const search = new BM25Search();
    search.index(SAMPLE_DOCS);
    // "kubernetes containers" — kubernetes-intro has both kubernetes (title+tag) and containers (tag)
    const results = search.search('kubernetes containers');
    expect(results[0].id).toBe('kubernetes-intro');
  });

  it('content field is included in indexing when provided', () => {
    const docsWithContent = [
      {
        id: 'doc-a',
        title: 'A',
        domain: 'test',
        tags: [],
        content: 'unique-term-xyz in body text',
      },
      { id: 'doc-b', title: 'B', domain: 'test', tags: [] },
    ];
    const search = new BM25Search();
    search.index(docsWithContent);
    const results = search.search('unique-term-xyz');
    expect(results.length).toBe(1);
    expect(results[0].id).toBe('doc-a');
  });
});
