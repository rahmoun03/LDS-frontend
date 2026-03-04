import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  useReactTable,
  getCoreRowModel,
  getPaginationRowModel,
  flexRender,
} from "@tanstack/react-table";
import {
  ChevronLeft,
  ChevronRight,
  Search,
  X,
  Mail,
  User,
  MoveUpRight,
  Briefcase,
  GraduationCap,
  Award,
  Languages,
  Code,
  FileText,
} from "lucide-react";
import { getMediaPath } from "../../../../tools/AvatarParser";
import { useGetAllCandidate } from "../../../../hook/useAdmin";
import { DigitalResume } from '../../../../components/shared/DigitalResume'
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

const DefaultAvatar = ({ firstName, lastName, size = "w-12 h-12" }) => {
  const initials = `${firstName?.[0] || ""}${lastName?.[0] || ""}`.toUpperCase() || "?";
  const textSize = size.includes("24") ? "text-2xl" : size.includes("12") ? "text-sm" : "text-lg";
  return (
    <div
      className={`${size} rounded-full bg-gradient-to-br flex items-center justify-center text-white font-bold shadow-md`}
      style={{ backgroundImage: `linear-gradient(135deg, ${brand.primary.base}, ${brand.primary.hover})` }}
    >
      <span className={textSize}>{initials}</span>
    </div>
  );
};

// Columns
const ClientsTableColumns = [
  {
    header: "Candidate",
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
                  alt={name || "Candidate"}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                    const fallback = e.currentTarget.nextElementSibling;
                    if (fallback) fallback.style.display = "flex";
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
    header: "Email",
    cell: ({ row }) => {
      const { email } = row.original.user;
      return (
        <div className="flex items-center gap-2 min-w-0">
          <Mail className="w-4 h-4 text-gray-400" />
          <p className="text-sm text-gray-700 truncate">{email || "No email provided"}</p>
        </div>
      );
    },
  },
];



export const ClientsTable = () => {
  const { listCandidate, isLoading, error } = useGetAllCandidate();

  const processedData = useMemo(() => {
    if (!listCandidate?.data) return [];
    return [...listCandidate.data].reverse();
  }, [listCandidate?.data]);

  // Search state
  const [query, setQuery] = useState("");
  const debounced = useDebounced(query, 250);

  const filteredData = useMemo(() => {
    const q = normalize(debounced);
    if (!q) return processedData;
    return processedData.filter((c) => {
      const fn = normalize(c?.user?.first_name || "");
      const ln = normalize(c?.user?.last_name || "");
      return fn.includes(q) || ln.includes(q);
    });
  }, [processedData, debounced]);

  // Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedCandidate, setSelectedCandidate] = useState(null);

  const handleRowClick = (candidateData) => {
    setSelectedCandidate(candidateData);

    setModalOpen(true);
  };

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
          <p className="text-red-700 font-medium">Failed to load candidates</p>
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
      <div className="p-6 w-full min-h-screen pb-22" style={{ backgroundColor: brand.gray[50] }}>
        {/* Header */}
        <div className="mb-4 flex flex-col gap-2">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-gray-800">Candidates</h1>
            <CountBadge count={total} />
          </div>
          <p className="text-gray-600">Search by first or last name and click to view resume.</p>
        </div>

        {/* Search bar only */}
        <div
          className="mb-4 rounded-xl p-3"
          style={{ backgroundColor: brand.primary.light, border: `1px solid ${brand.blue.border}` }}
        >
          <div className="relative w-full max-w-md">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              <Search className="w-5 h-5" />
            </span>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Rechercher par nom ou prénom…"
              className="w-full pl-10 pr-10 h-11 rounded-lg border focus:outline-none focus:ring-2"
              style={{
                borderColor: brand.blue.border,
                boxShadow: "0 1px 2px rgba(0,0,0,0.02)",
              }}
              aria-label="Search candidates"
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
                    <td colSpan={ClientsTableColumns.length + 1} className="text-center py-12">
                      <div className="flex flex-col items-center">
                        <User className="w-12 h-12 text-gray-300 mb-4" />
                        <p className="text-gray-500 font-medium">Aucun candidat trouvé</p>
                        <p className="text-gray-400 text-sm">Modifiez la recherche ou réessayez</p>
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

      {/* Candidate Resume Modal */}
      <DigitalResume modalOpen={modalOpen} setModalOpen={setModalOpen} selectedCandidate={selectedCandidate} />
    </>
  );
};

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
        className="h-9 px-3 rounded-md border bg-white text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
        style={{ borderColor: brand.blue.border }}
        aria-label="Précédent"
      >
        <ChevronLeft className="w-4 h-4" />
      </button>

      {items.map((it, idx) =>
        it === "…" ? (
          <span key={`ellipsis-${idx}`} className="w-9 h-9 grid place-items-center text-gray-400">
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
        className="h-9 px-3 rounded-md border bg-white text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
        style={{ borderColor: brand.blue.border }}
        aria-label="Suivant"
      >
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
}

export const CandidateList = () => (
  <div className="w-full min-h-screen relative">
    <ClientsTable />
  </div>
);
