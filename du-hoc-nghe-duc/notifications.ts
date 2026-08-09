// Notifications Data Store

export interface Notification {
    id: string;
    type: "info" | "success" | "warning" | "system";
    title: string;
    message: string;
    link?: string;
    read: boolean;
    createdAt: string;
    userId?: string;
}

// Mock notifications
export let notifications: Notification[] = [
    {
        id: "notif_1",
        type: "success",
        title: "Hồ sơ được duyệt",
        message: "Hồ sơ của bạn đã được duyệt. Bước tiếp theo: Nộp học phí đợt 1.",
        link: "/student",
        read: false,
        createdAt: new Date().toISOString(),
    },
    {
        id: "notif_2",
        type: "info",
        title: "Lịch phỏng vấn mới",
        message: "Bạn có lịch phỏng vấn với Klinikum München vào 25/03/2024 lúc 14:00.",
        link: "/student",
        read: false,
        createdAt: new Date(Date.now() - 3600000).toISOString(),
    },
    {
        id: "notif_3",
        type: "warning",
        title: "Hạn nộp hồ sơ",
        message: "Còn 7 ngày để nộp bản dịch công chứng bằng tốt nghiệp.",
        link: "/student",
        read: false,
        createdAt: new Date(Date.now() - 86400000).toISOString(),
    },
    {
        id: "notif_4",
        type: "system",
        title: "Cập nhật hệ thống",
        message: "NgheDuc đã thêm tính năng AI German Tutor mới. Thử ngay!",
        link: "/german-tutor",
        read: true,
        createdAt: new Date(Date.now() - 172800000).toISOString(),
    },
    {
        id: "notif_5",
        type: "success",
        title: "Hoàn thành bài test",
        message: "Bạn đã hoàn thành bài test định hướng nghề nghiệp. Xem kết quả!",
        link: "/career-quiz",
        read: true,
        createdAt: new Date(Date.now() - 259200000).toISOString(),
    },
];

// Get notifications
export function getNotifications(userId?: string): Notification[] {
    return notifications
        .filter(n => !userId || n.userId === userId || !n.userId)
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

// Get unread count
export function getUnreadCount(userId?: string): number {
    return getNotifications(userId).filter(n => !n.read).length;
}

// Mark as read
export function markAsRead(id: string): Notification | undefined {
    const notification = notifications.find(n => n.id === id);
    if (notification) {
        notification.read = true;
    }
    return notification;
}

// Mark all as read
export function markAllAsRead(userId?: string): void {
    notifications.forEach(n => {
        if (!userId || n.userId === userId || !n.userId) {
            n.read = true;
        }
    });
}

// Add notification
export function addNotification(notification: Omit<Notification, "id" | "createdAt" | "read">): Notification {
    const newNotification: Notification = {
        ...notification,
        id: `notif_${Date.now()}`,
        read: false,
        createdAt: new Date().toISOString(),
    };
    notifications.unshift(newNotification);
    return newNotification;
}

// Delete notification
export function deleteNotification(id: string): boolean {
    const index = notifications.findIndex(n => n.id === id);
    if (index !== -1) {
        notifications.splice(index, 1);
        return true;
    }
    return false;
}

// Clear all notifications
export function clearAllNotifications(userId?: string): void {
    if (userId) {
        notifications = notifications.filter(n => n.userId !== userId && n.userId !== undefined);
    } else {
        notifications = [];
    }
}

// Get notification type icon
export function getNotificationIcon(type: Notification['type']): string {
    switch (type) {
        case 'success': return '✅';
        case 'warning': return '⚠️';
        case 'info': return 'ℹ️';
        case 'system': return '🔔';
        default: return '📢';
    }
}

// Get notification type color
export function getNotificationColor(type: Notification['type']): string {
    switch (type) {
        case 'success': return 'bg-green-100 text-green-800 border-green-200';
        case 'warning': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
        case 'info': return 'bg-blue-100 text-blue-800 border-blue-200';
        case 'system': return 'bg-purple-100 text-purple-800 border-purple-200';
        default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
}

// Format relative time
export function formatRelativeTime(dateString: string): string {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Vừa xong';
    if (diffMins < 60) return `${diffMins} phút trước`;
    if (diffHours < 24) return `${diffHours} giờ trước`;
    if (diffDays < 7) return `${diffDays} ngày trước`;
    
    return date.toLocaleDateString('vi-VN');
}
