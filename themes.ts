// ─────────────────────────────────────────────────────────────────────────────
// Best Grid Ever — Theme System
// ─────────────────────────────────────────────────────────────────────────────
// Themes are plain objects. Every token in GridTheme maps directly to a CSS
// custom-property injected on the grid root. Add new themes by implementing
// the GridTheme interface.

export interface GridTheme {
  /** Display name shown in theme picker */
  name: string;

  // ── Typography ──────────────────────────────────────────────────────────────
  fontFamily: string;
  fontSizeHeader: string;   // column header labels
  fontSizeCell: string;     // primary cell text
  fontSizeMeta: string;     // sub-text (credentials, secondary info)
  fontSizeAction: string;   // action button text
  fontWeightHeader: string;
  fontWeightCell: string;
  fontWeightMeta: string;
  fontWeightCellPrimary: string; // bold name/primary cell line

  // ── Colors — Surfaces ───────────────────────────────────────────────────────
  colorBg: string;           // outer wrapper background
  colorSurface: string;      // table container card background
  colorRowBg: string;        // default row background
  colorRowHover: string;     // row hover state
  colorRowStripe: string;    // alternating row (optional striping)
  colorRowSelected: string;  // selected row highlight

  // ── Colors — Text ───────────────────────────────────────────────────────────
  colorText: string;         // primary text
  colorTextMuted: string;    // secondary / meta text
  colorTextHeader: string;   // column header text
  colorTextAction: string;   // action button text
  colorTextActionHover: string;

  // ── Colors — Borders & Dividers ─────────────────────────────────────────────
  colorBorder: string;       // outer card border
  colorDivider: string;      // row separator
  colorHeaderBorder: string; // border below header row

  // ── Colors — Badge / Status ──────────────────────────────────────────────────
  colorBadgeActiveBg: string;
  colorBadgeActiveText: string;
  colorBadgeInactiveBg: string;
  colorBadgeInactiveText: string;
  colorBadgePendingBg: string;
  colorBadgePendingText: string;

  // ── Colors — Sort / Filter indicators ───────────────────────────────────────
  colorSortActive: string;
  colorSortInactive: string;
  colorFilterFocusBorder: string;
  colorFilterBg: string;
  colorFilterText: string;
  colorFilterPlaceholder: string;

  // ── Spacing & Shape ──────────────────────────────────────────────────────────
  radiusCard: string;        // outer container border-radius
  radiusBadge: string;       // status badge border-radius
  radiusButton: string;      // action button border-radius
  radiusInput: string;       // filter input border-radius

  cellPaddingV: string;      // cell vertical padding
  cellPaddingH: string;      // cell horizontal padding
  headerPaddingV: string;
  headerPaddingH: string;
  rowMinHeight: string;

  // ── Title bar ────────────────────────────────────────────────────────────────
  colorTitleText: string;
  colorTitleCount: string;
  fontSizeTitle: string;
  fontWeightTitle: string;
  titlePaddingV: string;
  titlePaddingH: string;

  // ── Shadows ──────────────────────────────────────────────────────────────────
  shadowCard: string;
  shadowRow: string;         // optional per-row lift on hover

  // ── Pagination ───────────────────────────────────────────────────────────────
  colorPagBg: string;
  colorPagBgHover: string;
  colorPagBgActive: string;
  colorPagText: string;
  colorPagTextActive: string;
  colorPagBorder: string;

  // ── Danger action color ────────────────────────────────────────────────────
  /** Override the hard-coded red for danger action buttons (e.g. for greyscale themes) */
  colorDanger?: string;
  colorDangerHoverBg?: string;

  // ── Transitions ──────────────────────────────────────────────────────────────
  transitionSpeed: string;
  transitionEasing: string;
}

