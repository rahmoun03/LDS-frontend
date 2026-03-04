import React, { useEffect, useState, useMemo } from "react";
import { useQueryClient } from "@tanstack/react-query";
import {
  MoveUpRight,
  XCircle,
  X,
  ChevronLeft,
  ChevronRight,
  User,
  Mail,
  Search,
} from "lucide-react";
import { motion } from "framer-motion";
import {
  useReactTable,
  getCoreRowModel,
  getPaginationRowModel,
  flexRender,
} from "@tanstack/react-table";
import { useGetCandidateRequests } from "../../hook/useAdmin";
import { getMediaPath } from "../../tools/AvatarParser";
import { DigitalResume } from "./DigitalResume";

// Brand tokens
import { brand } from "@/constants/brand";

const STATUS_OPTIONS = [
  { label: "All Statuses", value: "all" },
  { label: "Pending", value: "pending", color: "bg-yellow-500" },
  { label: "Approved for Interview", value: "approved_for_interview", color: "bg-purple-500" },
  { label: "Scheduled", value: "scheduled", color: "bg-blue-500" },
  { label: "Rejected", value: "rejected", color: "bg-red-500" },
  { label: "Verified", value: "verified", color: "bg-green-500" },
];

function normalize(str = "") {
  return str.toString().toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "");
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

const DefaultAvatar = ({ firstName, lastName, size = "w-12 h-12" }) => {
  const initials = `${firstName?.[0] || ""}${lastName?.[0] || ""}`.toUpperCase() || "?";
  return (
    <div
      className={`${size} rounded-full bg-gradient-to-br flex items-center justify-center text-white font-bold shadow-md`}
      style={{ backgroundImage: `linear-gradient(135deg, ${brand.primary.base}, ${brand.primary.hover})` }}
    >
      <span className="text-sm">{initials}</span>
    </div>
  );
};

