// مدير السجلات والأحداث التفاعلية
class RecordsManager {
    constructor() {
        this.events = [];
        this.filteredEvents = [];
        this.currentFilter = 'all';
        this.init();
    }

    // تهيئة مدير السجلات
    init() {
        this.bindEventHandlers();
        this.setupEventCounters();
    }

    // ربط معالجات الأحداث
    bindEventHandlers() {
        // النقر على إجمالي الأحداث
        const totalEventsCard = document.querySelector('.stat-card:first-child');
        if (totalEventsCard) {
            totalEventsCard.addEventListener('click', () => {
                this.showAllEventsModal();
            });
            totalEventsCard.style.cursor = 'pointer';
        }

        // النقر على الأحداث الحرجة
        const criticalEventsCard = document.querySelector('.stat-card.critical');
        if (criticalEventsCard) {
            criticalEventsCard.addEventListener('click', () => {
                this.showCriticalEventsModal();
            });
            criticalEventsCard.style.cursor = 'pointer';
        }

        // النقر على عدد السجلات المشبوهة
        const suspiciousDisplay = document.getElementById('suspicious-count-display');
        if (suspiciousDisplay) {
            suspiciousDisplay.addEventListener('click', () => {
                this.showSuspiciousEventsModal();
            });
        }

        // النقر على عدد السجلات السليمة
        const cleanDisplay = document.getElementById('clean-count-display');
        if (cleanDisplay) {
            cleanDisplay.addEventListener('click', () => {
                this.showSafeEventsModal();
            });
        }
    }

    // إعداد عدادات الأحداث
    setupEventCounters() {
        this.updateEventCounters();
        
        // تحديث العدادات كل 5 ثوان
        setInterval(() => {
            this.updateEventCounters();
        }, 5000);
    }

    // تحديث عدادات الأحداث
    updateEventCounters() {
        const totalEvents = this.events.length;
        const criticalEvents = this.events.filter(event => event.severity === 'critical').length;
        const suspiciousEvents = this.events.filter(event => event.severity === 'suspicious').length;
        const safeEvents = this.events.filter(event => event.severity === 'safe').length;

        // تحديث العرض
        this.updateCounter('total-events', totalEvents);
        this.updateCounter('critical-events', criticalEvents);
        this.updateCounter('suspicious-count', suspiciousEvents);
        this.updateCounter('clean-count', safeEvents);
    }

    // تحديث عداد محدد
    updateCounter(elementId, count) {
        const element = document.getElementById(elementId);
        if (element) {
            element.textContent = count.toLocaleString();
        }
    }

    // إضافة حدث جديد
    addEvent(event) {
        // إضافة معرف فريد للحدث
        event.id = Date.now() + Math.random();
        event.timestamp = event.timestamp || new Date().toISOString();
        
        // تحديد مستوى الخطورة إذا لم يكن محدد
        if (!event.severity) {
            event.severity = this.determineSeverity(event);
        }

        this.events.unshift(event); // إضافة في المقدمة
        
        // الحفاظ على حد أقصى من الأحداث
        if (this.events.length > 10000) {
            this.events = this.events.slice(0, 10000);
        }

        this.updateEventCounters();
        this.updateEventsTable();
    }

    // تحديد مستوى الخطورة
    determineSeverity(event) {
        // قائمة IPs مشبوهة
        const suspiciousIPs = ['123.123.123.123', '192.168.1.100'];
        const maliciousDomains = ['eicar.com', 'malware.wicar.org'];
        
        if (suspiciousIPs.includes(event.src_ip) || suspiciousIPs.includes(event.dst_ip)) {
            return 'critical';
        }
        
        if (event.threat_info && maliciousDomains.some(domain => 
            event.threat_info.toLowerCase().includes(domain))) {
            return 'suspicious';
        }
        
        // تحديد عشوائي للمحاكاة
        const rand = Math.random();
        if (rand < 0.1) return 'critical';
        if (rand < 0.3) return 'suspicious';
        return 'safe';
    }

    // عرض نافذة جميع الأحداث
    showAllEventsModal() {
        const modalContent = this.createEventsModal(
            getTranslation('total-events'),
            this.events,
            'all'
        );
        this.showModal(modalContent);
    }

    // عرض نافذة الأحداث الحرجة
    showCriticalEventsModal() {
        const criticalEvents = this.events.filter(event => event.severity === 'critical');
        const modalContent = this.createEventsModal(
            getTranslation('critical-events-list'),
            criticalEvents,
            'critical'
        );
        this.showModal(modalContent);
    }

