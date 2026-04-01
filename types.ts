// ─────────────────────────────────────────────────────────────────────────────
// Best Grid Ever — Core Types
// ─────────────────────────────────────────────────────────────────────────────

import { GridTheme } from "./themes";

export type SortDirection = "asc" | "desc" | null;

export type StatusVariant = "active" | "inactive" | "pending" | string;

// ── Column Definition ────────────────────────────────────────────────────────

export interface ColumnDef<TRow = Record<string, unknown>> {
  /** Unique column identifier */
  key: string;

  /** Display header label (can be a React node) */
  header: React.ReactNode;

  /**
   * How to pull the value from a row for sorting / filtering.
   * Defaults to `row[key]` if not provided.
   */
  accessor?: (row: TRow) => unknown;

  /**
   * Custom cell renderer. Receives the row and the resolved value.
   * If omitted, renders the value as a string.
   */
  cell?: (row: TRow, value: unknown) => React.ReactNode;

  /** Enable column sorting. Default: true */
  sortable?: boolean;

  /** Whether this column participates in global text filtering. Default: true */
  filterable?: boolean;

  /** Tailwind / CSS class applied to both th and td */
  className?: string;

  /** Min-width applied to the column via inline style */
  minWidth?: string;

  /** Alignment — default "left" */
  align?: "left" | "center" | "right";

  /** If true, column is hidden by default (but can be toggled on) */
  hidden?: boolean;

  /** Pin column to the left (future: right) */
  pin?: "left" | "right";
}

// ── Action Definition ────────────────────────────────────────────────────────

export interface ActionDef<TRow = Record<string, unknown>> {
  /** Unique key */
  key: string;
  /** Label text */
  label: string;
  /** Optional icon (Lucide or any React node) */
  icon?: React.ReactNode;
  /** Called when the action is triggered */
  onClick: (row: TRow) => void;
  /** Conditionally show/hide action per row */
  visible?: (row: TRow) => boolean;
  /** Conditionally disable action per row */
  disabled?: (row: TRow) => boolean;
  /** Visual variant — default "ghost" */
  variant?: "ghost" | "danger" | "primary";
}

// ── BestGrid Props ───────────────────────────────────────────────────────────

export interface BestGridProps<TRow = Record<string, unknown>> {
  /** The dataset to display */
  data: TRow[];

  /** Column definitions (ordered) */
  columns: ColumnDef<TRow>[];

  /** Row actions rendered in the ACTIONS column. If omitted, no actions column shown. */
  actions?: ActionDef<TRow>[];

  /** A unique key per row (used for selection). Defaults to row index. */
  rowKey?: keyof TRow | ((row: TRow) => string | number);

  // ── Title bar ──────────────────────────────────────────────────────────────
  /** Title shown above the table (e.g. "All Investigators") */
  title?: string;

  /** Whether to show the row count badge next to the title */
  showCount?: boolean;

  // ── Features ──────────────────────────────────────────────────────────────
  /** Enable global search / filter bar */
  filterable?: boolean;

  /** Placeholder for the filter input */
  filterPlaceholder?: string;

  /** Enable column sorting */
  sortable?: boolean;

  /** Enable row selection checkboxes */
  selectable?: boolean;

  /** Enable alternating row stripe */
  striped?: boolean;

  /** Enable row hover highlight */
  hoverable?: boolean;

  /** Enable column visibility toggling */
  columnToggle?: boolean;

  // ── Pagination ─────────────────────────────────────────────────────────────
  /** Paginate the results. Set to false to disable. Default: true */
  paginate?: boolean;

  /** Page sizes available in the selector */
  pageSizes?: number[];

  /** Default page size */
  defaultPageSize?: number;

  // ── Selection callbacks ───────────────────────────────────────────────────
  onSelectionChange?: (selectedRows: TRow[]) => void;

  // ── Empty state ───────────────────────────────────────────────────────────
  emptyMessage?: string;

  // ── Theming ───────────────────────────────────────────────────────────────
  /** Pass a GridTheme object to style the grid */
  theme?: GridTheme;

  /** Extra className on the outermost wrapper */
  className?: string;

  /** Extra inline style on the outermost wrapper */
  style?: React.CSSProperties;
}
