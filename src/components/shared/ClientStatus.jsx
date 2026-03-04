import React, { useEffect, useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { MoveUpRight, CheckCircle, XCircle, X, ChevronLeft, ChevronRight, User, Mail, FileText, Key } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import {
    useReactTable,
    getCoreRowModel,
    getPaginationRowModel,
    flexRender,
} from "@tanstack/react-table";
import { Button } from "@/components/ui/button";
import { useGetNotificationRequests } from '../../hook/useNotification';
import { getMediaPath } from '../../tools/AvatarParser'
// Enhanced column definitions with better styling
// 
import { ProfileListSection } from './ProfileSection'
import { useAdminHiveReq } from '../../hook/useAdmin'
import { Clock, Loader, ChevronDown } from "lucide-react";
import { useSocketStore } from '../../store/socketStore'


const options = [
    {
        key: "Pending",
        label: "Pending",
        icon: <Clock className="w-4 h-4" />,
        classes: "bg-yellow-50 text-yellow-800 border-yellow-500",
        textClasses: "text-yellow-800",
        dot: "bg-yellow-500",
    },
    {
        key: "In Progress",
        label: "In Progress",
        icon: <Loader className="w-4 h-4 animate-spin" />, // added spin for effect
        classes: "bg-blue-50 text-blue-800 border-blue-500",
        textClasses: "text-blue-800",
        dot: "bg-blue-500",
    },
    {
        key: "Completed",
        label: "Completed",
        icon: <CheckCircle className="w-4 h-4" />,
        classes: "bg-green-50 text-green-800 border-green-500",
        textClasses: "text-green-800",
        dot: "bg-green-500",
    },
];

export const StatusDropdown = ({ value, idReq }) => {
    const [open, setOpen] = React.useState(false);
    const ref = React.useRef(null);
    const useUpdateReq = useAdminHiveReq();
    const [status, setStatus] = useState(options.find(o => o.key === value))
    const send = useSocketStore((e) => e.send)


    const handleSelect = async (key) => {
        console.log('this is the req id : > ', key, idReq)
        setStatus(options.find(o => o.key === key))
        if (key === 'In Progress') {
            send('type', 'request_in_progress')
        }
        if (key === 'Completed') {
            send('type', 'request_completed')
        }
        await useUpdateReq.mutateAsync({ id: idReq, status: key });
        setOpen(false)
    };

    return (
        <div className="relative inline-block" ref={ref}>
            {/* Trigger */}
            <button
                type="button"
                onClick={() => setOpen(v => !v)}
                className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-sm font-semibold transition-colors ${status.classes}`}
                aria-haspopup="menu"
                aria-expanded={open}
            >
                <span className={`inline-block w-2 h-2 rounded-full ${status.dot}`} />
                {status.icon}
                <span>{status.key}</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${open ? 'rotate-180' : ''}`} />
            </button>

            {/* Menu */}
            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ opacity: 0, y: 6, scale: 0.98 }}
                        animate={{ opacity: 1, y: 8, scale: 1 }}
                        exit={{ opacity: 0, y: 4, scale: 0.98 }}
                        transition={{ duration: 0.15 }}
                        role="menu"
                        className="absolute right-0 z-50 mt-1 w-40 rounded-lg border border-gray-200 bg-white shadow-lg overflow-hidden"
                    >
                        <button
                            type="button"
                            onClick={() => handleSelect('Pending')}
                            className="w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-yellow-50 focus:bg-yellow-50 focus:outline-none"
                            role="menuitem"
                        >
                            <span className="inline-block w-2 h-2 rounded-full bg-yellow-500" />
                            <Clock className="w-4 h-4 text-yellow-700" />
                            <span className="text-gray-800">Pending</span>
                        </button>
                        <button
                            type="button"
                            onClick={() => handleSelect('In Progress')}
                            className="w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-yellow-50 focus:bg-yellow-50 focus:outline-none"
                            role="menuitem"
                        >
                            <span className="inline-block w-2 h-2 rounded-full bg-blue-500" />
                            <Loader className="w-4 h-4 text-blue-800" />
                            <span className="text-blue-800">'In Progress</span>
                        </button>

                        <div className="h-px bg-gray-100" />

                        <button
                            type="button"
                            onClick={() => handleSelect('Completed')}
                            className="w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-green-50 focus:bg-green-50 focus:outline-none"
                            role="menuitem"
                        >
                            <span className="inline-block w-2 h-2 rounded-full bg-green-500" />
                            <CheckCircle className="w-4 h-4 text-green-700" />
                            <span className="text-gray-800">Completed</span>
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

// export default StatusDropdown;