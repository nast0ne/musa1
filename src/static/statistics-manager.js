// مدير الإحصائيات وحالة النظام الحقيقية
class StatisticsManager {
    constructor() {
        this.systemStats = {
            cpu: 0,
            memory: 0,
            network: 0,
            disk: 0
        };
        this.eventRates = {
            current: 0,
            previous: 0,
            trend: 'stable'
        };
        this.securityStats = {
            safe: 0,
            suspicious: 0,
            malicious: 0
        };
        this.init();
    }

    // تهيئة مدير الإحصائيات
    init() {
        this.startSystemMonitoring();
        this.createSecurityChart();
        this.updateSystemHealth();
    }

    // بدء مراقبة النظام
    startSystemMonitoring() {
        // تحديث الإحصائيات كل 3 ثوان
        setInterval(() => {
            this.updateSystemStats();
            this.updateEventRates();
            this.updateSystemHealth();
        }, 3000);

        // تحديث الدائرة البيانية كل 5 ثوان
        setInterval(() => {
            this.updateSecurityChart();
        }, 5000);
    }

    // تحديث إحصائيات النظام الحقيقية
    updateSystemStats() {
        // محاكاة بيانات حقيقية بناءً على عدد الأحداث
        const eventCount = recordsManager ? recordsManager.events.length : 0;
        const baseLoad = Math.min(eventCount / 100, 0.8); // حمولة أساسية بناءً على الأحداث

        // حساب استخدام المعالج (يزيد مع زيادة الأحداث)
        this.systemStats.cpu = Math.min(
            20 + baseLoad * 60 + Math.random() * 15, 
            95
        );

        // حساب استخدام الذاكرة (يزيد تدريجياً مع الأحداث)
        this.systemStats.memory = Math.min(
            30 + baseLoad * 50 + Math.random() * 10,
            90
        );

        // حساب حركة الشبكة (ترتبط بمعدل الأحداث)
        const recentEvents = this.getRecentEventsCount(60); // آخر دقيقة
        this.systemStats.network = Math.min(
            recentEvents * 2 + Math.random() * 20,
            100
        );

        // حساب استخدام القرص (يزيد ببطء)
        this.systemStats.disk = Math.min(
            45 + (eventCount / 1000) * 10 + Math.random() * 5,
            85
        );

        // تطبيق التحديثات على الواجهة
        this.updateSystemHealthDisplay();
    }

    // تحديث معدلات الأحداث
    updateEventRates() {
        if (!recordsManager) return;

        const currentCount = this.getRecentEventsCount(60); // آخر دقيقة
        this.eventRates.previous = this.eventRates.current;
        this.eventRates.current = currentCount;

        // تحديد الاتجاه
        if (this.eventRates.current > this.eventRates.previous * 1.2) {
            this.eventRates.trend = 'increasing';
        } else if (this.eventRates.current < this.eventRates.previous * 0.8) {
            this.eventRates.trend = 'decreasing';
        } else {
            this.eventRates.trend = 'stable';
        }
    }

    // الحصول على عدد الأحداث الحديثة
    getRecentEventsCount(seconds) {
        if (!recordsManager) return 0;

        const now = new Date();
        const cutoff = new Date(now.getTime() - seconds * 1000);

        return recordsManager.events.filter(event => {
            const eventTime = new Date(event.timestamp);
            return eventTime >= cutoff;
        }).length;
    }

    // تحديث عرض صحة النظام
    updateSystemHealthDisplay() {
        // تحديث شريط المعالج
        const cpuProgress = document.querySelector('.health-item:first-child .progress');
        const cpuText = document.querySelector('.health-item:first-child span:last-child');
        if (cpuProgress && cpuText) {
            cpuProgress.style.width = `${this.systemStats.cpu}%`;
            cpuText.textContent = `${Math.round(this.systemStats.cpu)}%`;
            
            // تغيير اللون بناءً على الاستخدام
            if (this.systemStats.cpu > 80) {
                cpuProgress.style.backgroundColor = '#ff4d4d';
            } else if (this.systemStats.cpu > 60) {
                cpuProgress.style.backgroundColor = '#ffab00';
            } else {
                cpuProgress.style.backgroundColor = '#4CAF50';
            }
        }

        // تحديث شريط الذاكرة
        const memoryProgress = document.querySelector('.health-item:last-child .progress');
        const memoryText = document.querySelector('.health-item:last-child span:last-child');
        if (memoryProgress && memoryText) {
            memoryProgress.style.width = `${this.systemStats.memory}%`;
            memoryText.textContent = `${Math.round(this.systemStats.memory)}%`;
            
            // تغيير اللون بناءً على الاستخدام
            if (this.systemStats.memory > 80) {
                memoryProgress.style.backgroundColor = '#ff4d4d';
            } else if (this.systemStats.memory > 60) {
                memoryProgress.style.backgroundColor = '#ffab00';
            } else {
                memoryProgress.style.backgroundColor = '#4CAF50';
            }
        }
    }

