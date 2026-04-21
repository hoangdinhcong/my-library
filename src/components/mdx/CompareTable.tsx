/**
 * CompareTable — MDX component for the Athenaeum.
 *
 * Static side-by-side comparison table. Highlights cells that differ across
 * a row using an amber background. Renders ✓ / ✗ tokens in green / red.
 *
 * No self-hydrating script needed — this is a purely static component.
 */
import type { ReactNode } from 'react';
import { Check, X } from 'lucide-react';

export interface CompareTableProps {
  /** Column headers — the items being compared (e.g. ["React", "Vue", "Svelte"]) */
  items: string[];
  /** Row labels — the dimensions (e.g. ["Performance", "Bundle size", "Learning curve"]) */
  dimensions: string[];
  /**
   * 2-D data array: data[rowIndex][colIndex].
   * Use "✓" or "✗" for boolean cells — they render in green/red.
   */
  data: string[][];
}

// ─── Token renderers ──────────────────────────────────────────────────────────

function CellContent({ value }: { value: string }) {
  if (value === '✓' || value === 'true' || value === 'yes') {
    return (
      <span style={{ color: '#16a34a', fontWeight: 700, display: 'inline-flex', alignItems: 'center' }}><Check size={14} /></span>
    );
  }
  if (value === '✗' || value === 'false' || value === 'no') {
    return (
      <span style={{ color: '#dc2626', fontWeight: 700, display: 'inline-flex', alignItems: 'center' }}><X size={14} /></span>
    );
  }
  return <>{value}</>;
}

// ─── Highlight logic ──────────────────────────────────────────────────────────

/** Returns true if the row contains at least 2 distinct values (i.e. cells differ). */
function rowHasDifferences(row: string[]): boolean {
  const unique = new Set(row.map(v => v.trim().toLowerCase()));
  return unique.size > 1;
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const S = {
  wrapper: {
    overflowX: 'auto' as const,
    margin: '1.5rem 0',
    borderRadius: '12px',
    border: '1px solid var(--border)',
    boxShadow: 'var(--shadow-card)',
  } as React.CSSProperties,

  table: {
    width: '100%',
    borderCollapse: 'collapse' as const,
    fontFamily: 'var(--font-body)',
    fontSize: '0.875rem',
  } as React.CSSProperties,

  headerRow: {
    background: 'var(--bg-surface)',
    borderBottom: '1px solid var(--border)',
  } as React.CSSProperties,

  cornerCell: {
    padding: '0.625rem 1rem',
    fontWeight: 600,
    color: 'var(--text-tertiary)',
    textAlign: 'left' as const,
    minWidth: '120px',
  } as React.CSSProperties,

  headerCell: {
    padding: '0.625rem 1rem',
    fontWeight: 700,
    color: 'var(--accent-primary)',
    textAlign: 'center' as const,
    whiteSpace: 'nowrap' as const,
  } as React.CSSProperties,

  labelCell: {
    padding: '0.55rem 1rem',
    color: 'var(--text-secondary)',
    fontWeight: 500,
    whiteSpace: 'nowrap' as const,
    background: 'var(--bg-surface)',
    borderRight: '1px solid var(--border)',
  } as React.CSSProperties,

  cell: (highlighted: boolean): React.CSSProperties => ({
    padding: '0.55rem 1rem',
    textAlign: 'center' as const,
    color: 'var(--text-primary)',
    background: highlighted ? 'var(--accent-glow)' : 'transparent',
    transition: 'background 0.15s',
  }),

  rowBase: {
    borderBottom: '1px solid var(--border)',
  } as React.CSSProperties,
};

// ─── Main export ──────────────────────────────────────────────────────────────

export function CompareTable({ items, dimensions, data }: CompareTableProps) {
  return (
    <div style={S.wrapper}>
      <table style={S.table}>
        <thead>
          <tr style={S.headerRow}>
            {/* Empty corner cell */}
            <th style={S.cornerCell} />
            {items.map(item => (
              <th key={item} style={S.headerCell}>
                {item}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {dimensions.map((dim, rowIdx) => {
            const row = data[rowIdx] ?? [];
            const highlight = rowHasDifferences(row);
            return (
              <tr key={dim} style={S.rowBase}>
                <td style={S.labelCell}>{dim}</td>
                {items.map((_, colIdx) => {
                  const value = row[colIdx] ?? '';
                  return (
                    <td key={colIdx} style={S.cell(highlight)}>
                      <CellContent value={value} />
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
