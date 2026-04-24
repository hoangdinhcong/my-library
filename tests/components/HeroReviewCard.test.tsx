import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { HeroReviewCard } from '@/components/dashboard/HeroReviewCard';

describe('HeroReviewCard', () => {
  it('renders review CTA when dueCount > 0', () => {
    render(<HeroReviewCard dueCount={42} streak={12} />);
    expect(screen.getByRole('link', { name: /review 42 due cards/i })).toHaveAttribute(
      'href',
      '/review',
    );
    expect(screen.getByText(/12-day streak/i)).toBeInTheDocument();
  });

  it('renders caught-up variant when dueCount === 0', () => {
    render(<HeroReviewCard dueCount={0} />);
    expect(screen.getByText(/all caught up/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /browse topics/i })).toHaveAttribute(
      'href',
      '/topics',
    );
  });

  it('shows loading placeholder when dueCount is undefined', () => {
    render(<HeroReviewCard />);
    expect(screen.getByText(/loading/i)).toBeInTheDocument();
  });
});