export const CandidateRequstes = () => {
  const { CandidateRequests, error, isLoading } = useGetCandidateRequests();
  const queryClient = useQueryClient();

  // State
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedReq, setSelectedReq] = useState(null);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const debounced = useDebounced(query, 250);

  const processedData = useMemo(() => {
    if (!CandidateRequests?.data) return [];
    return [...CandidateRequests.data].reverse();
	
  }, [CandidateRequests?.data]);

  // Filter by search + status
  const filteredData = useMemo(() => {
    let filtered = processedData.slice().reverse();

    // Status filter
    if (statusFilter !== "all") {
      filtered = filtered.filter((r) => r.status === statusFilter);
    }

    // Search filter
    const q = normalize(debounced);
    if (q) {
      filtered = filtered.filter((r) => {
        const fn = normalize(r?.user?.first_name || "");
        const ln = normalize(r?.user?.last_name || "");
        const em = normalize(r?.user?.email || "");
        return fn.includes(q) || ln.includes(q) || em.includes(q);
      });
    }

    return filtered;
  }, [processedData, statusFilter, debounced]);

  // Table columns - NO CHECKBOXES
  const columns = useMemo(
    () => [
      {
        header: "User",
        cell: ({ row }) => {
          const { avatar, first_name, last_name } = row.original?.user || {};
          const imgSrc = avatar ? getMediaPath(avatar) : null;
          return (
            <div className="flex items-center gap-3 py-1">
              <div className="relative">
                {imgSrc ? (
                  <div className="w-12 h-12 rounded-full overflow-hidden border-2 shadow-sm" style={{ borderColor: brand.gray[200] }}>
                    <img
                      src={imgSrc}
                      alt={`${first_name} ${last_name}`}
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
              </div>
              <div className="flex flex-col min-w-0">
                <p className="font-semibold text-gray-800 text-sm truncate">{first_name || "Unknown"}</p>
                <p className="text-xs text-gray-500 font-medium truncate">{last_name || "User"}</p>
              </div>
            </div>
          );
        },
      },
      {
        header: "Contact",
        cell: ({ row }) => {
          const { email } = row.original?.user || {};
          return (
            <div className="flex items-center gap-2 min-w-0">
              <Mail className="w-4 h-4 text-gray-400" />
              <p className="text-sm text-gray-700 truncate">{email || "No email"}</p>
            </div>
          );
        },
      },
      {
        header: "Status",
        cell: ({ row }) => {
          const { status } = row.original;
          const opt = STATUS_OPTIONS.find((o) => o.value === status) || STATUS_OPTIONS[1];
          return (
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${opt.color || "bg-gray-400"}`}></div>
              <p className="text-sm text-gray-600 font-medium capitalize">{status.replace(/_/g, " ")}</p>
            </div>
          );
        },
      },
    ],
    []
  );

  const table = useReactTable({
    data: filteredData,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: {
      pagination: { pageIndex: 0, pageSize: 6 },
    },
  });

  useEffect(() => {
    table.setPageIndex(0);
  }, [debounced, statusFilter]);

  const handleRowClick = (requestData) => {
    setSelectedReq(requestData);
    setModalOpen(true);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2" style={{ borderColor: brand.gray[700] }} />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center p-6 rounded-lg border" style={{ backgroundColor: "#FEF2F2", borderColor: "#FECACA" }}>
          <XCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <p className="text-red-700 font-medium">Failed to load requests</p>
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
    <>
      <div className="p-6 min-h-screen pb-22" style={{ backgroundColor: brand.gray[50] }}>
        {/* Header */}
        <div className="mb-4 flex flex-col gap-2">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-gray-800">Candidate Requests</h1>
            <CountBadge count={total} />
          </div>
          <p className="text-gray-600">Filter by status, search, and manage requests</p>
        </div>

        {/* Toolbar */}
        <div
          className="mb-4 rounded-xl p-3 flex flex-col sm:flex-row gap-3 items-start sm:items-center"
          style={{ backgroundColor: brand.primary.light, border: `1px solid ${brand.blue.border}` }}
        >
          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            {/* Search */}
            <div className="relative w-full sm:max-w-md">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                <Search className="w-5 h-5" />
              </span>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Rechercher par nom ou email…"
                className="w-full pl-10 pr-10 h-11 rounded-lg border focus:outline-none focus:ring-2"
                style={{ borderColor: brand.blue.border }}
                aria-label="Search"
              />
              {query && (
                <button
                  onClick={() => setQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  aria-label="Clear"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>

            {/* Status filter */}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="h-11 rounded-lg border px-4 bg-white text-sm font-medium"
              style={{ borderColor: brand.blue.border }}
              aria-label="Filter by status"
            >
              {STATUS_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-xl shadow-sm border overflow-hidden" style={{ borderColor: brand.gray[200] }}>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b" style={{ backgroundColor: brand.gray[100], borderColor: brand.gray[200] }}>
                {table.getHeaderGroups().map((hg) => (
                  <tr key={hg.id}>
                    {hg.headers.map((header) => (
                      <th
                        key={header.id}
                        className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider"
                      >
                        {flexRender(header.column.columnDef.header, header.getContext())}
                      </th>
                    ))}
                    <th className="px-6 py-4" />
                  </tr>
                ))}
              </thead>
              <tbody className="divide-y" style={{ borderColor: brand.gray[100] }}>
                {table.getRowModel().rows.length === 0 ? (
                  <tr>
                    <td colSpan={columns.length + 1} className="text-center py-12">
                      <div className="flex flex-col items-center">
                        <User className="w-12 h-12 text-gray-300 mb-4" />
                        <p className="text-gray-500 font-medium">Aucune demande trouvée</p>
                        <p className="text-gray-400 text-sm">Modifiez les filtres</p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  table.getRowModel().rows.map((row, i) => (
                    <motion.tr
                      key={row.id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.03 }}
                      className="hover:bg-gray-50 cursor-pointer group"
                      onClick={() => handleRowClick(row.original)}
                    >
                      {row.getVisibleCells().map((cell) => (
                        <td key={cell.id} className="px-6 py-4">
                          {flexRender(cell.column.columnDef.cell, cell.getContext())}
                        </td>
                      ))}
                      <td className="px-6 py-4">
                        <MoveUpRight className="w-4 h-4 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </td>
                    </motion.tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Footer */}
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

      {/* Modal */}
      <DigitalResume modalOpen={modalOpen} setModalOpen={setModalOpen} selectedCandidate={selectedReq} />
    </>
  );
};

// Pagination component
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