// ─────────────────────────────────────────────────────────────────────────────
// PERFECTION THEME — matches the "All Investigators" design exactly
// Clean white card, light gray dividers, teal ACTIVE badge, subtle row hover
// ─────────────────────────────────────────────────────────────────────────────
export const PerfectionTheme: GridTheme = {
  name: "Perfection",

  fontFamily: "'Inter', 'Geist', system-ui, sans-serif",
  fontSizeHeader:  "0.6875rem",  // ~11px — tight uppercase headers
  fontSizeCell:    "0.875rem",   // ~14px — primary cell text
  fontSizeMeta:    "0.75rem",    // ~12px — credentials line
  fontSizeAction:  "0.875rem",   // action buttons match cells
  fontWeightHeader: "600",
  fontWeightCell:   "400",
  fontWeightMeta:   "400",
  fontWeightCellPrimary: "700",

  colorBg:              "#f0f0f0",
  colorSurface:         "#ffffff",
  colorRowBg:           "#ffffff",
  colorRowHover:        "#f8f8f8",
  colorRowStripe:       "#fafafa",
  colorRowSelected:     "#edf7f7",

  colorText:            "#1a1a1a",
  colorTextMuted:       "#6b7280",
  colorTextHeader:      "#6b7280",
  colorTextAction:      "#374151",
  colorTextActionHover: "#111827",

  colorBorder:        "#e5e7eb",
  colorDivider:       "#f3f4f6",
  colorHeaderBorder:  "#e5e7eb",

  colorBadgeActiveBg:     "#d1f0ed",
  colorBadgeActiveText:   "#0d7a6e",
  colorBadgeInactiveBg:   "#f3f4f6",
  colorBadgeInactiveText: "#6b7280",
  colorBadgePendingBg:    "#fef3c7",
  colorBadgePendingText:  "#92400e",

  colorSortActive:          "#111827",
  colorSortInactive:        "#d1d5db",
  colorFilterFocusBorder:   "#6ee7df",
  colorFilterBg:            "#f9fafb",
  colorFilterText:          "#111827",
  colorFilterPlaceholder:   "#9ca3af",

  radiusCard:   "0.75rem",
  radiusBadge:  "9999px",
  radiusButton: "0.375rem",
  radiusInput:  "0.5rem",

  cellPaddingV:   "1.125rem",
  cellPaddingH:   "1rem",
  headerPaddingV: "0.625rem",
  headerPaddingH: "1rem",
  rowMinHeight:   "3rem",

  colorTitleText:   "#111827",
  colorTitleCount:  "#9ca3af",
  fontSizeTitle:    "0.9375rem",
  fontWeightTitle:  "600",
  titlePaddingV:    "1rem",
  titlePaddingH:    "1.25rem",

  shadowCard: "0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)",
  shadowRow:  "none",

  colorPagBg:          "#ffffff",
  colorPagBgHover:     "#f3f4f6",
  colorPagBgActive:    "#111827",
  colorPagText:        "#374151",
  colorPagTextActive:  "#ffffff",
  colorPagBorder:      "#e5e7eb",

  transitionSpeed:  "150ms",
  transitionEasing: "cubic-bezier(0.16, 1, 0.3, 1)",
};