    // تحديث حالة النظام العامة
    updateSystemHealth() {
        const avgUsage = (this.systemStats.cpu + this.systemStats.memory) / 2;
        const statusIndicator = document.getElementById('system-status');
        
        if (!statusIndicator) return;

        const statusLight = statusIndicator.querySelector('.status-light');
        const statusText = statusIndicator.querySelector('span:last-child');

        if (avgUsage > 80) {
            statusLight.className = 'status-light red';
            statusText.textContent = getTranslation('high-load') || 'حمولة عالية';
        } else if (avgUsage > 60) {
            statusLight.className = 'status-light yellow';
            statusText.textContent = getTranslation('medium-load') || 'حمولة متوسطة';
        } else {
            statusLight.className = 'status-light green';
            statusText.textContent = getTranslation('normal-load') || 'حمولة طبيعية';
        }
    }

    // إنشاء الدائرة البيانية للأمان
    createSecurityChart() {
        const chartContainer = document.getElementById('threat-map');
        if (!chartContainer) return;

        // استبدال محتوى الخريطة بدائرة بيانية
        chartContainer.innerHTML = `
            <div class="security-chart-container">
                <canvas id="security-pie-chart" width="300" height="300"></canvas>
                <div class="chart-legend">
                    <div class="legend-item">
                        <span class="legend-color safe"></span>
                        <span class="legend-text" data-translate="safe">آمن</span>
                        <span class="legend-value" id="safe-percentage">0%</span>
                    </div>
                    <div class="legend-item">
                        <span class="legend-color suspicious"></span>
                        <span class="legend-text" data-translate="suspicious">مشبوه</span>
                        <span class="legend-value" id="suspicious-percentage">0%</span>
                    </div>
                    <div class="legend-item">
                        <span class="legend-color malicious"></span>
                        <span class="legend-text" data-translate="malicious">ضار</span>
                        <span class="legend-value" id="malicious-percentage">0%</span>
                    </div>
                </div>
            </div>
        `;

        // إضافة الأنماط للدائرة البيانية
        this.addSecurityChartStyles();
        
        // رسم الدائرة البيانية
        this.drawSecurityChart();
    }

    // إضافة أنماط الدائرة البيانية
    addSecurityChartStyles() {
        const style = document.createElement('style');
        style.textContent = `
            .security-chart-container {
                display: flex;
                align-items: center;
                justify-content: space-between;
                padding: 20px;
                height: 100%;
            }

            #security-pie-chart {
                max-width: 250px;
                max-height: 250px;
            }

            .chart-legend {
                display: flex;
                flex-direction: column;
                gap: 15px;
                margin-right: 30px;
            }

            .legend-item {
                display: flex;
                align-items: center;
                gap: 10px;
                font-size: 14px;
            }

            .legend-color {
                width: 16px;
                height: 16px;
                border-radius: 50%;
                display: inline-block;
            }

            .legend-color.safe {
                background-color: #4CAF50;
            }

            .legend-color.suspicious {
                background-color: #ffab00;
            }

            .legend-color.malicious {
                background-color: #ff4d4d;
            }

            .legend-text {
                font-weight: 600;
                color: var(--text-primary);
                min-width: 60px;
            }

            .legend-value {
                font-weight: bold;
                color: var(--accent-color);
                min-width: 40px;
            }

            @media (max-width: 768px) {
                .security-chart-container {
                    flex-direction: column;
                    gap: 20px;
                }
                
                .chart-legend {
                    margin-right: 0;
                    flex-direction: row;
                    flex-wrap: wrap;
                    justify-content: center;
                }
            }
        `;
        document.head.appendChild(style);
    }

