import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
    Clock,
    FileText,
    UserCheck,
    Briefcase,
    Users,
    Activity,
    User,
    MessageSquare,
    CheckCircle2,
    Bell
} from "lucide-react";
import { useGetNotificationRequests } from '../../hook/useNotification';
import { useNotificationStore } from '../../store/StoreNotification';

// Brand tokens
import { brand } from "@/constants/brand";

export const RecentActivity = () => {
    const navigate = useNavigate();
    const [activities, setActivities] = useState([]);
    const { notification, isLoading } = useGetNotificationRequests();
    const storenotifications = useNotificationStore((state) => state.notifications);

    // Format time helper
    const formatTime = (timestamp) => {
        if (!timestamp) return 'Just now';
        const date = new Date(timestamp);
        const now = new Date();
        const diffInMinutes = Math.floor((now - date) / (1000 * 60));

        if (diffInMinutes < 1) return 'Just now';
        if (diffInMinutes < 60) return `${diffInMinutes} minutes ago`;
        if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)} hours ago`;
        return `${Math.floor(diffInMinutes / 1440)} days ago`;
    };

    // Icon mapping based on notification type
    const getIconAndColor = (type) => {
        const iconMap = {
            'request': { icon: FileText, color: brand.primary.base },
            'client_request': { icon: FileText, color: brand.primary.base },
            'candidate': { icon: UserCheck, color: brand.blue.text },
            'job_offer': { icon: Briefcase, color: "#8B5CF6" },
            'client': { icon: Users, color: "#10B981" },
            'message': { icon: MessageSquare, color: brand.primary.base },
            'update': { icon: CheckCircle2, color: "#10B981" },
            'system': { icon: Bell, color: brand.gray[500] },
        };
        return iconMap[type] || { icon: Activity, color: brand.gray[500] };
    };

    // Handle activity click and navigate based on user type
    const handleActivityClick = (activity) => {
        // Check the type or sender role to determine navigation
        const userType = activity.userType || activity.type;
        
        if (userType === 'client' || userType === 'client_request') {
            navigate("/admin/pages/client");
        } else if (userType === 'candidate' || userType === 'request') {
            navigate("/admin/pages/candidate");
        }
        // Add more conditions as needed for other types
    };

    // Format notifications from API
    useEffect(() => {
        if (!notification) return;

        const formattedActivities = notification.map((notif, index) => ({
            id: notif.id || index,
            type: notif.type || 'api',
            userType: notif.sender?.role || notif.type, // Add userType from sender role
            name: `${notif.sender.first_name} ${notif.sender.last_name}` || notif.sender.email,
            action: notif.message,
            time: formatTime(notif.created_at),
            timestamp: new Date(notif.created_at),
            avatar: notif.sender.avatar,
            read: notif.read,
        }));

        setActivities(formattedActivities);
    }, [notification]);

    // Format notifications from store (real-time)
    useEffect(() => {
        if (!storenotifications || storenotifications.length === 0) return;

        const formattedActivities = storenotifications.slice().reverse().map((notif, index) => ({
            id: notif.id || index,
            type: notif.type,
            userType: notif.role || notif.type, // Add userType from notification
            name: `${notif.first_name} ${notif.last_name}`,
            action: notif.message,
            time: formatTime(notif.created_at),
            timestamp: new Date(notif.created_at),
            avatar: notif.avatar,
            read: false,
        }));

        setActivities(formattedActivities);
    }, [storenotifications]);

    // Show only latest 6 activities
    const recentActivities = activities
        .sort((a, b) => b.timestamp - a.timestamp)
        .slice(0, 6);

    return (
        <section className="lg:col-span-2 bg-white rounded-xl border shadow-sm" style={{ borderColor: brand.gray[200] }}>
            {/* Header */}
            <div className="p-6 border-b" style={{ borderColor: brand.gray[200] }}>
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <Activity className="w-5 h-5" style={{ color: brand.primary.base }} />
                        <h2 className="text-lg font-bold text-gray-900">Recent Activity</h2>
                    </div>
                </div>
            </div>

            {/* Activities List */}
            <div className="max-h-[400px] overflow-y-auto divide-y" style={{ borderColor: brand.gray[100] }}>
                {isLoading ? (
                    <div className="flex items-center justify-center py-12">
                        <div
                            className="animate-spin rounded-full h-8 w-8 border-b-2"
                            style={{ borderColor: brand.primary.base }}
                        />
                    </div>
                ) : recentActivities.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-12 px-6">
                        <div
                            className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4"
                            style={{ backgroundColor: brand.gray[100] }}
                        >
                            <Activity className="w-8 h-8" style={{ color: brand.gray[400] }} />
                        </div>
                        <h4 className="text-lg font-semibold text-gray-800 mb-2">No Recent Activity</h4>
                        <p className="text-gray-500 text-center text-sm">
                            Activity will appear here when users interact with the platform
                        </p>
                    </div>
                ) : (
                    recentActivities.map((activity, index) => {
                        const { icon: Icon, color } = getIconAndColor(activity.type);

                        return (
                            <motion.div
                                key={activity.id}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.05 }}
                                onClick={() => handleActivityClick(activity)}
                                className={`p-4 hover:bg-gray-50 transition-colors cursor-pointer ${!activity.read ? 'bg-orange-50/30' : ''
                                    }`}
                            >
                                <div className="flex items-start gap-3">
                                    {/* Avatar or Icon */}
                                    <div className="flex-shrink-0">
                                        {activity.avatar ? (
                                            <img
                                                src={activity.avatar}
                                                alt={activity.name}
                                                className="w-10 h-10 rounded-full object-cover border-2 border-gray-200"
                                            />
                                        ) : (
                                            <div
                                                className="w-10 h-10 rounded-lg flex items-center justify-center"
                                                style={{ backgroundColor: `${color}15` }}
                                            >
                                                <Icon className="w-5 h-5" style={{ color }} />
                                            </div>
                                        )}
                                    </div>

                                    {/* Content */}
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-start justify-between">
                                            <div className="flex-1">
                                                <p className="text-sm text-gray-900">
                                                    <span className="font-semibold">{activity.name}</span>{" "}
                                                    <span className="text-gray-600">{activity.action}</span>
                                                </p>
                                                <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                                                    <Clock className="w-3 h-3" />
                                                    {activity.time}
                                                </p>
                                            </div>
                                            {!activity.read && (
                                                <div
                                                    className="w-2 h-2 rounded-full ml-2 mt-1 flex-shrink-0"
                                                    style={{ backgroundColor: brand.primary.base }}
                                                ></div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })
                )}
            </div>
        </section>
    );
};