// ─────────────────────────────────────────────────────────────────────────────
// MIDNIGHT THEME — dark mode variant
// ─────────────────────────────────────────────────────────────────────────────
export const MidnightTheme: GridTheme = {
  name: "Midnight",

  fontFamily: "'Inter', 'Geist', system-ui, sans-serif",
  fontSizeHeader:  "0.6875rem",
  fontSizeCell:    "0.875rem",
  fontSizeMeta:    "0.75rem",
  fontSizeAction:  "0.875rem",
  fontWeightHeader: "600",
  fontWeightCell:   "400",
  fontWeightMeta:   "400",
  fontWeightCellPrimary: "700",

  colorBg:            "#0f1117",
  colorSurface:       "#1a1d27",
  colorRowBg:         "#1a1d27",
  colorRowHover:      "#1f2335",
  colorRowStripe:     "#1c1f2e",
  colorRowSelected:   "#1e2d3d",

  colorText:            "#e2e8f0",
  colorTextMuted:       "#718096",
  colorTextHeader:      "#718096",
  colorTextAction:      "#a0aec0",
  colorTextActionHover: "#e2e8f0",

  colorBorder:        "#2d3748",
  colorDivider:       "#232636",
  colorHeaderBorder:  "#2d3748",

  colorBadgeActiveBg:     "#1a3340",
  colorBadgeActiveText:   "#4fd1c7",
  colorBadgeInactiveBg:   "#2d3748",
  colorBadgeInactiveText: "#718096",
  colorBadgePendingBg:    "#3d3117",
  colorBadgePendingText:  "#f6ad55",

  colorSortActive:          "#e2e8f0",
  colorSortInactive:        "#4a5568",
  colorFilterFocusBorder:   "#4fd1c7",
  colorFilterBg:            "#141720",
  colorFilterText:          "#e2e8f0",
  colorFilterPlaceholder:   "#4a5568",

  radiusCard:   "0.75rem",
  radiusBadge:  "9999px",
  radiusButton: "0.375rem",
  radiusInput:  "0.5rem",

  cellPaddingV:   "1.125rem",
  cellPaddingH:   "1rem",
  headerPaddingV: "0.625rem",
  headerPaddingH: "1rem",
  rowMinHeight:   "3rem",

  colorTitleText:   "#e2e8f0",
  colorTitleCount:  "#4a5568",
  fontSizeTitle:    "0.9375rem",
  fontWeightTitle:  "600",
  titlePaddingV:    "1rem",
  titlePaddingH:    "1.25rem",

  shadowCard: "0 4px 24px rgba(0,0,0,0.4)",
  shadowRow:  "none",

  colorPagBg:          "#1a1d27",
  colorPagBgHover:     "#232636",
  colorPagBgActive:    "#4fd1c7",
  colorPagText:        "#a0aec0",
  colorPagTextActive:  "#0f1117",
  colorPagBorder:      "#2d3748",

  transitionSpeed:  "150ms",
  transitionEasing: "cubic-bezier(0.16, 1, 0.3, 1)",
};

// ─────────────────────────────────────────────────────────────────────────────
// SLATE THEME — cool professional SaaS look
// ─────────────────────────────────────────────────────────────────────────────
export const SlateTheme: GridTheme = {
  name: "Slate",

  fontFamily: "'Geist', 'Inter', system-ui, sans-serif",
  fontSizeHeader:  "0.6875rem",
  fontSizeCell:    "0.875rem",
  fontSizeMeta:    "0.75rem",
  fontSizeAction:  "0.875rem",
  fontWeightHeader: "500",
  fontWeightCell:   "400",
  fontWeightMeta:   "400",
  fontWeightCellPrimary: "600",

  colorBg:            "#f1f5f9",
  colorSurface:       "#ffffff",
  colorRowBg:         "#ffffff",
  colorRowHover:      "#f8fafc",
  colorRowStripe:     "#f8fafc",
  colorRowSelected:   "#eff6ff",

  colorText:            "#0f172a",
  colorTextMuted:       "#64748b",
  colorTextHeader:      "#475569",
  colorTextAction:      "#334155",
  colorTextActionHover: "#0f172a",

  colorBorder:        "#e2e8f0",
  colorDivider:       "#f1f5f9",
  colorHeaderBorder:  "#e2e8f0",

  colorBadgeActiveBg:     "#dbeafe",
  colorBadgeActiveText:   "#1d4ed8",
  colorBadgeInactiveBg:   "#f1f5f9",
  colorBadgeInactiveText: "#64748b",
  colorBadgePendingBg:    "#fef9c3",
  colorBadgePendingText:  "#854d0e",

  colorSortActive:          "#0f172a",
  colorSortInactive:        "#cbd5e1",
  colorFilterFocusBorder:   "#3b82f6",
  colorFilterBg:            "#f8fafc",
  colorFilterText:          "#0f172a",
  colorFilterPlaceholder:   "#94a3b8",

  radiusCard:   "0.5rem",
  radiusBadge:  "0.375rem",
  radiusButton: "0.375rem",
  radiusInput:  "0.375rem",

  cellPaddingV:   "1rem",
  cellPaddingH:   "1rem",
  headerPaddingV: "0.625rem",
  headerPaddingH: "1rem",
  rowMinHeight:   "3rem",

  colorTitleText:   "#0f172a",
  colorTitleCount:  "#94a3b8",
  fontSizeTitle:    "0.9375rem",
  fontWeightTitle:  "600",
  titlePaddingV:    "1rem",
  titlePaddingH:    "1.25rem",

  shadowCard: "0 0 0 1px #e2e8f0",
  shadowRow:  "none",

  colorPagBg:          "#ffffff",
  colorPagBgHover:     "#f1f5f9",
  colorPagBgActive:    "#3b82f6",
  colorPagText:        "#334155",
  colorPagTextActive:  "#ffffff",
  colorPagBorder:      "#e2e8f0",

  transitionSpeed:  "120ms",
  transitionEasing: "ease-out",
};