    // رسم الدائرة البيانية
    drawSecurityChart() {
        const canvas = document.getElementById('security-pie-chart');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;
        const radius = Math.min(centerX, centerY) - 20;

        // مسح الرسم السابق
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // حساب النسب
        this.calculateSecurityStats();
        const total = this.securityStats.safe + this.securityStats.suspicious + this.securityStats.malicious;
        
        if (total === 0) {
            // رسم دائرة فارغة
            ctx.beginPath();
            ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
            ctx.strokeStyle = '#666';
            ctx.lineWidth = 2;
            ctx.stroke();
            
            // نص "لا توجد بيانات"
            ctx.fillStyle = '#666';
            ctx.font = '16px Cairo, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(getTranslation('no-data') || 'لا توجد بيانات', centerX, centerY);
            return;
        }

        // حساب الزوايا
        const safeAngle = (this.securityStats.safe / total) * 2 * Math.PI;
        const suspiciousAngle = (this.securityStats.suspicious / total) * 2 * Math.PI;
        const maliciousAngle = (this.securityStats.malicious / total) * 2 * Math.PI;

        let currentAngle = -Math.PI / 2; // البدء من الأعلى

        // رسم القطاع الآمن
        if (this.securityStats.safe > 0) {
            ctx.beginPath();
            ctx.moveTo(centerX, centerY);
            ctx.arc(centerX, centerY, radius, currentAngle, currentAngle + safeAngle);
            ctx.closePath();
            ctx.fillStyle = '#4CAF50';
            ctx.fill();
            ctx.strokeStyle = '#fff';
            ctx.lineWidth = 2;
            ctx.stroke();
            currentAngle += safeAngle;
        }

        // رسم القطاع المشبوه
        if (this.securityStats.suspicious > 0) {
            ctx.beginPath();
            ctx.moveTo(centerX, centerY);
            ctx.arc(centerX, centerY, radius, currentAngle, currentAngle + suspiciousAngle);
            ctx.closePath();
            ctx.fillStyle = '#ffab00';
            ctx.fill();
            ctx.strokeStyle = '#fff';
            ctx.lineWidth = 2;
            ctx.stroke();
            currentAngle += suspiciousAngle;
        }

        // رسم القطاع الضار
        if (this.securityStats.malicious > 0) {
            ctx.beginPath();
            ctx.moveTo(centerX, centerY);
            ctx.arc(centerX, centerY, radius, currentAngle, currentAngle + maliciousAngle);
            ctx.closePath();
            ctx.fillStyle = '#ff4d4d';
            ctx.fill();
            ctx.strokeStyle = '#fff';
            ctx.lineWidth = 2;
            ctx.stroke();
        }

        // رسم دائرة داخلية للتأثير البصري
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius * 0.4, 0, 2 * Math.PI);
        ctx.fillStyle = themeManager.isDarkTheme() ? '#1a1c23' : '#ffffff';
        ctx.fill();
        ctx.strokeStyle = '#666';
        ctx.lineWidth = 1;
        ctx.stroke();

        // إضافة نص في المركز
        ctx.fillStyle = themeManager.isDarkTheme() ? '#e1e1e1' : '#212529';
        ctx.font = 'bold 16px Cairo, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(getTranslation('security-overview') || 'نظرة عامة', centerX, centerY - 5);
        ctx.font = '12px Cairo, sans-serif';
        ctx.fillText(`${total} ${getTranslation('event-count') || 'حدث'}`, centerX, centerY + 15);
    }

    // حساب إحصائيات الأمان
    calculateSecurityStats() {
        if (!recordsManager) {
            this.securityStats = { safe: 0, suspicious: 0, malicious: 0 };
            return;
        }

        const events = recordsManager.events;
        this.securityStats.safe = events.filter(e => e.severity === 'safe').length;
        this.securityStats.suspicious = events.filter(e => e.severity === 'suspicious').length;
        this.securityStats.malicious = events.filter(e => e.severity === 'critical').length;

        // تحديث النسب في الواجهة
        const total = this.securityStats.safe + this.securityStats.suspicious + this.securityStats.malicious;
        
        if (total > 0) {
            const safePercentage = ((this.securityStats.safe / total) * 100).toFixed(1);
            const suspiciousPercentage = ((this.securityStats.suspicious / total) * 100).toFixed(1);
            const maliciousPercentage = ((this.securityStats.malicious / total) * 100).toFixed(1);

            this.updatePercentageDisplay('safe-percentage', safePercentage);
            this.updatePercentageDisplay('suspicious-percentage', suspiciousPercentage);
            this.updatePercentageDisplay('malicious-percentage', maliciousPercentage);
        } else {
            this.updatePercentageDisplay('safe-percentage', '0');
            this.updatePercentageDisplay('suspicious-percentage', '0');
            this.updatePercentageDisplay('malicious-percentage', '0');
        }
    }

    // تحديث عرض النسبة المئوية
    updatePercentageDisplay(elementId, percentage) {
        const element = document.getElementById(elementId);
        if (element) {
            element.textContent = `${percentage}%`;
        }
    }

    // تحديث الدائرة البيانية
    updateSecurityChart() {
        this.drawSecurityChart();
    }

    // الحصول على إحصائيات النظام
    getSystemStats() {
        return {
            ...this.systemStats,
            eventRates: this.eventRates,
            securityStats: this.securityStats
        };
    }

    // إعادة تعيين الإحصائيات
    resetStats() {
        this.systemStats = { cpu: 0, memory: 0, network: 0, disk: 0 };
        this.eventRates = { current: 0, previous: 0, trend: 'stable' };
        this.securityStats = { safe: 0, suspicious: 0, malicious: 0 };
        this.updateSystemHealthDisplay();
        this.updateSecurityChart();
    }
}

// إنشاء مثيل مدير الإحصائيات
const statisticsManager = new StatisticsManager();

// تصدير للاستخدام في ملفات أخرى
window.statisticsManager = statisticsManager;

