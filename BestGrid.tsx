// ─────────────────────────────────────────────────────────────────────────────
// Best Grid Ever — Main Component
// ─────────────────────────────────────────────────────────────────────────────

import { useState, useMemo, useCallback, useRef } from "react";
import {
  ChevronUp,
  ChevronDown,
  ChevronsUpDown,
  Search,
  X,
  ChevronLeft,
  ChevronRight,
  Columns3,
  Check,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { BestGridProps, ColumnDef, SortDirection } from "./types";
import { PerfectionTheme, themeToCSS } from "./themes";

// ─────────────────────────────────────────────────────────────────────────────
// Helper: resolve a row's key
// ─────────────────────────────────────────────────────────────────────────────
function resolveRowKey<TRow>(
  row: TRow,
  rowKey: BestGridProps<TRow>["rowKey"],
  index: number
): string | number {
  if (!rowKey) return index;
  if (typeof rowKey === "function") return rowKey(row);
  return row[rowKey] as string | number;
}

// ─────────────────────────────────────────────────────────────────────────────
// Sort icon component
// ─────────────────────────────────────────────────────────────────────────────
function SortIcon({ dir }: { dir: SortDirection }) {
  if (dir === "asc")
    return <ChevronUp size={13} className="bg-sort-active" strokeWidth={2.5} />;
  if (dir === "desc")
    return <ChevronDown size={13} className="bg-sort-active" strokeWidth={2.5} />;
  return (
    <ChevronsUpDown
      size={13}
      className="bg-sort-inactive opacity-0 group-hover:opacity-100 transition-opacity"
      strokeWidth={2}
    />
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Column visibility toggle popover
// ─────────────────────────────────────────────────────────────────────────────
function ColumnToggle<TRow>({
  columns,
  hidden,
  onToggle,
}: {
  columns: ColumnDef<TRow>[];
  hidden: Set<string>;
  onToggle: (key: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  return (
    <div className="relative" ref={ref}>
      <button
        data-testid="button-column-toggle"
        onClick={() => setOpen((p) => !p)}
        className="bg-col-toggle-btn flex items-center gap-1.5 px-3 py-1.5 rounded text-sm font-medium transition-colors"
        aria-label="Toggle columns"
      >
        <Columns3 size={14} />
        <span>Columns</span>
      </button>
      {open && (
        <>
          <div
            className="fixed inset-0 z-10"
            onClick={() => setOpen(false)}
          />
          <div className="bg-col-toggle-panel absolute right-0 top-full mt-1.5 z-20 min-w-[160px] rounded-lg border shadow-lg py-1 overflow-hidden">
            {columns.map((col) => {
              const isHidden = hidden.has(col.key);
              return (
                <button
                  key={col.key}
                  data-testid={`button-col-toggle-${col.key}`}
                  onClick={() => onToggle(col.key)}
                  className="bg-col-toggle-item flex w-full items-center gap-2 px-3 py-2 text-sm text-left transition-colors"
                >
                  <span className="w-4 h-4 flex items-center justify-center">
                    {!isHidden && <Check size={13} strokeWidth={2.5} />}
                  </span>
                  <span>{col.header}</span>
                </button>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Status Badge
// ─────────────────────────────────────────────────────────────────────────────
export function StatusBadge({ status }: { status: string }) {
  const upper = status.toUpperCase();
  let cls = "bg-badge-inactive text-badge-inactive";
  if (upper === "ACTIVE") cls = "bg-badge-active text-badge-active";
  if (upper === "PENDING") cls = "bg-badge-pending text-badge-pending";

  return (
    <span
      className={cn(
        cls,
        "inline-flex items-center px-2.5 py-0.5 text-xs font-semibold tracking-wider uppercase rounded-badge"
      )}
      data-testid={`status-badge-${status}`}
    >
      {upper}
    </span>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Pagination
// ─────────────────────────────────────────────────────────────────────────────
function Pagination({
  page,
  totalPages,
  pageSize,
  pageSizes,
  totalRows,
  onPage,
  onPageSize,
}: {
  page: number;
  totalPages: number;
  pageSize: number;
  pageSizes: number[];
  totalRows: number;
  onPage: (p: number) => void;
  onPageSize: (s: number) => void;
}) {
  const start = totalRows === 0 ? 0 : (page - 1) * pageSize + 1;
  const end = Math.min(page * pageSize, totalRows);

  const pages: (number | "...")[] = [];
  if (totalPages <= 7) {
    for (let i = 1; i <= totalPages; i++) pages.push(i);
  } else {
    pages.push(1);
    if (page > 3) pages.push("...");
    for (let i = Math.max(2, page - 1); i <= Math.min(totalPages - 1, page + 1); i++)
      pages.push(i);
    if (page < totalPages - 2) pages.push("...");
    pages.push(totalPages);
  }

  return (
    <div className="bg-pagination flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-t border-bg-divider text-sm">
      {/* Row count + page size */}
      <div className="flex items-center gap-3 text-bg-text-muted">
        <span data-testid="pagination-count">
          {start}–{end} of {totalRows}
        </span>
        <select
          data-testid="select-page-size"
          value={pageSize}
          onChange={(e) => onPageSize(Number(e.target.value))}
          className="bg-pag-select border border-bg-pag-border rounded px-2 py-1 text-xs focus:outline-none cursor-pointer"
        >
          {pageSizes.map((s) => (
            <option key={s} value={s}>
              {s} per page
            </option>
          ))}
        </select>
      </div>

      {/* Page buttons */}
      <div className="flex items-center gap-1">
        <button
          data-testid="button-prev-page"
          onClick={() => onPage(page - 1)}
          disabled={page === 1}
          className="bg-pag-btn w-8 h-8 flex items-center justify-center rounded disabled:opacity-30 disabled:cursor-not-allowed"
          aria-label="Previous page"
        >
          <ChevronLeft size={15} />
        </button>
        {pages.map((p, i) =>
          p === "..." ? (
            <span key={`ellipsis-${i}`} className="px-1 text-bg-text-muted">…</span>
          ) : (
            <button
              key={p}
              data-testid={`button-page-${p}`}
              onClick={() => onPage(p as number)}
              className={cn(
                "bg-pag-num w-8 h-8 flex items-center justify-center rounded text-sm font-medium transition-colors",
                p === page ? "bg-pag-active text-pag-active-text" : ""
              )}
              aria-current={p === page ? "page" : undefined}
            >
              {p}
            </button>
          )
        )}
        <button
          data-testid="button-next-page"
          onClick={() => onPage(page + 1)}
          disabled={page === totalPages || totalPages === 0}
          className="bg-pag-btn w-8 h-8 flex items-center justify-center rounded disabled:opacity-30 disabled:cursor-not-allowed"
          aria-label="Next page"
        >
          <ChevronRight size={15} />
        </button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// BestGrid — main component
// ─────────────────────────────────────────────────────────────────────────────
export function BestGrid<TRow = Record<string, unknown>>({
  data,
  columns: columnsProp,
  actions,
  rowKey,
  title,
  showCount = true,
  filterable = true,
  filterPlaceholder = "Filter…",
  sortable: sortableGlobal = true,
  selectable = false,
  striped = false,
  hoverable = true,
  columnToggle = true,
  paginate = true,
  pageSizes = [10, 25, 50, 100],
  defaultPageSize = 10,
  onSelectionChange,
  emptyMessage = "No data to display.",
  theme,
  className,
  style,
}: BestGridProps<TRow>) {
  const resolvedTheme = theme ?? PerfectionTheme;
  const cssVars = themeToCSS(resolvedTheme);

  // ── State ──────────────────────────────────────────────────────────────────
  const [filterQuery, setFilterQuery] = useState("");
  const [sortKey, setSortKey]         = useState<string | null>(null);
  const [sortDir, setSortDir]         = useState<SortDirection>(null);
  const [page, setPage]               = useState(1);
  const [pageSize, setPageSize]       = useState(defaultPageSize);
  const [selectedKeys, setSelectedKeys] = useState<Set<string | number>>(new Set());
  const [hiddenCols, setHiddenCols]   = useState<Set<string>>(
    new Set(columnsProp.filter((c) => c.hidden).map((c) => c.key))
  );

  // ── Derived columns ────────────────────────────────────────────────────────
  const visibleColumns = useMemo(
    () => columnsProp.filter((c) => !hiddenCols.has(c.key)),
    [columnsProp, hiddenCols]
  );

  // ── Filter ─────────────────────────────────────────────────────────────────
  const filtered = useMemo(() => {
    if (!filterQuery.trim()) return data;
    const q = filterQuery.toLowerCase();
    return data.filter((row) => {
      return columnsProp
        .filter((c) => c.filterable !== false)
        .some((col) => {
          const val = col.accessor ? col.accessor(row) : (row as Record<string, unknown>)[col.key];
          return String(val ?? "").toLowerCase().includes(q);
        });
    });
  }, [data, filterQuery, columnsProp]);

  // ── Sort ───────────────────────────────────────────────────────────────────
  const sorted = useMemo(() => {
    if (!sortKey || !sortDir) return filtered;
    const col = columnsProp.find((c) => c.key === sortKey);
    if (!col) return filtered;
    return [...filtered].sort((a, b) => {
      const aVal = col.accessor ? col.accessor(a) : (a as Record<string, unknown>)[sortKey];
      const bVal = col.accessor ? col.accessor(b) : (b as Record<string, unknown>)[sortKey];
      const cmp =
        typeof aVal === "number" && typeof bVal === "number"
          ? aVal - bVal
          : String(aVal ?? "").localeCompare(String(bVal ?? ""), undefined, { numeric: true });
      return sortDir === "asc" ? cmp : -cmp;
    });
  }, [filtered, sortKey, sortDir, columnsProp]);

  // ── Pagination ─────────────────────────────────────────────────────────────
  const totalPages = paginate ? Math.max(1, Math.ceil(sorted.length / pageSize)) : 1;
  const pageData   = paginate ? sorted.slice((page - 1) * pageSize, page * pageSize) : sorted;

  // ── Sort handler ───────────────────────────────────────────────────────────
  const handleSort = useCallback(
    (key: string) => {
      if (sortKey !== key) {
        setSortKey(key);
        setSortDir("asc");
      } else if (sortDir === "asc") {
        setSortDir("desc");
      } else {
        setSortKey(null);
        setSortDir(null);
      }
      setPage(1);
    },
    [sortKey, sortDir]
  );

  // ── Filter handler ─────────────────────────────────────────────────────────
  const handleFilter = useCallback((v: string) => {
    setFilterQuery(v);
    setPage(1);
  }, []);

  // ── Page handler ───────────────────────────────────────────────────────────
  const handlePage = useCallback(
    (p: number) => setPage(Math.max(1, Math.min(p, totalPages))),
    [totalPages]
  );

  const handlePageSize = useCallback((s: number) => {
    setPageSize(s);
    setPage(1);
  }, []);

  // ── Selection ──────────────────────────────────────────────────────────────
  const allPageKeys = useMemo(
    () => pageData.map((row, i) => resolveRowKey(row, rowKey, i)),
    [pageData, rowKey]
  );
  const allPageSelected =
    allPageKeys.length > 0 && allPageKeys.every((k) => selectedKeys.has(k));

  const toggleSelectAll = useCallback(() => {
    setSelectedKeys((prev) => {
      const next = new Set(prev);
      if (allPageSelected) {
        allPageKeys.forEach((k) => next.delete(k));
      } else {
        allPageKeys.forEach((k) => next.add(k));
      }
      if (onSelectionChange) {
        const sel = data.filter((row, i) =>
          next.has(resolveRowKey(row, rowKey, i))
        );
        onSelectionChange(sel);
      }
      return next;
    });
  }, [allPageSelected, allPageKeys, data, rowKey, onSelectionChange]);

  const toggleSelectRow = useCallback(
    (key: string | number) => {
      setSelectedKeys((prev) => {
        const next = new Set(prev);
        next.has(key) ? next.delete(key) : next.add(key);
        if (onSelectionChange) {
          const sel = data.filter((row, i) =>
            next.has(resolveRowKey(row, rowKey, i))
          );
          onSelectionChange(sel);
        }
        return next;
      });
    },
    [data, rowKey, onSelectionChange]
  );

  // ── Column visibility toggle ───────────────────────────────────────────────
  const handleColToggle = useCallback((key: string) => {
    setHiddenCols((prev) => {
      const next = new Set(prev);
      next.has(key) ? next.delete(key) : next.add(key);
      return next;
    });
  }, []);

  // ─────────────────────────────────────────────────────────────────────────
  // Render
  // ─────────────────────────────────────────────────────────────────────────
  return (
    <div
      className={cn("bg-grid-root", className)}
      style={{ ...cssVars, ...style }}
      data-testid="best-grid"
    >
      {/* ── Card ── */}
      <div className="bg-grid-card">
        {/* ── Title bar ── */}
        {(title || filterable || columnToggle) && (
          <div className="bg-title-bar flex items-center justify-between gap-3 flex-wrap">
            <div className="flex items-center gap-2">
              {title && (
                <h2 className="bg-title-text" data-testid="grid-title">
                  {title}
                  {showCount && (
                    <span className="bg-title-count ml-2">({sorted.length})</span>
                  )}
                </h2>
              )}
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              {filterable && (
                <div className="bg-filter-wrap relative">
                  <Search
                    size={14}
                    className="absolute left-2.5 top-1/2 -translate-y-1/2 text-bg-text-muted pointer-events-none"
                  />
                  <input
                    data-testid="input-filter"
                    type="text"
                    value={filterQuery}
                    onChange={(e) => handleFilter(e.target.value)}
                    placeholder={filterPlaceholder}
                    className="bg-filter-input pl-8 pr-8 py-1.5 text-sm rounded-input w-48 focus:w-64 focus:outline-none transition-all"
                    aria-label="Filter rows"
                  />
                  {filterQuery && (
                    <button
                      data-testid="button-clear-filter"
                      onClick={() => handleFilter("")}
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-bg-text-muted hover:text-bg-text transition-colors"
                      aria-label="Clear filter"
                    >
                      <X size={13} />
                    </button>
                  )}
                </div>
              )}
              {columnToggle && (
                <ColumnToggle
                  columns={columnsProp}
                  hidden={hiddenCols}
                  onToggle={handleColToggle}
                />
              )}
            </div>
          </div>
        )}

        {/* ── Table ── */}
        <div className="bg-table-scroll overflow-x-auto">
          <table className="bg-table w-full" role="grid">
            <thead className="bg-thead">
              <tr>
                {selectable && (
                  <th className="bg-th w-10 text-center">
                    <input
                      data-testid="checkbox-select-all"
                      type="checkbox"
                      checked={allPageSelected}
                      onChange={toggleSelectAll}
                      className="rounded"
                      aria-label="Select all rows"
                    />
                  </th>
                )}
                {visibleColumns.map((col) => {
                  const isSorted = sortKey === col.key;
                  const isSortable = sortableGlobal && col.sortable !== false;
                  return (
                    <th
                      key={col.key}
                      data-testid={`th-${col.key}`}
                      className={cn(
                        "bg-th group",
                        isSortable && "cursor-pointer select-none",
                        col.className
                      )}
                      style={{
                        minWidth: col.minWidth,
                        textAlign: col.align ?? "left",
                      }}
                      onClick={isSortable ? () => handleSort(col.key) : undefined}
                      aria-sort={
                        isSorted && sortDir === "asc"
                          ? "ascending"
                          : isSorted && sortDir === "desc"
                          ? "descending"
                          : "none"
                      }
                    >
                      <span className="flex items-center gap-1.5">
                        {col.header}
                        {isSortable && (
                          <SortIcon dir={isSorted ? sortDir : null} />
                        )}
                      </span>
                    </th>
                  );
                })}
                {actions && actions.length > 0 && (
                  <th className="bg-th" data-testid="th-actions">
                    ACTIONS
                  </th>
                )}
              </tr>
            </thead>
            <tbody>
              {pageData.length === 0 ? (
                <tr>
                  <td
                    colSpan={
                      visibleColumns.length +
                      (selectable ? 1 : 0) +
                      (actions?.length ? 1 : 0)
                    }
                    className="bg-td-empty text-center py-16 text-bg-text-muted text-sm"
                    data-testid="grid-empty"
                  >
                    {emptyMessage}
                  </td>
                </tr>
              ) : (
                pageData.map((row, rowIndex) => {
                  const key = resolveRowKey(row, rowKey, rowIndex);
                  const isSelected = selectedKeys.has(key);
                  const isStripe = striped && rowIndex % 2 === 1;

                  return (
                    <tr
                      key={key}
                      data-testid={`row-${key}`}
                      className={cn(
                        "bg-tr",
                        hoverable && "bg-tr-hoverable",
                        isSelected && "bg-tr-selected",
                        isStripe && "bg-tr-stripe"
                      )}
                      onClick={
                        selectable ? () => toggleSelectRow(key) : undefined
                      }
                    >
                      {selectable && (
                        <td className="bg-td text-center">
                          <input
                            data-testid={`checkbox-row-${key}`}
                            type="checkbox"
                            checked={isSelected}
                            onChange={() => toggleSelectRow(key)}
                            onClick={(e) => e.stopPropagation()}
                            className="rounded"
                            aria-label={`Select row ${key}`}
                          />
                        </td>
                      )}
                      {visibleColumns.map((col) => {
                        const rawVal = col.accessor
                          ? col.accessor(row)
                          : (row as Record<string, unknown>)[col.key];
                        const rendered = col.cell
                          ? col.cell(row, rawVal)
                          : rawVal === null || rawVal === undefined
                          ? <span className="text-bg-text-muted">—</span>
                          : String(rawVal);
                        return (
                          <td
                            key={col.key}
                            data-testid={`td-${col.key}-${key}`}
                            className={cn("bg-td", col.className)}
                            style={{ textAlign: col.align ?? "left" }}
                          >
                            {rendered}
                          </td>
                        );
                      })}
                      {actions && actions.length > 0 && (
                        <td className="bg-td bg-td-actions" data-testid={`td-actions-${key}`}>
                          <div className="flex items-center gap-1 flex-nowrap">
                            {actions
                              .filter((a) => !a.visible || a.visible(row))
                              .map((action) => {
                                const isDisabled = action.disabled?.(row) ?? false;
                                const variantCls =
                                  action.variant === "danger"
                                    ? "bg-action-danger"
                                    : action.variant === "primary"
                                    ? "bg-action-primary"
                                    : "bg-action-ghost";
                                return (
                                  <button
                                    key={action.key}
                                    data-testid={`button-action-${action.key}-${key}`}
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      if (!isDisabled) action.onClick(row);
                                    }}
                                    disabled={isDisabled}
                                    className={cn(
                                      "bg-action-btn flex items-center gap-1.5 px-2.5 py-1 rounded-button text-sm disabled:opacity-40 disabled:cursor-not-allowed",
                                      variantCls
                                    )}
                                    aria-label={action.label}
                                  >
                                    {action.icon}
                                    <span>{action.label}</span>
                                  </button>
                                );
                              })}
                          </div>
                        </td>
                      )}
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* ── Pagination ── */}
        {paginate && (
          <Pagination
            page={page}
            totalPages={totalPages}
            pageSize={pageSize}
            pageSizes={pageSizes}
            totalRows={sorted.length}
            onPage={handlePage}
            onPageSize={handlePageSize}
          />
        )}
      </div>
    </div>
  );
}

export default BestGrid;