// ─────────────────────────────────────────────────────────────────────────────
// WARMTH THEME — earthy, warm analytics feel
// ─────────────────────────────────────────────────────────────────────────────
export const WarmthTheme: GridTheme = {
  name: "Warmth",

  fontFamily: "'Satoshi', 'Inter', system-ui, sans-serif",
  fontSizeHeader:  "0.6875rem",
  fontSizeCell:    "0.875rem",
  fontSizeMeta:    "0.75rem",
  fontSizeAction:  "0.875rem",
  fontWeightHeader: "600",
  fontWeightCell:   "400",
  fontWeightMeta:   "400",
  fontWeightCellPrimary: "600",

  colorBg:            "#f5f0eb",
  colorSurface:       "#fffdfb",
  colorRowBg:         "#fffdfb",
  colorRowHover:      "#fdf8f4",
  colorRowStripe:     "#fdf7f2",
  colorRowSelected:   "#fef3e7",

  colorText:            "#2c1810",
  colorTextMuted:       "#8a6c5c",
  colorTextHeader:      "#8a6c5c",
  colorTextAction:      "#5c3d2e",
  colorTextActionHover: "#2c1810",

  colorBorder:        "#e8ddd4",
  colorDivider:       "#f0e8e0",
  colorHeaderBorder:  "#e8ddd4",

  colorBadgeActiveBg:     "#dcf5e7",
  colorBadgeActiveText:   "#166534",
  colorBadgeInactiveBg:   "#f0e8e0",
  colorBadgeInactiveText: "#8a6c5c",
  colorBadgePendingBg:    "#fef9c3",
  colorBadgePendingText:  "#854d0e",

  colorSortActive:          "#2c1810",
  colorSortInactive:        "#d4c5bb",
  colorFilterFocusBorder:   "#d97706",
  colorFilterBg:            "#fdf8f4",
  colorFilterText:          "#2c1810",
  colorFilterPlaceholder:   "#b89b8a",

  radiusCard:   "1rem",
  radiusBadge:  "9999px",
  radiusButton: "0.5rem",
  radiusInput:  "0.5rem",

  cellPaddingV:   "1.125rem",
  cellPaddingH:   "1.125rem",
  headerPaddingV: "0.75rem",
  headerPaddingH: "1.125rem",
  rowMinHeight:   "3.25rem",

  colorTitleText:   "#2c1810",
  colorTitleCount:  "#b89b8a",
  fontSizeTitle:    "0.9375rem",
  fontWeightTitle:  "700",
  titlePaddingV:    "1.125rem",
  titlePaddingH:    "1.25rem",

  shadowCard: "0 2px 8px rgba(100,50,20,0.08)",
  shadowRow:  "none",

  colorPagBg:          "#fffdfb",
  colorPagBgHover:     "#fdf0e8",
  colorPagBgActive:    "#d97706",
  colorPagText:        "#5c3d2e",
  colorPagTextActive:  "#ffffff",
  colorPagBorder:      "#e8ddd4",

  transitionSpeed:  "150ms",
  transitionEasing: "cubic-bezier(0.16, 1, 0.3, 1)",
};

