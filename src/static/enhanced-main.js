// الملف الرئيسي المحسن للتطبيق
class EnhancedMainApp {
    constructor() {
        this.currentLanguage = 'ar';
        this.emailSettings = {
            configured: false,
            sender_email: '',
            recipients: []
        };
        this.init();
    }

    // تهيئة التطبيق
    init() {
        this.initializeComponents();
        this.bindEventHandlers();
        this.loadSettings();
        this.startPeriodicUpdates();
    }

    // تهيئة المكونات
    initializeComponents() {
        // تهيئة نظام الترجمة
        if (typeof initializeTranslations === 'function') {
            initializeTranslations();
        }

        // تهيئة مدير المظهر
        if (window.themeManager) {
            window.themeManager.init();
        }

        // تهيئة مدير السجلات
        if (window.recordsManager) {
            window.recordsManager.init();
        }

        // تهيئة مدير الإحصائيات
        if (window.statisticsManager) {
            window.statisticsManager.init();
        }
    }

    // ربط معالجات الأحداث
    bindEventHandlers() {
        // أزرار التقارير
        this.bindReportButtons();
        
        // إعدادات الإيميل
        this.bindEmailSettings();
        
        // أزرار التحكم المحسنة
        this.bindEnhancedControls();
        
        // التنقل بين الأقسام
        this.bindNavigation();
    }

    // ربط أزرار التقارير
    bindReportButtons() {
        // تقرير يومي
        const dailyReportBtn = document.querySelector('.reports-grid .card:first-child button');
        if (dailyReportBtn) {
            dailyReportBtn.addEventListener('click', () => {
                this.generateReport('daily');
            });
        }

        // تقرير أسبوعي
        const weeklyReportBtn = document.querySelector('.reports-grid .card:last-child button');
        if (weeklyReportBtn) {
            weeklyReportBtn.addEventListener('click', () => {
                this.generateReport('weekly');
            });
        }
    }

    // ربط إعدادات الإيميل
    bindEmailSettings() {
        // حفظ الإعدادات
        const saveSettingsBtn = document.getElementById('save-settings-btn');
        if (saveSettingsBtn) {
            saveSettingsBtn.addEventListener('click', () => {
                this.saveEmailSettings();
            });
        }

        // اختبار الإيميل
        const testEmailBtn = document.createElement('button');
        testEmailBtn.className = 'btn secondary';
        testEmailBtn.innerHTML = '<i class="fas fa-envelope"></i> اختبار الإيميل';
        testEmailBtn.addEventListener('click', () => {
            this.testEmailConnection();
        });

        // إضافة زر الاختبار بجانب زر الحفظ
        if (saveSettingsBtn && saveSettingsBtn.parentNode) {
            saveSettingsBtn.parentNode.insertBefore(testEmailBtn, saveSettingsBtn.nextSibling);
        }
    }

    // ربط أزرار التحكم المحسنة
    bindEnhancedControls() {
        // زر إرسال تنبيه حرج
        const alertBtn = document.createElement('button');
        alertBtn.className = 'btn warning';
        alertBtn.innerHTML = '<i class="fas fa-exclamation-triangle"></i> إرسال تنبيه';
        alertBtn.addEventListener('click', () => {
            this.sendCriticalAlert();
        });

        // إضافة الزر للشريط العلوي
        const headerControls = document.querySelector('.header-controls .monitoring-controls');
        if (headerControls) {
            headerControls.appendChild(alertBtn);
        }
    }

