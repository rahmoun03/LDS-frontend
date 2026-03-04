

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
    ChevronDown,
    CheckCircle,
    Save,
    Edit2,
    Trash2,
    NotebookPen,
} from "lucide-react";
import { getMediaPath } from "../../tools/AvatarParser";
import { useGetCandidateRequests, useUpdateStatus } from "../../hook/useAdmin";
import toast from "react-hot-toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useAddNote } from '../../hook/useAdmin'
import { useGetProfileData } from '../../hook/useProfile'


const STATUS_OPTIONS = [
    { label: "All Statuses", value: "all" },
    { label: "Pending", value: "pending", color: "bg-yellow-500" },
    { label: "Approved for Interview", value: "approved_for_interview", color: "bg-purple-500" },
    { label: "Scheduled", value: "scheduled", color: "bg-blue-500" },
    { label: "Rejected", value: "rejected", color: "bg-red-500" },
    { label: "Verified", value: "verified", color: "bg-green-500" },
];

import { brand } from "@/constants/brand";

function ExperienceNotes({ expId, noteDefault }) {
    const { mutateAsync, isLoading } = useAddNote();
    const [isEditing, setIsEditing] = useState(!noteDefault);
    const [note, setNote] = useState(noteDefault || "");
    const [draft, setDraft] = useState(noteDefault || "");
    const queryClient = useQueryClient();
    const handleSave = async () => {
        await mutateAsync({ id: expId, payload: { notes: draft } });
        setNote(draft);
        setIsEditing(false);
        toast.success("Note saved");
    };

    // const handleDelete = async () => {
    //     await mutateAsync({ id: expId, payload: { notes: "" } });
    //     setNote("");
    //     setDraft("");
    //     setIsEditing(true);
    //     toast.success("Note deleted");
    // };

    // UI
    if (isEditing) {
        return (
            <div className="mt-3 ml-2 space-y-2">
                <textarea
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    rows={2}
                    className="w-full rounded border border-gray-300 p-2 text-sm"
                    placeholder="Enter your note..."
                />
                <div className="flex gap-2">
                    <button
                        className="bg-primary-500 text-white px-3 py-1 rounded hover:bg-primary-600 text-xs flex items-center gap-1"
                        onClick={handleSave}
                        disabled={isLoading || draft.trim() === ""}
                    >
                        <Save className="w-3 h-3 mr-1" /> Save
                    </button>
                    {note && (
                        <button
                            className="bg-gray-100 text-gray-700 px-2 py-1 rounded hover:bg-gray-200 text-xs flex items-center gap-1"
                            onClick={() => {
                                setDraft(note);
                                setIsEditing(false);
                            }}
                        >
                            <X className="w-3 h-3" /> Cancel
                        </button>
                    )}
                </div>
            </div>
        );
    }

    return note ? (
        <div className="mt-3 ml-2 flex items-start gap-2">
            <div className="flex flex-row gap-3 ">
                <NotebookPen color="gray" size={20} />
                <span className="flex-1 text-gray-700 italic text-sm break-words">
                    {note}
                </span>
            </div>
            <button
                className="text-blue-700 p-1 rounded hover:bg-blue-50 transition"
                onClick={() => setIsEditing(true)}
                title="Edit note"
            >
                <Edit2 className="w-4 h-4" />
            </button>
            {/* <button
                className="text-red-700 p-1 rounded hover:bg-red-50 transition"
                onClick={handleDelete}
                disabled={isLoading}
                title="Delete note"
            >
                <Trash2 className="w-4 h-4" />
            </button> */}
        </div>
    ) : (
        <div className="mt-2 ml-2">
            <button
                className="text-xs text-primary-600 font-semibold hover:underline"
                onClick={() => setIsEditing(true)}
            >
                + Add note
            </button>
        </div>
    );
}

