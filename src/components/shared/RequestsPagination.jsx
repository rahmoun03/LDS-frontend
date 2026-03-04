import React, { useEffect, useState, useMemo } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import {
  MoveUpRight,
  CheckCircle,
  XCircle,
  X,
  ChevronLeft,
  ChevronRight,
  User,
  Mail,
  FileText,
  Search,
  Trash2,
  AlertTriangle,
} from "lucide-react";
import { Sparkles, Loader2 } from 'lucide-react';
import { motion } from "framer-motion";
import {
  useReactTable,
  getCoreRowModel,
  getPaginationRowModel,
  flexRender,
} from "@tanstack/react-table";
import { Button } from "@/components/ui/button";
import { useGetAdminReq } from "../../hook/useAdmin";
import { getMediaPath } from "../../tools/AvatarParser";
import { ProfileListSection } from "./ProfileSection";
import { StatusDropdown } from "./ClientStatus";
import { Edit2, Briefcase } from 'lucide-react';
import { usePostJobOffer, useUpdateJobOffer } from '../../hook/useJobOffers'
import { GenerateAiJobDescription } from '../../api/staff/hive/AiJobDes'
import { DeleteRequests, DeleteAllRequests } from '../../api/staff/hive/requests'

// Brand tokens
import { brand } from "@/constants/brand";

const STATUS_OPTIONS = [
  { label: "All Statuses", value: "all" },
  { label: "Pending", value: "pending", color: "bg-yellow-500" },
  { label: "In Progress", value: "In Progress", color: "bg-blue-500" },
  { label: "Completed", value: "Completed", color: "bg-green-500" },
];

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