    // ربط التنقل
    bindNavigation() {
        const navItems = document.querySelectorAll('.nav-item a');
        navItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const sectionId = item.getAttribute('data-section');
                this.showSection(sectionId);
                
                // تحديث العنوان
                const pageTitle = document.getElementById('page-title');
                if (pageTitle) {
                    pageTitle.textContent = getTranslation(sectionId) || item.textContent;
                }
                
                // تحديث الحالة النشطة
                navItems.forEach(nav => nav.parentNode.classList.remove('active'));
                item.parentNode.classList.add('active');
            });
        });
    }

    // عرض قسم محدد
    showSection(sectionId) {
        // إخفاء جميع الأقسام
        document.querySelectorAll('.content-section').forEach(section => {
            section.classList.remove('active');
        });

        // عرض القسم المطلوب
        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
            targetSection.classList.add('active');
        }
    }

    // تحميل الإعدادات
    loadSettings() {
        // تحميل إعدادات الإيميل
        this.loadEmailSettings();
        
        // تحميل إعدادات اللغة
        const savedLanguage = localStorage.getItem('selectedLanguage') || 'ar';
        this.currentLanguage = savedLanguage;
    }

    // تحميل إعدادات الإيميل
    async loadEmailSettings() {
        try {
            const response = await fetch('/api/email/recipients');
            const data = await response.json();
            
            if (data.success) {
                this.emailSettings.recipients = data.recipients;
                this.updateEmailSettingsDisplay();
            }
        } catch (error) {
            console.error('خطأ في تحميل إعدادات الإيميل:', error);
        }
    }

    // حفظ إعدادات الإيميل
    async saveEmailSettings() {
        const senderEmail = document.getElementById('sender-email')?.value || '';
        const senderPassword = document.getElementById('sender-password')?.value || '';
        const recipientEmail = document.getElementById('recipient-email')?.value || '';
        const emailAlerts = document.getElementById('email-alerts-checkbox')?.checked || false;

        try {
            // تكوين SMTP
            if (senderEmail && senderPassword) {
                const configResponse = await fetch('/api/email/configure', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        smtp_server: 'smtp.gmail.com',
                        smtp_port: 587,
                        sender_email: senderEmail,
                        sender_password: senderPassword,
                        use_tls: true
                    })
                });

                const configData = await configResponse.json();
                if (!configData.success) {
                    throw new Error(configData.message || 'فشل في تكوين SMTP');
                }

                this.emailSettings.configured = true;
                this.emailSettings.sender_email = senderEmail;
            }

            // إضافة المستلم
            if (recipientEmail) {
                const recipientResponse = await fetch('/api/email/recipients', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        email: recipientEmail,
                        name: 'مستلم التنبيهات',
                        alert_types: emailAlerts ? ['critical', 'reports'] : ['reports']
                    })
                });

                const recipientData = await recipientResponse.json();
                if (!recipientData.success) {
                    throw new Error(recipientData.message || 'فشل في إضافة المستلم');
                }
            }

            // حفظ في التخزين المحلي
            localStorage.setItem('emailSettings', JSON.stringify({
                sender_email: senderEmail,
                recipient_email: recipientEmail,
                email_alerts: emailAlerts
            }));

            this.showNotification('تم حفظ الإعدادات بنجاح', 'success');
            
        } catch (error) {
            console.error('خطأ في حفظ الإعدادات:', error);
            this.showNotification('فشل في حفظ الإعدادات: ' + error.message, 'error');
        }
    }

    // اختبار اتصال الإيميل
    async testEmailConnection() {
        try {
            const response = await fetch('/api/email/test', {
                method: 'POST'
            });

            const data = await response.json();
            
            if (data.success) {
                this.showNotification('تم الاتصال بنجاح', 'success');
            } else {
                this.showNotification('فشل في الاتصال: ' + data.message, 'error');
            }
            
        } catch (error) {
            console.error('خطأ في اختبار الاتصال:', error);
            this.showNotification('خطأ في اختبار الاتصال', 'error');
        }
    }

    // إنشاء تقرير
    async generateReport(type) {
        try {
            this.showNotification('جاري إنشاء التقرير...', 'info');

            // جمع بيانات الأحداث
            const events = window.recordsManager ? window.recordsManager.events : [];

            const response = await fetch(`/api/reports/${type}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    events: events
                })
            });

            const data = await response.json();
            
            if (data.success) {
                this.showNotification('تم إنشاء التقرير بنجاح', 'success');
                
                // عرض خيارات التصدير
                this.showExportOptions(data.report);
                
                // إرسال التقرير بالإيميل إذا كان مفعل
                if (this.emailSettings.configured) {
                    this.sendReportByEmail(data.report);
                }
            } else {
                throw new Error(data.error || 'فشل في إنشاء التقرير');
            }
            
        } catch (error) {
            console.error('خطأ في إنشاء التقرير:', error);
            this.showNotification('فشل في إنشاء التقرير: ' + error.message, 'error');
        }
    }

    // عرض خيارات التصدير
    showExportOptions(reportData) {
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3>تصدير التقرير</h3>
                    <button class="close-btn" onclick="this.closest('.modal').remove()">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="modal-body">
                    <p>اختر تنسيق التصدير:</p>
                    <div style="display: flex; gap: 10px; margin-top: 15px;">
                        <button class="btn primary" onclick="enhancedApp.exportReport('pdf', ${JSON.stringify(reportData).replace(/"/g, '&quot;')})">
                            <i class="fas fa-file-pdf"></i> تصدير PDF
                        </button>
                        <button class="btn secondary" onclick="enhancedApp.exportReport('json', ${JSON.stringify(reportData).replace(/"/g, '&quot;')})">
                            <i class="fas fa-file-code"></i> تصدير JSON
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        modal.style.display = 'flex';
    }

    // تصدير التقرير
    async exportReport(format, reportData) {
        try {
            const response = await fetch(`/api/reports/export/${format}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    report: reportData
                })
            });

            if (response.ok) {
                const blob = await response.blob();
                const url = window.URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `report_${reportData.type}_${reportData.date}.${format}`;
                document.body.appendChild(a);
                a.click();
                window.URL.revokeObjectURL(url);
                document.body.removeChild(a);
                
                this.showNotification('تم تصدير التقرير بنجاح', 'success');
            } else {
                throw new Error('فشل في تصدير التقرير');
            }
            
        } catch (error) {
            console.error('خطأ في تصدير التقرير:', error);
            this.showNotification('فشل في تصدير التقرير', 'error');
        }

        // إغلاق النافذة المنبثقة
        document.querySelector('.modal')?.remove();
    }

    // إرسال التقرير بالإيميل
    async sendReportByEmail(reportData) {
        try {
            const response = await fetch('/api/email/send-report', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    report: reportData,
                    language: this.currentLanguage
                })
            });

            const data = await response.json();
            
            if (data.success) {
                this.showNotification('تم إرسال التقرير بالإيميل', 'success');
            } else {
                console.warn('فشل في إرسال التقرير بالإيميل:', data.message);
            }
            
        } catch (error) {
            console.error('خطأ في إرسال التقرير بالإيميل:', error);
        }
    }

    // إرسال تنبيه حرج
    async sendCriticalAlert() {
        try {
            if (!this.emailSettings.configured) {
                this.showNotification('يجب تكوين إعدادات الإيميل أولاً', 'warning');
                return;
            }

            // جمع الأحداث الحرجة
            const criticalEvents = window.recordsManager ? 
                window.recordsManager.events.filter(e => e.severity === 'critical') : [];

            if (criticalEvents.length === 0) {
                this.showNotification('لا توجد أحداث حرجة لإرسالها', 'info');
                return;
            }

            const response = await fetch('/api/email/send-alert', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    events: criticalEvents.slice(0, 10), // أول 10 أحداث
                    language: this.currentLanguage
                })
            });

            const data = await response.json();
            
            if (data.success) {
                this.showNotification('تم إرسال التنبيه بنجاح', 'success');
            } else {
                throw new Error(data.message || 'فشل في إرسال التنبيه');
            }
            
        } catch (error) {
            console.error('خطأ في إرسال التنبيه:', error);
            this.showNotification('فشل في إرسال التنبيه: ' + error.message, 'error');
        }
    }

    // تحديث عرض إعدادات الإيميل
    updateEmailSettingsDisplay() {
        // تحديث عدد المستلمين
        const recipientsCount = document.getElementById('recipients-count');
        if (recipientsCount) {
            recipientsCount.textContent = this.emailSettings.recipients.length;
        }

        // تحديث حالة التكوين
        const configStatus = document.getElementById('email-config-status');
        if (configStatus) {
            configStatus.textContent = this.emailSettings.configured ? 'مكون' : 'غير مكون';
            configStatus.className = this.emailSettings.configured ? 'status-success' : 'status-error';
        }
    }

    // بدء التحديثات الدورية
    startPeriodicUpdates() {
        // تحديث إحصائيات الإيميل كل 30 ثانية
        setInterval(() => {
            this.updateEmailStats();
        }, 30000);

        // تحديث حالة النظام كل 5 ثوان
        setInterval(() => {
            this.updateSystemStatus();
        }, 5000);
    }

    // تحديث إحصائيات الإيميل
    async updateEmailStats() {
        try {
            const response = await fetch('/api/email/stats');
            const data = await response.json();
            
            if (data.success) {
                // تحديث عرض الإحصائيات
                const queueSize = document.getElementById('email-queue-size');
                if (queueSize) {
                    queueSize.textContent = data.stats.queue_size;
                }
            }
        } catch (error) {
            console.error('خطأ في تحديث إحصائيات الإيميل:', error);
        }
    }

    // تحديث حالة النظام
    updateSystemStatus() {
        if (window.statisticsManager) {
            const stats = window.statisticsManager.getSystemStats();
            
            // تحديث مؤشر الحالة العامة
            const statusIndicator = document.getElementById('system-status');
            if (statusIndicator) {
                const avgLoad = (stats.cpu + stats.memory) / 2;
                const statusText = statusIndicator.querySelector('span:last-child');
                const statusLight = statusIndicator.querySelector('.status-light');
                
                if (avgLoad > 80) {
                    statusLight.className = 'status-light red';
                    statusText.textContent = 'حمولة عالية';
                } else if (avgLoad > 60) {
                    statusLight.className = 'status-light yellow';
                    statusText.textContent = 'حمولة متوسطة';
                } else {
                    statusLight.className = 'status-light green';
                    statusText.textContent = 'حمولة طبيعية';
                }
            }
        }
    }

    // عرض إشعار
    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-${this.getNotificationIcon(type)}"></i>
                <span>${message}</span>
                <button class="notification-close" onclick="this.parentNode.parentNode.remove()">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `;

        // إضافة الأنماط إذا لم تكن موجودة
        if (!document.getElementById('notification-styles')) {
            const style = document.createElement('style');
            style.id = 'notification-styles';
            style.textContent = `
                .notification {
                    position: fixed;
                    top: 20px;
                    right: 20px;
                    z-index: 10000;
                    padding: 15px 20px;
                    border-radius: 5px;
                    color: white;
                    font-weight: 500;
                    box-shadow: 0 4px 8px rgba(0,0,0,0.2);
                    animation: slideIn 0.3s ease;
                }
                .notification.success { background-color: #4CAF50; }
                .notification.error { background-color: #f44336; }
                .notification.warning { background-color: #ff9800; }
                .notification.info { background-color: #2196F3; }
                .notification-content {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                }
                .notification-close {
                    background: none;
                    border: none;
                    color: white;
                    cursor: pointer;
                    padding: 0;
                    margin-left: 10px;
                }
                @keyframes slideIn {
                    from { transform: translateX(100%); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
            `;
            document.head.appendChild(style);
        }

        document.body.appendChild(notification);

        // إزالة الإشعار تلقائياً بعد 5 ثوان
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 5000);
    }

    // الحصول على أيقونة الإشعار
    getNotificationIcon(type) {
        const icons = {
            success: 'check-circle',
            error: 'exclamation-circle',
            warning: 'exclamation-triangle',
            info: 'info-circle'
        };
        return icons[type] || 'info-circle';
    }
}

// إنشاء مثيل التطبيق المحسن
const enhancedApp = new EnhancedMainApp();

// تصدير للاستخدام العام
window.enhancedApp = enhancedApp;