    // عرض نافذة الأحداث المشبوهة
    showSuspiciousEventsModal() {
        const suspiciousEvents = this.events.filter(event => event.severity === 'suspicious');
        const modalContent = this.createEventsModal(
            getTranslation('suspicious-events'),
            suspiciousEvents,
            'suspicious'
        );
        this.showModal(modalContent);
    }

    // عرض نافذة الأحداث السليمة
    showSafeEventsModal() {
        const safeEvents = this.events.filter(event => event.severity === 'safe');
        const modalContent = this.createEventsModal(
            getTranslation('safe-events'),
            safeEvents,
            'safe'
        );
        this.showModal(modalContent);
    }

    // إنشاء محتوى نافذة الأحداث
    createEventsModal(title, events, type) {
        const severityColors = {
            'critical': '#ff4d4d',
            'suspicious': '#ffab00',
            'safe': '#4CAF50',
            'all': '#00aaff'
        };

        let tableRows = '';
        if (events.length === 0) {
            tableRows = `<tr><td colspan="6" style="text-align: center; padding: 20px;">${getTranslation('no-data')}</td></tr>`;
        } else {
            tableRows = events.slice(0, 100).map(event => `
                <tr>
                    <td>${new Date(event.timestamp).toLocaleString()}</td>
                    <td>${event.src_ip || 'N/A'}</td>
                    <td>${event.dst_ip || 'N/A'}</td>
                    <td>${event.protocol || 'N/A'}</td>
                    <td>
                        <span class="severity-badge" style="background-color: ${severityColors[event.severity] || '#666'};">
                            ${getTranslation(event.severity) || event.severity}
                        </span>
                    </td>
                    <td>${event.threat_info || getTranslation('no-data')}</td>
                </tr>
            `).join('');
        }

        return `
            <div class="events-modal-content">
                <h3 style="color: ${severityColors[type]}; margin-bottom: 20px;">
                    <i class="fas fa-list"></i> ${title} (${events.length})
                </h3>
                <div class="events-table-container" style="max-height: 400px; overflow-y: auto;">
                    <table class="events-table" style="width: 100%;">
                        <thead>
                            <tr>
                                <th>${getTranslation('timestamp')}</th>
                                <th>${getTranslation('source-ip')}</th>
                                <th>${getTranslation('destination-ip')}</th>
                                <th>${getTranslation('protocol')}</th>
                                <th>${getTranslation('severity')}</th>
                                <th>${getTranslation('threat-info')}</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${tableRows}
                        </tbody>
                    </table>
                </div>
                ${events.length > 100 ? `<p style="margin-top: 10px; color: var(--text-secondary);">عرض أول 100 حدث من أصل ${events.length}</p>` : ''}
            </div>
        `;
    }

    // عرض النافذة المنبثقة
    showModal(content) {
        // إنشاء النافذة المنبثقة إذا لم تكن موجودة
        let modal = document.getElementById('events-modal');
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'events-modal';
            modal.className = 'modal';
            modal.innerHTML = `
                <div class="modal-content">
                    <div class="modal-header">
                        <button class="close-btn" onclick="this.closest('.modal').style.display='none'">
                            <i class="fas fa-times"></i>
                        </button>
                    </div>
                    <div class="modal-body"></div>
                </div>
            `;
            document.body.appendChild(modal);
        }

        // تحديث المحتوى وعرض النافذة
        modal.querySelector('.modal-body').innerHTML = content;
        modal.style.display = 'flex';

