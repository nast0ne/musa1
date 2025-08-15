// إدارة أزرار التحكم في المراقبة
document.addEventListener('DOMContentLoaded', function() {
    const startBtn = document.getElementById('start-monitoring');
    const stopBtn = document.getElementById('stop-monitoring');
    const clearBtn = document.getElementById('clear-logs');
    const refreshBtn = document.getElementById('refresh-data');

    let isMonitoring = false;

    // بدء المراقبة
    if (startBtn) {
        startBtn.addEventListener('click', async function() {
            const result = await packetAPI.startMonitoring();
            if (result.status === 'success') {
                isMonitoring = true;
                startBtn.style.display = 'none';
                stopBtn.style.display = 'inline-block';
                showNotification('تم بدء المراقبة بنجاح', 'success');
            } else {
                showNotification(result.message || 'خطأ في بدء المراقبة', 'error');
            }
        });
    }

    // إيقاف المراقبة
    if (stopBtn) {
        stopBtn.addEventListener('click', async function() {
            const result = await packetAPI.stopMonitoring();
            if (result.status === 'success') {
                isMonitoring = false;
                stopBtn.style.display = 'none';
                startBtn.style.display = 'inline-block';
                showNotification('تم إيقاف المراقبة', 'info');
            } else {
                showNotification(result.message || 'خطأ في إيقاف المراقبة', 'error');
            }
        });
    }

    // مسح السجلات
    if (clearBtn) {
        clearBtn.addEventListener('click', async function() {
            if (confirm('هل أنت متأكد من مسح جميع السجلات؟')) {
                const result = await packetAPI.clearLogs();
                if (result.status === 'success') {
                    // مسح الجدول
                    const tableBody = document.getElementById('events-table-body');
                    if (tableBody) {
                        tableBody.innerHTML = '';
                    }
                    
                    // إعادة تعيين الإحصائيات
                    resetStats();
                    
                    showNotification('تم مسح السجلات', 'success');
                } else {
                    showNotification(result.message || 'خطأ في مسح السجلات', 'error');
                }
            }
        });
    }

    // تحديث البيانات
    if (refreshBtn) {
        refreshBtn.addEventListener('click', async function() {
            refreshBtn.classList.add('spinning');
            
            try {
                // جلب الحالة الحالية
                const status = await packetAPI.getStatus();
                if (status) {
                    isMonitoring = status.is_capturing;
                    updateMonitoringButtons();
                }

                // جلب الإحصائيات
                const stats = await packetAPI.getStats();
                if (stats) {
                    packetAPI.updateStats(stats, stats.total);
                }

                // جلب السجلات
                const logs = await packetAPI.getLogs();
                if (logs && logs.logs) {
                    updateEventsTable(logs.logs);
                }

                showNotification('تم تحديث البيانات', 'success');
            } catch (error) {
                showNotification('خطأ في تحديث البيانات', 'error');
            } finally {
                refreshBtn.classList.remove('spinning');
            }
        });
    }

    function updateMonitoringButtons() {
        if (isMonitoring) {
            startBtn.style.display = 'none';
            stopBtn.style.display = 'inline-block';
        } else {
            stopBtn.style.display = 'none';
            startBtn.style.display = 'inline-block';
        }
    }

    function resetStats() {
        const totalEventsElement = document.getElementById('total-events');
        const criticalEventsElement = document.getElementById('critical-events');
        
        if (totalEventsElement) totalEventsElement.textContent = '0';
        if (criticalEventsElement) criticalEventsElement.textContent = '0';
    }

    function updateEventsTable(logs) {
        const tableBody = document.getElementById('events-table-body');
        if (!tableBody) return;

        tableBody.innerHTML = '';
        
        logs.slice(-50).reverse().forEach(packet => {
            packetAPI.addPacketToTable(packet);
        });
    }

    function showNotification(message, type = 'info') {
        // إنشاء عنصر التنبيه
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-${getIconForType(type)}"></i>
                <span>${message}</span>
            </div>
        `;

        // إضافة التنبيه إلى الصفحة
        document.body.appendChild(notification);

        // إظهار التنبيه
        setTimeout(() => {
            notification.classList.add('show');
        }, 100);

        // إخفاء التنبيه بعد 3 ثوان
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }

    function getIconForType(type) {
        switch (type) {
            case 'success': return 'check-circle';
            case 'error': return 'exclamation-circle';
            case 'warning': return 'exclamation-triangle';
            default: return 'info-circle';
        }
    }

    // تحديث الحالة عند تحميل الصفحة
    window.addEventListener('load', async function() {
        const status = await packetAPI.getStatus();
        if (status) {
            isMonitoring = status.is_capturing;
            updateMonitoringButtons();
        }
    });
});