function StatusDropdown({ current, onChange, disabled }) {
    const [open, setOpen] = useState(false);
    const currentOption = STATUS_OPTIONS.find((o) => o.value === current) || STATUS_OPTIONS[1];

    return (
        <div className="relative">
            <button
                type="button"
                onClick={() => setOpen((o) => !o)}
                className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-gradient-to-r from-gray-50 to-gray-100 hover:from-gray-100 hover:to-gray-200 border border-gray-200 text-gray-900 font-medium min-w-[200px] shadow-sm"
                disabled={disabled}
            >
                <span className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${currentOption.color || "bg-gray-400"}`}></div>
                    Status: <span className="font-bold capitalize">{current?.replace(/_/g, " ")}</span>
                </span>
                <ChevronDown className={`w-4 h-4 transition-transform ${open ? "rotate-180" : ""}`} />
            </button>
            {open && (
                <div className="absolute mt-2 left-0 z-30 bg-white border border-gray-200 rounded-lg shadow-lg w-full overflow-hidden">
                    {STATUS_OPTIONS.slice(1).map((opt) => (
                        <button
                            key={opt.value}
                            onClick={() => {
                                setOpen(false);
                                if (opt.value !== current) onChange(opt.value);
                            }}
                            className={`flex items-center gap-3 w-full text-left px-4 py-3 text-sm hover:bg-gray-50 transition-colors ${opt.value === current ? "bg-primary-50 text-primary-700 font-semibold" : "text-gray-700"
                                }`}
                            disabled={opt.value === current}
                        >
                            <div className={`w-2 h-2 rounded-full ${opt.color}`}></div>
                            {opt.label}
                            {opt.value === current && <CheckCircle className="ml-auto w-4 h-4 text-green-600" />}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}

export function Modal({ open, onClose, children }) {
    if (!open) return null;
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
            <div
                className="bg-white rounded-xl shadow-2xl border w-full max-w-4xl max-h-[90vh] flex flex-col relative"
                style={{ borderColor: brand.gray[200] }}
            >
                <button
                    className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 z-10 p-1 rounded-full hover:bg-gray-100"
                    onClick={onClose}
                    aria-label="Close modal"
                >
                    <X size={20} />
                </button>
                <div className="overflow-y-auto p-6" style={{ maxHeight: "calc(90vh - 20px)" }}>
                    {children}
                </div>
            </div>
        </div>
    );
}

export function DigitalResume({ modalOpen, setModalOpen, selectedCandidate }) {
    const updateStatus = useUpdateStatus();
    const queryClient = useQueryClient();
    const [selectedReq, setSelectedReq] = useState(null);
    // const { profile   } = useGetProfileData();
    // const handleStatusUpdate = async (newStatus) => {
    //     try {
    //         setSelectedReq((prev) => ({ ...prev, status: newStatus }));
    //         await updateStatus.mutateAsync({ id: selectedCandidate?.id, payload: newStatus });
    //         toast.success("Status updated successfully");
    //         queryClient.invalidateQueries(["candidateRequests"]);
    //     } catch (error) {
    //         setSelectedReq((prev) => ({ ...prev, status: selectedReq?.status }));
    //         toast.error("Failed to update status");
    //     }
    // };

    const handleStatusUpdate = async (newStatus) => {
        try {
            // 🔥 Update UI immediately
            setSelectedReq((prev) => ({ ...prev, status: newStatus }));
            selectedCandidate.user.verification_status = newStatus; // ✅ add this line

            await updateStatus.mutateAsync({ id: selectedCandidate?.id, payload: newStatus });
            toast.success("Status updated successfully");
            // console.log("Profile Data:", profile);
            // Optional re-fetch if other components depend on it
            queryClient.invalidateQueries(["candidateRequests"]);
            queryClient.invalidateQueries(["profile"]);
            // queryClient.invalidateQueries({ queryKey: ["profile"] });


        } catch (error) {
            toast.error("Failed to update status");
        }
    };

    return (
        <div>
            <Modal open={modalOpen} onClose={() => setModalOpen(false)}>
                {selectedCandidate && (
                    <div className="space-y-6 p-5">
                        {/* Header Card */}
                        <div className="bg-white rounded-xl p-6 border border-blue-100">
                            <div className="flex items-start justify-between">
                                <div className="flex items-center gap-4">
                                    {selectedCandidate.user.avatar ? (
                                        <img
                                            src={getMediaPath(selectedCandidate.user.avatar)}
                                            alt="Candidate avatar"
                                            className="w-24 h-24 rounded-2xl object-cover border-4 border-white shadow-lg"
                                            onError={(e) => {
                                                e.currentTarget.style.display = "none";
                                                const fallback = e.currentTarget.nextElementSibling;
                                                if (fallback) fallback.style.display = "flex";
                                            }}
                                        />
                                    ) : null}

                                    <div
                                        style={{
                                            display: selectedCandidate.user.avatar ? "none" : "flex",
                                        }}
                                    >
                                    </div>

                                    <div>
                                        <h1 className="font-bold text-2xl text-gray-900">
                                            {selectedCandidate.user.first_name || "Unknown"}{" "}
                                            {selectedCandidate.user.last_name || "User"}
                                        </h1>
                                        <div className="flex items-center gap-2 text-gray-600 mt-1">
                                            <Mail className="w-4 h-4" />
                                            <span>{selectedCandidate.user.email || "No email provided"}</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-gray-500 text-sm mt-1">
                                            <User className="w-4 h-4" />
                                            <span className="capitalize">{selectedCandidate.user.role || "candidate"}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="bg-white border border-gray-200 rounded-xl p-4">
                            <h3 className="font-semibold text-gray-900 mb-3">Application Status</h3>
                            <StatusDropdown
                                current={selectedCandidate?.user.verification_status}
                                onChange={handleStatusUpdate}
                                disabled={updateStatus.isLoading}
                            />
                            <p className="text-xs text-gray-500 mt-2">
                                Last updated:{" "}
                                <span className="font-medium">{new Date(selectedCandidate.updated_at).toLocaleDateString()}</span>
                            </p>
                        </div>
                        {/* Resume Content Grid */}
                        {selectedCandidate.resume && (
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                {/* Left Column */}
                                <div className="space-y-6">
                                    {/* Roles */}
                                    {selectedCandidate.resume.roles?.length > 0 && (
                                        <div className="bg-white border border-gray-200 rounded-xl p-4">
                                            <h3 className="flex items-center gap-2 font-semibold text-gray-900 mb-3">
                                                <Briefcase className="w-5 h-5 text-blue-500" />
                                                Roles
                                            </h3>
                                            <div className="flex flex-wrap gap-2">
                                                {selectedCandidate.resume.roles.map((r) => (
                                                    <span
                                                        key={r.id}
                                                        className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm font-medium"
                                                    >
                                                        {r.name}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {/* Skills */}
                                    {selectedCandidate.resume.skills?.length > 0 && (
                                        <div className="bg-white border border-gray-200 rounded-xl p-4">
                                            <h3 className="flex items-center gap-2 font-semibold text-gray-900 mb-3">
                                                <Code className="w-5 h-5 text-green-500" />
                                                Skills
                                            </h3>
                                            <div className="flex flex-wrap gap-2">
                                                {selectedCandidate.resume.skills.map((s) => (
                                                    <span
                                                        key={s.id}
                                                        className="px-3 py-1 bg-green-50 text-green-700 rounded-full text-sm"
                                                    >
                                                        {s.name}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {/* Languages */}
                                    {selectedCandidate.resume.languages?.length > 0 && (
                                        <div className="bg-white border border-gray-200 rounded-xl p-4">
                                            <h3 className="flex items-center gap-2 font-semibold text-gray-900 mb-3">
                                                <Languages className="w-5 h-5 text-purple-500" />
                                                Languages
                                            </h3>
                                            <div className="flex flex-wrap gap-2">
                                                {selectedCandidate.resume.languages.map((l) => (
                                                    <span
                                                        key={l.id}
                                                        className="px-3 py-1 bg-purple-50 text-purple-700 rounded-full text-sm capitalize"
                                                    >
                                                        {l.name}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>

                                {/* Right Column */}
                                <div className="space-y-6">
                                    {/* Education */}
                                    {selectedCandidate.resume.educations?.length > 0 && (
                                        <div className="bg-white border border-gray-200 rounded-xl p-4">
                                            <h3 className="flex items-center gap-2 font-semibold text-gray-900 mb-4">
                                                <GraduationCap className="w-5 h-5 text-orange-500" />
                                                Education
                                            </h3>
                                            <div className="space-y-3">
                                                {selectedCandidate.resume.educations.map((e) => (
                                                    <div key={e.id} className="border-l-3 border-orange-200 pl-4">
                                                        <h4 className="font-semibold text-gray-900">{e.degree}</h4>
                                                        <p className="text-gray-600 text-sm">{e.school}</p>
                                                        <p className="text-xs text-gray-500">
                                                            {e.start_date} – {e.end_date}
                                                        </p>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {/* Experience */}
                                    {selectedCandidate.resume.experiences.map((exp) => (
                                        <div key={exp.id} className="border-l-3 border-red-200 pl-4">
                                            <h4 className="font-semibold text-gray-900">{exp.position}</h4>
                                            <p className="text-gray-600 text-sm font-medium">{exp.company}</p>
                                            <p className="text-xs text-gray-500 mb-2">{exp.start_date} – {exp.end_date}</p>
                                            <p className="text-sm text-gray-700 leading-relaxed">{exp.description}</p>
                                            <ExperienceNotes expId={exp.id} noteDefault={exp.notes} />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Projects Section */}
                        {selectedCandidate.resume?.projects?.length > 0 && (
                            <div className="bg-white border border-gray-200 rounded-xl p-4">
                                <h3 className="flex items-center gap-2 font-semibold text-gray-900 mb-4">
                                    <Award className="w-5 h-5 text-indigo-500" />
                                    Projects
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {selectedCandidate.resume.projects.map((p) => (
                                        <div key={p.id} className="bg-gray-50 rounded-lg p-4">
                                            <h4 className="font-semibold text-gray-900 mb-2">{p.name}</h4>
                                            <p className="text-sm text-gray-600 leading-relaxed">{p.description}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* No Resume Data Message */}
                        {!selectedCandidate.resume && (
                            <div className="bg-gray-50 rounded-xl p-8 text-center">
                                <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                                <h3 className="text-lg font-semibold text-gray-700 mb-2">No Resume Data Available</h3>
                                <p className="text-gray-500">This candidate hasn't uploaded detailed resume information yet.</p>
                            </div>
                        )}
                    </div>
                )}
            </Modal>
        </div>
    )
}
