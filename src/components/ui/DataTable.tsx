import React, { useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ArrowUpDown,
  Search,
  Filter,
  Inbox } from
'lucide-react';
interface Column<T> {
  header: string;
  accessor: keyof T | ((row: T) => React.ReactNode);
  className?: string;
}
interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  searchPlaceholder?: string;
  actions?: React.ReactNode;
}
export function DataTable<
  T extends {
    id: string | number;
  }>(
{
  data,
  columns,
  searchPlaceholder = 'Search...',
  actions
}: DataTableProps<T>) {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const itemsPerPage = 10;
  // Internal search filtering logic
  const filteredData = useMemo(() => {
    if (!searchQuery.trim()) return data;
    const query = searchQuery.toLowerCase();
    return data.filter((row) => {
      // Search through all string/number values in the row object
      return Object.values(row).some((value) => {
        if (value === null || value === undefined) return false;
        return String(value).toLowerCase().includes(query);
      });
    });
  }, [data, searchQuery]);
  const totalPages = Math.max(1, Math.ceil(filteredData.length / itemsPerPage));
  // Ensure current page is valid after filtering
  if (currentPage > totalPages) {
    setCurrentPage(1);
  }
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentData = filteredData.slice(startIndex, startIndex + itemsPerPage);
  return (
    <div className="bg-card rounded-xl shadow-sm border border-border overflow-hidden">
      {/* Table Header Controls */}
      <div className="p-4 border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="relative max-w-sm w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder={searchPlaceholder}
            value={searchQuery}
            className="w-full pl-10 pr-4 py-2 bg-muted border border-input rounded-lg text-sm focus:ring-2 focus:ring-ring text-foreground"
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1); // Reset to page 1 on search
            }} />

        </div>
        <div className="flex items-center gap-2">
          {actions}
          <button className="p-2 text-muted-foreground hover:bg-accent hover:text-accent-foreground rounded-lg border border-border">
            <Filter className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-muted/50 text-muted-foreground font-medium">
            <tr>
              {columns.map((col, idx) =>
              <th
                key={idx}
                className={`px-6 py-3 whitespace-nowrap ${col.className || ''}`}>

                  <div className="flex items-center gap-1 cursor-pointer hover:text-foreground">
                    {col.header}
                    <ArrowUpDown className="w-3 h-3" />
                  </div>
                </th>
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {currentData.length > 0 ?
            currentData.map((row) =>
            <tr
              key={row.id}
              className="hover:bg-muted/50 transition-colors">

                  {columns.map((col, idx) =>
              <td
                key={idx}
                className={`px-6 py-4 whitespace-nowrap ${col.className || ''}`}>

                      {typeof col.accessor === 'function' ?
                col.accessor(row) :
                row[col.accessor] as React.ReactNode}
                    </td>
              )}
                </tr>
            ) :

            <tr>
                <td colSpan={columns.length} className="px-6 py-12 text-center">
                  <div className="flex flex-col items-center justify-center text-muted-foreground">
                    <Inbox className="w-10 h-10 mb-3 opacity-50" />
                    <p className="text-base font-medium text-foreground">
                      No results found
                    </p>
                    <p className="text-sm mt-1">
                      Try adjusting your search query
                    </p>
                  </div>
                </td>
              </tr>
            }
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="p-4 border-t border-border flex items-center justify-between text-sm text-muted-foreground">
        <span>
          Showing {filteredData.length === 0 ? 0 : startIndex + 1} to{' '}
          {Math.min(startIndex + itemsPerPage, filteredData.length)} of{' '}
          {filteredData.length} results
        </span>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="p-1 rounded hover:bg-accent hover:text-accent-foreground disabled:opacity-50 disabled:hover:bg-transparent">

            <ChevronLeft className="w-5 h-5" />
          </button>
          <span className="font-medium text-foreground">
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages || totalPages === 0}
            className="p-1 rounded hover:bg-accent hover:text-accent-foreground disabled:opacity-50 disabled:hover:bg-transparent">

            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>);

}