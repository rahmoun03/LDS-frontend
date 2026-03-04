import React, { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import {
    Users,
    UserCheck,
    FileText,
    Briefcase,
    TrendingUp,
    Clock,
    CheckCircle,
    AlertCircle,
    ArrowUpRight,
    Calendar,
} from "lucide-react";
import { motion } from "framer-motion";
import { useAllClient } from "../../../hook/useAdmin";
import { useGetAllCandidate } from "../../../hook/useAdmin";
import { useGetAdminReq } from "../../../hook/useAdmin";
import { useGetCandidateRequests } from "../../../hook/useAdmin";
import { RecentActivity } from "../../../components/shared/RecentActive";

// Brand tokens
import { brand } from "@/constants/brand";

const AdminDashboard = () => {
    const navigate = useNavigate();
    const { AllClient } = useAllClient();
    const { listCandidate } = useGetAllCandidate();
    const { AdminReq } = useGetAdminReq();
    const { CandidateRequests } = useGetCandidateRequests();

    // Replace with your actual data hooks
    const dashboardData = {
        clients: {
            total: 247,
            newThisMonth: 18,
            activeRequests: 42,
            pendingRequests: 15,
        },
        candidates: {
            total: 1834,
            newThisMonth: 156,
            activeRequests: 89,
            verifiedCandidates: 1245,
        },
        jobOffers: {
            total: 63,
            active: 38,
            closed: 25,
            totalApplications: 872,
        },
        recentActivity: [
            { id: 1, type: "client_request", name: "John Doe", action: "submitted a new request", time: "2 hours ago" },
            { id: 2, type: "candidate", name: "Sarah Smith", action: "uploaded resume", time: "4 hours ago" },
            { id: 3, type: "job_offer", name: "Senior Developer", action: "received 5 applications", time: "5 hours ago" },
            { id: 4, type: "client", name: "Tech Corp", action: "joined the platform", time: "1 day ago" },
        ],
    };

    // Stats cards configuration
    const statsCards = [
        {
            title: "Total Clients",
            value: AllClient?.data?.length,
            change: `+${dashboardData.clients.newThisMonth} this month`,
            icon: Users,
            color: brand.primary.base,
            bgColor: brand.primary.light,
            link: "/admin/pages/ListClient",
            subtitle: `${dashboardData.clients.activeRequests} active requests`,
        },
        {
            title: "Total Candidates",
            value: listCandidate?.data?.length,
            change: `+${dashboardData.candidates.newThisMonth} this month`,
            icon: UserCheck,
            color: brand.blue.text,
            bgColor: brand.blue.pill,
            link: "/admin/pages/listCandidate",
            subtitle: `${dashboardData.candidates.verifiedCandidates} verified`,
        },
        {
            title: "Client Requests",
            value: AdminReq?.data?.length,
            change: `${dashboardData.clients.pendingRequests} pending`,
            icon: FileText,
            color: "#10B981",
            bgColor: "#D1FAE5",
            link: "/admin/pages/client",
            subtitle: "Active hiring requests",
        },
        {
            title: "Candidate Requests",
            value: CandidateRequests?.data?.length,
            change: `${dashboardData.jobOffers.active} active offers`,
            icon: Briefcase,
            color: "#8B5CF6",
            bgColor: "#EDE9FE",
            link: "/admin/pages/candidate",
            subtitle: `${dashboardData.jobOffers.total} total listings`,
        },
    ];

    return (
        <div className="min-h-screen pb-24" style={{ backgroundColor: brand.gray[50] }}>
            <div className="w-full mx-auto p-6 space-y-6">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
                        <p className="text-gray-600 mt-1 flex items-center gap-2">
                            <Calendar className="w-4 h-4" />
                            {new Date().toLocaleDateString("en-US", {
                                weekday: "long",
                                year: "numeric",
                                month: "long",
                                day: "numeric"
                            })}
                        </p>
                    </div>
                </div>

                {/* Stats Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {statsCards.map((card, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            onClick={() => navigate(card.link)}
                            className="bg-white rounded-xl p-6 border shadow-sm hover:shadow-md transition-all cursor-pointer group"
                            style={{ borderColor: brand.gray[200] }}
                        >
                            <div className="flex items-start justify-between mb-4">
                                <div
                                    className="w-12 h-12 rounded-lg flex items-center justify-center"
                                    style={{ backgroundColor: card.bgColor }}
                                >
                                    <card.icon className="w-6 h-6" style={{ color: card.color }} />
                                </div>
                                <ArrowUpRight
                                    className="w-5 h-5 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity"
                                />
                            </div>
                            <h3 className="text-gray-600 text-sm font-medium mb-1">{card.title}</h3>
                            <div className="flex items-baseline gap-2 mb-2">
                                <p className="text-3xl font-bold text-gray-900">{card.value}</p>
                            </div>
                            {/* <p className="text-xs font-medium mb-1" style={{ color: card.color }}>
                                {card.change}
                            </p> */}
                            {/* <p className="text-xs text-gray-500">{card.subtitle}</p> */}
                        </motion.div>
                    ))}
                </div>

                {/* Two Column Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Recent Activity */}
                    <RecentActivity />

                    {/* Quick Stats */}
                    <div className="space-y-6">
                        {/* Status Overview */}
                        <div className="bg-white rounded-xl border shadow-sm p-6" style={{ borderColor: brand.gray[200] }}>
                            <h3 className="text-lg font-bold text-gray-900 mb-4">Request Status</h3>
                            <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                                        <span className="text-sm text-gray-700">Pending</span>
                                    </div>
                                    <span className="text-sm font-semibold text-gray-900">
                                        {dashboardData.clients.pendingRequests}
                                    </span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                                        <span className="text-sm text-gray-700">In Progress</span>
                                    </div>
                                    <span className="text-sm font-semibold text-gray-900">
                                        {dashboardData.clients.activeRequests - dashboardData.clients.pendingRequests}
                                    </span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                                        <span className="text-sm text-gray-700">Completed</span>
                                    </div>
                                    <span className="text-sm font-semibold text-gray-900">
                                        {dashboardData.candidates.activeRequests}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Quick Actions */}
                        <div className="bg-white rounded-xl border shadow-sm p-6" style={{ borderColor: brand.gray[200] }}>
                            <h3 className="text-lg font-bold text-gray-900 mb-4">Quick Actions</h3>
                            <div className="space-y-2">
                                <button
                                    onClick={() => navigate("/admin/client-requests")}
                                    className="w-full px-4 py-2.5 bg-gradient-to-r text-white rounded-lg font-medium hover:opacity-90 transition-opacity text-sm flex items-center justify-center gap-2"
                                    style={{ backgroundImage: `linear-gradient(to right, ${brand.primary.base}, ${brand.primary.hover})` }}
                                >
                                    <FileText className="w-4 h-4" />
                                    View Client Requests
                                </button>
                                <button
                                    onClick={() => navigate("/admin/candidates")}
                                    className="w-full px-4 py-2.5 bg-white border text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors text-sm flex items-center justify-center gap-2"
                                    style={{ borderColor: brand.gray[300] }}
                                >
                                    <UserCheck className="w-4 h-4" />
                                    Review Candidates
                                </button>
                                <button
                                    onClick={() => navigate("/admin/job-offers")}
                                    className="w-full px-4 py-2.5 bg-white border text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors text-sm flex items-center justify-center gap-2"
                                    style={{ borderColor: brand.gray[300] }}
                                >
                                    <Briefcase className="w-4 h-4" />
                                    Manage Job Offers
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Row - Performance Metrics */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-white rounded-xl border shadow-sm p-6" style={{ borderColor: brand.gray[200] }}>
                        <div className="flex items-center gap-3 mb-4">
                            <div
                                className="w-10 h-10 rounded-lg flex items-center justify-center"
                                style={{ backgroundColor: brand.primary.light }}
                            >
                                <TrendingUp className="w-5 h-5" style={{ color: brand.primary.base }} />
                            </div>
                            <h3 className="font-bold text-gray-900">Client Growth</h3>
                        </div>
                        <p className="text-3xl font-bold text-gray-900 mb-1">
                            {((dashboardData.clients.newThisMonth / dashboardData.clients.total) * 100).toFixed(1)}%
                        </p>
                        <p className="text-sm text-gray-600">Month-over-month growth</p>
                    </div>

                    <div className="bg-white rounded-xl border shadow-sm p-6" style={{ borderColor: brand.gray[200] }}>
                        <div className="flex items-center gap-3 mb-4">
                            <div
                                className="w-10 h-10 rounded-lg flex items-center justify-center"
                                style={{ backgroundColor: brand.blue.pill }}
                            >
                                <CheckCircle className="w-5 h-5" style={{ color: brand.blue.text }} />
                            </div>
                            <h3 className="font-bold text-gray-900">Verification Rate</h3>
                        </div>
                        <p className="text-3xl font-bold text-gray-900 mb-1">
                            {((dashboardData.candidates.verifiedCandidates / dashboardData.candidates.total) * 100).toFixed(1)}%
                        </p>
                        <p className="text-sm text-gray-600">Candidates verified</p>
                    </div>

                    <div className="bg-white rounded-xl border shadow-sm p-6" style={{ borderColor: brand.gray[200] }}>
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-purple-100">
                                <Briefcase className="w-5 h-5 text-purple-600" />
                            </div>
                            <h3 className="font-bold text-gray-900">Avg Applications</h3>
                        </div>
                        <p className="text-3xl font-bold text-gray-900 mb-1">
                            {(dashboardData.jobOffers.totalApplications / dashboardData.jobOffers.total).toFixed(0)}
                        </p>
                        <p className="text-sm text-gray-600">Per job offer</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

// export default AdminDashboard;

export const DashboardAdmin = () => {
    return (
        <div className="w-full min-h-screen relative">
            <AdminDashboard />
        </div>
    );
};