        // إغلاق النافذة عند النقر خارجها
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });
    }

    // تحديث جدول الأحداث الرئيسي
    updateEventsTable() {
        const tableBody = document.getElementById('events-table-body');
        if (!tableBody) return;

        const eventsToShow = this.filteredEvents.length > 0 ? this.filteredEvents : this.events;
        const recentEvents = eventsToShow.slice(0, 50); // عرض آخر 50 حدث

        if (recentEvents.length === 0) {
            tableBody.innerHTML = `<tr><td colspan="7" style="text-align: center; padding: 20px;">${getTranslation('no-data')}</td></tr>`;
            return;
        }

        tableBody.innerHTML = recentEvents.map(event => `
            <tr>
                <td>${new Date(event.timestamp).toLocaleString()}</td>
                <td>${event.src_ip || 'N/A'}</td>
                <td>${event.dst_ip || 'N/A'}</td>
                <td>${event.protocol || 'N/A'}</td>
                <td>
                    <span class="severity-badge severity-${event.severity}">
                        ${getTranslation(event.severity) || event.severity}
                    </span>
                </td>
                <td>${event.threat_info || getTranslation('no-data')}</td>
                <td>
                    <button class="btn small" onclick="recordsManager.showEventDetails('${event.id}')">
                        ${getTranslation('details')}
                    </button>
                </td>
            </tr>
        `).join('');
    }

    // عرض تفاصيل حدث محدد
    showEventDetails(eventId) {
        const event = this.events.find(e => e.id == eventId);
        if (!event) return;

        const detailsContent = `
            <div class="event-details">
                <h3>${getTranslation('event-details')}</h3>
                <div class="details-grid">
                    <div class="detail-item">
                        <strong>${getTranslation('timestamp')}:</strong>
                        <span>${new Date(event.timestamp).toLocaleString()}</span>
                    </div>
                    <div class="detail-item">
                        <strong>${getTranslation('source-ip')}:</strong>
                        <span>${event.src_ip || 'N/A'}</span>
                    </div>
                    <div class="detail-item">
                        <strong>${getTranslation('destination-ip')}:</strong>
                        <span>${event.dst_ip || 'N/A'}</span>
                    </div>
                    <div class="detail-item">
                        <strong>${getTranslation('protocol')}:</strong>
                        <span>${event.protocol || 'N/A'}</span>
                    </div>
                    <div class="detail-item">
                        <strong>${getTranslation('severity')}:</strong>
                        <span class="severity-badge severity-${event.severity}">
                            ${getTranslation(event.severity) || event.severity}
                        </span>
                    </div>
                    <div class="detail-item">
                        <strong>${getTranslation('threat-info')}:</strong>
                        <span>${event.threat_info || getTranslation('no-data')}</span>
                    </div>
                </div>
            </div>
        `;

        this.showModal(detailsContent);
    }

    // فلترة الأحداث
    filterEvents(criteria) {
        this.filteredEvents = this.events.filter(event => {
            if (criteria.severity && criteria.severity !== 'all' && event.severity !== criteria.severity) {
                return false;
            }
            if (criteria.search && !this.eventMatchesSearch(event, criteria.search)) {
                return false;
            }
            if (criteria.timeRange && !this.eventInTimeRange(event, criteria.timeRange)) {
                return false;
            }
            return true;
        });

        this.updateEventsTable();
    }

    // التحقق من تطابق البحث
    eventMatchesSearch(event, searchTerm) {
        const searchLower = searchTerm.toLowerCase();
        return (
            (event.src_ip && event.src_ip.toLowerCase().includes(searchLower)) ||
            (event.dst_ip && event.dst_ip.toLowerCase().includes(searchLower)) ||
            (event.protocol && event.protocol.toLowerCase().includes(searchLower)) ||
            (event.threat_info && event.threat_info.toLowerCase().includes(searchLower))
        );
    }

    // التحقق من النطاق الزمني
    eventInTimeRange(event, timeRange) {
        const eventTime = new Date(event.timestamp);
        const now = new Date();
        
        switch (timeRange) {
            case '24h':
                return (now - eventTime) <= 24 * 60 * 60 * 1000;
            case '7d':
                return (now - eventTime) <= 7 * 24 * 60 * 60 * 1000;
            case '30d':
                return (now - eventTime) <= 30 * 24 * 60 * 60 * 1000;
            default:
                return true;
        }
    }

    // مسح جميع السجلات
    clearAllRecords() {
        this.events = [];
        this.filteredEvents = [];
        this.updateEventCounters();
        this.updateEventsTable();
    }

    // الحصول على إحصائيات الأحداث
    getEventStatistics() {
        const total = this.events.length;
        const critical = this.events.filter(e => e.severity === 'critical').length;
        const suspicious = this.events.filter(e => e.severity === 'suspicious').length;
        const safe = this.events.filter(e => e.severity === 'safe').length;

        return {
            total,
            critical,
            suspicious,
            safe,
            criticalPercentage: total > 0 ? (critical / total * 100).toFixed(1) : 0,
            suspiciousPercentage: total > 0 ? (suspicious / total * 100).toFixed(1) : 0,
            safePercentage: total > 0 ? (safe / total * 100).toFixed(1) : 0
        };
    }
}

// إنشاء مثيل مدير السجلات
const recordsManager = new RecordsManager();

// تصدير للاستخدام في ملفات أخرى
window.recordsManager = recordsManager;