// ─────────────────────────────────────────────────────────────────────────────
// 50 SHADES OF GREY — every possible shade of grey, nothing but grey
// ─────────────────────────────────────────────────────────────────────────────
export const FiftyShadesTheme: GridTheme = {
  name: "50 Shades",

  fontFamily: "'Inter', system-ui, sans-serif",
  fontSizeHeader:  "0.6875rem",
  fontSizeCell:    "0.875rem",
  fontSizeMeta:    "0.75rem",
  fontSizeAction:  "0.875rem",
  fontWeightHeader: "600",
  fontWeightCell:   "400",
  fontWeightMeta:   "400",
  fontWeightCellPrimary: "700",

  colorBg:            "#c8c8c8",  // shade 1
  colorSurface:       "#f5f5f5",  // shade 2
  colorRowBg:         "#f5f5f5",  // shade 3
  colorRowHover:      "#ebebeb",  // shade 4
  colorRowStripe:     "#f0f0f0",  // shade 5
  colorRowSelected:   "#dcdcdc",  // shade 6

  colorText:            "#1a1a1a",  // shade 7
  colorTextMuted:       "#707070",  // shade 8
  colorTextHeader:      "#888888",  // shade 9
  colorTextAction:      "#505050",  // shade 10
  colorTextActionHover: "#1a1a1a",  // shade 11

  colorBorder:        "#d4d4d4",  // shade 12
  colorDivider:       "#e8e8e8",  // shade 13
  colorHeaderBorder:  "#d8d8d8",  // shade 14

  colorBadgeActiveBg:     "#e0e0e0",  // shade 15
  colorBadgeActiveText:   "#2a2a2a",  // shade 16
  colorBadgeInactiveBg:   "#ececec",  // shade 17
  colorBadgeInactiveText: "#909090",  // shade 18
  colorBadgePendingBg:    "#d6d6d6",  // shade 19
  colorBadgePendingText:  "#3a3a3a",  // shade 20

  colorSortActive:          "#1a1a1a",  // shade 21
  colorSortInactive:        "#cccccc",  // shade 22
  colorFilterFocusBorder:   "#808080",  // shade 23
  colorFilterBg:            "#f0f0f0",  // shade 24
  colorFilterText:          "#1a1a1a",  // shade 25
  colorFilterPlaceholder:   "#aaaaaa",  // shade 26

  radiusCard:   "0.5rem",
  radiusBadge:  "0.25rem",
  radiusButton: "0.25rem",
  radiusInput:  "0.375rem",

  cellPaddingV:   "1.125rem",
  cellPaddingH:   "1rem",
  headerPaddingV: "0.625rem",
  headerPaddingH: "1rem",
  rowMinHeight:   "3rem",

  colorTitleText:   "#1a1a1a",  // shade 27
  colorTitleCount:  "#b0b0b0",  // shade 28
  fontSizeTitle:    "0.9375rem",
  fontWeightTitle:  "600",
  titlePaddingV:    "1rem",
  titlePaddingH:    "1.25rem",

  shadowCard: "0 1px 4px rgba(0,0,0,0.10), 0 1px 2px rgba(0,0,0,0.06)",  // shade 29
  shadowRow:  "none",

  colorPagBg:          "#f5f5f5",  // shade 30
  colorPagBgHover:     "#e8e8e8",  // shade 31
  colorPagBgActive:    "#3a3a3a",  // shade 32 — darkest grey
  colorPagText:        "#505050",  // shade 33
  colorPagTextActive:  "#f5f5f5",  // shade 34
  colorPagBorder:      "#d4d4d4",  // shade 35

  colorDanger:        "#505050",   // shade 36 — grey out danger too
  colorDangerHoverBg: "#e0e0e0",   // shade 37

  transitionSpeed:  "150ms",
  transitionEasing: "cubic-bezier(0.16, 1, 0.3, 1)",
};

// ─────────────────────────────────────────────────────────────────────────────
// Theme registry — add new themes here
// ─────────────────────────────────────────────────────────────────────────────
export const THEMES: Record<string, GridTheme> = {
  perfection:  PerfectionTheme,
  midnight:    MidnightTheme,
  slate:       SlateTheme,
  warmth:      WarmthTheme,
  fiftyshades: FiftyShadesTheme,
};

