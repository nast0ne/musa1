// إعداد Socket.IO للتحديث المباشر
const socket = io();

class PacketMonitorAPI {
    constructor() {
        this.baseURL = '/api/monitor';
        this.isConnected = false;
        this.setupSocketListeners();
    }

    setupSocketListeners() {
        socket.on('connect', () => {
            console.log('متصل بالخادم');
            this.isConnected = true;
            this.updateConnectionStatus(true);
        });

        socket.on('disconnect', () => {
            console.log('انقطع الاتصال بالخادم');
            this.isConnected = false;
            this.updateConnectionStatus(false);
        });

        socket.on('packet_update', (data) => {
            this.handlePacketUpdate(data);
        });
    }

    updateConnectionStatus(connected) {
        const statusElement = document.getElementById('system-status');
        const statusLight = statusElement.querySelector('.status-light');
        const statusText = statusElement.querySelector('span:last-child');

        if (connected) {
            statusLight.className = 'status-light green';
            statusText.textContent = 'النظام متصل';
        } else {
            statusLight.className = 'status-light red';
            statusText.textContent = 'انقطع الاتصال';
        }
    }

    handlePacketUpdate(data) {
        // تحديث الإحصائيات
        this.updateStats(data.stats, data.packet_count);
        
        // إضافة الحزمة الجديدة إلى الجدول
        this.addPacketToTable(data.packet);
        
        // تحديث الرسم البياني
        this.updateChart(data.packet);
    }

    async startMonitoring() {
        try {
            const response = await fetch(`${this.baseURL}/start`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                }
            });
            const result = await response.json();
            return result;
        } catch (error) {
            console.error('خطأ في بدء المراقبة:', error);
            return { status: 'error', message: 'خطأ في الاتصال بالخادم' };
        }
    }

    async stopMonitoring() {
        try {
            const response = await fetch(`${this.baseURL}/stop`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                }
            });
            const result = await response.json();
            return result;
        } catch (error) {
            console.error('خطأ في إيقاف المراقبة:', error);
            return { status: 'error', message: 'خطأ في الاتصال بالخادم' };
        }
    }

    async getStats() {
        try {
            const response = await fetch(`${this.baseURL}/stats`);
            const stats = await response.json();
            return stats;
        } catch (error) {
            console.error('خطأ في جلب الإحصائيات:', error);
            return null;
        }
    }

    async getLogs() {
        try {
            const response = await fetch(`${this.baseURL}/logs`);
            const logs = await response.json();
            return logs;
        } catch (error) {
            console.error('خطأ في جلب السجلات:', error);
            return null;
        }
    }

    async clearLogs() {
        try {
            const response = await fetch(`${this.baseURL}/clear`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                }
            });
            const result = await response.json();
            return result;
        } catch (error) {
            console.error('خطأ في مسح السجلات:', error);
            return { status: 'error', message: 'خطأ في الاتصال بالخادم' };
        }
    }

    async getStatus() {
        try {
            const response = await fetch(`${this.baseURL}/status`);
            const status = await response.json();
            return status;
        } catch (error) {
            console.error('خطأ في جلب حالة النظام:', error);
            return null;
        }
    }

    updateStats(stats, packetCount) {
        // تحديث إجمالي الأحداث
        const totalEventsElement = document.getElementById('total-events');
        if (totalEventsElement) {
            totalEventsElement.textContent = stats.total.toLocaleString();
        }

        // تحديث الأحداث الحرجة
        const criticalEventsElement = document.getElementById('critical-events');
        if (criticalEventsElement) {
            criticalEventsElement.textContent = stats.malicious.toLocaleString();
        }

        // تحديث النسبة المئوية للتهديدات
        const maliciousPercentage = stats.malicious_percentage;
        const criticalCard = document.querySelector('.stat-card.critical');
        if (criticalCard) {
            const changeElement = criticalCard.querySelector('.stat-change');
            if (changeElement) {
                changeElement.textContent = `${maliciousPercentage}% من إجمالي الحزم`;
                changeElement.className = maliciousPercentage > 10 ? 'stat-change negative' : 'stat-change positive';
            }
        }
    }

    addPacketToTable(packet) {
        const tableBody = document.getElementById('events-table-body');
        if (!tableBody) return;

        const row = document.createElement('tr');
        row.className = packet.malicious ? 'threat-row' : 'normal-row';

        const severityClass = packet.malicious ? 'critical' : 'low';
        const severityText = packet.malicious ? 'حرج' : 'منخفض';
        const threatInfo = packet.malicious ? 'تهديد محتمل' : 'آمن';

        row.innerHTML = `
            <td>${packet.timestamp}</td>
            <td>${packet.src_ip}</td>
            <td>${packet.dst_ip}</td>
            <td><span class="protocol-badge ${packet.protocol.toLowerCase()}">${packet.protocol}</span></td>
            <td><span class="severity-badge ${severityClass}">${severityText}</span></td>
            <td>${threatInfo}</td>
            <td>
                <button class="btn-small" onclick="showPacketDetails('${JSON.stringify(packet).replace(/'/g, "\\'")}')">
                    <i class="fas fa-eye"></i>
                </button>
            </td>
        `;

        // إضافة الصف في المقدمة
        tableBody.insertBefore(row, tableBody.firstChild);

        // الاحتفاظ بآخر 100 صف فقط
        while (tableBody.children.length > 100) {
            tableBody.removeChild(tableBody.lastChild);
        }
    }

    updateChart(packet) {
        // سيتم تنفيذ هذا في ملف منفصل للرسوم البيانية
        if (window.chartManager) {
            window.chartManager.addDataPoint(packet);
        }
    }
}

// إنشاء مثيل من API
const packetAPI = new PacketMonitorAPI();

// دوال مساعدة للواجهة
function showPacketDetails(packetJson) {
    try {
        const packet = JSON.parse(packetJson);
        const modal = document.getElementById('event-modal');
        const details = document.getElementById('event-details');
        
        details.innerHTML = `
            <div class="detail-grid">
                <div class="detail-item">
                    <label>الوقت:</label>
                    <span>${packet.timestamp}</span>
                </div>
                <div class="detail-item">
                    <label>المصدر:</label>
                    <span>${packet.src_ip}</span>
                </div>
                <div class="detail-item">
                    <label>الوجهة:</label>
                    <span>${packet.dst_ip}</span>
                </div>
                <div class="detail-item">
                    <label>البروتوكول:</label>
                    <span>${packet.protocol}</span>
                </div>
                <div class="detail-item">
                    <label>الحجم:</label>
                    <span>${packet.size} بايت</span>
                </div>
                <div class="detail-item">
                    <label>الحالة:</label>
                    <span class="${packet.malicious ? 'threat' : 'safe'}">${packet.malicious ? 'تهديد' : 'آمن'}</span>
                </div>
            </div>
        `;
        
        modal.style.display = 'block';
    } catch (error) {
        console.error('خطأ في عرض تفاصيل الحزمة:', error);
    }
}

// إغلاق النافذة المنبثقة
document.addEventListener('DOMContentLoaded', function() {
    const modal = document.getElementById('event-modal');
    const closeBtn = document.getElementById('close-modal');
    
    if (closeBtn) {
        closeBtn.onclick = function() {
            modal.style.display = 'none';
        };
    }
    
    window.onclick = function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    };
});

