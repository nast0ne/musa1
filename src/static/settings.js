// إدارة إعدادات النظام
class SettingsManager {
    constructor() {
        this.settings = {
            email: {
                smtp_server: 'smtp.gmail.com',
                smtp_port: 587,
                email: '',
                password: '',
                to_email: ''
            },
            alerts: {
                enabled: true,
                critical_only: true,
                delay_minutes: 5
            }
        };
        this.loadSettings();
        this.initEventListeners();
    }

    loadSettings() {
        // تحميل الإعدادات من localStorage
        const savedSettings = localStorage.getItem('networkMonitorSettings');
        if (savedSettings) {
            this.settings = { ...this.settings, ...JSON.parse(savedSettings) };
            this.updateUI();
        }
    }

    saveSettings() {
        // حفظ الإعدادات في localStorage
        localStorage.setItem('networkMonitorSettings', JSON.stringify(this.settings));
    }

    updateUI() {
        // تحديث واجهة المستخدم بالإعدادات المحفوظة
        document.getElementById('smtp-server').value = this.settings.email.smtp_server;
        document.getElementById('smtp-port').value = this.settings.email.smtp_port;
        document.getElementById('sender-email').value = this.settings.email.email;
        document.getElementById('sender-password').value = this.settings.email.password;
        document.getElementById('recipient-email').value = this.settings.email.to_email;
        
        document.getElementById('email-alerts-enabled').checked = this.settings.alerts.enabled;
        document.getElementById('critical-only').checked = this.settings.alerts.critical_only;
        document.getElementById('alert-delay').value = this.settings.alerts.delay_minutes;
    }

    initEventListeners() {
        // معالج حفظ إعدادات البريد الإلكتروني
        document.getElementById('email-settings-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveEmailSettings();
        });

        // معالج اختبار البريد الإلكتروني
        document.getElementById('test-email').addEventListener('click', () => {
            this.testEmailSettings();
        });

        // معالجات تغيير إعدادات التنبيهات
        document.getElementById('email-alerts-enabled').addEventListener('change', (e) => {
            this.settings.alerts.enabled = e.target.checked;
            this.saveSettings();
        });

        document.getElementById('critical-only').addEventListener('change', (e) => {
            this.settings.alerts.critical_only = e.target.checked;
            this.saveSettings();
        });

        document.getElementById('alert-delay').addEventListener('change', (e) => {
            this.settings.alerts.delay_minutes = parseInt(e.target.value);
            this.saveSettings();
        });
    }

    async saveEmailSettings() {
        // جمع البيانات من النموذج
        this.settings.email = {
            smtp_server: document.getElementById('smtp-server').value,
            smtp_port: parseInt(document.getElementById('smtp-port').value),
            email: document.getElementById('sender-email').value,
            password: document.getElementById('sender-password').value,
            to_email: document.getElementById('recipient-email').value
        };

        try {
            // إرسال الإعدادات للخادم
            const response = await fetch('/api/monitor/email-config', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(this.settings.email)
            });

            const result = await response.json();
            
            if (result.success) {
                this.saveSettings();
                this.showMessage('تم حفظ إعدادات البريد الإلكتروني بنجاح', 'success');
            } else {
                this.showMessage('خطأ في حفظ الإعدادات: ' + result.message, 'error');
            }
        } catch (error) {
            this.showMessage('خطأ في الاتصال بالخادم', 'error');
            console.error('خطأ في حفظ إعدادات البريد الإلكتروني:', error);
        }
    }

    async testEmailSettings() {
        const testButton = document.getElementById('test-email');
        const resultDiv = document.getElementById('test-result');
        
        // تعطيل الزر أثناء الاختبار
        testButton.disabled = true;
        testButton.textContent = 'جاري الإرسال...';
        resultDiv.innerHTML = '';

        try {
            // إرسال طلب اختبار البريد الإلكتروني
            const response = await fetch('/api/monitor/test-email', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    ...this.settings.email,
                    test_message: 'هذه رسالة اختبار من نظام مراقبة الشبكة'
                })
            });

            const result = await response.json();
            
            if (result.success) {
                resultDiv.innerHTML = '<div class="success-message">تم إرسال الرسالة التجريبية بنجاح!</div>';
            } else {
                resultDiv.innerHTML = `<div class="error-message">فشل في إرسال الرسالة: ${result.message}</div>`;
            }
        } catch (error) {
            resultDiv.innerHTML = '<div class="error-message">خطأ في الاتصال بالخادم</div>';
            console.error('خطأ في اختبار البريد الإلكتروني:', error);
        } finally {
            // إعادة تفعيل الزر
            testButton.disabled = false;
            testButton.textContent = 'إرسال رسالة تجريبية';
        }
    }

    showMessage(message, type) {
        // إنشاء رسالة تنبيه
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
            <span>${message}</span>
            <button onclick="this.parentElement.remove()">×</button>
        `;

        // إضافة الإشعار للصفحة
        document.body.appendChild(notification);

        // إزالة الإشعار تلقائياً بعد 5 ثوان
        setTimeout(() => {
            if (notification.parentElement) {
                notification.remove();
            }
        }, 5000);
    }

    getSettings() {
        return this.settings;
    }
}

// إنشاء مثيل من مدير الإعدادات
let settingsManager;

// تهيئة مدير الإعدادات عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    settingsManager = new SettingsManager();
    window.settingsManager = settingsManager;
});