// Delete Confirmation Modal Component
const DeleteConfirmModal = ({ isOpen, onClose, onConfirm, count, isDeleting }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-xl shadow-2xl p-6 max-w-md mx-4"
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
            <AlertTriangle className="w-6 h-6 text-red-600" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-900">Confirm Deletion</h3>
            <p className="text-sm text-gray-600">This action cannot be undone</p>
          </div>
        </div>

        <p className="text-gray-700 mb-6">
          Are you sure you want to delete{" "}
          <span className="font-bold text-red-600">{count}</span>{" "}
          {count === 1 ? "request" : "requests"}? All associated data will be permanently removed.
        </p>

        <div className="flex gap-3 justify-end">
          <button
            onClick={onClose}
            disabled={isDeleting}
            className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            disabled={isDeleting}
            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors flex items-center gap-2 disabled:opacity-50"
          >
            {isDeleting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Deleting...
              </>
            ) : (
              <>
                <Trash2 className="w-4 h-4" />
                Delete {count === 1 ? "Request" : "Requests"}
              </>
            )}
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export const ReqTable = () => {
  const { AdminReq, error, isLoading } = useGetAdminReq();
  const queryClient = useQueryClient();

  // State
  const [isOpen, setIsOpen] = useState(false);
  const [clientRequests, setClientRequests] = useState(null);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selected, setSelected] = useState(new Set());
  const [isEditingDescription, setIsEditingDescription] = useState(false);
  const [editedDescription, setEditedDescription] = useState(clientRequests?.description || '');
  const { mutateAsync: postJobOffer } = usePostJobOffer();
  const { mutateAsync: updateJobOffer } = useUpdateJobOffer();
  const [isGenerating, setIsGenerating] = useState(false);
  const [aiDescription, setAiDescription] = useState('');
  const [aiGeneratedTitle, setAiGeneratedTitle] = useState('');

  // Delete modal state
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteMode, setDeleteMode] = useState(null); // 'single' | 'bulk' | 'all'
  const [deleteId, setDeleteId] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    setEditedDescription(clientRequests?.description || '');
  }, [clientRequests]);

  const debounced = useDebounced(query, 250);

  const processedData = useMemo(() => {
    if (!AdminReq?.data) return [];
    return [...AdminReq.data].reverse();
  }, [AdminReq?.data]);

  // Filter by search + status
  const filteredData = useMemo(() => {
    let filtered = processedData;

    if (statusFilter !== "all") {
      filtered = filtered.filter((r) => {
        const rowStatus = String(r.status || "").toLowerCase().trim();
        const filterValue = statusFilter.toLowerCase().trim();
        return rowStatus === filterValue;
      });
    }

    const q = normalize(debounced);
    if (q) {
      filtered = filtered.filter((r) => {
        const fn = normalize(r?.client?.first_name || "");
        const ln = normalize(r?.client?.last_name || "");
        const em = normalize(r?.client?.email || "");
        const desc = normalize(r?.description || "");
        return fn.includes(q) || ln.includes(q) || em.includes(q) || desc.includes(q);
      });
    }

    return filtered;
  }, [processedData, statusFilter, debounced]);

  // DELETE FUNCTIONS
  const handleDeleteSingle = async (id) => {
    setDeleteId(id);
    setDeleteMode('single');
    setShowDeleteModal(true);
  };

  const handleDeleteBulk = () => {
    if (selected.size === 0) return;
    setDeleteMode('bulk');
    setShowDeleteModal(true);
  };

  const handleDeleteAll = () => {
    setDeleteMode('all');
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    setIsDeleting(true);

    try {
      if (deleteMode === 'single') {
        // Delete single request
        await DeleteRequests(deleteId);
        toast.success('Request deleted successfully');

        // If the deleted request was open in modal, close it
        if (clientRequests?.id === deleteId) {
          setIsOpen(false);
          setClientRequests(null);
        }
      } else if (deleteMode === 'bulk') {
        // Delete selected requests
        const deletePromises = [...selected].map(id => DeleteRequests(id));
        await Promise.all(deletePromises);
        toast.success(`${selected.size} request(s) deleted successfully`);
        setSelected(new Set());

        // If any deleted request was open in modal, close it
        if (clientRequests && selected.has(clientRequests.id)) {
          setIsOpen(false);
          setClientRequests(null);
        }
      } else if (deleteMode === 'all') {
        // Delete all requests
        await DeleteAllRequests();
        toast.success('All requests deleted successfully');
        setSelected(new Set());
        setIsOpen(false);
        setClientRequests(null);
      }

      // Refresh data
      queryClient.invalidateQueries(["adminRequests"]);

    } catch (error) {
      console.error('Delete error:', error);
      toast.error(error?.response?.data?.message || 'Failed to delete request(s)');
    } finally {
      setIsDeleting(false);
      setShowDeleteModal(false);
      setDeleteMode(null);
      setDeleteId(null);
    }
  };

  // Table columns with checkbox and delete action
  const columns = useMemo(
    () => [
      {
        id: "select",
        header: ({ table }) => {
          const allIds = table.getRowModel().rows.map((r) => r.original.id);
          const allSelected = allIds.length > 0 && allIds.every((id) => selected.has(id));
          const someSelected = allIds.some((id) => selected.has(id));

          return (
            <input
              type="checkbox"
              checked={allSelected}
              ref={(el) => el && (el.indeterminate = someSelected && !allSelected)}
              onChange={(e) => {
                if (e.target.checked) {
                  setSelected(new Set(allIds));
                } else {
                  setSelected(new Set());
                }
              }}
              className="w-4 h-4 rounded border-gray-300 text-primary-500 focus:ring-primary-500"
              aria-label="Select all"
            />
          );
        },
        cell: ({ row }) => (
          <input
            type="checkbox"
            checked={selected.has(row.original.id)}
            onChange={(e) => {
              const newSet = new Set(selected);
              if (e.target.checked) {
                newSet.add(row.original.id);
              } else {
                newSet.delete(row.original.id);
              }
              setSelected(newSet);
            }}
            onClick={(e) => e.stopPropagation()}
            className="w-4 h-4 rounded border-gray-300 text-primary-500 focus:ring-primary-500"
            aria-label={`Select ${row.original.client?.first_name}`}
          />
        ),
      },
      {
        header: "User",
        cell: ({ row }) => {
          const { avatar, first_name, last_name } = row.original?.client || {};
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
        header: "Request",
        cell: ({ row }) => {
          const { description } = row.original;
          return (
            <div className="max-w-xs">
              <div className="flex items-center gap-2 mb-1">
                <FileText className="w-4 h-4 text-gray-400" />
                <span className="text-xs text-gray-400 font-medium uppercase tracking-wide">Description</span>
              </div>
              <p className="text-sm text-gray-700 line-clamp-2 leading-relaxed">
                {description?.slice(0, 100) + (description?.length > 100 ? "..." : "")}
              </p>
            </div>
          );
        },
      },
      {
        header: "Contact",
        cell: ({ row }) => {
          const { email } = row.original?.client || {};
          return (
            <div className="flex items-center gap-2 min-w-0">
              <Mail className="w-4 h-4 text-gray-400" />
              <p className="text-sm text-gray-700 truncate">{email || "-"}</p>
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
              <p className="text-sm text-gray-600 font-medium capitalize">{status?.replace(/_/g, " ") || "-"}</p>
            </div>
          );
        },
      },
      {
        id: "actions",
        header: "Actions",
        cell: ({ row }) => (
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleDeleteSingle(row.original.id);
            }}
            className="p-2 hover:bg-red-50 rounded-lg transition-colors group"
            title="Delete request"
          >
            <Trash2 className="w-4 h-4 text-gray-400 group-hover:text-red-600" />
          </button>
        ),
      },
    ],
    [selected]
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
    setClientRequests(requestData);
    setIsOpen(true);
  };

  const handleSaveDescription = async (newDescription) => {
    try {
      updateJobOffer({ id: clientRequests.id, payload: { description: newDescription } });
      toast.success('Description updated successfully');
    } catch (error) {
      toast.error('Failed to update description');
    }
  };

  const handlePostJobOffers = async (requestId) => {
    try {
      const payload = {
        description: editedDescription || clientRequests?.description || '',
        title: aiGeneratedTitle || 'Job Offer Title'
      };

      await postJobOffer({ id: requestId, payload: payload });
      toast.success('Job offer posted successfully!');
      setIsOpen(false);
    } catch (error) {
      console.error('Post Job Error:', error);
      toast.error('Failed to post job offer');
    }
  };

  const handleAiDescription = async (currentDescription) => {
    setIsGenerating(true);
    try {
      const payload = { description: currentDescription || '' };
      const aiDesc = await GenerateAiJobDescription(payload);

      const generatedDescription = aiDesc?.data?.job_offer?.description;
      const generatedTitle = aiDesc?.data?.job_offer?.title;

      if (generatedDescription) {
        setEditedDescription(generatedDescription);
        setIsEditingDescription(false);
      }

      if (generatedTitle) {
        setAiGeneratedTitle(generatedTitle);
      }

      toast.success('AI-generated description received');
    } catch (error) {
      console.error('AI Generation Error:', error);
      toast.error('Failed to generate AI description');
    } finally {
      setIsGenerating(false);
    }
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
        <div
          className="text-center p-6 rounded-lg border"
          style={{ backgroundColor: "#FEF2F2", borderColor: "#FECACA" }}
        >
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

  const getDeleteCount = () => {
    if (deleteMode === 'single') return 1;
    if (deleteMode === 'bulk') return selected.size;
    if (deleteMode === 'all') return total;
    return 0;
  };

  return (
    <>
      <div className="p-6 min-h-screen pb-22" style={{ backgroundColor: brand.gray[50] }}>
        {/* Header */}
        <div className="mb-4 flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-gray-800">Request Notifications</h1>
              <CountBadge count={total} />
            </div>

            {/* Delete All Button */}
            {total > 0 && (
              <button
                onClick={handleDeleteAll}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-red-50 text-red-600 font-medium hover:bg-red-100 transition border border-red-200"
              >
                <Trash2 className="w-4 h-4" />
                Delete All
              </button>
            )}
          </div>
          <p className="text-gray-600">Filter by status, search, and manage incoming requests</p>
        </div>

        {/* Toolbar */}
        <div
          className="mb-4 rounded-xl p-3 flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between"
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
                placeholder="Rechercher par nom, email ou description…"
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

          {/* Bulk delete action */}
          {selected.size > 0 && (
            <button
              onClick={handleDeleteBulk}
              className="inline-flex items-center gap-2 px-4 h-11 rounded-lg bg-red-500 text-white font-medium hover:bg-red-600 transition"
              aria-label={`Delete ${selected.size} selected`}
            >
              <Trash2 className="w-4 h-4" />
              Delete ({selected.size})
            </button>
          )}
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

      {/* Detail Modal (existing code - keeping it the same) */}
      {isOpen && clientRequests && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-white w-full max-w-xl h-auto max-h-[80vh] shadow-2xl rounded-xl border border-gray-200 overflow-hidden flex flex-col mx-4">
            {/* Modal content remains the same as your original code */}
            {/* ... (keeping all your existing modal JSX) */}
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <DeleteConfirmModal
        isOpen={showDeleteModal}
        onClose={() => {
          setShowDeleteModal(false);
          setDeleteMode(null);
          setDeleteId(null);
        }}
        onConfirm={confirmDelete}
        count={getDeleteCount()}
        isDeleting={isDeleting}
      />
    </>
  );
};

// Pagination component (unchanged)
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
