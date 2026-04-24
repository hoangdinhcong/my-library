import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { ContinueExploring } from '@/components/topics/ContinueExploring';

describe('ContinueExploring', () => {
  it('renders nothing when connections, sources, and storyHref are all absent', () => {
    const { container } = render(<ContinueExploring />);
    expect(container.firstChild).toBeNull();
  });

  it('renders related cards when connections exist', () => {
    render(
      <ContinueExploring
        connections={['attention-mechanism', 'rag']}
        topicMetas={[
          { slug: 'attention-mechanism', title: 'Attention Mechanism', domain: 'ai-ml', tags: [], status: 'reviewed', connections: [], created: '', updated: '', sources: [] },
          { slug: 'rag', title: 'RAG', domain: 'ai-ml', tags: [], status: 'reviewed', connections: [], created: '', updated: '', sources: [] },
        ]}
      />,
    );
    expect(screen.getByText(/continue exploring/i)).toBeInTheDocument();
    expect(screen.getByText('Attention Mechanism')).toBeInTheDocument();
    expect(screen.getByText('RAG')).toBeInTheDocument();
  });

  it('renders sources as links', () => {
    render(
      <ContinueExploring
        sources={['https://arxiv.org/abs/1706.03762', 'https://example.com/x']}
      />,
    );
    const link = screen.getByRole('link', { name: /arxiv.org/i });
    expect(link).toHaveAttribute('href', 'https://arxiv.org/abs/1706.03762');
  });

  it('renders storyHref as "Read as story" link', () => {
    render(
      <ContinueExploring
        storyHref="/topics/t/story"
        connections={['x']}
        topicMetas={[{ slug: 'x', title: 'X', domain: 'ai-ml', tags: [], status: 'reviewed', connections: [], created: '', updated: '', sources: [] }]}
      />,
    );
    const link = screen.getByRole('link', { name: /read as story/i });
    expect(link).toHaveAttribute('href', '/topics/t/story');
  });

  it('renders created/updated dates when provided', () => {
    render(
      <ContinueExploring
        sources={['https://a.com/x']}
        created="2025-11-20"
        updated="2026-03-12"
      />,
    );
    expect(screen.getByText(/created 2025-11-20/i)).toBeInTheDocument();
    expect(screen.getByText(/updated 2026-03-12/i)).toBeInTheDocument();
  });
});
