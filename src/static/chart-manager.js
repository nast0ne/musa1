
class ChartManager {
    constructor(chartId) {
        this.chartId = chartId;
        this.chart = null;
        this.dataPoints = []; // لتخزين عدد الحزم الضارة لكل فترة زمنية
        this.labels = []; // لتخزين الفترات الزمنية
        this.maxDataPoints = 20; // عدد النقاط القصوى في الرسم البياني
        this.initializeChart();
    }

    initializeChart() {
        const ctx = document.getElementById(this.chartId);
        if (ctx) {
            this.chart = new Chart(ctx, {
                type: 'line',
                data: {
                    labels: this.labels,
                    datasets: [{
                        label: 'عدد الحزم الضارة',
                        data: this.dataPoints,
                        borderColor: 'rgb(255, 77, 77)', // لون أحمر للحزم الضارة
                        backgroundColor: 'rgba(255, 77, 77, 0.2)',
                        tension: 0.3,
                        fill: true
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    scales: {
                        y: {
                            beginAtZero: true,
                            title: {
                                display: true,
                                text: 'عدد الحزم الضارة'
                            }
                        },
                        x: {
                            title: {
                                display: true,
                                text: 'الوقت'
                            }
                        }
                    },
                    animation: {
                        duration: 0 // تعطيل الرسوم المتحركة لتحسين الأداء
                    }
                }
            });
        }
    }

    addDataPoint(packet) {
        if (!this.chart) return;

        const now = new Date();
        const currentTime = now.toLocaleTimeString();

        // إذا كانت الحزمة ضارة، قم بزيادة العدد للنقطة الزمنية الحالية
        if (packet.malicious) {
            if (this.labels.length === 0 || this.labels[this.labels.length - 1] !== currentTime) {
                // إضافة نقطة زمنية جديدة
                this.labels.push(currentTime);
                this.dataPoints.push(1);
            } else {
                // زيادة العدد للنقطة الزمنية الحالية
                this.dataPoints[this.dataPoints.length - 1]++;
            }
        } else {
            // إذا كانت الحزمة غير ضارة، أضف نقطة زمنية جديدة بقيمة صفر أو لا تفعل شيئًا
            if (this.labels.length === 0 || this.labels[this.labels.length - 1] !== currentTime) {
                this.labels.push(currentTime);
                this.dataPoints.push(0);
            }
        }

        // الحفاظ على عدد محدود من النقاط
        if (this.labels.length > this.maxDataPoints) {
            this.labels.shift();
            this.dataPoints.shift();
        }

        this.chart.update();
    }

    resetChart() {
        this.dataPoints = [];
        this.labels = [];
        if (this.chart) {
            this.chart.data.labels = this.labels;
            this.chart.data.datasets[0].data = this.dataPoints;
            this.chart.update();
        }
    }
}

// تهيئة مدير الرسم البياني عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', () => {
    window.chartManager = new ChartManager('events-chart');
});