import React, { useEffect, useState, useMemo } from "react";
import { motion } from "framer-motion";
import {
  useReactTable,
  getCoreRowModel,
  getPaginationRowModel,
  flexRender,
} from "@tanstack/react-table";
import { Button } from "@/components/ui/button";
import {
  ChevronLeft,
  ChevronRight,
  Mail,
  User,
  Building2 as Building,
  XCircle,
  Search,
  X,
} from "lucide-react";
import { getMediaPath } from "../../../../tools/AvatarParser";
import { useAllClient } from '../../../../hook/useAdmin';

// Brand tokens
import { brand } from "@/constants/brand";

function normalize(str = "") {
  return str
    .toString()
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "");
}

function useDebounced(value, delay = 250) {
  const [v, setV] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setV(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);
  return v;
}

function CountBadge({ count }) {
  return (
    <span
      className="ml-2 inline-flex items-center rounded-full px-2.5 h-7 text-sm font-medium"
      style={{ backgroundColor: brand.blue.pill, color: brand.blue.text }}
    >
      {count} résultats
    </span>
  );
}

const DefaultAvatar = ({ firstName, lastName }) => {
  const initials = `${firstName?.[0] || ""}${lastName?.[0] || ""}`.toUpperCase() || "?";
  return (
    <div
      className="w-12 h-12 rounded-full bg-gradient-to-br flex items-center justify-center text-white font-bold shadow-md"
      style={{
        backgroundImage: `linear-gradient(135deg, ${brand.primary.base}, ${brand.primary.hover})`,
      }}
    >
      <span className="text-sm">{initials}</span>
    </div>
  );
};

const ClientsTableColumns = [
  {
    header: "Client",
    cell: ({ row }) => {
      const { avatar, first_name, last_name } = row.original.user;
      const name = `${first_name ?? ""} ${last_name ?? ""}`.trim();
      const imgSrc = avatar ? getMediaPath(avatar) : null;

      return (
        <div className="flex items-center gap-3 py-1">
          <div className="relative">
            {imgSrc ? (
              <div
                className="w-12 h-12 rounded-full overflow-hidden border-2 shadow-sm"
                style={{ borderColor: brand.gray[200] }}
              >
                <img
                  src={imgSrc}
                  alt={name || "Client"}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                    const sibling = e.currentTarget.nextElementSibling;
                    if (sibling) sibling.style.display = "flex";
                  }}
                />
                <div style={{ display: "none" }}>
                  <DefaultAvatar firstName={first_name} lastName={last_name} />
                </div>
              </div>
            ) : (
              <DefaultAvatar firstName={first_name} lastName={last_name} />
            )}
            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
          </div>
          <div className="flex flex-col min-w-0">
            <p className="font-semibold text-gray-800 text-sm truncate">{first_name || "-"}</p>
            <p className="text-xs text-gray-500 font-medium truncate">{last_name || "-"}</p>
          </div>
        </div>
      );
    },
  },
  {
    header: "Email",
    cell: ({ row }) => {
      const { email } = row.original.user;
      return (
        <div className="flex items-center gap-2 min-w-0">
          <Mail className="w-4 h-4 text-gray-400" />
          <p className="text-sm text-gray-700 truncate">{email || "-"}</p>
        </div>
      );
    },
  },
  {
    header: "Company",
    cell: ({ row }) => {
      const { company } = row.original;
      const companyName = typeof company === "string" ? company : company?.name || "-";
      return (
        <div className="flex items-center gap-2 min-w-0">
          <Building className="w-4 h-4 text-gray-400" />
          <p className="text-sm text-gray-700 truncate">{companyName}</p>
        </div>
      );
    },
  },
];

