// js/main.js - الملف الرئيسي لتشغيل كل شيء

document.addEventListener('DOMContentLoaded', () => {
    // جلب البيانات الأولية وعرض لوحة المعلومات
    fetchDashboardData();
    fetchEventsData();

    // إضافة مستمعي الأحداث (Event Listeners) للتنقل
    const navLinks = document.querySelectorAll('.nav-item a');
    navLinks.forEach(link => {
        link.addEventListener('click', (event) => {
            event.preventDefault();
            const targetSectionId = link.getAttribute('data-section');
            showSection(targetSectionId); 

            // تحديث حالة النشاط في قائمة التنقل
            navLinks.forEach(navLink => navLink.parentElement.classList.remove('active'));
            link.parentElement.classList.add('active');

            // تحديث عنوان الصفحة
            document.getElementById('page-title').textContent = link.querySelector('span').textContent;
        });
    });

    // إضافة وظيفة البحث الفوري في جدول الأحداث
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('keyup', (event) => {
            const searchTerm = event.target.value.toLowerCase();
            filterEventsTable(searchTerm);
        });
    }

    // إضافة مستمع لزر التفاصيل في جدول الأحداث (تفويض الأحداث)
    document.getElementById('events-table-body').addEventListener('click', (event) => {
        if (event.target.classList.contains('details-btn')) {
            const eventId = event.target.getAttribute('data-event-id');
            showEventDetails(eventId);
        }
    });

    // إغلاق النافذة المنبثقة
    const closeModalBtn = document.getElementById('close-modal');
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', () => {
            document.getElementById('event-modal').style.display = 'none';
        });
    }

    // إغلاق النافذة المنبثقة عند النقر خارجها
    window.addEventListener('click', (event) => {
        const modal = document.getElementById('event-modal');
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });

    // تحديث البيانات عند النقر على زر التحديث
    const refreshBtn = document.getElementById('refresh-data');
    if (refreshBtn) {
        refreshBtn.addEventListener('click', () => {
            fetchDashboardData();
            fetchEventsData();
        });
    }

    // تفعيل Chart.js للرسم البياني
    const ctx = document.getElementById('events-chart');
    if (ctx) {
        new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو'],
                datasets: [{
                    label: 'عدد الأحداث',
                    data: [12, 19, 3, 5, 2, 3],
                    borderColor: 'rgb(75, 192, 192)',
                    tension: 0.1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    }
});




// تهيئة معلومات الشبكة عند تحميل الصفحة
function initializeNetworkInfo() {
    if (window.packetAPI) {
        // جلب معلومات الشبكة الأولية
        window.packetAPI.fetchNetworkInfo();
        
        // تحديث معلومات الشبكة كل 30 ثانية
        setInterval(() => {
            window.packetAPI.fetchNetworkInfo();
        }, 30000);
    }
}

// تحديث الدالة الرئيسية لتشمل تهيئة معلومات الشبكة
document.addEventListener('DOMContentLoaded', () => {
    // جلب البيانات الأولية وعرض لوحة المعلومات
    fetchDashboardData();
    fetchEventsData();
    
    // تهيئة معلومات الشبكة
    setTimeout(initializeNetworkInfo, 1000); // انتظار ثانية واحدة للتأكد من تحميل packetAPI

    // باقي الكود كما هو...
});



// وظائف صفحة تفاصيل الشبكة
let networkChart = null;

function initializeNetworkPage() {
    fetchNetworkDetails();
    setupNetworkEventListeners();
    initializeNetworkChart();
    
    // تحديث البيانات كل 30 ثانية
    setInterval(fetchNetworkDetails, 30000);
}

function setupNetworkEventListeners() {
    // زر تحديث البيانات
    const refreshBtn = document.getElementById('refresh-network-btn');
    if (refreshBtn) {
        refreshBtn.addEventListener('click', () => {
            refreshBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري التحديث...';
            fetchNetworkDetails().finally(() => {
                refreshBtn.innerHTML = '<i class="fas fa-sync-alt"></i> تحديث';
            });
        });
    }
    
    // زر تصدير البيانات
    const exportBtn = document.getElementById('export-network-btn');
    if (exportBtn) {
        exportBtn.addEventListener('click', exportNetworkData);
    }
    
    // فلترة الأجهزة
    const devicesFilter = document.getElementById('devices-filter');
    if (devicesFilter) {
        devicesFilter.addEventListener('change', filterDevicesTable);
    }
    
    // البحث في الأجهزة
    const devicesSearch = document.getElementById('devices-search');
    if (devicesSearch) {
        devicesSearch.addEventListener('input', searchDevicesTable);
    }
    
    // تغيير الإطار الزمني للرسم البياني
    const trafficTimeframe = document.getElementById('traffic-timeframe');
    if (trafficTimeframe) {
        trafficTimeframe.addEventListener('change', updateTrafficChart);
    }
}

