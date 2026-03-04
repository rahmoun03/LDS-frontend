import { Bell, X, Check, Trash2, MoreHorizontal, User, MessageSquare, Calendar, Clock, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useGetNotificationRequests } from '../hook/useNotification';
import { getMediaPath } from '../tools/AvatarParser'
import { useNotificationStore } from '../store/StoreNotification';
import {
  useSetNotificationAsReadById, useSetAllNotificationAsRead,
  useDeleteAllNotification
} from '../hook/useNotification'
// console.log('this is my rea; paht : ', getMediaPath('http://127.0.0.1/media/avatars/monad_vers_VwSoiLk.png'))

const NotificationButton = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const dropdownRef = useRef(null);
  const { notification, isLoading } = useGetNotificationRequests();
  const storenotifications = useNotificationStore((state) => state.notifications);
  const MarkAsReadById = useSetNotificationAsReadById();
  const MarkAllRead = useSetAllNotificationAsRead();
  const MarkAllDelete = useDeleteAllNotification();



  useEffect(() => {
    if (!notification) return;
    const formattedNotifications = notification.map((notif, index) => ({
      id: notif.id || index,
      type: notif.type || 'api',
      title: notif.sender.email, // sender email instead of client
      message: notif.message,
      time: formatTime(notif.created_at), // use notif.created_at, not client
      read: notif.read,
      avatar: notif.sender.avatar,
      sender: `${notif.sender.first_name} ${notif.sender.last_name}`,
      status: notif?.request?.status, // optional: request status
    }));

    setNotifications(formattedNotifications);
  }, [notification]);

  useEffect(() => {

    const formattedNotifications = storenotifications.slice().reverse().map((notif, index) => ({
      id: notif.id || index,
      type: notif.type,
      title: notif.email,
      message: notif.message,
      time: formatTime(notif.created_at),
      read: false,
      avatar: notif.avatar,
      sender: `${notif.first_name} ${notif.last_name}`
    }));
    setNotifications(formattedNotifications);

  }, [storenotifications]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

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

  const unreadCount = notifications.filter(notif => !notif.read).length;

  const markAsRead = async (id) => {
    await MarkAsReadById.mutateAsync(id)
    setNotifications(prev =>
      prev.map(notif =>
        notif.id === id ? { ...notif, read: true } : notif
      )
    );
  };

  const markAllAsRead = async () => {
    await MarkAllRead.mutateAsync()
    setNotifications(prev =>
      prev.map(notif => ({ ...notif, read: true }))
    );
  };

  const clearAll = async () => {
    await MarkAllDelete.mutateAsync()
    setNotifications([]);
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'request':
        return <User className="w-4 h-4 text-primary-500" />;
      case 'message':
        return <MessageSquare className="w-4 h-4 text-primary-500" />;
      case 'update':
        return <CheckCircle2 className="w-4 h-4 text-green-600" />;
      case 'system':
        return <Bell className="w-4 h-4 text-gray-500" />;
      default:
        return <Bell className="w-4 h-4 text-gray-500" />;
    }
  };

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Notification Bell Button */}
      <Button
        variant="ghost"
        size="icon"
        className="relative text-gray-600 hover:text-primary-500 hover:bg-gray-100 transition-all duration-200"
        onClick={() => setIsOpen(!isOpen)}
      >
        <Bell className="w-5 h-5" />
        {unreadCount > 0 && (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-semibold"
          >
            {unreadCount > 9 ? '9+' : unreadCount}
          </motion.span>
        )}
      </Button>

      {/* Notification Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed sm:absolute right-2 sm:right-0 left-2 sm:left-auto top-16 sm:top-full sm:mt-2 w-auto sm:w-96 bg-white border border-gray-200 rounded-2xl shadow-2xl z-50 overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-white to-gray-50 p-6 border-b border-gray-200">
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary-500 rounded-xl flex items-center justify-center">
                    <Bell className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-800">Notifications</h3>
                    <p className="text-sm text-gray-500">
                      {unreadCount > 0 ? `${unreadCount} unread` : 'All caught up!'}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-4 h-4 text-gray-500" />
                </button>
              </div>

              {/* Action Buttons */}
              {notifications.length > 0 && (
                <div className="flex gap-2">
                  {unreadCount > 0 && (
                    <button
                      onClick={markAllAsRead}
                      className="flex items-center gap-2 px-3 py-2 text-sm text-primary-500 hover:bg-primary-50 rounded-lg font-medium transition-colors"
                    >
                      <Check className="w-4 h-4" />
                      Mark all read
                    </button>
                  )}
                  <button
                    onClick={clearAll}
                    className="flex items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg font-medium transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                    Clear all
                  </button>
                </div>
              )}
            </div>

            {/* Notifications List */}
            <div className="max-h-96 overflow-y-auto">
              {isLoading ? (
                <div className="flex items-center justify-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500"></div>
                </div>
              ) : notifications.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 px-6">
                  <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mb-4">
                    <Bell className="w-8 h-8 text-gray-400" />
                  </div>
                  <h4 className="text-lg font-semibold text-gray-800 mb-2">No notifications</h4>
                  <p className="text-gray-500 text-center">You're all caught up! Check back later for new updates.</p>
                </div>
              ) : (
                <div className="divide-y divide-gray-100">
                  {notifications.map((notif, index) => (
                    <motion.div
                      key={notif.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className={`p-4 hover:bg-gray-50 cursor-pointer transition-colors ${!notif.read ? 'bg-primary-50/30' : ''
                        }`}
                      onClick={() => markAsRead(notif.id)}
                    >
                      <div className="flex gap-4">
                        {/* Avatar or Icon */}
                        <div className="flex-shrink-0 flex flex-row items-center ">
                          {notif.avatar ? (
                            <img
                              src={`${notif.avatar}`}
                              alt={'hhhhhhhh'}
                              className="w-12 h-12 rounded-full object-cover border-2 border-gray-200"
                              loading="lazy"
                            />
                          ) : (
                            <div className="w-12 h-12 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center">
                              {getTypeIcon(notif.type)}
                            </div>
                          )}

                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <div className="flex justify-between items-start">
                            <h4 className="text-sm font-semibold text-gray-800 truncate">
                              {notif.title}
                            </h4>
                            {!notif.read && (
                              <div className="w-2 h-2 bg-primary-500 rounded-full ml-2 mt-2 flex-shrink-0"></div>
                            )}
                          </div>

                          <p className="text-sm text-gray-600 line-clamp-2 mb-2">
                            {notif.message}
                          </p>

                          <div className="flex items-center gap-4 text-xs text-gray-500">
                            <div className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              <span>{notif.time}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              {notif.avatar ? (
                                <>
                                  <User className="w-3 h-3" />
                                  <span>{notif.sender}</span>
                                </>

                              ) : null}
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {/* {notifications.length > 0 && (
              <div className="bg-gray-50 p-4 border-t border-gray-200">
                <button className="w-full text-center text-sm font-medium text-primary-500 hover:text-primary-600 transition-colors">
                  View all notifications
                </button>
              </div>
            )} */}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default NotificationButton;
