// js/ui.js - ملف لتحديث عناصر الواجهة

function showSection(sectionId) {
    // إخفاء جميع الأقسام
    document.querySelectorAll(".content-section").forEach(section => {
        section.classList.remove("active");
    });
    // إظهار القسم المستهدف
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add("active");
    }
}

function displayEvents(events) {
    const tableBody = document.getElementById("events-table-body");
    if (!tableBody) return;

    tableBody.innerHTML = ""; // تفريغ الجدول قبل إضافة البيانات الجديدة
    
    if (events.length === 0) {
        tableBody.innerHTML = `<tr><td colspan="7" style="text-align: center;">لا توجد أحداث لعرضها.</td></tr>`;
        return;
    }

    events.forEach(event => {
        const row = `
            <tr>
                <td>${new Date(event.timestamp).toLocaleString()}</td>
                <td>${event.src_ip}</td>
                <td>${event.dst_ip}</td>
                <td>${event.protocol}</td>
                <td><span class="tag ${event.severity}">${event.severity}</span></td>
                <td>${event.info}</td>
                <td><button class="details-btn" data-event-id="${event.id}">تفاصيل</button></td>
            </tr>
        `;
        tableBody.innerHTML += row;
    });
}

function filterEventsTable(searchTerm) {
    const tableBody = document.getElementById("events-table-body");
    if (!tableBody) return;

    const rows = tableBody.querySelectorAll("tr");
    rows.forEach(row => {
        const textContent = row.textContent.toLowerCase();
        if (textContent.includes(searchTerm)) {
            row.style.display = "";
        } else {
            row.style.display = "none";
        }
    });
}

function showEventDetails(eventId) {
    // هذه دالة وهمية لعرض التفاصيل، في التطبيق الحقيقي ستجلب البيانات من API
    const eventDetailsDiv = document.getElementById("event-details");
    const modal = document.getElementById("event-modal");

    if (eventDetailsDiv && modal) {
        // مثال لبيانات وهمية
        const dummyEvent = {
            id: eventId,
            timestamp: new Date().toISOString(),
            src_ip: "192.168.1.10",
            dst_ip: "8.8.8.8",
            protocol: "TCP",
            severity: "critical",
            info: "محاولة اتصال مشبوهة بمنفذ 445",
            details: "تفاصيل إضافية: تم اكتشاف محاولة اتصال من IP 192.168.1.10 إلى 8.8.8.8 على المنفذ 445، والذي قد يشير إلى هجوم SMB. تم حظر الاتصال."
        };

        eventDetailsDiv.innerHTML = `
            <p><strong>معرف الحدث:</strong> ${dummyEvent.id}</p>
            <p><strong>الوقت:</strong> ${new Date(dummyEvent.timestamp).toLocaleString()}</p>
            <p><strong>المصدر (IP):</strong> ${dummyEvent.src_ip}</p>
            <p><strong>الوجهة (IP):</strong> ${dummyEvent.dst_ip}</p>
            <p><strong>البروتوكول:</strong> ${dummyEvent.protocol}</p>
            <p><strong>المستوى:</strong> <span class="tag ${dummyEvent.severity}">${dummyEvent.severity}</span></p>
            <p><strong>معلومات التهديد:</strong> ${dummyEvent.info}</p>
            <p><strong>التفاصيل الكاملة:</strong> ${dummyEvent.details}</p>
        `;
        modal.style.display = "flex"; // إظهار النافذة المنبثقة
    }
}

function updateDashboardStats(stats) {
    document.getElementById("total-events").textContent = stats.totalEvents;
    document.getElementById("critical-events").textContent = stats.criticalEvents;
    document.getElementById("top-source-ip").textContent = stats.topSourceIp;
    // تحديث مؤشر حالة النظام
    const systemStatusLight = document.querySelector("#system-status .status-light");
    const systemStatusText = document.querySelector("#system-status span:last-child");
    if (stats.systemStatus === "running") {
        systemStatusLight.classList.remove("red");
        systemStatusLight.classList.add("green");
        systemStatusText.textContent = "النظام يعمل";
    } else {
        systemStatusLight.classList.remove("green");
        systemStatusLight.classList.add("red");
        systemStatusText.textContent = "النظام متوقف";
    }
}