async function fetchNetworkDetails() {
    try {
        const response = await fetch('/api/monitor/network_details');
        const data = await response.json();
        
        if (data.error) {
            console.error('خطأ في جلب بيانات الشبكة:', data.error);
            return;
        }
        
        updateNetworkOverview(data);
        updateDevicesTable(data.devices);
        updateInterfacesGrid(data.interfaces);
        
    } catch (error) {
        console.error('خطأ في جلب بيانات الشبكة:', error);
    }
}

function updateNetworkOverview(data) {
    // تحديث معلومات الاتصال
    const activeInterface = data.active_interface;
    if (activeInterface) {
        document.getElementById('network-connection-type').textContent = 
            activeInterface.addrs.type === 'wireless' ? 'لاسلكي (Wi-Fi)' : 
            activeInterface.addrs.type === 'ethernet' ? 'سلكي (Ethernet)' : 
            activeInterface.addrs.type;
            
        document.getElementById('network-active-interface').textContent = activeInterface.name;
        document.getElementById('network-local-ip').textContent = activeInterface.addrs.ipv4 || 'غير محدد';
        document.getElementById('network-subnet-mask').textContent = activeInterface.addrs.netmask || 'غير محدد';
    }
    
    document.getElementById('network-gateway').textContent = data.gateway || 'غير محدد';
    
    // تحديث الإحصائيات
    document.getElementById('network-devices-count').textContent = data.device_count;
    document.getElementById('network-packets-sent').textContent = formatNumber(data.total_stats.packets_sent);
    document.getElementById('network-packets-received').textContent = formatNumber(data.total_stats.packets_recv);
    document.getElementById('network-bytes-sent').textContent = formatBytes(data.total_stats.bytes_sent);
    document.getElementById('network-bytes-received').textContent = formatBytes(data.total_stats.bytes_recv);
}

function updateDevicesTable(devices) {
    const tbody = document.getElementById('devices-table-body');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    devices.forEach(device => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>
                <div class="device-status">
                    <div class="device-status-indicator ${device.is_active ? 'active' : 'inactive'}"></div>
                    ${device.is_active ? 'نشط' : 'غير نشط'}
                </div>
            </td>
            <td>${device.ip}</td>
            <td>${device.mac}</td>
            <td>${device.hostname || 'غير معروف'}</td>
            <td>${device.device_type || 'غير محدد'}</td>
            <td>${formatDateTime(device.last_seen)}</td>
            <td>
                <div class="device-actions">
                    <button class="btn secondary" onclick="pingDevice('${device.ip}')">
                        <i class="fas fa-satellite-dish"></i>
                    </button>
                    <button class="btn secondary" onclick="showDeviceDetails('${device.ip}')">
                        <i class="fas fa-info-circle"></i>
                    </button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function updateInterfacesGrid(interfaces) {
    const grid = document.getElementById('network-interfaces-grid');
    if (!grid) return;
    
    grid.innerHTML = '';
    
    interfaces.forEach(interface => {
        const card = document.createElement('div');
        card.className = 'interface-card';
        
        const statusIcon = interface.addrs.is_up ? 
            '<i class="fas fa-check-circle" style="color: var(--positive-color);"></i>' :
            '<i class="fas fa-times-circle" style="color: var(--negative-color);"></i>';
            
        card.innerHTML = `
            <div class="interface-header">
                <div class="interface-name">${interface.name}</div>
                <div class="interface-type ${interface.addrs.type}">${interface.addrs.type}</div>
            </div>
            <div class="interface-details">
                <div class="interface-detail">
                    <span>الحالة</span>
                    <span>${statusIcon} ${interface.addrs.is_up ? 'نشط' : 'غير نشط'}</span>
                </div>
                <div class="interface-detail">
                    <span>عنوان IPv4</span>
                    <span>${interface.addrs.ipv4 || 'غير محدد'}</span>
                </div>
                <div class="interface-detail">
                    <span>عنوان MAC</span>
                    <span>${interface.addrs.mac || 'غير محدد'}</span>
                </div>
                <div class="interface-detail">
                    <span>السرعة</span>
                    <span>${interface.addrs.speed ? interface.addrs.speed + ' Mbps' : 'غير محدد'}</span>
                </div>
                <div class="interface-detail">
                    <span>MTU</span>
                    <span>${interface.addrs.mtu || 'غير محدد'}</span>
                </div>
                ${interface.traffic ? `
                <div class="interface-detail">
                    <span>البيانات المرسلة</span>
                    <span>${formatBytes(interface.traffic.bytes_sent)}</span>
                </div>
                <div class="interface-detail">
                    <span>البيانات المستقبلة</span>
                    <span>${formatBytes(interface.traffic.bytes_recv)}</span>
                </div>
                ` : ''}
            </div>
        `;
        
        grid.appendChild(card);
    });
}

function initializeNetworkChart() {
    const canvas = document.getElementById('network-traffic-chart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    
    // تحقق من وجود Chart.js
    if (typeof Chart === 'undefined') {
        canvas.parentElement.innerHTML = '<p>مكتبة الرسوم البيانية غير متوفرة</p>';
        return;
    }
    
    networkChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: [],
            datasets: [{
                label: 'البيانات المرسلة (MB)',
                data: [],
                borderColor: 'rgb(0, 170, 255)',
                backgroundColor: 'rgba(0, 170, 255, 0.1)',
                tension: 0.4
            }, {
                label: 'البيانات المستقبلة (MB)',
                data: [],
                borderColor: 'rgb(76, 175, 80)',
                backgroundColor: 'rgba(76, 175, 80, 0.1)',
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    labels: {
                        color: 'var(--text-primary)'
                    }
                }
            },
            scales: {
                x: {
                    ticks: {
                        color: 'var(--text-secondary)'
                    },
                    grid: {
                        color: 'var(--border-color)'
                    }
                },
                y: {
                    ticks: {
                        color: 'var(--text-secondary)'
                    },
                    grid: {
                        color: 'var(--border-color)'
                    }
                }
            }
        }
    });
    
    updateTrafficChart();
}

