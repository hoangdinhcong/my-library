/**
 * Diagram — MDX component for the Athenaeum.
 *
 * Renders a simple flow diagram from text DSL using arrow (→) notation.
 * Example: <Diagram steps="Input → Process → Output" />
 * Or: <Diagram steps={["Input", "Process", "Output"]} />
 *
 * Static rendering — no interactivity needed.
 */
import type { ReactNode } from 'react';

export interface DiagramProps {
  type?: string;
  title?: string;
  steps?: string | string[];
  children?: ReactNode;
}

function extractText(children: ReactNode): string {
  if (typeof children === 'string') return children;
  if (typeof children === 'number') return String(children);
  if (Array.isArray(children)) return children.map(extractText).join('');
  if (children && typeof children === 'object' && 'props' in (children as any)) {
    const el = children as React.ReactElement<{ children?: ReactNode }>;
    return extractText(el.props?.children);
  }
  return '';
}

function parseSteps(steps: string | string[] | undefined, children: ReactNode): string[] {
  // Priority 1: steps prop as array
  if (Array.isArray(steps)) return steps.filter(Boolean);
  // Priority 2: steps prop as arrow-separated string
  if (typeof steps === 'string' && steps.trim()) {
    return steps.split(/\s*→\s*|\s*->\s*/).map(s => s.trim()).filter(Boolean);
  }
  // Priority 3: children text
  const raw = extractText(children).trim();
  if (raw) {
    return raw.split(/\s*→\s*|\s*->\s*/).map(s => s.trim()).filter(Boolean);
  }
  return [];
}

export function Diagram({ type: _type, title, steps: stepsProp, children }: DiagramProps) {
  const steps = parseSteps(stepsProp, children);

  if (steps.length === 0) {
    return (
      <div style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border)',
        borderRadius: '12px',
        padding: '1.5rem',
        margin: '1.5rem 0',
        textAlign: 'center',
        color: 'var(--text-tertiary)',
        fontSize: '0.875rem',
      }}>
        {title && <p style={{ fontFamily: 'var(--font-display)', fontWeight: 600, marginBottom: '0.5rem' }}>{title}</p>}
        No diagram steps provided. Use steps="A → B → C" prop.
      </div>
    );
  }

  return (
    <div style={{
      background: 'var(--bg-card)',
      border: '1px solid var(--border)',
      borderRadius: '12px',
      padding: '1.5rem',
      margin: '1.5rem 0',
      boxShadow: 'var(--shadow-card)',
    }}>
      {title && (
        <p style={{
          fontFamily: 'var(--font-display)',
          fontSize: '0.875rem',
          fontWeight: 600,
          color: 'var(--text-secondary)',
          textAlign: 'center',
          marginBottom: '1.25rem',
          letterSpacing: '0.04em',
          textTransform: 'uppercase' as const,
        }}>
          {title}
        </p>
      )}

      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.25rem',
      }}>
        {steps.map((step, idx) => (
          <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            <div
              style={{
                background: 'var(--bg-elevated)',
                border: '1.5px solid var(--text-accent)',
                borderRadius: '8px',
                padding: '0.5rem 1rem',
                fontFamily: 'var(--font-body)',
                fontSize: '0.875rem',
                fontWeight: 500,
                color: 'var(--text-primary)',
                whiteSpace: 'nowrap' as const,
                flexShrink: 0,
              }}
            >
              {step}
            </div>
            {idx < steps.length - 1 && (
              <span
                style={{
                  color: 'var(--text-tertiary)',
                  fontSize: '1.1rem',
                  fontWeight: 300,
                  flexShrink: 0,
                  padding: '0 0.25rem',
                }}
                aria-hidden="true"
              >
                →
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
