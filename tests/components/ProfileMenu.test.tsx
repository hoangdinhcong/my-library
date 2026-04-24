import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { ProfileMenu } from '@/components/layout/ProfileMenu';

// Helper: open the ProfileMenu dropdown (Radix uses pointerdown to open)
function openMenu() {
  const trigger = screen.getByRole('button', { name: /profile/i });
  fireEvent.pointerDown(trigger, { button: 0, ctrlKey: false });
  fireEvent.pointerUp(trigger, { button: 0 });
  fireEvent.click(trigger);
}

describe('ProfileMenu', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('renders avatar trigger with initials', () => {
    render(<ProfileMenu initials="CH" name="Cong Hoang" />);
    expect(screen.getByRole('button', { name: /profile/i })).toBeInTheDocument();
    expect(screen.getByText('CH')).toBeInTheDocument();
  });

  it('shows streak when provided', () => {
    render(<ProfileMenu initials="CH" name="Cong Hoang" streak={12} />);
    openMenu();
    expect(screen.getByText(/12-day streak/i)).toBeInTheDocument();
  });

  it('shows no-streak fallback when streak is undefined', () => {
    render(<ProfileMenu initials="CH" name="Cong Hoang" />);
    openMenu();
    expect(screen.getByText(/no streak yet/i)).toBeInTheDocument();
  });

  it('lists Settings / Theme / Language / Logout items', () => {
    render(<ProfileMenu initials="CH" name="Cong Hoang" />);
    openMenu();
    expect(screen.getByRole('menuitem', { name: /settings/i })).toBeInTheDocument();
    expect(screen.getByRole('menuitem', { name: /theme/i })).toBeInTheDocument();
    expect(screen.getByRole('menuitem', { name: /language/i })).toBeInTheDocument();
    expect(screen.getByRole('menuitem', { name: /logout/i })).toBeInTheDocument();
  });

  it('persists language choice to localStorage', () => {
    render(<ProfileMenu initials="CH" name="Cong Hoang" />);
    openMenu();
    // Open Language submenu and click Vietnamese
    const langTrigger = screen.getByRole('menuitem', { name: /language/i });
    fireEvent.pointerMove(langTrigger);
    fireEvent.pointerEnter(langTrigger);
    fireEvent.click(langTrigger);
    // With shadcn sub-menus in Radix, clicking the trigger opens the submenu
    const viItem = screen.getByRole('menuitem', { name: /vietnamese/i });
    fireEvent.click(viItem);
    expect(localStorage.getItem('language')).toBe('vi');
  });
});