async function updateTrafficChart() {
    if (!networkChart) return;
    
    const timeframe = document.getElementById('traffic-timeframe')?.value || '1h';
    
    try {
        const response = await fetch(`/api/monitor/network_traffic?timeframe=${timeframe}`);
        const data = await response.json();
        
        if (data.error) {
            console.error('خطأ في جلب بيانات حركة الشبكة:', data.error);
            return;
        }
        
        const labels = data.traffic_data.map(point => 
            new Date(point.timestamp).toLocaleTimeString('ar-SA', { 
                hour: '2-digit', 
                minute: '2-digit' 
            })
        );
        
        const sentData = data.traffic_data.map(point => point.bytes_sent / (1024 * 1024));
        const recvData = data.traffic_data.map(point => point.bytes_recv / (1024 * 1024));
        
        networkChart.data.labels = labels;
        networkChart.data.datasets[0].data = sentData;
        networkChart.data.datasets[1].data = recvData;
        networkChart.update();
        
    } catch (error) {
        console.error('خطأ في تحديث الرسم البياني:', error);
    }
}

function filterDevicesTable() {
    const filter = document.getElementById('devices-filter').value;
    const rows = document.querySelectorAll('#devices-table-body tr');
    
    rows.forEach(row => {
        const statusCell = row.querySelector('.device-status');
        const isActive = statusCell.textContent.includes('نشط') && !statusCell.textContent.includes('غير نشط');
        
        if (filter === '') {
            row.style.display = '';
        } else if (filter === 'active' && isActive) {
            row.style.display = '';
        } else if (filter === 'inactive' && !isActive) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });
}

function searchDevicesTable() {
    const searchTerm = document.getElementById('devices-search').value.toLowerCase();
    const rows = document.querySelectorAll('#devices-table-body tr');
    
    rows.forEach(row => {
        const text = row.textContent.toLowerCase();
        row.style.display = text.includes(searchTerm) ? '' : 'none';
    });
}

function exportNetworkData() {
    // تصدير بيانات الشبكة كملف JSON
    fetch('/api/monitor/network_details')
        .then(response => response.json())
        .then(data => {
            const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `network_details_${new Date().toISOString().split('T')[0]}.json`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        })
        .catch(error => {
            console.error('خطأ في تصدير البيانات:', error);
            alert('حدث خطأ أثناء تصدير البيانات');
        });
}

function pingDevice(ip) {
    // محاكاة ping للجهاز
    alert(`جاري ping للجهاز ${ip}...`);
    // في التطبيق الحقيقي، يمكن إرسال طلب للخادم لتنفيذ ping
}

function showDeviceDetails(ip) {
    // عرض تفاصيل الجهاز
    alert(`عرض تفاصيل الجهاز ${ip}`);
    // في التطبيق الحقيقي، يمكن فتح نافذة منبثقة بتفاصيل الجهاز
}

// دوال مساعدة
function formatBytes(bytes) {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

function formatNumber(num) {
    return new Intl.NumberFormat('ar-SA').format(num);
}

function formatDateTime(dateString) {
    if (!dateString || dateString === 'غير معروف') return 'غير معروف';
    try {
        const date = new Date(dateString);
        return date.toLocaleString('ar-SA');
    } catch {
        return dateString;
    }
}

// تحديث دالة showSection لتشمل صفحة تفاصيل الشبكة
const originalShowSection = window.showSection;
window.showSection = function(sectionId) {
    if (originalShowSection) {
        originalShowSection(sectionId);
    }
    
    if (sectionId === 'network') {
        initializeNetworkPage();
    }
};