/** Convert a GridTheme object into CSS custom properties for the grid root */
export function themeToCSS(theme: GridTheme): React.CSSProperties {
  return {
    "--bg-grid-font-family":          theme.fontFamily,
    "--bg-font-size-header":          theme.fontSizeHeader,
    "--bg-font-size-cell":            theme.fontSizeCell,
    "--bg-font-size-meta":            theme.fontSizeMeta,
    "--bg-font-size-action":          theme.fontSizeAction,
    "--bg-font-weight-header":        theme.fontWeightHeader,
    "--bg-font-weight-cell":          theme.fontWeightCell,
    "--bg-font-weight-meta":          theme.fontWeightMeta,
    "--bg-font-weight-cell-primary":  theme.fontWeightCellPrimary,

    "--bg-color-bg":             theme.colorBg,
    "--bg-color-surface":        theme.colorSurface,
    "--bg-color-row-bg":         theme.colorRowBg,
    "--bg-color-row-hover":      theme.colorRowHover,
    "--bg-color-row-stripe":     theme.colorRowStripe,
    "--bg-color-row-selected":   theme.colorRowSelected,

    "--bg-color-text":                theme.colorText,
    "--bg-color-text-muted":          theme.colorTextMuted,
    "--bg-color-text-header":         theme.colorTextHeader,
    "--bg-color-text-action":         theme.colorTextAction,
    "--bg-color-text-action-hover":   theme.colorTextActionHover,

    "--bg-color-border":         theme.colorBorder,
    "--bg-color-divider":        theme.colorDivider,
    "--bg-color-header-border":  theme.colorHeaderBorder,

    "--bg-color-badge-active-bg":      theme.colorBadgeActiveBg,
    "--bg-color-badge-active-text":    theme.colorBadgeActiveText,
    "--bg-color-badge-inactive-bg":    theme.colorBadgeInactiveBg,
    "--bg-color-badge-inactive-text":  theme.colorBadgeInactiveText,
    "--bg-color-badge-pending-bg":     theme.colorBadgePendingBg,
    "--bg-color-badge-pending-text":   theme.colorBadgePendingText,

    "--bg-color-sort-active":          theme.colorSortActive,
    "--bg-color-sort-inactive":        theme.colorSortInactive,
    "--bg-color-filter-focus-border":  theme.colorFilterFocusBorder,
    "--bg-color-filter-bg":            theme.colorFilterBg,
    "--bg-color-filter-text":          theme.colorFilterText,
    "--bg-color-filter-placeholder":   theme.colorFilterPlaceholder,

    "--bg-radius-card":    theme.radiusCard,
    "--bg-radius-badge":   theme.radiusBadge,
    "--bg-radius-button":  theme.radiusButton,
    "--bg-radius-input":   theme.radiusInput,

    "--bg-cell-padding-v":    theme.cellPaddingV,
    "--bg-cell-padding-h":    theme.cellPaddingH,
    "--bg-header-padding-v":  theme.headerPaddingV,
    "--bg-header-padding-h":  theme.headerPaddingH,
    "--bg-row-min-height":    theme.rowMinHeight,

    "--bg-color-title-text":  theme.colorTitleText,
    "--bg-color-title-count": theme.colorTitleCount,
    "--bg-font-size-title":   theme.fontSizeTitle,
    "--bg-font-weight-title": theme.fontWeightTitle,
    "--bg-title-padding-v":   theme.titlePaddingV,
    "--bg-title-padding-h":   theme.titlePaddingH,

    "--bg-shadow-card": theme.shadowCard,
    "--bg-shadow-row":  theme.shadowRow,

    "--bg-color-pag-bg":          theme.colorPagBg,
    "--bg-color-pag-bg-hover":    theme.colorPagBgHover,
    "--bg-color-pag-bg-active":   theme.colorPagBgActive,
    "--bg-color-pag-text":        theme.colorPagText,
    "--bg-color-pag-text-active": theme.colorPagTextActive,
    "--bg-color-pag-border":      theme.colorPagBorder,

    "--bg-color-danger":          theme.colorDanger ?? "#dc2626",
    "--bg-color-danger-hover-bg": theme.colorDangerHoverBg ?? "#fef2f2",

    "--bg-transition-speed":  theme.transitionSpeed,
    "--bg-transition-easing": theme.transitionEasing,
  } as React.CSSProperties;
}
