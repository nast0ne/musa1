// js/api.js - ملف لجلب البيانات من الخادم (وهمي حالياً)

async function fetchEventsData() {
    try {
        // بيانات أحداث وهمية
        const dummyEvents = [
            {
                id: "evt001",
                timestamp: "2025-07-19T10:00:00Z",
                src_ip: "192.168.1.10",
                dst_ip: "8.8.8.8",
                protocol: "TCP",
                severity: "critical",
                info: "محاولة اتصال مشبوهة بمنفذ 445"
            },
            {
                id: "evt002",
                timestamp: "2025-07-19T09:55:00Z",
                src_ip: "10.0.0.5",
                dst_ip: "172.16.0.1",
                protocol: "UDP",
                severity: "high",
                info: "اكتشاف برمجيات خبيثة (Malware detected)"
            },
            {
                id: "evt003",
                timestamp: "2025-07-19T09:50:00Z",
                src_ip: "192.168.1.15",
                dst_ip: "203.0.113.45",
                protocol: "ICMP",
                severity: "medium",
                info: "فحص منفذ (Port scan)"
            },
            {
                id: "evt004",
                timestamp: "2025-07-19T09:45:00Z",
                src_ip: "172.16.0.20",
                dst_ip: "192.0.2.10",
                protocol: "TCP",
                severity: "low",
                info: "اتصال غير مصرح به (Unauthorized connection)"
            },
            {
                id: "evt005",
                timestamp: "2025-07-19T09:40:00Z",
                src_ip: "192.168.1.10",
                dst_ip: "8.8.8.8",
                protocol: "TCP",
                severity: "critical",
                info: "محاولة اتصال مشبوهة بمنفذ 445"
            },
            {
                id: "evt006",
                timestamp: "2025-07-19T09:35:00Z",
                src_ip: "10.0.0.5",
                dst_ip: "172.16.0.1",
                protocol: "UDP",
                severity: "high",
                info: "اكتشاف برمجيات خبيثة (Malware detected)"
            },
            {
                id: "evt007",
                timestamp: "2025-07-19T09:30:00Z",
                src_ip: "192.168.1.15",
                dst_ip: "203.0.113.45",
                protocol: "ICMP",
                severity: "medium",
                info: "فحص منفذ (Port scan)"
            },
            {
                id: "evt008",
                timestamp: "2025-07-19T09:25:00Z",
                src_ip: "172.16.0.20",
                dst_ip: "192.0.2.10",
                protocol: "TCP",
                severity: "low",
                info: "اتصال غير مصرح به (Unauthorized connection)"
            }
        ];
        
        // محاكاة تأخير الشبكة
        await new Promise(resolve => setTimeout(resolve, 500)); 
        displayEvents(dummyEvents); // إرسال البيانات لدالة العرض في ui.js
    } catch (error) {
        console.error("Failed to fetch events:", error);
        // هنا يمكن عرض رسالة خطأ للمستخدم في الواجهة
    }
}

async function fetchDashboardData() {
    try {
        // بيانات لوحة معلومات وهمية
        const dummyStats = {
            totalEvents: 12345,
            criticalEvents: 567,
            topSourceIp: "192.168.1.100",
            systemStatus: "running"
        };

        // محاكاة تأخير الشبكة
        await new Promise(resolve => setTimeout(resolve, 300));
        updateDashboardStats(dummyStats); // إرسال البيانات لدالة التحديث في ui.js
    } catch (error) {
        console.error("Failed to fetch dashboard data:", error);
        // هنا يمكن عرض رسالة خطأ للمستخدم في الواجهة
    }
}


