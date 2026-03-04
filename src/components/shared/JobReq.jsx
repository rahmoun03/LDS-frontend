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
  Briefcase,
  DollarSign,
  MapPin,
  Clock,
  Edit2,
  Users,
} from "lucide-react";

import { motion } from "framer-motion";
import {
  useReactTable,
  getCoreRowModel,
  getPaginationRowModel,
  flexRender,
} from "@tanstack/react-table";
import { Button } from "@/components/ui/button";
import { getMediaPath } from "../../tools/AvatarParser";
import { useGetJobOffers } from "../../hook/useJobOffers";
import { useGetApplicationsByUser } from '../../hook/useApplication'
import { ApplicationsByUser } from '../../api/applications'
// Brand tokens
import { brand } from "@/constants/brand";

const STATUS_OPTIONS = [
  { label: "All Statuses", value: "all" },
  { label: "Pending", value: "pending", color: "bg-yellow-500" },
  { label: "Active", value: "active", color: "bg-green-500" },
  { label: "Closed", value: "closed", color: "bg-gray-500" },
  { label: "Filled", value: "filled", color: "bg-blue-500" },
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
      {count} job offers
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

const StatusDropdown = ({ value, idReq }) => {
  const queryClient = useQueryClient();
  const [currentStatus, setCurrentStatus] = useState(value);

  const handleStatusChange = async (newStatus) => {
    try {
      // Replace with your API call
      // await updateJobOfferStatus(idReq, newStatus);
      setCurrentStatus(newStatus);
      toast.success("Status updated successfully");
      queryClient.invalidateQueries(["jobOfferRequests"]);
    } catch (error) {
      toast.error("Failed to update status");
    }
  };

  return (
    <select
      value={currentStatus}
      onChange={(e) => handleStatusChange(e.target.value)}
      className="px-3 py-1.5 rounded-md border border-gray-300 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
    >
      {STATUS_OPTIONS.filter((opt) => opt.value !== "all").map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  );
};




export const JobOffersTable = () => {
  // const { data: jobOffers, error, isLoading } = useGetJobOfferRequests(); // Update with your hook
  const queryClient = useQueryClient();

  // State
  const [isOpen, setIsOpen] = useState(false);
  const [selectedOffer, setSelectedOffer] = useState(null);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selected, setSelected] = useState(new Set());
  const [isEditingDescription, setIsEditingDescription] = useState(false);
  const [editedDescription, setEditedDescription] = useState("");
  const { jobOffers, error, isLoading } = useGetJobOffers();
  const [UserApp, setUserApp] = useState([])
  // const {  fetchApplicationsByUser } = useGetApplicationsByUser();
  // console.log("jobOffers", jobOffers);
  useEffect(() => {
    setEditedDescription(selectedOffer?.description || "");
  }, [selectedOffer]);

  const debounced = useDebounced(query, 250);

  const processedData = useMemo(() => {
    if (!jobOffers?.data) return [];
    return [...jobOffers.data].reverse();
  }, [jobOffers?.data]);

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
        const title = normalize(r?.job_title || "");
        const company = normalize(r?.company || "");
        const location = normalize(r?.location || "");
        const desc = normalize(r?.description || "");
        return title.includes(q) || company.includes(q) || location.includes(q) || desc.includes(q);
      });
    }

    return filtered;
  }, [processedData, statusFilter, debounced]);

  // Table columns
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
            aria-label={`Select ${row.original.job_title}`}
          />
        ),
      },
      {
        header: "Job Description",
        cell: ({ row }) => {
          const { description } = row.original;
          console.log("job_title, company", row.original);
          return (
            <div className="flex items-center gap-3 py-1">
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: brand.primary.light }}
              >
                <Briefcase className="w-5 h-5" style={{ color: brand.primary.base }} />
              </div>
              <div className="max-w-xs">
                <p className="text-sm text-gray-700 line-clamp-2 leading-relaxed">
                  {description?.slice(0, 80) + (description?.length > 80 ? "..." : "")}
                </p>
              </div>
            </div>
          );
        },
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

  const handleRowClick = async (offerData) => {
    try {
      const data = await ApplicationsByUser(offerData?.id);
      if (data?.joboffer) {
        setUserApp(data.joboffer.candidates || []);
        setSelectedOffer(data.joboffer);
        setIsOpen(true);
      } else {
        // fallback: still allow modal with some data
        setUserApp([]);
        setSelectedOffer(offerData); // fallback: at least show offer details
        setIsOpen(true);
      }
    } catch (error) {
      // toast.error("Failed to fetch job applications");
      setUserApp([]);
      setSelectedOffer(offerData); // fallback: at least show offer details
      setIsOpen(true);
    }
  };

  const handleBulkDelete = async () => {
    if (selected.size === 0) return;
    const confirmed = window.confirm(`Delete ${selected.size} selected job offer(s)?`);
    if (!confirmed) return;

    try {
      // Replace with your bulk delete API call
      toast.success(`${selected.size} job offer(s) deleted`);
      setSelected(new Set());
      queryClient.invalidateQueries(["jobOfferRequests"]);
    } catch (error) {
      toast.error("Failed to delete job offers");
    }
  };

  const handleSaveDescription = async (newDescription) => {
    try {
      // Replace with your API call
      toast.success("Description updated successfully");
    } catch (error) {
      toast.error("Failed to update description");
    }
  };

  const handleViewCandidates = () => {
    console.log("View candidates for offer:", selectedOffer.id);
    // Navigate to candidates page or open candidates modal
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
          <p className="text-red-700 font-medium">Failed to load job offers</p>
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
            <h1 className="text-2xl font-bold text-gray-800">Job Offers</h1>
            <CountBadge count={total} />
          </div>
          <p className="text-gray-600">Manage job postings, filter by status, and view applications</p>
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
                placeholder="Search by title, company, or location..."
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

          {/* Bulk actions */}
          {selected.size > 0 && (
            <button
              onClick={handleBulkDelete}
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
                        <Briefcase className="w-12 h-12 text-gray-300 mb-4" />
                        <p className="text-gray-500 font-medium">No job offers found</p>
                        <p className="text-gray-400 text-sm">Adjust your filters</p>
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
              Showing <span className="font-medium text-gray-800">{from || 0}</span> to{" "}
              <span className="font-medium text-gray-800">{to || 0}</span> of{" "}
              <span className="font-medium text-gray-800">{total}</span> results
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

      {/* Job Offer Detail Modal */}
      {isOpen && selectedOffer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-white w-full max-w-3xl h-auto max-h-[85vh] shadow-2xl rounded-xl border border-gray-200 overflow-hidden flex flex-col mx-4">
            {/* Header */}
            <div className="flex items-center justify-between gap-3 bg-gradient-to-r from-orange-50 to-orange-100 p-4 border-b border-gray-200">
              <div className="flex items-center gap-3 flex-1">
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: brand.primary.base }}
                >
                  <Briefcase className="w-6 h-6 text-white" />
                </div>
                {/* <div className="flex-1">
                  <p className="font-bold text-gray-900 text-lg">{selectedOffer?.job_title}</p>
                  <p className="text-sm text-gray-600">{selectedOffer?.company}</p>
                </div> */}
                {/* <StatusDropdown value={selectedOffer?.status} idReq={selectedOffer.id} /> */}
              </div>
              <button onClick={() => setIsOpen(false)} className="p-1 hover:bg-gray-200 rounded-full transition-colors">
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 overflow-y-auto">


              {/* Description Section */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-gray-500" />
                    <h3 className="text-lg font-bold text-gray-800">Job Description</h3>
                  </div>
                  <button
                    onClick={() => setIsEditingDescription(!isEditingDescription)}
                    className="p-1.5 hover:bg-gray-200 rounded-md transition-colors"
                    title="Edit description"
                  >
                    <Edit2 className="w-4 h-4 text-gray-600" />
                  </button>
                </div>

                {isEditingDescription ? (
                  <div className="space-y-2">
                    <textarea
                      value={editedDescription}
                      onChange={(e) => setEditedDescription(e.target.value)}
                      className="w-full bg-white rounded-lg p-3 border border-gray-300 text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[150px]"
                      placeholder="Enter job description..."
                    />
                    <div className="flex gap-2 justify-end">
                      <button
                        onClick={() => {
                          setEditedDescription(selectedOffer?.description);
                          setIsEditingDescription(false);
                        }}
                        className="px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-100 rounded-md transition-colors"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={() => {
                          handleSaveDescription(editedDescription);
                          setIsEditingDescription(false);
                        }}
                        className="px-3 py-1.5 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                      >
                        Save
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="bg-gray-50 rounded-lg p-4 border border-gray-100">
                    <p className="text-gray-700 text-sm leading-relaxed whitespace-pre-wrap">
                      {editedDescription || selectedOffer?.description || "No description provided"}
                    </p>
                  </div>
                )}
              </div>

              {/* Candidate Applications Section */}
              {/* Candidate Applications Section */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Users className="w-5 h-5" style={{ color: brand.primary.base }} />
                  <h3 className="text-lg font-bold text-gray-800">Candidate Applications</h3>
                  <span
                    className="text-xs font-medium px-2 py-1 rounded-full"
                    style={{ backgroundColor: brand.blue.pill, color: brand.blue.text }}
                  >
                    {UserApp?.length || 0}
                  </span>
                </div>

                {UserApp && UserApp.length > 0 ? (
                  <div className="space-y-3">
                    {UserApp.map((candidate, index) => (
                      <div
                        key={candidate.id || index}
                        className="flex items-center gap-4 p-4 bg-white border rounded-lg hover:shadow-md transition-all cursor-pointer"
                        style={{ borderColor: brand.gray[200] }}
                      >
                        {/* Candidate Avatar */}
                        <div className="relative">
                          {candidate.avatar ? (
                            <img
                              src={getMediaPath(candidate.avatar)}
                              alt={`${candidate.first_name} ${candidate.last_name}`}
                              className="w-14 h-14 rounded-full object-cover border-2"
                              style={{ borderColor: brand.gray[200] }}
                            />
                          ) : (
                            <DefaultAvatar
                              firstName={candidate.first_name}
                              lastName={candidate.last_name}
                            />
                          )}
                          <div
                            className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white"
                            style={{
                              backgroundColor:
                                candidate.verification_status === "verified"
                                  ? "#10B981"
                                  : brand.gray[400],
                            }}
                          ></div>
                        </div>

                        {/* Candidate Info */}
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-gray-900 text-sm">
                            {candidate.first_name} {candidate.last_name}
                          </p>
                          <p className="text-xs text-gray-500">{candidate.email}</p>
                          {candidate.resume?.roles && (
                            <div className="flex flex-wrap gap-1 mt-1">
                              {candidate.resume.roles.slice(0, 3).map((role) => (
                                <span
                                  key={role.id}
                                  className="px-2 py-1 text-xs font-medium rounded-full border"
                                  style={{
                                    borderColor: brand.blue.border,
                                    backgroundColor: brand.blue.pill,
                                    color: brand.blue.text,
                                  }}
                                >
                                  {role.name}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>

                        {/* Skills */}
                        {candidate?.resume?.skills?.length > 0 && (
                          <div className="hidden md:flex flex-wrap gap-1 text-xs text-gray-600">
                            {candidate.resume.skills.slice(0, 3).map((skill) => (
                              <span
                                key={skill.id}
                                className="px-2 py-0.5 rounded-full bg-orange-50 text-orange-600"
                              >
                                {skill.name}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
                    <Users className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-500 font-medium mb-1">No applications yet</p>
                    <p className="text-gray-400 text-sm">
                      Candidates will appear here once applications are received.
                    </p>
                  </div>
                )}
              </div>

            </div>
          </div>
        </div>
      )}

    </>
  );
};

// Pagination component (same as before)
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
        aria-label="Previous"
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
        aria-label="Next"
      >
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
}