export const ClientsTable = () => {
  const { AllClient, isLoading, error } = useAllClient();

  // State
  const [query, setQuery] = useState("");
  const debounced = useDebounced(query, 250);

  const processedData = useMemo(() => {
    if (!AllClient?.data) return [];
    return [...AllClient.data].reverse();
  }, [AllClient?.data]);

  // Filter by search
  const filteredData = useMemo(() => {
    const q = normalize(debounced);
    if (!q) return processedData;
    return processedData.filter((c) => {
      const fn = normalize(c?.user?.first_name || "");
      const ln = normalize(c?.user?.last_name || "");
      const em = normalize(c?.user?.email || "");
      return fn.includes(q) || ln.includes(q) || em.includes(q);
    });
  }, [processedData, debounced]);

  // Table
  const table = useReactTable({
    data: filteredData,
    columns: ClientsTableColumns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: {
      pagination: { pageIndex: 0, pageSize: 6 },
    },
  });

  useEffect(() => {
    table.setPageIndex(0);
  }, [debounced]); // eslint-disable-line

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div
          className="animate-spin rounded-full h-12 w-12 border-b-2"
          style={{ borderColor: brand.gray[700] }}
        />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div
          className="text-center p-6 rounded-lg border"
          style={{ backgroundColor: "#FEF2F2", borderColor: "#FECACA" }}
        >
          <XCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <p className="text-red-700 font-medium">Failed to load clients</p>
          <p className="text-red-600 text-sm mt-2">Please try again later</p>
        </div>
      </div>
    );
  }

  const total = filteredData.length;
  const { pageIndex, pageSize } = table.getState().pagination;
  const from = total ? pageIndex * pageSize + 1 : 0;
  const to = Math.min((pageIndex + 1) * pageSize, total);

  return (
    <div className="p-6 w-full min-h-screen pb-22" style={{ backgroundColor: brand.gray[50] }}>
      {/* Header */}
      <div className="mb-4 flex flex-col gap-2">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-bold text-gray-800">Clients</h1>
          <CountBadge count={total} />
        </div>
        <p className="text-gray-600">Search by name or email and view client details</p>
      </div>

      {/* Search Bar */}
      <div
        className="mb-4 rounded-xl p-3"
        style={{ backgroundColor: brand.primary.light, border: `1px solid ${brand.blue.border}` }}
      >
        <div className="relative w-full sm:max-w-md">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
            <Search className="w-5 h-5" />
          </span>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Rechercher par nom ou email…"
            className="w-full pl-10 pr-10 h-11 rounded-lg border focus:outline-none focus:ring-2"
            style={{
              borderColor: brand.blue.border,
              boxShadow: "0 1px 2px rgba(0,0,0,0.02)",
            }}
            aria-label="Search by name or email"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              aria-label="Clear search"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      {/* Table */}
      <div
        className="bg-white rounded-xl shadow-sm border overflow-hidden"
        style={{ borderColor: brand.gray[200] }}
      >
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead
              className="border-b"
              style={{ backgroundColor: brand.gray[100], borderColor: brand.gray[200] }}
            >
              {table.getHeaderGroups().map((headerGroup) => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <th
                      key={header.id}
                      className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider"
                    >
                      {flexRender(header.column.columnDef.header, header.getContext())}
                    </th>
                  ))}
                </tr>
              ))}
            </thead>

            <tbody className="divide-y" style={{ borderColor: brand.gray[100] }}>
              {table.getRowModel().rows.length === 0 ? (
                <tr>
                  <td colSpan={ClientsTableColumns.length} className="text-center py-12">
                    <div className="flex flex-col items-center">
                      <User className="w-12 h-12 text-gray-300 mb-4" />
                      <p className="text-gray-500 font-medium">Aucun client trouvé</p>
                      <p className="text-gray-400 text-sm">Modifiez la recherche ou réessayez</p>
                    </div>
                  </td>
                </tr>
              ) : (
                table.getRowModel().rows.map((row, rowIndex) => (
                  <motion.tr
                    key={row.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: rowIndex * 0.03 }}
                    className="hover:bg-gray-50 transition-colors duration-200"
                  >
                    {row.getVisibleCells().map((cell) => (
                      <td key={cell.id} className="px-6 py-4">
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </td>
                    ))}
                  </motion.tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Footer with summary + pagination */}
        <div
          className="flex flex-col sm:flex-row items-center justify-between gap-3 px-4 sm:px-6 py-4"
          style={{ backgroundColor: brand.gray[100], borderTop: `1px solid ${brand.gray[200]}` }}
        >
          <div className="text-sm text-gray-600">
            Affichage <span className="font-medium text-gray-800">{from || 0}</span> à{" "}
            <span className="font-medium text-gray-800">{to || 0}</span> sur{" "}
            <span className="font-medium text-gray-800">{total}</span> résultats
          </div>

          <Pagination
            pageCount={table.getPageCount()}
            pageIndex={pageIndex}
            setPageIndex={table.setPageIndex}
            canPrev={table.getCanPreviousPage()}
            canNext={table.getCanNextPage()}
            prev={table.previousPage}
            next={table.nextPage}
          />
        </div>
      </div>
    </div>
  );
};

// Compact pagination with ellipsis
function Pagination({ pageCount, pageIndex, setPageIndex, canPrev, canNext, prev, next }) {
  if (pageCount <= 1) return null;

  const makeRange = () => {
    const total = pageCount;
    const current = pageIndex;
    const pages = new Set([0, total - 1, current, current - 1, current + 1]);
    const list = [...pages].filter((p) => p >= 0 && p < total).sort((a, b) => a - b);

    const result = [];
    for (let i = 0; i < list.length; i++) {
      result.push(list[i]);
      if (i < list.length - 1 && list[i + 1] - list[i] > 1) result.push("…");
    }
    return result;
  };

  const items = makeRange();

  return (
    <div className="flex items-center gap-1">
      <button
        onClick={prev}
        disabled={!canPrev}
        className="h-9 px-3 rounded-md border bg-white text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
        style={{ borderColor: brand.blue.border }}
        aria-label="Précédent"
      >
        <ChevronLeft className="w-4 h-4" />
      </button>

      {items.map((it, idx) =>
        it === "…" ? (
          <span key={`e-${idx}`} className="w-9 h-9 grid place-items-center text-gray-400">
            …
          </span>
        ) : (
          <button
            key={it}
            onClick={() => setPageIndex(it)}
            className={`h-9 min-w-9 px-3 rounded-md text-sm font-medium transition-colors ${it === pageIndex ? "text-white" : "text-gray-700 hover:bg-gray-100"
              }`}
            style={
              it === pageIndex
                ? { backgroundColor: brand.primary.base }
                : { backgroundColor: "white", border: `1px solid ${brand.blue.border}` }
            }
            aria-current={it === pageIndex ? "page" : undefined}
          >
            {it + 1}
          </button>
        )
      )}

      <button
        onClick={next}
        disabled={!canNext}
        className="h-9 px-3 rounded-md border bg-white text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
        style={{ borderColor: brand.blue.border }}
        aria-label="Suivant"
      >
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
}

export const ClientList = () => {
  return (
    <div className="w-full min-h-screen relative">
      <ClientsTable />
    </div>
  );
};
