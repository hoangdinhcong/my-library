import type { ReactNode } from 'react';

interface OptionProps {
  children: ReactNode;
  correct?: boolean;
}

export function Option({ children, correct }: OptionProps) {
  return (
    <span data-quiz-option="" data-correct={correct ? 'true' : 'false'} style={{ display: 'none' }}>
      {children}
    </span>
  );
}
